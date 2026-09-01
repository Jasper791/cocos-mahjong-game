// @import
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 定飘广播
 */
type IDingPiaoBroadcast = any;

/**
 * 定飘广播处理器
 */
export default class PrepareBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: IDingPiaoBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        if (oBroadcast?.userId == UserData.getMyData().getUserId()) {
            return;
        }
        cc.log(`广东麻将: 收到定飘广播（忽略，协议未实现）, userId = ${oBroadcast?.userId}, piaoX = ${oBroadcast?.piaoX}`);
    }
}
