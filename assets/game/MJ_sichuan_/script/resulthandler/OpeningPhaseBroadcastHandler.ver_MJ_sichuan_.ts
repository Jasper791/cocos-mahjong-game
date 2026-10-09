// @import
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";

/**
 * 开局阶段广播 ( 3111 )
 */
type OpeningPhaseBroadcast = mod_MJ_sichuan_Protocol.msg.OpeningPhaseBroadcast;

/**
 * 开局阶段广播处理器,
 * phase: 0 = 发牌, 1 = 换三张, 2 = 定缺, 3 = 打牌, 4 = 结束
 */
export default class OpeningPhaseBroadcastHandler {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 处理消息
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: OpeningPhaseBroadcast): void {
        const oScene = MJ_sichuan_Scene.getInstance();

        if (null == oBroadcast || 
            null == oScene) {
            return;
        }

        cc.log(`开局阶段广播, phase = ${oBroadcast.phase}, remainTime = ${oBroadcast.remainTime}, roundIndex = ${oBroadcast.roundIndex}`);

        if (2 == oBroadcast.phase) {
            // 定缺阶段, 显示定缺界面
            const oSelected = oBroadcast.selectedUserId || [];
            const bMeSubmitted = oSelected.indexOf(UserData.getMyData().getUserId()) >= 0;

            oScene.showDingQueHint(oBroadcast.remainTime, oBroadcast.roundIndex, bMeSubmitted);
        } else {
            // 0 发牌 / 1 换三张 / 3 打牌 / 4 结束, 都不需要定缺界面
            oScene.hideDingQueHint();
        }
    }
}
