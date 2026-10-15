// @import
import AlertDialogFactory from "../../comm/script/AlertDialogFactory";
import AppSetting from "../../bizdata/script/AppSetting";
import AudioMajordomo from "../../comm/script/AudioMajordomo";
import ErrorHintFactory from "../../comm/script/ErrorHintFactory";
import GlobalDef from "../../comm/script/GlobalDef";
import HeadImgLoader from "../../comm/script/HeadImgLoader";
import LoadingWndFactory from "../../comm/script/LoadingWndFactory";
import LocalBrowser from "../../comm/script/LocalBrowser";
// TODO: 按项目实际目录调整 LoadingManager 的路径
import { LoadingManager } from "../../resources/components/scripts/Loading/LoadingManager";
import ModConfig from "./hall.ModConfig";
import MsgBus from "../../comm/script/MsgBus";
import MsgBusHelper from "../../comm/script/MsgBusHelper";
import MsgRecognizer from "../../comm/script/MsgRecognizer";
import ScreenAdapter from "../../comm/script/ScreenAdapter";
import UserData from "../../bizdata/script/UserData";
import Ver from "../../comm/script/Ver";
import { Web3WalletManager } from "../../comm/script/Web3WalletManager";
import { __onMsgHandler } from "./resulthandler/hall.__onMsgHandler";
import { __regUIEvent } from "./hall.__regUIEvent";
import { mod_hallServerProtocol } from "./msg/hall.AllMsg";

// @const
const { ccclass } = cc._decorator;
const BG_MUSIC = "res/1/audio/BGMusic_Hall_";

/** 登录场景名 (TODO: 改成项目中实际的登录场景名) */
const LOGIN_SCENE_NAME = "Login";

/** 等待 GetMyDetailzRes 返回的超时时间(秒), 超时视为登录失效 */
const FETCH_USER_DATA_TIMEOUT_SEC = 15;

/** 未登录状态下各节点的展示文本 */
const LOGGED_OUT_TEXT = {
    userName: "未登录",
    userId: "ID：--",
    address: "请重新登录",
    roomCard: "--",
};

/** 节点路径 */
const NODE_PATH = {
    userName: "Canvas/TopPanel/UserRelativeArea/UserName",
    userId: "Canvas/TopPanel/UserRelativeArea/UserId",
    address: "Canvas/TopPanel/UserRelativeArea/address",
    portrait: "Canvas/TopPanel/UserRelativeArea/HeadImg/Portrait",
    roomCardNum: "Canvas/TopPanel/RoomCardArea/CurrRoomCard/Num",
};

/**
 * 大厅场景
 */
@ccclass
export default class HallScene extends cc.Component {
    /**
     * 当前实例引用, 供 Handler 直接访问
     */
    private static _oInstance: HallScene = null;

    /**
     * 是否正在发送 JoinRoomCmd, 防止多处同时发送
     */
    private static _bJoinRoomCmdSending: boolean = false;

    /**
     * 是否已处于"登录失效"状态, 避免重复弹窗
     */
    private _bLoginLost: boolean = false;

    /**
     * 获取当前实例
     */
    static getInstance(): HallScene {
        return HallScene._oInstance;
    }

    /**
     * 获取是否正在发送加入房间指令
     */
    static isJoinRoomCmdSending(): boolean {
        return HallScene._bJoinRoomCmdSending;
    }

    /**
     * 设置正在发送加入房间指令标志
     */
    static setJoinRoomCmdSending(bVal: boolean): void {
        HallScene._bJoinRoomCmdSending = bVal;
    }

    /**
     * load
     */
    onLoad(): void {
        HallScene._oInstance = this;
        ScreenAdapter.preInit();
        ScreenAdapter.getInstance().init();

        // 【关键】加载 HallScene 后停止尺寸检测
        // 确保所有登录方式（钱包/游客/手机号）进入大厅后都不再进行尺寸调整
        ScreenAdapter.stopSizeMonitor();
    }

