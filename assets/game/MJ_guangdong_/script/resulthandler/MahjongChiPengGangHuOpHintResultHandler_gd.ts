﻿// @import
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 麻将吃碰杠胡操作提示结果
 */
type MahjongChiPengGangHuOpHintResult = mod_MJ_guangdong_Protocol.msg.MahjongChiPengGangHuOpHintResult;

/**
 * 麻将吃碰杠胡操作提示结果处理器
 */
export default class MahjongChiPengGangHuOpHintResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: MahjongChiPengGangHuOpHintResult): void {
        if (null == oResult) {
            return;
        }

        let oDebugStrArray = [];
        oDebugStrArray.push(`canChi = ${oResult.opHintChi}`);
        oDebugStrArray.push(`canPeng = ${oResult.opHintPeng}`);
        oDebugStrArray.push(`canGang = ${oResult.opHintGang}`);
        oDebugStrArray.push(`canHu = ${oResult.opHintHu}`);

        cc.log(`吃碰杠胡提示, ${oDebugStrArray.join(", ")}`);

        // 显示吃碰杠胡操作提示
        let oScene = MJ_guangdong_Scene.getInstance();
        if (null != oScene) {
            oScene.showChiPengGangHuOpHint(oResult);
        }
    }
}
