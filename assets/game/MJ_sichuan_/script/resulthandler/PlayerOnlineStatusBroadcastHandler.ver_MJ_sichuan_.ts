// @import
import MahjongTableComp from "../table/MahjongTableComp_sc";
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";

type PlayerOnlineStatusBroadcast = mod_MJ_sichuan_Protocol.msg.PlayerOnlineStatusBroadcast;

export default class PlayerOnlineStatusBroadcastHandler {
    static handle(oBroadcast: PlayerOnlineStatusBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        if (oBroadcast.userId == UserData.getMyData().getUserId()) {
            return;
        }

        cc.log(`玩家在线状态变化, userId = ${oBroadcast.userId}, offlineFlag = ${oBroadcast.offlineFlag}`);

        let oTableComp = cc.find("Canvas/MahjongTableArea").getComponentInChildren(MahjongTableComp);

        if (null == oTableComp) {
            return;
        }

        oTableComp.setPlayerOffline(oBroadcast.userId, oBroadcast.offlineFlag);
    }
}