    /**
     * start - 与历史版本一致的简洁初始化
     */
    start(): void {
        if (!CC_DEBUG) {
            cc.log = (oMsg: any): void => {
                console.log(oMsg);
            }

            cc.error = (oError: any): void => {
                console.error(oError);
            }

            cc.warn = (oMsg: any): void => {
                console.warn(oMsg);
            }

            cc.log("重新定义 log()、error()、warn() 函数");
        }

        // 【修复】初始化全局 UI 组件工厂
        // 确保 ErrorHintFactory 和 LoadingWndFactory 在大厅场景中可用
        // 如果已经初始化，则 initByNode 不会覆盖，保持原有节点引用
        const oErrorHintNode = cc.find("ErrorHint");
        if (oErrorHintNode && !ErrorHintFactory.getCreatedHint()) {
            ErrorHintFactory.initByNode(oErrorHintNode);
        }

        const oLoadingWndNode = cc.find("LoadingWnd");
        if (oLoadingWndNode && !LoadingWndFactory.getCreatedWnd()) {
            LoadingWndFactory.initByNode(oLoadingWndNode);
        }

        const oAlertDialogNode = cc.find("AlertDialog");
        if (oAlertDialogNode && !AlertDialogFactory.getCreatedDialog()) {
            AlertDialogFactory.initByNode(oAlertDialogNode);
        }

        // 进入大厅过渡: 连接服务器 + 拉取用户数据期间显示 loading,
        // 收到有效用户数据 / 登录失效时隐藏
        // LoadingManager.show("正在进入大厅...");

        // 【修复】先清掉预制体里的占位内容(用户名/ID/房卡/头像),
        // 拿到 GetMyDetailzRes 后由 renewDisplay() 覆盖.
        // 这样无论后续连接超时、钱包重连失败还是消息丢失, 用户看到的都是"未登录"
        this.renewDisplayAsLoggedOut();

        // 注册 UI 事件
        __regUIEvent(this);

        // 添加大厅协议
        MsgRecognizer.addProtocol("hall", mod_hallServerProtocol);

        // 消息处理
        __onMsgHandler(this);

        // 【关键修复】确保 WebSocket 连接就绪后再发送 GetMyDetailzCmd
        // 场景切换时 WebSocket 可能正在重连，直接发送会导致消息丢失
        // 如果已连接则直接发送，否则等待连接就绪
        const oMsgBus = MsgBus.getInstance();
        if (oMsgBus.isReady()) {
            this.__fetchPlayerDataWithWalletCheck();
        } else {
            cc.log("[HallScene] WebSocket 未就绪，等待连接后再发送 GetMyDetailzCmd");
            const oHelper = MsgBusHelper.getActiveInstance();
            if (oHelper) {
                oHelper.ensureConnection(15000).then(() => {
                    // 【关键】ensureConnection 总是 resolve，需再次检查连接状态
                    if (MsgBus.getInstance().isReady()) {
                        this.__fetchPlayerDataWithWalletCheck();
                    } else {
                        cc.error("[HallScene] ensureConnection 完成但 WebSocket 仍未就绪");
                        this.notifyLoginLost("无法连接服务器，请重新登录");
                    }
                }).catch((err: any) => {
                    cc.error("[HallScene] ensureConnection 异常:", err);
                    this.notifyLoginLost("无法连接服务器，请重新登录");
                });
            } else {
                // 兜底：直接 tryInit 并等待
                oMsgBus.tryInit();
                oMsgBus.waitForReady(15000).then(() => {
                    if (MsgBus.getInstance().isReady()) {
                        this.__fetchPlayerDataWithWalletCheck();
                    } else {
                        cc.error("[HallScene] waitForReady 完成但 WebSocket 仍未就绪");
                        this.notifyLoginLost("无法连接服务器，请重新登录");
                    }
                }).catch((err: any) => {
                    cc.error("[HallScene] waitForReady 异常:", err);
                    this.notifyLoginLost("无法连接服务器，请重新登录");
                });
            }
        }

        // 播放背景音乐
        AudioMajordomo.getInstance().playBGMusic(
            ModConfig.BUNDLE_NAME, 
            BG_MUSIC, 
            AppSetting.getInstance()._bEnableBGMusic
        );

        // 播放音效
        AudioMajordomo.getInstance().putEnableSound(AppSetting.getInstance()._bEnableSound);
        AudioMajordomo.getInstance().putEnableVoice(AppSetting.getInstance()._bEnableVoice);

        // 【修复】设置版本号，添加 null 检查
        let oLabelVer = cc.find("Canvas/Label_Ver_");
        if (null != oLabelVer) {
            let oLabelComp = oLabelVer.getComponent(cc.Label);
            if (null != oLabelComp) {
                oLabelComp.string = Ver._strCurr;
            }
        }

        cc.log("[HallScene] start() 完成");
    }

