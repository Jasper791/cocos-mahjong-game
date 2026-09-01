// @import
import DateTimeUtil from "./DateTimeUtil";
import GlobalDef from "./GlobalDef";
import MsgRecognizer from "./MsgRecognizer";
import OutParam from "./OutParam";
import mod_protobufjs = require("./protobufjs/minimal");

/**
 * 消息总线
 */
export default class MsgBus {
    /**
     * 单例对象
     */
    static readonly _oInstance: MsgBus = new MsgBus();

    /**
     * 服务器地址
     */
    _strServerAddr: string = GlobalDef._strServerWSAddr;

    /**
     * WebSocket
     */
    _oWebSocket: WebSocket = null;

    /**
     * 连接中标志, 防止竞态条件导致创建多个 WebSocket
     */
    _bConnecting: boolean = false;

    /**
     * 连接尝试次数
     */
    _nConnTryCount: number = 0;

    /**
     * 消息队列
     */
    _oMsgQ: Array<{ msgClazzName: string, msgBody: any, }> = [];

    /**
     * 请求回调映射表（按消息类名）
     */
    _oCallbackMap: Map<string, (result: any) => void> = new Map<string, (result: any) => void>();

    /**
     * 请求 Id 计数器
     */
    _nReqId: number = 0;

    /**
     * 就绪回调列表（连接成功后执行）
     * 回调函数可附加 __timeoutId 属性用于清除超时定时器
     */
    _arrReadyCallbacks: Array<{ (): void; __timeoutId?: number }> = [];

    /**
     * 连接超时时间 (毫秒)
     */
    static readonly CONNECT_TIMEOUT_MS: number = 30000;

    /**
     * 连接定时器 Id
     */
    _nConnectTimeoutId: number = 0;

    /**
     * 连接代际计数器 (用于防止旧连接的回调破坏新连接状态)
     */
    _nConnEpoch: number = 0;

    /**
     * 最后一次收到 Ping 响应的时间戳 (毫秒) - 用于心跳检测
     */
    _nLastPongTime: number = 0;

    /**
     * 连续 Ping 超时次数 - 用于心跳检测
     */
    _nPingTimeoutCount: number = 0;

    /**
     * 类默认构造器
     */
    private constructor() {
        if (null != MsgBus._oInstance) {
            throw new Error("该类为单例类");
        }
    }

    /**
     * 获取单例对象
     * 
     * @return 单例对象
     */
    static getInstance(): MsgBus {
        return this._oInstance;
    }

    /**
     * 设置服务器地址
     * 
     * @param strVal 字符串值 (完整的 WebSocket URL, 如 wss://example.com/mj/ws)
     */
    putServerAddr(strVal: string): MsgBus {
        this._strServerAddr = strVal;
        return this;
    }

    /**
     * 获取连接尝试次数
     */
    getConnTryCount(): number {
        return this._nConnTryCount;
    }

    /**
     * 是否已经准备好
     * 
     * @return true = 已经准备好 (WebSocket 已连接或正在连接中), false = 完全未连接
     */
    isReady(): boolean {
        // 检查 WebSocket 是否存在且处于 OPEN 状态
        if (this._oWebSocket != null) {
            // WebSocket.OPEN = 1, WebSocket.CONNECTING = 0
            if (this._oWebSocket.readyState === 1) {
                return true;
            }
            // 如果 WebSocket 不是 OPEN 状态，清理引用
            if (this._oWebSocket.readyState === 2 || this._oWebSocket.readyState === 3) {
                // CLOSING 或 CLOSED 状态
                this._oWebSocket = null;
                cc.warn("[MsgBus.isReady] WebSocket 已关闭, 清理引用");
            }
        }
        
        return this._bConnecting;
    }

    /**
     * 强制销毁连接（用于检测到半开连接时）
     */
    destroyConnection(): void {
        if (this._oWebSocket != null) {
            try {
                // 如果还在连接中或已连接，强制关闭
                if (this._oWebSocket.readyState < 2) {
                    this._oWebSocket.close();
                }
            } catch (e) {
                cc.error("[MsgBus.destroyConnection] 关闭 WebSocket 异常:", e);
            }
            this._oWebSocket = null;
        }
        this._bConnecting = false;
        this._nConnTryCount = 0;
    }

