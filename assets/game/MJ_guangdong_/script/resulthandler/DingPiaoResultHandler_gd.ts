// @import
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 定飘结果
 */
type IDingPiaoResult = any;

/**
 * 定飘结果处理器
 */
export default class DingPiaoResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: IDingPiaoResult): void {
        if (null == oResult) {
            return;
        }

        cc.log(`广东麻将: 收到定飘结果（忽略，协议未实现）, piaoX = ${oResult?.piaoX}, ok = ${oResult?.ok}`);
    }
}
