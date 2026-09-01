// @import
import TextSpineAnimUtil from "../TextSpineAnimUtil_gd";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 麻将麻将荒庄广播
 */
type MahjongHuangZhuangBroadcast = mod_MJ_guangdong_Protocol.msg.MahjongHuangZhuangBroadcast

/**
 * 麻将麻将荒庄广播处理器
 */
export default class MahjongHuBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: MahjongHuangZhuangBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        cc.log("麻将荒庄");

        // 播放荒庄动画
        TextSpineAnimUtil.showHuangZhuang();
    }
}