    /**
     * 等待 WebSocket 连接就绪
     * 如果已连接立即返回，否则等待 onopen 回调
     * 
     * @param nTimeoutMs 超时时间 (毫秒), 默认 30000ms
     * @returns Promise<void> 连接就绪后 resolve, 超时或出错后 reject
     */
    waitForReady(nTimeoutMs: number = 30000): Promise<void> {
        return new Promise((resolve, reject) => {
            // 已连接，立即返回
            if (this._oWebSocket != null) {
                resolve();
                return;
            }

            // 未连接且不在连接中，先尝试初始化
            if (!this._bConnecting) {
                this.tryInit();
            }

            // 注册就绪回调
            const callback = () => {
                resolve();
            };
            this._arrReadyCallbacks.push(callback);

            // 设置超时
            const timeoutId = setTimeout(() => {
                // 移除回调
                const idx = this._arrReadyCallbacks.indexOf(callback);
                if (idx >= 0) {
                    this._arrReadyCallbacks.splice(idx, 1);
                }
                reject(new Error(`等待 WebSocket 连接超时 (${nTimeoutMs / 1000}秒)`));
            }, nTimeoutMs);

            // 存储 timeoutId 以便在 onopen 中清除
            (callback as any).__timeoutId = timeoutId;
        });
    }

    /**
     * 尝试初始化
     */
    tryInit(): { onOpen?: () => void, onError?: () => void, } {
        // 【关键修复】在创建新连接前，先检查旧连接状态
        if (null != this._oWebSocket) {
            if (this._oWebSocket.readyState === 1) {
                // 旧连接仍然有效 (OPEN)，不需要重建
                // 场景切换时不应关闭仍在工作的连接，否则会导致消息丢失
                cc.log("[MsgBus.tryInit] 已有活跃连接, 跳过重建");
                return null;
            }
            if (this._oWebSocket.readyState === 0) {
                // 正在连接中，等待现有连接完成
                cc.log("[MsgBus.tryInit] 正在连接中, 跳过重建");
                return null;
            }
            // 旧连接已关闭 (CLOSING 或 CLOSED)，清理引用
            cc.log("[MsgBus.tryInit] 清理已关闭的旧连接");
            this._oWebSocket = null;
        }
        
        if (this._bConnecting) {
            return null;
        }

        this._bConnecting = true;
        // 递增代际，用于防止旧连接回调破坏新连接状态
        const nCurrEpoch = ++this._nConnEpoch;

        let oFuture = {
            onOpen: null, onError: null,
        };

        ++this._nConnTryCount;

        // 使用完整的服务器地址 (已包含协议前缀和路径)
        let strServerAddr: string = this._strServerAddr;

        cc.log(`准备连接服务器, serverAddr = ${strServerAddr}, tryCount = ${this._nConnTryCount}, epoch = ${nCurrEpoch}`);

        try {
            let oWS = new WebSocket(strServerAddr);
            oWS.binaryType = "arraybuffer";

            const SELF = this;

            // open
            oWS.onopen = () => {
                // 【关键修复】检查代际，防止旧连接回调破坏新连接
                if (nCurrEpoch !== SELF._nConnEpoch) {
                    cc.warn(`[MsgBus.onopen] 代际不匹配, 忽略回调. 期望 = ${nCurrEpoch}, 实际 = ${SELF._nConnEpoch}`);
                    return;
                }

                let strCurrTime = DateTimeUtil.getYYYYMMddHHmmzzStr(Date.now());
                cc.log(`已经连接到服务器, currTime = ${strCurrTime}, serverAddr = ${strServerAddr}`);
                SELF._oWebSocket = oWS;
                SELF._bConnecting = false;
                SELF._nConnTryCount = 0;

                // 重置心跳状态
                SELF._nLastPongTime = Date.now();
                SELF._nPingTimeoutCount = 0;

                // 触发所有等待就绪的回调
                if (SELF._arrReadyCallbacks.length > 0) {
                    cc.log(`[MsgBus] 触发 ${SELF._arrReadyCallbacks.length} 个等待就绪的回调`);
                    const arrCallbacks = SELF._arrReadyCallbacks.slice();
                    SELF._arrReadyCallbacks = [];
                    for (const cb of arrCallbacks) {
                        try {
                            if (cb.__timeoutId) {
                                clearTimeout(cb.__timeoutId);
                            }
                            cb();
                        } catch (e) {
                            cc.error("[MsgBus] 就绪回调执行异常:", e);
                        }
                    }
                }

                if ("onOpen" in oFuture &&
                    "function" == typeof(oFuture["onOpen"])) {
                    oFuture["onOpen"]();
                }
            };

            // error
            oWS.onerror = (oEvent: Event) => {
                // 【关键修复】检查代际
                if (nCurrEpoch !== SELF._nConnEpoch) {
                    return;
                }

                cc.error(`连接服务器失败, serverAddr = ${strServerAddr}, error = ${JSON.stringify(oEvent)}`);
                SELF._oWebSocket = null;
                SELF._bConnecting = false;

                // 清理等待回调
                if (SELF._arrReadyCallbacks.length > 0) {
                    cc.log(`[MsgBus] 连接出错，清理 ${SELF._arrReadyCallbacks.length} 个等待回调`);
                    SELF._arrReadyCallbacks = [];
                }

                if ("onError" in oFuture &&
                    "function" == typeof(oFuture["onError"])) {
                    oFuture["onError"]();
                }
            };

            // close
            oWS.onclose = (oEvent: CloseEvent) => {
                // 【关键修复】检查代际
                if (nCurrEpoch !== SELF._nConnEpoch) {
                    cc.warn(`[MsgBus.onclose] 代际不匹配, 忽略回调. 期望 = ${nCurrEpoch}, 实际 = ${SELF._nConnEpoch}`);
                    return;
                }

                let strCurrTime = DateTimeUtil.getYYYYMMddHHmmzzStr(Date.now());
                cc.warn(`服务器连接已关闭, currTime = ${strCurrTime}, code = ${oEvent.code}, reason = ${oEvent.reason}`);
                SELF._oWebSocket = null;
                SELF._bConnecting = false;

                // 清理等待回调
                if (SELF._arrReadyCallbacks.length > 0) {
                    cc.log(`[MsgBus] 连接关闭，清理 ${SELF._arrReadyCallbacks.length} 个等待回调`);
                    SELF._arrReadyCallbacks = [];
                }
            }

            // message
            oWS.onmessage = (oEvent: MessageEvent) => {
                // 消息名称输出参数
                let out_oMsgClazzName = new OutParam<string>();
                // 反序列化为消息体
                let oMsgBody = __makeMsgBody(new Uint8Array(oEvent.data), out_oMsgClazzName);

                if ("object" != typeof(oMsgBody)) {
                    return;
                }

                cc.log(`从服务器端返回数据, msgClazz = ${out_oMsgClazzName.get()}`);

                // 将消息加入队列
                SELF._oMsgQ.push({
                    msgClazzName: out_oMsgClazzName.get(),
                    msgBody: oMsgBody,
                });
            }
        } catch (oError) {
            cc.error(`创建 WebSocket 异常, serverAddr = ${strServerAddr}, error = ${oError.message}`);
            this._bConnecting = false;
            return null;
        }

        return oFuture;
    }