    /**
     * 刷新显示
     */
    renewDisplay(): void {
        let oMyData = UserData.getMyData();
        if (null == oMyData || this._bLoginLost) {
            cc.warn("[HallScene.renewDisplay] 用户数据为空或登录已失效, 显示未登录状态");
            this.renewDisplayAsLoggedOut();
            return;
        }

        // 已拿到有效用户数据, 取消登录超时检测
        this.unschedule(this.__onFetchUserDataTimeout);
        LoadingManager.hide();

        cc.log(`[HallScene.renewDisplay] 用户数据: userId=${oMyData.getUserId()}, userName=${oMyData.getUserName()}, roomCard=${oMyData.getRoomCard()}`);

        const oUserNameLabel = cc.find(NODE_PATH.userName);
        if (oUserNameLabel) {
            let oComp = oUserNameLabel.getComponent(cc.Label);
            if (null != oComp) {
                oComp.string = oMyData.getUserName();
            }
        } else {
            cc.warn("[HallScene.renewDisplay] 未找到 UserName 节点");
        }

        const oUserIdLabel = cc.find(NODE_PATH.userId);
        if (oUserIdLabel) {
            let oComp = oUserIdLabel.getComponent(cc.Label);
            if (null != oComp) {
                oComp.string = "ID：" + oMyData.getUserId();
            }
        } else {
            cc.warn("[HallScene.renewDisplay] 未找到 UserId 节点");
        }

        const oRoomCardNum = cc.find(NODE_PATH.roomCardNum);
        if (oRoomCardNum) {
            let oComp = oRoomCardNum.getComponent(cc.Label);
            if (null != oComp) {
                let nRoomCard = oMyData.getRoomCard();
                oComp.string = nRoomCard.toString();
                cc.log(`[HallScene.renewDisplay] 房卡数量已更新为: ${nRoomCard}`);
            } else {
                cc.warn("[HallScene.renewDisplay] CurrRoomCard/Num 节点没有 Label 组件");
            }
        } else {
            cc.warn("[HallScene.renewDisplay] 未找到 CurrRoomCard/Num 节点, 尝试查找...");
            // 兜底查找
            let oTestNode = cc.find("Canvas/TopPanel/RoomCardArea");
            if (oTestNode) {
                cc.log("[HallScene.renewDisplay] RoomCardArea 节点存在, 子节点:", oTestNode.children.map(c => c.name));
            }
        }

        // 加载头像并显示
        const oPortraitNode = cc.find(NODE_PATH.portrait);
        if (oPortraitNode) {
            HeadImgLoader.loadAndShow(
                oPortraitNode,
                oMyData.getHeadImg()
            );
        }

        // 显示钱包地址（前6位 + **** + 后6位）
        const oAddressLabel = cc.find(NODE_PATH.address);
        if (oAddressLabel) {
            let oComp = oAddressLabel.getComponent(cc.Label);
            if (null != oComp) {
                const strWalletAddress = Web3WalletManager.getInstance().getWalletAddress() || "";
                // 格式化：长度 >= 12 时显示 前6位****后6位，否则原样显示
                let strDisplay = strWalletAddress;
                if (strWalletAddress.length >= 12) {
                    strDisplay = strWalletAddress.substring(0, 6) + "****" + strWalletAddress.substring(strWalletAddress.length - 6);
                }
                oComp.string = strDisplay;
                cc.log(`[HallScene.renewDisplay] 钱包地址已更新: ${strDisplay || "空"}`);
            }
        } else {
            cc.warn("[HallScene.renewDisplay] 未找到 address 节点");
        }
    }

