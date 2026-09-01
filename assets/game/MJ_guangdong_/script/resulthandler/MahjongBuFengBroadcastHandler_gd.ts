// @import
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 麻将补风广播
 */
type MahjongBuFengBroadcast = any;

/**
 * 麻将补风广播处理器
 */
export default class MahjongBuFengBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: MahjongBuFengBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        cc.log(`广东麻将: 收到补风广播（忽略，威海麻将特色）, userId = ${oBroadcast?.userId}`);
    }
}