    /**
     * 发送消息
     * 
     * @param nMsgCode 消息代号
     * @param oMsgBody 消息体
     */
    sendMsg(nMsgCode: number, oMsgBody: any, callback?: (result: any) => void, strResultClazzName?: string): void {
        if ("object" != typeof(oMsgBody)) {
            cc.warn(`[MsgBus.sendMsg] 消息体类型错误, msgCode = ${nMsgCode}, typeof = ${typeof oMsgBody}`);
            return;
        }

        if (null == this._oWebSocket) {
            // 【关键修复】WebSocket 为空时输出警告日志，便于定位消息静默丢失问题
            cc.warn(`[MsgBus.sendMsg] WebSocket 未就绪，消息已丢弃, msgCode = ${nMsgCode}`);
            return;
        }

        // 【关键修复】检查 WebSocket 状态，只有 OPEN 状态才能发送
        if (this._oWebSocket.readyState !== 1) {
            cc.warn(`[MsgBus.sendMsg] WebSocket 非 OPEN 状态 (readyState=${this._oWebSocket.readyState}), 消息已丢弃, msgCode = ${nMsgCode}`);
            this._oWebSocket = null;
            return;
        }

        // 获取消息类名称
        let out_oMsgClazzName = new OutParam<string>();
        MsgRecognizer.getMsgClazzByMsgCode(nMsgCode, out_oMsgClazzName);

        if (callback && strResultClazzName) {
            this._nReqId++;
            this._oCallbackMap.set(strResultClazzName, callback);
        }

        // 序列化为字节数组
        let oUint8Array = __makeUint8Array(nMsgCode, oMsgBody);

        if (null == oUint8Array || 
            oUint8Array.byteLength <= 0) {
            cc.warn(`[MsgBus.sendMsg] 序列化失败, msgCode = ${nMsgCode}, msgClazz = ${out_oMsgClazzName.get()}`);
            return;
        }

        cc.log(`发送消息, msgCode = ${nMsgCode}, msgClazz = ${out_oMsgClazzName.get()}, byteLength = ${oUint8Array.byteLength}`);

        // 发送字节数组
        try {
            this._oWebSocket.send(oUint8Array);
        } catch (oError) {
            cc.error(`[MsgBus.sendMsg] WebSocket.send 异常, msgCode = ${nMsgCode}, error = ${oError.message}`);
            // 发送异常时清除 WebSocket 引用，触发重连
            this._oWebSocket = null;
        }
    }