    /**
     * 展示"未登录"状态: 清掉用户名/ID/钱包地址/房卡/头像
     */
    renewDisplayAsLoggedOut(): void {
        const setLabel = (strPath: string, strText: string): void => {
            const oNode = cc.find(strPath);
            const oComp = oNode ? oNode.getComponent(cc.Label) : null;
            if (null != oComp) {
                oComp.string = strText;
            }
        };

        setLabel(NODE_PATH.userName, LOGGED_OUT_TEXT.userName);
        setLabel(NODE_PATH.userId, LOGGED_OUT_TEXT.userId);
        setLabel(NODE_PATH.address, LOGGED_OUT_TEXT.address);
        setLabel(NODE_PATH.roomCardNum, LOGGED_OUT_TEXT.roomCard);

        // 头像恢复默认 (如需默认头像, 在这里加载项目里的默认头像资源)
        const oPortraitNode = cc.find(NODE_PATH.portrait);
        if (oPortraitNode) {
            const oSprite = oPortraitNode.getComponent(cc.Sprite);
            if (null != oSprite) {
                oSprite.spriteFrame = null;
            }
        }
    }

    /**
     * 登录状态丢失(断连 / 获取用户数据失败 / ukey 失效)的统一入口.
     * 运行期断连时, 请在 MsgBus 的 close/error 回调(或重连多次失败后)调用:
     *   HallScene.getInstance()?.notifyLoginLost("连接已断开，请重新登录");
     */
    notifyLoginLost(strReason: string = "连接已断开，请重新登录"): void {
        if (this._bLoginLost) {
            return;
        }

        this._bLoginLost = true;
        this.unschedule(this.__onFetchUserDataTimeout);
        LoadingManager.hide();
        cc.warn(`[HallScene] 登录状态丢失: ${strReason}`);

        // 1. 标识未登录
        this.renewDisplayAsLoggedOut();

        // 2. 提示重新登录
        this.__showReLoginDialog(strReason);
    }

    /**
     * 清理 Ukey
     */
    clearUkey(): void {
        cc.sys.localStorage.removeItem(GlobalDef._strLocalStorageUkey);
    }

    /**
     * 弹出"重新登录"提示, 点击确定后回到登录场景.
     * 
     * TODO: 我没有看到 AlertDialogFactory 的显示接口, 这里按常见签名
     * show(strMsg, fnOnConfirm) 做了兼容调用; 若签名不同请在此处调整.
     * 兜底: 弹窗不可用时直接回登录场景, 保证用户不会停留在假登录界面.
     */
    private __showReLoginDialog(strMsg: string): void {
        const oFactory: any = AlertDialogFactory;
        try {
            if (AlertDialogFactory.getCreatedDialog() && typeof oFactory.show === "function") {
                oFactory.show(strMsg, () => this.__goBackToLogin());
                return;
            }
        } catch (err) {
            cc.error("[HallScene] 弹出重新登录提示失败:", err);
        }

        cc.warn("[HallScene] 弹窗不可用, 直接返回登录场景");
        this.__goBackToLogin();
    }

    /**
     * 返回登录场景
     */
    private __goBackToLogin(): void {
        // 清掉失效 ukey, 避免登录页拿失效凭证自动登录陷入循环
        // (若需要保留自动登录, 请删除这一行)
        this.clearUkey();

        const oMsgBus: any = MsgBus.getInstance();
        if (oMsgBus && typeof oMsgBus.close === "function") {
            oMsgBus.close();
        }

        LoadingManager.show("正在返回登录...");
        cc.director.loadScene(LOGIN_SCENE_NAME, () => {
            LoadingManager.hide();
        });
    }

