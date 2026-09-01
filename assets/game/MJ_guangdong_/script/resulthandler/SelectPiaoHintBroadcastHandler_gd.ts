// @import
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 选飘提示广播
 */
type ISelectPiaoHintBroadcast = mod_MJ_guangdong_Protocol.msg.ISelectPiaoHintBroadcast;

/**
 * 开局广播处理器
 */
export default class SelectPiaoHintBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: ISelectPiaoHintBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        cc.log(`定飘, buPiao = ${oBroadcast.buPiao}, piao1 = ${oBroadcast.piao1}, piao2 = ${oBroadcast.piao2}, piao3 = ${oBroadcast.piao3}, piao4 = ${oBroadcast.piao4}`);

        const oScene = MJ_guangdong_Scene.getInstance();
        if (null != oScene) {
            oScene.showSelectPiaoHint().hideInvite();
        }
    }
}
