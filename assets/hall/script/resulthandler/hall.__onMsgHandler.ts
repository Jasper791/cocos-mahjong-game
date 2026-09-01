// @import
import HallScene from "../hall.HallScene";
import MsgBus from "../../../comm/script/MsgBus";
import { mod_hallServerProtocol } from "../msg/hall.AllMsg";
// @handler
import CreateRoomResultHandler from "./hall.CreateRoomResultHandler";
import GetJoinedRoomIdResultHandler from "./hall.GetJoinedRoomIdResultHandler";
import GetMyDetailzResultHandler from "./hall.GetMyDetailzResultHandler";
import JoinRoomResultHandler from "./hall.JoinRoomResultHandler";

// 消息处理器字典
let g_oMsgHandlerMap_hall: { [strKey: string]: any, } = null;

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
    oMap["CreateRoomResult"] = CreateRoomResultHandler;
    oMap["GetJoinedRoomIdResult"] = GetJoinedRoomIdResultHandler;
    oMap["GetMyDetailzResult"] = GetMyDetailzResultHandler;
    oMap["JoinRoomResult"] = JoinRoomResultHandler;

    // 重连结果：重连成功后重新拉取用户数据
    // 兼容 ReconnResult (protobuf 原名) 和 ReconnectResult (可能的别名)
    const oReconnHandler = {
        handle(oResult: any): void {
            cc.log("[HallScene] 收到重连结果, 重新拉取用户详情");
            MsgBus.getInstance().sendMsg(
                mod_hallServerProtocol.msg.HallServerMsgCodeDef._GetMyDetailzCmd,
                mod_hallServerProtocol.msg.GetMyDetailzCmd.create({
                })
            );
        }
    };
    oMap["ReconnResult"] = oReconnHandler;
    oMap["ReconnectResult"] = oReconnHandler;

    return oMap;
}

/**
 * 消息处理
 * 
 * @param SELF this 指针
 */
export function __onMsgHandler(SELF: HallScene): void {
    // 设置消息处理函数
    MsgBus.getInstance().onMsgHandler = (strMsgClazzName, oMsgBody) => {
        if (null == strMsgClazzName || 
            null == oMsgBody) {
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
