// @import
import MahjongTableComp from "../table/MahjongTableComp_sc";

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
        if (null == oMsgBody || 
            !Array.isArray(oMsgBody.queMenItem)) {
            return;
        }

        // 第一次联调时留着, 确认 queMen 的取值后可以删
        cc.log("缺门广播: " + JSON.stringify(oMsgBody.queMenItem));

        const oTableNode = cc.find("Canvas/MahjongTableArea");
        const oTableComp = oTableNode ? oTableNode.getComponentInChildren(MahjongTableComp) : null;

        if (null == oTableComp) {
            return;
        }

        for (let oItem of oMsgBody.queMenItem) {
            if (null == oItem || 
                null == oItem.userId) {
                continue;
            }

            const nSuit = __toSuit(oItem.queMen);

            if (null != nSuit) {
                oTableComp._oQueMenSuitMap[oItem.userId] = nSuit;
            }
        }
    }
}

/**
 * 服务器的 queMen 值 -> MahjongTileDef.getSuit() 的花色值
 * 
 * 协议里没写 queMen 的取值含义, 这里按两种常见情况兼容:
 * 直接是 20 / 40 / 80, 或者是 1 / 2 / 3 (万 / 条 / 饼).
 * 以日志里看到的实际值为准, 不对就改这里.
 * 
 * @param nVal 服务器的缺门值
 * @return 花色值, 无法识别时返回 null
 */
function __toSuit(nVal: number): number {
    switch (nVal) {
        case 20:
        case 40:
        case 80:
            return nVal;
        case 1:
            return 20;
        case 2:
            return 40;
        case 3:
            return 80;
        default:
            return null;
    }
}
