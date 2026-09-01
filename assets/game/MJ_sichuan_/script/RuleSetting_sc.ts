﻿// @import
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
 * 四川麻将规则关键字定义（扩展）
 */
const SI_CHUAN_RULE_KEY = {
    /** 血战到底 */
    KEY_PLAY_METHOD_XUE_ZHAN_DAO_DI: 3001,
    /** 血流成河 */
    KEY_PLAY_METHOD_XUE_LIU_CHENG_HE: 3002,
    /** 换三张 */
    KEY_PLAY_METHOD_HUAN_SAN_ZHANG: 3003,
    /** 刮风下雨 */
    KEY_PLAY_METHOD_GUA_FENG_XIA_YU: 3004,
    /** 查花猪 */
    KEY_PLAY_METHOD_CHA_HUA_ZHU: 3005,
    /** 查叫 */
    KEY_PLAY_METHOD_CHA_JIAO: 3006,
    /** 金钩钓 */
    KEY_PLAY_METHOD_JIN_GOU_DIAO: 3007,
    /** 16番封顶 */
    KEY_PLAY_METHOD_16_FAN_FENG_DING: 3008,
    /** 自摸加番 */
    KEY_PLAY_METHOD_ZI_MO_JIA_FAN: 3009,
    /** 将对 */
    KEY_PLAY_METHOD_JIANG_DUI: 3010,
};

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
     * 是否血战到底
     * 
     * @return true = 血战到底, false = 不是
     */
    isXueZhanDaoDi(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_ZHAN_DAO_DI] == 1;
    }

    /**
     * 是否血流成河
     * 
     * @return true = 血流成河, false = 不是
     */
    isXueLiuChengHe(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_LIU_CHENG_HE] == 1;
    }

    /**
     * 是否换三张
     * 
     * @return true = 换三张, false = 不换
     */
    isHuanSanZhang(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_HUAN_SAN_ZHANG] == 1;
    }

    /**
     * 是否刮风下雨
     * 
     * @return true = 刮风下雨, false = 不刮风下雨
     */
    isGuaFengXiaYu(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_GUA_FENG_XIA_YU] == 1;
    }

    /**
     * 是否查花猪
     * 
     * @return true = 查花猪, false = 不查
     */
    isChaHuaZhu(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_CHA_HUA_ZHU] == 1;
    }

    /**
     * 是否查叫
     * 
     * @return true = 查叫, false = 不查
     */
    isChaJiao(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_CHA_JIAO] == 1;
    }

    /**
     * 是否金钩钓
     * 
     * @return true = 金钩钓, false = 不是
     */
    isJinGouDiao(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_JIN_GOU_DIAO] == 1;
    }

    /**
     * 是否16番封顶
     * 
     * @return true = 16番封顶, false = 不是
     */
    is16FanFengDing(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_16_FAN_FENG_DING] == 1;
    }

    /**
     * 是否自摸加番
     * 
     * @return true = 自摸加番, false = 不加
     */
    isZiMoJiaFan(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_ZI_MO_JIA_FAN] == 1;
    }

    /**
     * 是否一炮多响
     * 
     * @return true = 一炮多响, false = 不是
     */
    isYiPaoDuoXiang(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_YI_PAO_DUO_XIANG] == 1;
    }

    /**
     * 是否不荒庄
     * 
     * @return true = 不荒庄, false = 荒庄
     */
    isBuHuangZhuang(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_BU_HUANG_ZHUANG] == 1;
    }

    /**
     * 是否飘分
     * 
     * @return true = 飘分, false = 不飘
     */
    isPiaoFen(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_PIAO_FEN] == 1;
    }

    /**
     * 是否64番封顶
     * 
     * @return true = 64番封顶, false = 不是
     */
    is64FanFengDing(): boolean {
        return this._oInnerMap[RuleKeyDef.KEY_PLAY_METHOD_64_FAN_FENG_DING] == 1;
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
        let oKeyList: Array<number> = [];

        // 玩法模式
        if (this.isXueZhanDaoDi()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_ZHAN_DAO_DI);
        }
        if (this.isXueLiuChengHe()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_LIU_CHENG_HE);
        }

        // 其他玩法
        if (this.isHuanSanZhang()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_HUAN_SAN_ZHANG);
        }
        if (this.isGuaFengXiaYu()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_GUA_FENG_XIA_YU);
        }
        if (this.isYiPaoDuoXiang()) {
            oKeyList.push(RuleKeyDef.KEY_PLAY_METHOD_YI_PAO_DUO_XIANG);
        }
        if (this.isBuHuangZhuang()) {
            oKeyList.push(RuleKeyDef.KEY_PLAY_METHOD_BU_HUANG_ZHUANG);
        }
        if (this.isChaHuaZhu()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_CHA_HUA_ZHU);
        }
        if (this.isChaJiao()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_CHA_JIAO);
        }
        if (this.isJinGouDiao()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_JIN_GOU_DIAO);
        }
        if (this.isPiaoFen()) {
            oKeyList.push(RuleKeyDef.KEY_PLAY_METHOD_PIAO_FEN);
        }
        if (this.isZiMoJiaFan()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_ZI_MO_JIA_FAN);
        }
        if (this.is16FanFengDing()) {
            oKeyList.push(SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_16_FAN_FENG_DING);
        }
        if (this.is64FanFengDing()) {
            oKeyList.push(RuleKeyDef.KEY_PLAY_METHOD_64_FAN_FENG_DING);
        }

        return (RuleLanguage.translateByRuleMap(this._oInnerMap, oKeyList) ?? []).join("、");
    }
}
