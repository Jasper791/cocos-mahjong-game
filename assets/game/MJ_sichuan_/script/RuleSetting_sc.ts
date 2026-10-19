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
 * 四川麻将规则关键字定义（扩展）
 * 
 * 注意: 这里的数值必须和创建房间预制体里 RuleKeyAndValComp 的 Key 保持一致
 */
const SI_CHUAN_RULE_KEY = {
    /** 血战到底 (预制体 Key = 2001) */
    KEY_PLAY_METHOD_XUE_ZHAN_DAO_DI: 2001,
    /** 血流成河 (预制体 Key = 2002) */
    KEY_PLAY_METHOD_XUE_LIU_CHENG_HE: 2002,

    // ↓ 以下玩法暂未开放, 等预制体配好 Key 后再核对这里的数值
    /** 换三张 2003*/
    KEY_PLAY_METHOD_HUAN_SAN_ZHANG: 2003,
    /** 刮风下雨 2004 */
    KEY_PLAY_METHOD_GUA_FENG_XIA_YU: 2004,
    /** 一炮多响 2005 */
    KEY_PLAY_METHOD_YI_PAO_DUO_XIANG: 2005,
    /** 不荒庄 2006 */
    KEY_PLAY_METHOD_BU_HUANG_ZHUANG: 2006,
    /** 查花猪 2007 */
    KEY_PLAY_METHOD_CHA_HUA_ZHU: 2007,
    /** 自摸加番 2008 */
    KEY_PLAY_METHOD_ZI_MO_JIA_FAN: 2008,
    /** 扛上开花 2009 */
    KEY_PLAY_METHOD_KANG_SHANG_KAI_HUA: 2009,
    /** 16番封顶 2010 */
    KEY_PLAY_METHOD_16_FAN_FENG_DING: 2010,
    /** 64番封顶 2011 */
    KEY_PLAY_METHOD_64_FAN_FENG_DING: 2011,
    /** 飘分 2012 */
    KEY_PLAY_METHOD_PIAO_FEN: 2012,
    /** 七小对 2013 */
    KEY_PLAY_METHOD_QI_XIAO_DUI: 2013,
    /**清一色 2014 */
    KEY_PLAY_METHOD_QING_YI_SE: 2014,
    /** 大对对 2015 */
    KEY_PLAY_METHOD_DA_DUI_DUI: 2015,
    /** 金钩钓 2016 */
    KEY_PLAY_METHOD_JIN_GOU_DIAO: 2016,
};

/**
 * 四川麻将规则文案
 * 
 * 公共翻译表 (RuleLanguage) 里没有这些 key, 所以在本地翻译
 */
