// @import
import RuleKeyDef from "../../../bizdata/script/RuleKeyDef";
import RuleLanguage from "../../../bizdata/script/RuleLanguage";

/**
 * 规则条目
 */
type RuleItem = {
    /** 关键字 */
    key?: number,
    /** 数值 */
    val?: number,
}

/**
 * 规则设置
 */
export default class RuleSetting {
    /**
     * 内置字典
     */
    private _oInnerMap: { [nKey: number]: number } = {};

    /**
     * 类参数构造器
     * 
     * @param oRuleItemArray 规则条目数组
     */
    constructor(oRuleItemArray: Array<RuleItem>) {
        if (!Array.isArray(oRuleItemArray)) {
            return;
        }

        for (let oRuleItem of oRuleItemArray) {
            if (null != oRuleItem) {
                this._oInnerMap[oRuleItem.key] = oRuleItem.val;
            }
        }
    }

    /**
     * 获取最大玩家数量
     * 
     * @return 最大玩家数量
     */
    getMaxPlayer(): number {
        return this._oInnerMap[RuleKeyDef.KEY_MAX_PLAYER];
    }

    /**
     * 获取最大局数
     * 
     * @return 最大局数
     */
    getMaxRound(): number {
        return this._oInnerMap[RuleKeyDef.KEY_MAX_ROUND];
    }

    /**
     * 获取最大圈数
     * 
     * @return 最大圈数
     */
    getMaxCircle(): number {
        return this._oInnerMap[RuleKeyDef.KEY_MAX_CIRCLE];
    }

    /**
     * 是否鬼牌
     * 
     * @return true = 有鬼牌, false = 无鬼牌
     */
    isGuiPai(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_GUI_PAI] == 1;
    }

    /**
     * 是否买马
     * 
     * @return true = 买马, false = 不买马
     */
    isMaiMa(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_MAI_MA] == 1;
    }

    /**
     * 是否鸡平胡
     * 
     * @return true = 鸡平胡, false = 推倒胡
     */
    isJiPingHu(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_JI_PING_HU] == 1;
    }

    /**
     * 是否自摸加番
     * 
     * @return true = 自摸加番, false = 自摸不加番
     */
    isZiMoJiaFan(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_ZI_MO_JIA_FAN] == 1;
    }

    /**
     * 获取最大玩家数量和最大局数
     * 
     * @return 最大玩家数量和最大局数
     */
    getMaxPlayerAndMaxRoundDesc(): string {
        // 局数关键字
        let nKeyRoundOrCircle: number = RuleKeyDef.KEY_MAX_ROUND;

        if (this.getMaxCircle()) {
            nKeyRoundOrCircle = RuleKeyDef.KEY_MAX_CIRCLE;
        }

        return (RuleLanguage.translateByRuleMap(this._oInnerMap, [
            RuleKeyDef.KEY_MAX_PLAYER, 
            nKeyRoundOrCircle,
        ]) ?? []).join(" / ");
    }

    /**
     * 获取支付方法说明
     * 
     * @return 支付方法说明
     */
    getPaymentWayDesc(): string {
        return (RuleLanguage.translateByRuleMap(this._oInnerMap, [
            RuleKeyDef.KEY_PAYMENT_WAY,
        ]) ?? []).join("");
    }

    /**
     * 获取玩法说明文本
     * 
     * @return 玩法说明文本
     */
    getPlayMethodDesc(): string {
        return (RuleLanguage.translateByRuleMap(this._oInnerMap, [
            // 广东麻将特有玩法 (与创建房间预制体中的选项顺序保持一致)
            RuleKeyDef.KEY_PLAY_METHOD_ZHI_PENG_BU_CHI,
            RuleKeyDef.KEY_PLAY_METHOD_YI_PAO_DUO_XIANG,
            RuleKeyDef.KEY_PLAY_METHOD_64_FAN_FENG_DING,
            RuleKeyDef.KEY_PLAY_METHOD_ZI_MO_JIA_FAN,
            RuleKeyDef.KEY_PLAY_METHOD_JI_PING_HU,
            RuleKeyDef.KEY_PLAY_METHOD_MAI_MA,
            RuleKeyDef.KEY_PLAY_METHOD_HUN_YI_SE,
            RuleKeyDef.KEY_PLAY_METHOD_QING_YI_SE,
            RuleKeyDef.KEY_PLAY_METHOD_QI_XIAO_DUI,
            RuleKeyDef.KEY_PLAY_METHOD_PENG_PENG_HU,
            RuleKeyDef.KEY_PLAY_METHOD_QIANG_GANG_HU,
            RuleKeyDef.KEY_PLAY_METHOD_SHI_SAN_YAO,
            RuleKeyDef.KEY_PLAY_METHOD_GANG_SHANG_KAI_HUA,
            RuleKeyDef.KEY_PLAY_METHOD_HAI_DI_LAO_YUE,
            RuleKeyDef.KEY_PLAY_METHOD_GUI_PAI,
        ]) ?? []).join("、");
    }
}
