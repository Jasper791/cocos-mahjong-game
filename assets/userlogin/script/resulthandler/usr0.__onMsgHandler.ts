// @import
import MsgBus from "../../../comm/script/MsgBus";
// @handler
import CheckInTicketResultHandler from "./usr0.CheckInTicketResultHandler";
import UserLoginResultHandler from "./usr0.UserLoginResultHandler";
import UserLoginScene from "../usr0.UserLoginScene";
import { mod_passportServerProtocol } from "../msg/usr0.AllMsg";

// 消息处理器字典
let g_oMsgHandlerMap_hall: { [strKey: string]: any, } = null;

// 消息类名到消息代码的映射
const g_oMsgCodeMap: { [strKey: string]: number } = {
    "GetWalletChallengeResult": mod_passportServerProtocol.msg.PassportServerMsgCodeDef._GetWalletChallengeResult,
};

/**
 * 获取消息处理器字典
 * 
 * @return 消息处理器字典
 */
function __getMsgHandlerMap(): { [strKey: string]: any, } {
    if (null != g_oMsgHandlerMap_hall) {
         return g_oMsgHandlerMap_hall;
    }

    let oMap = g_oMsgHandlerMap_hall = {};
    oMap["CheckInTicketResult"] = CheckInTicketResultHandler;
    oMap["UserLoginResult"] = UserLoginResultHandler;
    
    // ReconnResult 在登录阶段可能到达（特别是重连场景），需要在此处忽略
    // 真正的重连处理逻辑在大厅场景的消息处理器中
    oMap["ReconnResult"] = {
        handle(oResult: any): void {
            cc.log("收到 ReconnResult（登录阶段），忽略处理");
        }
    };
    oMap["ReconnectResult"] = {
        handle(oResult: any): void {
            cc.log("收到 ReconnectResult（登录阶段），忽略处理");
        }
    };

    return oMap;
}

/**
 * 消息处理
 * 
 * @param SELF this 指针
 */
export function __onMsgHandler(SELF: UserLoginScene): void {
    if (null == SELF) {
        return;
    }

    const msgBus = MsgBus.getInstance();

    // 设置消息处理函数
    msgBus.onMsgHandler = (strMsgClazzName, oMsgBody) => {
        if (null == strMsgClazzName || 
            null == oMsgBody) {
            return;
        }

        if (strMsgClazzName in g_oMsgCodeMap) {
            msgBus.triggerCallback(strMsgClazzName, oMsgBody);
            return;
        }

        // 获取消息处理器字典
        const oMsgHandlerMap = __getMsgHandlerMap();

        if (!(strMsgClazzName in oMsgHandlerMap)) {
            cc.error(`无法处理的结果, resultClazzName = ${strMsgClazzName}`);
            return;
        }

        oMsgHandlerMap[strMsgClazzName].handle(oMsgBody);
    }
}
