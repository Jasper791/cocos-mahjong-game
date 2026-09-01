// @import
import AllMahjongValImg from "../AllMahjongValImg_gd";
import ModConfig from "../ModConfig.ver_MJ_guangdong_";
import RoundSettlementWndComp from "./RoundSettlementWndComp_gd";

/**
 * 创建麻将明杠分组
 * 
 * @param SELF this 指针
 * @param nT 麻将牌数值
 * @return Cocos 节点
 */
export function __createMahjongMingGangGroup(SELF: RoundSettlementWndComp, nT: number): cc.Node {
    if (null == SELF || 
        nT <= 0) {
        return null;
    }

    // 获取 Bundle
    let oBundle = ModConfig.getResBundle();

    if (null == oBundle) {
        return null;
    }

    // 获取预制体
    let oPrefab = cc.find("Template/MahjongMingGangGroup", SELF.node);
    // 创建新节点
    let oNewNode = cc.instantiate(oPrefab);

    for (let nIndex = 0; nIndex < 4; nIndex++) {
        cc.find(`MahjongTile_${nIndex}_/Val`, oNewNode)
            .getComponent(cc.Sprite)
            .spriteFrame = AllMahjongValImg.getSpriteFrame(nT);
    }

    return oNewNode;
}