    /**
     * 获取消息队列长度
     * 
     * @return 消息队列长度
     */
    getMsgQLen(): number {
        return this._oMsgQ.length;
    }

    /**
     * 取出一个消息
     * 
     * @return 消息包装对象
     */
    doMsgQShift(): { msgClazzName: string, msgBody: any, } {
        return this._oMsgQ.shift();
    }

    /**
     * 当收到消息, 需要被覆盖
     * 
     * @param strMsgClazzName 消息类名称
     * @param oMsgBody 消息体
     */
    onMsgHandler(strMsgClazzName: string, oMsgBody: any): void {
        if (null == strMsgClazzName || 
            null == oMsgBody) {
            return;
        }
    }

    /**
     * 触发回调
     * 
     * @param strMsgClazzName 消息类名称
     * @param oMsgBody 消息体
     * @return true = 已通过回调处理, false = 无对应回调
     */
    triggerCallback(strMsgClazzName: string, oMsgBody: any): boolean {
        const callback = this._oCallbackMap.get(strMsgClazzName);
        if (callback) {
            this._oCallbackMap.delete(strMsgClazzName);
            callback(oMsgBody);
            return true;
        }
        return false;
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 将消息对象序列化为字节数组
 * 
 * @param nMsgCode 消息代号
 * @param oMsgBody 消息体
 * @return 字节数组
 */
function __makeUint8Array(nMsgCode: number, oMsgBody: any): Uint8Array {
    if (null == oMsgBody) {
        return null;
    }

    if (nMsgCode <= 0) {
        return null;
    }

    // 创建输出流
    let oWriter = mod_protobufjs.Writer.create();

    // 消息长度和编号, 先用 0 占位
    oWriter.bytes(0);
    oWriter.bytes(0);
    oWriter.bytes(0);
    oWriter.bytes(0);

    // 编码为字节数组
    let oByteArray = oMsgBody.constructor.encode(
        oMsgBody, oWriter
    ).finish();

    // 消息长度,
    // 减 2 是要扣除上面两个 0 占位
    let nMsgLen = oByteArray.byteLength - 2;

    oByteArray[0] = nMsgLen >> 8 & 0xff;
    oByteArray[1] = nMsgLen & 0xff;
    oByteArray[2] = (nMsgCode >> 8) & 0xff;
    oByteArray[3] = (nMsgCode & 0xff);

    return oByteArray;
}

/**
 * 将字节数组反序列化为消息对象
 * 
 * @param oByteArray 字节数组
 * @param out_oMsgClazzName 消息类名称
 */
function __makeMsgBody(oByteArray: Uint8Array, out_oMsgClazzName: OutParam<string>): any {
    if (!oByteArray || 
        !oByteArray.byteLength) {
        return null;
    }

    // 获取消息编码
    let nMsgCode = (oByteArray[2] & 0xFF) << 8
        | (oByteArray[3] & 0xFF);

    // 获取消息类
    let oMsgClazz = MsgRecognizer.getMsgClazzByMsgCode(
        nMsgCode, 
        out_oMsgClazzName
    );

    if (null == oMsgClazz) {
        return null;
    }

    return oMsgClazz.decode(oByteArray.subarray(4));
}
