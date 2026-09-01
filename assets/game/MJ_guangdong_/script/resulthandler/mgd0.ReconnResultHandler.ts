//#region @import
import MsgBus from "../../../../comm/script/MsgBus";
import { mod_commProtocol, mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";
//#endregion

/**
 * 重连结果
 */
type IReconnResult = mod_commProtocol.msg.IReconnResult;

/**
 * 重连结果处理器
 */
export default class ReconnResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: IReconnResult): void {
        if (null == oResult) {
            return;
        }

        // 同步房间数据
        MsgBus.getInstance().sendMsg(
            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._SyncRoomDataCmd, 
            mod_MJ_guangdong_Protocol.msg.SyncRoomDataCmd.create({
            })
        );
    }
}
