// @import
import MahjongTableComp from "../table/MahjongTableComp_sc";
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";

/**
 * 牌局已开始广播
 */
type ReoundStartedBroadcast = mod_MJ_sichuan_Protocol.msg.RoundStartedBroadcast;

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
        let oScene = MJ_sichuan_Scene.getInstance();
        if (null != oScene) {
            oScene.putCurrRoundIndex(oBroadcast.currRoundIndex)
                .hideInvite();

            // 新一局开始, 清掉上一局的缺门数据和头像上的缺门标记
            // XXX 注意: 这里不要隐藏定缺界面, 定缺界面完全由 3111 ( OpeningPhaseBroadcast ) 的 phase 驱动
            oScene.clearQueMen();
        }
    }
}
