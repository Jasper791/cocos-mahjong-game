// @import
import AudioMajordomo from "../../../../comm/script/AudioMajordomo";
import MahjongTableComp from "../table/MahjongTableComp_sc";
import ModConfig from "../ModConfig.ver_MJ_sichuan_";
import TextSpineAnimUtil from "../TextSpineAnimUtil_sc";
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";

/**
 * 麻将暗杠结果
 */
type MahjongAnGangResult = mod_MJ_sichuan_Protocol.msg.MahjongAnGangResult;

/**
 * 麻将暗杠结果处理器
 */
export default class MahjongAnGangResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: MahjongAnGangResult): void {
        if (null == oResult || 
            null == oResult.mahjongAnGang) {
            return;
        }

        // 获取牌桌组件
        let oTableComp = cc.find("Canvas/MahjongTableArea").getComponentInChildren(MahjongTableComp);

        if (null == oTableComp) {
            return;
        }

        // 执行暗杠
        oTableComp.doMahjongAnGang(
            UserData.getMyData().getUserId(), 
            oResult.mahjongAnGang.tX, 
            1 // 显示暗杠牌
        );

        // 播放杠牌动画
        TextSpineAnimUtil.showChiPengGangHuAnim(
            UserData.getMyData().getUserId(), 
            "Gang"
        );

        AudioMajordomo.getInstance().playVoice(
            ModConfig.GAME_RES_BUNDLE_NAME,
            `1/audio/sex_${UserData.getMyData().getSafeSex()}_/Round_Gang_`
        );
    }
}
