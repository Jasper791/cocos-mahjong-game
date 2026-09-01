// @import
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 测量地理距离指令
 */
type IMeasureGeoDistanceResult = any;

/**
 * 测量地理距离指令处理器
 */
export default class MeasureGeoDistanceResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: IMeasureGeoDistanceResult): void {
        if (null == oResult) {
            return;
        }

        cc.log(`广东麻将: 收到地理距离测量结果（忽略，威海麻将特色）`);
    }
}
