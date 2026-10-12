// @import
// 一炮多响广播处理器 ( 3108 MultiHuBroadcast )
// 目前只做日志占位, 避免消息被丢弃时报 "无法处理的结果".
// 具体的胡牌表现, 请参考 MahjongHuOrZiMoBroadcastHandler_sc 补充.

export default class MultiHuBroadcastHandler {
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

        cc.log(`一炮多响广播, body = ${JSON.stringify(oMsgBody)}`);
    }
}