const SI_CHUAN_RULE_TEXT: { [nKey: number]: string } = {
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_ZHAN_DAO_DI]: "血战到底", // 2001
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_LIU_CHENG_HE]: "血流成河", // 2002
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_HUAN_SAN_ZHANG]: "换三张", // 2003
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_GUA_FENG_XIA_YU]: "刮风下雨", // 2004
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_YI_PAO_DUO_XIANG]: "一炮多响", // 2005
    [RuleKeyDef.KEY_PLAY_METHOD_BU_HUANG_ZHUANG]: "荒庄连庄", //2006 (不荒庄 =荒庄连庄)
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_CHA_HUA_ZHU]: "查花猪", // 2007
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_ZI_MO_JIA_FAN]: "自摸加番", // 2008
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_KANG_SHANG_KAI_HUA]: "杠上开花",// 2009
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_16_FAN_FENG_DING]: "16番封顶", // 2010
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_64_FAN_FENG_DING]: "64番封顶", // 2011
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_PIAO_FEN]: "飘分", // 2012
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_QI_XIAO_DUI]: "七小对", // 2013
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_QING_YI_SE]: "清一色", // 2014
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_DA_DUI_DUI]: "大对对", // 2015
    [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_JIN_GOU_DIAO]: "金钩钓", // 2016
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
        console.log("RuleSetting.constructor() oRuleItemArray = ", oRuleItemArray);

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
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_YI_PAO_DUO_XIANG] == 1;
    }

    /**
     * 是否不荒庄
     * 
     * @return true = 不荒庄, false = 荒庄
     */
    isBuHuangZhuang(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_BU_HUANG_ZHUANG] == 1;
    }

    /**
     * 是否飘分
     * 
     * @return true = 飘分, false = 不飘
     */
    isPiaoFen(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_PIAO_FEN] == 1;
    }

    /**
     * 是否64番封顶
     * 
     * @return true = 64番封顶, false = 不是
     */
    is64FanFengDing(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_64_FAN_FENG_DING] == 1;
    }
    /** 七小对 2017
     *  
     */
    isQiXiaoDui(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_QI_XIAO_DUI] == 1;
    }
    /** 清一色 2018
     */
    isQingYiSe(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_QING_YI_SE] == 1;
    }
    /** 大对对 2019
     *
     */
    isDaDuiDui(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_DA_DUI_DUI] == 1;
    }
    /**
     * 杠上开花 
     */
    isKangShangKaiHua(): boolean {
        return this._oInnerMap[SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_KANG_SHANG_KAI_HUA] == 1;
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
     * 创建房间时选了什么就展示什么:
     * 四川专属规则使用本地文案, 通用规则交给公共翻译表 RuleLanguage
     * 
     * @return 玩法说明文本
     */
    getPlayMethodDesc(): string {
        // 按展示顺序列出 [规则关键字, 是否选中]
        const oCandidateList: Array<[number, boolean]> = [
            // 玩法模式
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_ZHAN_DAO_DI, this.isXueZhanDaoDi()],  //2001 血战到底
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_XUE_LIU_CHENG_HE, this.isXueLiuChengHe()], //2002 血流成河

            // 其他玩法
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_HUAN_SAN_ZHANG, this.isHuanSanZhang()], // 2003 换三张
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_GUA_FENG_XIA_YU, this.isGuaFengXiaYu()], // 2004 刮风下雨
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_YI_PAO_DUO_XIANG, this.isYiPaoDuoXiang()], // 2005 一炮多响
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_BU_HUANG_ZHUANG, this.isBuHuangZhuang()], // 2006 不荒庄 = 荒庄连庄
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_CHA_HUA_ZHU, this.isChaHuaZhu()], // 2007 查花猪
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_JIN_GOU_DIAO, this.isJinGouDiao()], // 2016 金钩钓
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_PIAO_FEN, this.isPiaoFen()], // 2012 飘分
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_ZI_MO_JIA_FAN, this.isZiMoJiaFan()], // 2009 自摸加番
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_16_FAN_FENG_DING, this.is16FanFengDing()], // 2010 16番封顶
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_64_FAN_FENG_DING, this.is64FanFengDing()], // 2011 64番封顶
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_QI_XIAO_DUI, this.isQiXiaoDui()], // 2013 七小对
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_QING_YI_SE, this.isQingYiSe()], // 2014 清一色
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_DA_DUI_DUI, this.isDaDuiDui()], // 2015 大对对
            [SI_CHUAN_RULE_KEY.KEY_PLAY_METHOD_KANG_SHANG_KAI_HUA, this.isKangShangKaiHua()], // 2009 杠上开花
        ];

        let oTextList: Array<string> = [];

        for (let [nKey, bSelected] of oCandidateList) {
            if (!bSelected) {
                continue;
            }

            // 四川专属规则用本地文案, 其余走公共翻译表
            let strText: string = SI_CHUAN_RULE_TEXT[nKey];

            if (null == strText) {
                strText = (RuleLanguage.translateByRuleMap(this._oInnerMap, [nKey]) ?? []).join("");
            }

            if (strText) {
                oTextList.push(strText);
            }
        }

        return oTextList.join("、");
    }
}
