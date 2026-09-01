/**
 * 规则关键字定义
 */
export default class RuleKeyDef {
// 支付方式、人数、局数
///////////////////////////////////////////////////////////////////////

    /** 支付方式 */
    static readonly KEY_PAYMENT_WAY = 1002;
    /** 最大玩家数量 */
    static readonly KEY_MAX_PLAYER = 1003;
    /** 最大局数 */
    static readonly KEY_MAX_ROUND = 1004;
    /** 最大圈数 */
    static readonly KEY_MAX_CIRCLE = 1005;

// 玩法相关
///////////////////////////////////////////////////////////////////////

    /** 加档 */
    static readonly KEY_PLAY_METHOD_JIA_DANG = 2001;
    /** 一炮多响 */
    static readonly KEY_PLAY_METHOD_YI_PAO_DUO_XIANG = 2002;
    /** 乱锚 */
    static readonly KEY_PLAY_METHOD_LUAN_MAO = 2003;
    /** 不荒庄 */
    static readonly KEY_PLAY_METHOD_BU_HUANG_ZHUANG = 2004;
    /** 只碰不吃 */
    static readonly KEY_PLAY_METHOD_ZHI_PENG_BU_CHI = 2005;
    /** 夹五 */
    static readonly KEY_PLAY_METHOD_JIA_WU = 2006;
    /** 不带风 */
    static readonly KEY_PLAY_METHOD_BU_DAI_FENG = 2007;
    /** 亮杠腚 */
    static readonly KEY_PLAY_METHOD_LIANG_GANG_DING = 2008;
    /** 飘分 */
    static readonly KEY_PLAY_METHOD_PIAO_FEN = 2009;
    /** 64 番封顶 */
    static readonly KEY_PLAY_METHOD_64_FAN_FENG_DING = 2010;

    // 广东麻将特有规则键值 (与服务端 MJ_guangdong_ RuleSetting.java 2021+ 一致)
    /** 鸡平胡 (广东麻将, true=鸡平胡, false=推倒胡) */
    static readonly KEY_PLAY_METHOD_JI_PING_HU = 2021;
    /** 鬼牌 (广东麻将) */
    static readonly KEY_PLAY_METHOD_GUI_PAI = 2023;
    /** 买马 (广东麻将) */
    static readonly KEY_PLAY_METHOD_MAI_MA = 2024;
    /** 抢杆胡 (广东麻将) */
    static readonly KEY_PLAY_METHOD_QIANG_GANG_HU = 2027;
    /** 杠上开花 (广东麻将) */
    static readonly KEY_PLAY_METHOD_GANG_SHANG_KAI_HUA = 2028;
    /** 海底捞月 (广东麻将) */
    static readonly KEY_PLAY_METHOD_HAI_DI_LAO_YUE = 2029;
    /** 十三幺 (广东麻将) */
    static readonly KEY_PLAY_METHOD_SHI_SAN_YAO = 2030;
    /** 七小对 (广东麻将) */
    static readonly KEY_PLAY_METHOD_QI_XIAO_DUI = 2031;
    /** 清一色 (广东麻将) */
    static readonly KEY_PLAY_METHOD_QING_YI_SE = 2032;
    /** 混一色 (广东麻将) */
    static readonly KEY_PLAY_METHOD_HUN_YI_SE = 2033;
    /** 碰碰胡 (广东麻将) */
    static readonly KEY_PLAY_METHOD_PENG_PENG_HU = 2034;
    /** 自摸加番 (广东麻将) */
    static readonly KEY_PLAY_METHOD_ZI_MO_JIA_FAN = 2026;

    // 四川麻将特有规则键值 (与服务端 MJ_sichuan_ RuleSetting.java 2031+ 一致)
    // 由 RuleSetting_sc.ts 内部定义, 不在此处重复声明

    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }
}
