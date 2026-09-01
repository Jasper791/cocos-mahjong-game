// @import
import AlertDialogFactory from "../../comm/script/AlertDialogFactory";
import ConfirmDialogFactory from "../../comm/script/ConfirmDialogFactory";
import ErrorHintFactory from "../../comm/script/ErrorHintFactory";
import GlobalDef from "../../comm/script/GlobalDef";
import LoadingWndFactory from "../../comm/script/LoadingWndFactory";
import LocalBrowser from "../../comm/script/LocalBrowser";
import MsgBus from "../../comm/script/MsgBus";
import MsgRecognizer from "../../comm/script/MsgRecognizer";
import ScreenAdapter from "../../comm/script/ScreenAdapter";
import SuccezzHintFactory from "../../comm/script/SuccezzHintFactory";
import Ver from "../../comm/script/Ver";
import { __onMsgHandler } from "./resulthandler/usr0.__onMsgHandler";
import { __regUIEvent } from "./usr0.__regUIEvent";
import { mod_passportServerProtocol } from "./msg/usr0.AllMsg";
import { mod_commProtocol } from "../../comm/script/msg/comm.AllMsg";

// @const
const { ccclass } = cc._decorator;

/**
 * 用户登录场景
 */
@ccclass
export default class UserLoginScene extends cc.Component {
    /**
     * load
     */
    onLoad(): void {
        ScreenAdapter.preInit();
        ScreenAdapter.getInstance().init();
    }

    /**
     * start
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

        // 初始化消息总线
        this._initMsgBus();

        // 注册 UI 事件
        __regUIEvent(this);

        // 添加协议
        MsgRecognizer.addProtocol("passport", mod_passportServerProtocol);
        MsgRecognizer.addProtocol("comm", mod_commProtocol);

        // 消息处理
        __onMsgHandler(this);

        // 初始化全局对话框和窗口
        let oAlertDialog = cc.find("AlertDialog");
        if (null != oAlertDialog) {
            AlertDialogFactory.initByNode(oAlertDialog);
        } else {
            cc.warn("AlertDialog 节点不存在");
        }
        let oConfirmDialog = cc.find("ConfirmDialog");
        if (null != oConfirmDialog) {
            ConfirmDialogFactory.initByNode(oConfirmDialog);
        } else {
            cc.warn("ConfirmDialog 节点不存在");
        }
        let oErrorHint = cc.find("ErrorHint");
        if (null != oErrorHint) {
            ErrorHintFactory.initByNode(oErrorHint);
        } else {
            cc.warn("ErrorHint 节点不存在");
        }
        let oLoadingWnd = cc.find("LoadingWnd");
        if (null != oLoadingWnd) {
            LoadingWndFactory.initByNode(oLoadingWnd);
        } else {
            cc.warn("LoadingWnd 节点不存在");
        }
        let oSuccezzHint = cc.find("SuccezzHint");
        if (null != oSuccezzHint) {
            SuccezzHintFactory.initByNode(oSuccezzHint);
        } else {
            cc.warn("SuccezzHint 节点不存在");
        }

        // 【修复】设置版本号，添加 null 检查，避免节点不存在时崩溃导致黑屏
        let oLabelVer = cc.find("Canvas/Label_Ver_");
        if (null != oLabelVer) {
            let oLabelComp = oLabelVer.getComponent(cc.Label);
            if (null != oLabelComp) {
                oLabelComp.string = Ver._strCurr;
            } else {
                cc.warn("Label_Ver_ 的 Label 组件不存在");
            }
        } else {
            cc.warn("Canvas/Label_Ver_ 节点不存在");
        }
    }

    private _initMsgBus(): void {
        let strServerAddr: string = LocalBrowser.getParamValFromURL("serverAddr") || GlobalDef._strServerWSAddr;

        cc.log(`初始化消息总线, serverAddr = ${strServerAddr}`);

        MsgBus.getInstance()
            .putServerAddr(strServerAddr)
            .tryInit();
    }

    update(nDeltaTime: number): void {
    }

    private _handleMsg(oMsgWrapper: { msgClazzName: string, msgBody: any, }): void {
        if (!oMsgWrapper || !oMsgWrapper.msgClazzName) {
            return;
        }

        cc.log(`收到消息: ${oMsgWrapper.msgClazzName}`);

        if ("function" == typeof(MsgBus.getInstance().onMsgHandler)) {
            MsgBus.getInstance().onMsgHandler(oMsgWrapper.msgClazzName, oMsgWrapper.msgBody);
        }
    }

    // /**
    //  * update
    //  * 
    //  * @param nDeltaTime 变化时间
    //  */
    // update (nDeltaTime: number): void {
    // }

    /**
     * 保存 Ukey
     * 
     * @param nUserId 用户 Id
     * @param strUkeyStr Ukey 字符串
     * @param nUkeyExpireAt Ukey 过期时间
     */
    saveUkey(nUserId: number, strUkeyStr: string, nUkeyExpireAt: number): void {
        let oUkey = {
            userId: nUserId,
            ukeyStr: strUkeyStr,
            ukeyExpireAt: nUkeyExpireAt,
        };

        // 保存 Ukey
        cc.sys.localStorage.setItem(
            GlobalDef._strLocalStorageUkey, JSON.stringify(oUkey)
        );
    }
}
