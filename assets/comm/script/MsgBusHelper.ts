// @import
import AlertDialogFactory from "./AlertDialogFactory";
import CachedData from "../../bizdata/script/CachedData";
import CachingKeyDef from "../../bizdata/script/CachingKeyDef";
import ErrorHintFactory from "./ErrorHintFactory";
import GlobalDef from "./GlobalDef";
import LoadingWndFactory from "./LoadingWndFactory";
import LocalBrowser from "./LocalBrowser";
import MsgBus from "./MsgBus";
import ResKeyDef from "./ResKeyDef";
import { mod_commProtocol } from "./msg/comm.AllMsg";

// @const
const { ccclass } = cc._decorator;
const DISCONN_CHECK_CD_LIMIT = 5000;
const PING_CD_LIMIT = 20000;
const PING_TIMEOUT_LIMIT = 60000;
const MAX_PING_TIMEOUT_COUNT = 3;
const MAX_RECONN_TRY_COUNT = 10;

const g_oResultHandlerMap: { [strKey: string]: (SELF: MsgBusHelper, oParam: any) => void} = {
    "ErrorHintResult": __handleErrorHintResult,
    "KickOutUserResult": __handleKickOutUserResult,
    "PingResult": __handlePingResult,
    "ReconnResult": __handleReconnResult,
    "ReconnectResult": __handleReconnResult,
};

/**
 * 判断消息是否由 MsgBusHelper 处理
 *
 * @param strMsgClazzName 消息类名
 * @return true = 由 MsgBusHelper 处理, 应跳过场景级处理
 */
export function isHelperHandledMsg(strMsgClazzName: string): boolean {
    return strMsgClazzName in g_oResultHandlerMap;
}

/**
 * 错误提示回调 (由场景级代码设置)
 *
 * 当收到服务端 ErrorHintResult 时, 除了统一隐藏 LoadingWnd 和显示错误提示外,
 * 还会调用此回调, 让场景级代码执行特定清理操作 (如重新启用加入房间对话框按钮).
 * 避免在 comm 模块中直接依赖 hall 模块.
 */
let _funOnErrorHint: (() => void) | null = null;

/**
 * 设置错误提示回调
 *
 * @param funCallback 回调函数, 传 null 可清除回调
 */
export function setOnErrorHintCallback(funCallback: (() => void) | null): void {
    _funOnErrorHint = funCallback;
}

/**
 * 错误码钩子 (由场景级代码设置)
 *
 * 返回 true 表示该错误码已被场景处理, MsgBusHelper 不再弹默认提示.
 * 返回 false 则继续走默认提示.
 * 同样是为了避免在 comm 模块中直接依赖具体游戏模块.
 */
export type ErrorCodeHook = (
    nErrorCode: number,
    oResult: mod_commProtocol.msg.IErrorHintResult
) => boolean;

let _funErrorCodeHook: ErrorCodeHook | null = null;

/**
 * 设置错误码钩子
 *
 * @param funHook 钩子函数, 传 null 可清除
 */
export function setErrorCodeHook(funHook: ErrorCodeHook | null): void {
    _funErrorCodeHook = funHook;
}

/**
 * 清除错误码钩子
 * 只有当前钩子仍然是传入的这个时才清除, 避免旧场景销毁时误清新场景的钩子
 *
 * @param funHook 钩子函数
 */
export function clearErrorCodeHook(funHook: ErrorCodeHook): void {
    if (_funErrorCodeHook === funHook) {
        _funErrorCodeHook = null;
    }
}

/**
 * 消息总线助手
 *
 * 【关键修复】恢复历史版本方式: 不作为常驻节点, 每个场景拥有自己的 MsgBusHelper。
 * 这样场景切换时旧实例的 update() 停止, 新场景加载完毕且 onMsgHandler 设置好之后,
 * 新实例的 update() 才开始处理消息队列, 避免场景切换期间用旧 onMsgHandler 丢弃消息。
 * WebSocket 连接由 MsgBus 单例管理, 跨场景保持不断开。
 */
@ccclass
export default class MsgBusHelper extends cc.Component {
    /**
     * 当前活跃的实例引用 (供外部访问)
     */
    private static _oActiveInstance: MsgBusHelper = null;

    /**
     * 获取当前活跃的实例
     */
    static getActiveInstance(): MsgBusHelper {
        return MsgBusHelper._oActiveInstance;
    }

    /**
     * 断线检查 Cd 时间
     */
    _nDisconnCheckCdTime: number = 0;

