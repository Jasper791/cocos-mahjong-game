// @import
import MahjongTableComp from "../table/MahjongTableComp_gd";
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 重定向活动用户 Id 广播
 */
type RedirectActUserIdBroadcast = mod_MJ_guangdong_Protocol.msg.RedirectActUserIdBroadcast;

/**
 * 准备广播处理器
 */
export default class RedirectActUserIdBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: RedirectActUserIdBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        // 设置当前牌局索引
        let oScene = MJ_guangdong_Scene.getInstance();
        if (null != oScene) {
            oScene.putCurrRoundIndex(oBroadcast.currRoundIndex);
        }

        // 获取牌桌组件
        let oTableComp = cc.find("Canvas/MahjongTableArea").getComponentInChildren(MahjongTableComp);

        if (null != oTableComp) {
            // 更新手牌
            oTableComp.redirectActUserId(
                oBroadcast.userId, 
                oBroadcast.currRoundIndex,
                oBroadcast.remainCardNum, 
                oBroadcast.remainTime
            );
        }
    }
}