    /**
     * 获取玩家数据（带钱包地址检查）
     * 如果钱包地址为空，会尝试重新连接钱包
     */
    private __fetchPlayerDataWithWalletCheck(): void {
        let walletAddress = Web3WalletManager.getInstance().getWalletAddress();
        cc.log("[HallScene] __fetchPlayerDataWithWalletCheck, 当前钱包地址:", walletAddress || "空");

        if (walletAddress && walletAddress.length > 0) {
            // 有钱包地址，直接发送
            this.__sendGetMyDetailzCmd();
            return;
        }

        // 钱包地址为空，尝试异步重新连接钱包
        cc.warn("[HallScene] 钱包地址为空，尝试重新连接钱包");
        Web3WalletManager.getInstance().connectWallet()
            .then((newAddress: string) => {
                cc.log("[HallScene] 钱包重连成功, 地址:", newAddress);
                // 连接成功后发送请求
                this.__sendGetMyDetailzCmd();
            })
            .catch((err: any) => {
                cc.error("[HallScene] 钱包连接失败:", err);
                // 钱包连接失败仍然发送请求（不带钱包地址），让服务端返回默认数据
                // 若服务端也没返回数据, 超时检测会提示重新登录
                cc.warn("[HallScene] 使用空钱包地址发送请求");
                this.__sendGetMyDetailzCmd();
            });
    }

    /**
     * 发送获取用户详情命令
     */
    private __sendGetMyDetailzCmd(): void {
        const walletAddress = Web3WalletManager.getInstance().getWalletAddress();
        cc.log("[HallScene] 发送 GetMyDetailzCmd, walletAddress =", walletAddress || "null");

        const cmdObj = mod_hallServerProtocol.msg.GetMyDetailzCmd.create({});
        if (walletAddress && walletAddress.length > 0) {
            cmdObj.walletAddress = walletAddress;
        }

        MsgBus.getInstance().sendMsg(
            mod_hallServerProtocol.msg.HallServerMsgCodeDef._GetMyDetailzCmd,
            cmdObj
        );

        // 启动超时检测: 一段时间内没收到用户数据, 视为登录失效
        this.unschedule(this.__onFetchUserDataTimeout);
        this.scheduleOnce(this.__onFetchUserDataTimeout, FETCH_USER_DATA_TIMEOUT_SEC);
    }

    /**
     * 获取用户数据超时回调
     */
    private __onFetchUserDataTimeout(): void {
        if (null == UserData.getMyData()) {
            this.notifyLoginLost("获取用户信息失败，请重新登录");
        }
    }

    /**
     * onDestroy
     */
    onDestroy(): void {
        this.unschedule(this.__onFetchUserDataTimeout);

        if (HallScene._oInstance === this) {
            HallScene._oInstance = null;
        }
    }

    /**
     * 尝试 App 内部行为
     */
    tryAppInteralAction(): void {
        // 参数键值字典
        let oParamKVMap: { [strKey: string]: string, } = null;

        if (cc.sys.isBrowser) {
            oParamKVMap = LocalBrowser.getParamKVMap();
        }

        if (null == oParamKVMap) {
            return;
        }

        // 执行某个行为
        __doAppInternalAction(this, oParamKVMap);
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 执行某个行为
 * 
 * @param SELF this 指针
 * @param oParamKVMap App 内部行为
 */
function __doAppInternalAction(SELF: HallScene, oParamKVMap: { [strKey: string]: string, }): boolean {
    if (null == SELF || 
        null == oParamKVMap) {
        return;
    }

    if ("jr" in oParamKVMap) {
        if (HallScene.isJoinRoomCmdSending()) {
            cc.log("JoinRoomCmd 正在发送中, 跳过 URL 自动加入");
            return;
        }

        // jr == (j)oin (r)oom 的缩写,
        // 也就是加入指定房间的意思...
        // 
        // 获取房间 Id
        let strRoomId = oParamKVMap["jr"];

        if (null == strRoomId) {
            cc.log("房间 Id 为空");
            return;
        }

        // XXX 注意: 为了缩短分享链接, 
        // 降低分享二维码密度,
        // 在分享房间号时, 采用的是 36 进制...
        let nRoomId = Number.parseInt(strRoomId, 36);

        HallScene.setJoinRoomCmdSending(true);

        // 加入房间
        MsgBus.getInstance().sendMsg(
            mod_hallServerProtocol.msg.HallServerMsgCodeDef._JoinRoomCmd,
            mod_hallServerProtocol.msg.JoinRoomCmd.create({
                roomId: nRoomId,
            })
        );

        cc.log(`进入房间, roomId = ${nRoomId}`);
    }
}