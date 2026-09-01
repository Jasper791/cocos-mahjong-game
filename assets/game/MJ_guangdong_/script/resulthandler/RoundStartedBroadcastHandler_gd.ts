// @import
import MahjongTableComp from "../table/MahjongTableComp_gd";
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 牌局已开始广播
 */
type ReoundStartedBroadcast = mod_MJ_guangdong_Protocol.msg.RoundStartedBroadcast;

/**
 * 开局广播处理器
 */
export default class RoundStartedBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: ReoundStartedBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        cc.log(`开局, currRoundIndex = ${oBroadcast.currRoundIndex}, zhuangJiaUserId = ${oBroadcast.zhuangJiaUserId}`);

        // 获取牌桌组件
        let oTableComp = cc.find("Canvas/MahjongTableArea").getComponentInChildren(MahjongTableComp);

        if (null == oTableComp) {
            cc.error(`未找到牌桌组件`);
            return;
        }

        oTableComp.putZhuangJiaFlag(oBroadcast.zhuangJiaUserId);

        // 隐藏解散和邀请
        let oScene = MJ_guangdong_Scene.getInstance();
        if (null != oScene) {
            oScene.putCurrRoundIndex(oBroadcast.currRoundIndex)
                .hideInvite();
        }
    }
}