    /**
     * Ping Cd 时间
     */
    _nPingCdTime: number = 0;

    /**
     * Ping Id
     */
    _pingId = 0;

    /**
     * 页面是否处于隐藏状态 (灭屏/切后台)
     */
    _bPageHidden: boolean = false;

    /**
     * 页面隐藏时的时间戳
     */
    _nHiddenTime: number = 0;

    /**
     * visibilitychange 事件处理函数引用 (用于移除监听)
     */
    _funVisibilityHandler: () => void = null;

    /**
     * start
     */
    start(): void {
        // 设置活跃实例引用
        MsgBusHelper._oActiveInstance = this;

        let strServerAddr: string = LocalBrowser.getParamValFromURL("serverAddr") || GlobalDef._strServerWSAddr;

        // 初始化消息总线
        let oFuture = MsgBus.getInstance()
            .putServerAddr(strServerAddr)
            .tryInit();

        // 如果创建了新连接 ( oFuture != null ), 设置 onOpen 回调发送重连指令
        if (null != oFuture) {
            oFuture.onOpen = () => {
                this.schedule(__reconnByUkey, 2, 16, 2);
            }
        }

        // 【关键修复】监听页面可见性变化，处理灭屏/切后台/恢复场景
        this._setupVisibilityListener();
    }

    /**
     * 设置页面可见性监听
     * 
     * 手机灭屏、切后台时 WebView 会暂停 JS 执行，WebSocket 可能被系统关闭。
     * 亮屏/切回前台时需要立即检测连接状态并重连。
     * 同时监听网络状态变化 (online/offline)。
     */
    private _setupVisibilityListener(): void {
        if (!cc.sys.isBrowser) {
            return;
        }

        // 移除旧的监听器
        this._removeVisibilityListener();

        // 创建事件处理函数
        this._funVisibilityHandler = () => {
            if (document.hidden) {
                // 页面隐藏 (灭屏/切后台)
                this._bPageHidden = true;
                this._nHiddenTime = Date.now();
                cc.log(`[MsgBusHelper] 页面进入后台, time = ${new Date().toLocaleTimeString()}`);
            } else {
                // 页面恢复可见
                let nHiddenDuration = this._nHiddenTime > 0 ? Date.now() - this._nHiddenTime : 0;
                cc.log(`[MsgBusHelper] 页面恢复前台, 隐藏时长 = ${nHiddenDuration}ms`);

                this._bPageHidden = false;

                // 【关键】如果隐藏时间超过一定阈值，连接很可能已被系统断开
                // 立即触发连接检查和重连，不等 5 秒的定时器
                if (nHiddenDuration > 30000) {
                    cc.warn(`[MsgBusHelper] 页面隐藏超过30秒, 立即检查连接状态`);
                    // 重置检查计时器，立即执行检查
                    this._nDisconnCheckCdTime = DISCONN_CHECK_CD_LIMIT;
                    this._nPingCdTime = PING_CD_LIMIT;

                    // 重置重连计数器，给重新连接的机会
                    MsgBus.getInstance()._nConnTryCount = 0;

                    // 如果心跳时间过期，强制销毁连接重建
                    let oMsgBus = MsgBus.getInstance();
                    let nCurrTime = Date.now();
                    if (oMsgBus._nLastPongTime > 0 &&
                        nCurrTime - oMsgBus._nLastPongTime > PING_TIMEOUT_LIMIT) {
                        cc.warn(`[MsgBusHelper] 后台期间心跳已超时, 强制重建连接`);
                        oMsgBus.destroyConnection();
                    }

                    // 立即执行断线检查
                    this.disconnCheck();
                } else if (nHiddenDuration > 5000) {
                    // 隐藏 5-30 秒，立即发一个 Ping 探测连接是否还活着
                    this._nPingCdTime = PING_CD_LIMIT;
                }
            }
        };

        document.addEventListener('visibilitychange', this._funVisibilityHandler);

        // 监听网络状态变化
        window.addEventListener('online', () => {
            cc.log("[MsgBusHelper] 网络已恢复, 立即检查连接");
            // 网络恢复后重置重连计数并立即检查
            MsgBus.getInstance()._nConnTryCount = 0;
            this._nDisconnCheckCdTime = DISCONN_CHECK_CD_LIMIT;
            
            let oMsgBus = MsgBus.getInstance();
            if (!oMsgBus.isReady()) {
                this._tryReconnect();
            }
        });

        window.addEventListener('offline', () => {
            cc.warn("[MsgBusHelper] 网络已断开");
        });
    }

