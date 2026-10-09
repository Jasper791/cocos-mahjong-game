// @import
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";

/**
 * 缺门广播
 */
type QueMenBroadcast = mod_MJ_sichuan_Protocol.msg.QueMenBroadcast;

/**
 * 缺门广播处理器
 */
export default class QueMenBroadcastHandler {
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
    static handle(oBroadcast: QueMenBroadcast): void {
        const oScene = MJ_sichuan_Scene.getInstance();

        if (null == oBroadcast || 
            null == oScene) {
            return;
        }

        const oItemArray = oBroadcast.queMenItem;

        if (!Array.isArray(oItemArray)) {
            return;
        }

        for (const oItem of oItemArray) {
            if (null == oItem) {
                continue;
            }

            cc.log(`缺门广播, userId = ${oItem.userId}, queMen = ${oItem.queMen}`);
            oScene.putQueMen(oItem.userId, oItem.queMen);
        }
    }
}
