﻿// @import
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";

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
     * @param oMsgBody 消息体
     */
    static handle(oMsgBody: any): void {
        if (null == oMsgBody) {
            return;
        }

        cc.log("缺门广播");
    }
}