    /**
     * 移除页面可见性监听
     */
    private _removeVisibilityListener(): void {
        if (null != this._funVisibilityHandler && cc.sys.isBrowser) {
            document.removeEventListener('visibilitychange', this._funVisibilityHandler);
            this._funVisibilityHandler = null;
        }
    }

    /**
     * onDestroy
     */
    onDestroy(): void {
        // 移除页面可见性监听
        this._removeVisibilityListener();

        // 清理活跃实例引用
        if (MsgBusHelper._oActiveInstance === this) {
            MsgBusHelper._oActiveInstance = null;
        }
    }

    /**
     * 确保连接就绪（供场景切换时调用）
     * 
     * 在场景开始业务逻辑前调用此方法，确保 WebSocket 连接正常。
     * 如果连接异常（半开状态等），会强制断开并重连。
     * 
     * @param nTimeoutMs 超时时间 (毫秒), 默认 15000ms
     * @returns Promise<void> 连接就绪后 resolve
     */
    ensureConnection(nTimeoutMs: number = 15000): Promise<void> {
        return new Promise((resolve) => {
            let oMsgBus = MsgBus.getInstance();
            let nCurrTime = Date.now();
            
            // 检查连接是否就绪
            if (oMsgBus.isReady()) {
                // 检查心跳是否正常
                if (oMsgBus._nLastPongTime > 0 &&
                    nCurrTime - oMsgBus._nLastPongTime < PING_TIMEOUT_LIMIT) {
                    // 连接和心跳都正常
                    resolve();
                    return;
                }
                // 心跳超时但连接状态显示正常，强制重建连接
                cc.warn("[MsgBusHelper.ensureConnection] 心跳超时, 强制重建连接");
                oMsgBus.destroyConnection();
            }
            
            // 需要重新连接
            let oFuture = oMsgBus.tryInit();
            
            if (null != oFuture) {
                oFuture.onOpen = () => {
                    this.schedule(__reconnByUkey, 2, 16, 2);
                    resolve();
                };
                
                oFuture.onError = () => {
                    cc.error("[MsgBusHelper.ensureConnection] 连接失败");
                    resolve();
                };
            } else {
                // tryInit 返回 null 表示已有连接正在建立中
                // 等待现有连接完成
                let nCheckInterval = setInterval(() => {
                    if (MsgBus.getInstance().isReady()) {
                        clearInterval(nCheckInterval);
                        resolve();
                    }
                }, 500);
                
                // 超时清理
                setTimeout(() => {
                    clearInterval(nCheckInterval);
                    resolve();
                }, nTimeoutMs);
            }
        });
    }

    /**
     * update
     *
     * @param nDeltaTime 变化时间
     */
    update(nDeltaTime: number): void {
        let nMS: number = nDeltaTime * 1000;

        // 更新 Cd 时间
        this._nDisconnCheckCdTime += nMS;
        this._nPingCdTime += nMS;

        // 执行断线检查（含心跳超时检测）
        this.disconnCheck();
        // 执行 Ping
        this.ping();

        while (MsgBus.getInstance().getMsgQLen() > 0) {
            // 获取并处理消息
            let oMsgWrapper = MsgBus.getInstance().doMsgQShift();
            __handleXResult(this, oMsgWrapper);
        }
    }

    /**
     * 断线检查（含心跳超时检测）
     */
    private disconnCheck(): void {
        if (this._nDisconnCheckCdTime < DISCONN_CHECK_CD_LIMIT ||
            1 == CachedData.getInstance().get(CachingKeyDef.DISABLE_AUTO_LOGIN)) {
            return;
        }

        // 归零 Cd 时间
        this._nDisconnCheckCdTime = 0;

        // 【关键修复】心跳超时检测 (使用 MsgBus 单例中的字段)
        let oMsgBus = MsgBus.getInstance();
        let nCurrTime = Date.now();
        if (oMsgBus._nLastPongTime > 0 &&
            nCurrTime - oMsgBus._nLastPongTime > PING_TIMEOUT_LIMIT) {
            oMsgBus._nPingTimeoutCount++;
            cc.warn(`[MsgBusHelper] Ping 响应超时, 连续超时次数 = ${oMsgBus._nPingTimeoutCount}, 阈值 = ${MAX_PING_TIMEOUT_COUNT}`);

            if (oMsgBus._nPingTimeoutCount >= MAX_PING_TIMEOUT_COUNT) {
                cc.error("[MsgBusHelper] 心跳严重超时, 强制关闭连接");
                // 强制关闭 WebSocket 连接
                oMsgBus.destroyConnection();
                // 重置心跳状态，防止重复触发
                oMsgBus._nLastPongTime = Date.now();
                oMsgBus._nPingTimeoutCount = 0;
                // 触发重连
                this._tryReconnect();
                return;
            }
        }

        if (!oMsgBus.isReady()) {
            cc.warn("[MsgBusHelper] isReady() 返回 false, 尝试重连");
            this._tryReconnect();
            return;
        }
    }

    /**
     * 尝试重连
     * 
     * 使用指数退避策略，最大重连次数 MAX_RECONN_TRY_COUNT
     */
    private _tryReconnect(): void {
        let oMsgBus = MsgBus.getInstance();
        
        if (oMsgBus.getConnTryCount() >= MAX_RECONN_TRY_COUNT) {
            cc.error(`[MsgBusHelper] 重连次数已达上限 ${MAX_RECONN_TRY_COUNT}, 提示用户`);
            __disconnAlert();
            return;
        }

        let oFuture = oMsgBus.tryInit();

        if (null != oFuture) {
            oFuture.onOpen = () => {
                this.schedule(__reconnByUkey, 2, 16, 2);
                // 重连成功后重置心跳状态 (在 tryInit 的 onopen 中已处理)
            };

            oFuture.onError = () => {
                cc.error("[MsgBusHelper] 重连失败, tryCount = " + oMsgBus.getConnTryCount());
                // 不立即重试，等待下次 disconnCheck 周期自动重试
                // disconnCheck 每 5 秒执行一次，会自动调用 _tryReconnect
            };
        }
    }

    /**
     * Ping
     */
    private ping(): void {
        if (this._nPingCdTime < PING_CD_LIMIT) {
            return;
        }

        // 归零 Cd 时间
        this._nPingCdTime = 0;

        if (!MsgBus.getInstance().isReady()) {
            return;
        }

        // 发送 Ping 命令,
        // 其目的主要在于保持服务器连接, 即实现: keep-alive
        let nPingId = ++this._pingId;
        MsgBus.getInstance().sendMsg(
            mod_commProtocol.msg.CommMsgCodeDef._PingCmd,
            mod_commProtocol.msg.PingCmd.create({
                pingId: nPingId,
            })
        );
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 断开连接提示
 *
 * @param strReason 原因
 */
function __disconnAlert(strReason: string = null): void {
    if (null == strReason) {
        strReason = "服务器连接已断开...";
    }

    AlertDialogFactory.getCreatedDialog().onOK = () => {
        // 取消自动登录并返回登录界面
        cc.director.loadScene(
            ResKeyDef.SCENE_USER_LOGIN
        );
    }

    AlertDialogFactory.getCreatedDialog()
        .putContentWordz(strReason)
        .renewDisplay();
}

/**
 * 通过 Ukey 重新连接服务器
 */
function __reconnByUkey(): void {
    let strUkey = cc.sys.localStorage.getItem(GlobalDef._strLocalStorageUkey);
    let oUkey = JSON.parse(strUkey);

    if (null == oUkey) {
        return;
    }

    if (oUkey.ukeyExpireAt <= Date.now()) {
        cc.warn(`Ukey 已经过期, userId = ${oUkey.userId}`);
        return;
    }

    cc.log("通过 Ukey 重新连接服务器...");

    MsgBus.getInstance().sendMsg(
        mod_commProtocol.msg.CommMsgCodeDef._ReconnCmd,
        mod_commProtocol.msg.ReconnCmd.create({
            userId: oUkey.userId,
            ukeyStr: oUkey.ukeyStr,
            ukeyExpireAt: oUkey.ukeyExpireAt,
        })
    );
}

/**
 * 处理消息结果
 *
 * @param SELF this 指针
 * @param oMsgWrapper 消息包装对象
 */
function __handleXResult(SELF: MsgBusHelper, oMsgWrapper: { msgClazzName: string, msgBody: any, }): void {
    if (null == SELF ||
        null == oMsgWrapper) {
        return;
    }

    if (oMsgWrapper.msgClazzName in g_oResultHandlerMap) {
        let funHandler = g_oResultHandlerMap[oMsgWrapper.msgClazzName];
        funHandler(SELF, oMsgWrapper.msgBody);
        return;
    }

    if (MsgBus.getInstance().triggerCallback(
        oMsgWrapper.msgClazzName, oMsgWrapper.msgBody
    )) {
        return;
    }

    if ("function" != typeof(MsgBus.getInstance().onMsgHandler)) {
        // 每次执行前都要进行检查,
        // 因为在处理消息的过程中有可能会将 onMsgHandler 设置为空...
        // 设置为空之后,
        // MsgBus 接到的消息会放置到 _oMsgQ 里,
        // 等到后续继续处理...
        return;
    }

    // 处理收到的消息
    MsgBus.getInstance().onMsgHandler(
        oMsgWrapper.msgClazzName, oMsgWrapper.msgBody
    );
}

/**
 * 处理错误结果
 *
 * @param SELF this 指针
 * @param oResult 结果对象
 */
function __handleErrorHintResult(
    SELF: MsgBusHelper, oResult: mod_commProtocol.msg.IErrorHintResult): void {
    if (null == SELF ||
        null == oResult) {
        return;
    }

    cc.error(JSON.stringify(oResult));

    // 【关键修复】收到服务端错误提示时，关闭 LoadingWnd
    // 服务端在房间满员、房间不存在等情况下只发送 ErrorHintResult，
    // 不发送 JoinRoomResult，导致 LoadingWnd 无法关闭
    let oLoadingWnd = LoadingWndFactory.getCreatedWnd();
    if (null != oLoadingWnd) {
        oLoadingWnd.hide();
    }

    // 场景级按错误码处理 (如四川麻将房间错误码 -30001 ~ -30003)
    if (null != _funErrorCodeHook) {
        let bConsumed = false;
        try {
            bConsumed = _funErrorCodeHook(oResult.errorCode, oResult);
        } catch (e) {
            cc.error("[MsgBusHelper] 错误码钩子执行异常:", e);
        }
        if (bConsumed) {
            return;
        }
    }

    // 显示错误提示
    let oErrorHint = ErrorHintFactory.getCreatedHint();
    if (null != oErrorHint) {
        oErrorHint
            .putErrorCode(oResult.errorCode)
            .putErrorMsg(oResult.errorMsg)
            .renewDisplay();
    } else {
        // ErrorHintFactory 未初始化的兜底处理
        cc.warn(`[MsgBusHelper] ErrorHintFactory 未初始化, 错误信息: [${oResult.errorCode}] ${oResult.errorMsg}`);
    }

    // 调用场景级错误回调 (如重新启用加入房间对话框按钮)
    if (null != _funOnErrorHint) {
        try {
            _funOnErrorHint();
        } catch (e) {
            cc.error("[MsgBusHelper] 错误回调执行异常:", e);
        }
    }
}

/**
 * 处理踢出用户结果
 *
 * @param SELF this 指针
 * @param oResult 结果对象
 */
function __handleKickOutUserResult(
    SELF: MsgBusHelper, oResult: mod_commProtocol.msg.IKickOutUserResult): void {
    if (null == SELF ||
        null == oResult) {
        return;
    }

    CachedData.getInstance().set(CachingKeyDef.DISABLE_AUTO_LOGIN, 1);
    __disconnAlert(oResult.reason);
}

/**
 * 处理 Ping 结果
 *
 * @param SELF this 指针
 * @param oResult 结果对象
 */
function __handlePingResult(
    SELF: MsgBusHelper, oResult: mod_commProtocol.msg.IPingResult): void {
    if (null == SELF ||
        null == oResult) {
        return;
    }

    // 更新 MsgBus 单例中的心跳状态
    let oMsgBus = MsgBus.getInstance();
    oMsgBus._nLastPongTime = Date.now();
    oMsgBus._nPingTimeoutCount = 0;
}

/**
 * 处理重连结果
 *
 * @param SELF this 指针
 * @param oResult 结果对象
 */
function __handleReconnResult(
    SELF: MsgBusHelper, oResult: mod_commProtocol.msg.IReconnResult): void {
    if (null == SELF ||
        null == oResult) {
        return;
    }

    // 取消调度
    SELF.unschedule(__reconnByUkey);

    // 场景切换瞬间 onMsgHandler 可能是 null，检查后再调用
    if ("function" != typeof(MsgBus.getInstance().onMsgHandler)) {
        cc.warn("[MsgBusHelper.__handleReconnResult] onMsgHandler 不是 function, ReconnectResult 被丢弃");
        return;
    }

    // 处理收到的消息 (同时兼容 ReconnResult 和 ReconnectResult 两种命名)
    MsgBus.getInstance().onMsgHandler(
        "ReconnectResult", oResult
    );
}
