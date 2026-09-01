/**
 * 缓存关键字定义
 */
export default class CachingKeyDef {
    /**
     * 规则设置
     */
    static readonly RULE_ITEM_ARRAY: string = "HRYKN3wJ_RuleSetting";

    /**
     * 缓存的房间
     */
    static readonly CACHED_ROOM: string = "KsMJdcbU_CachedRoom";

    /**
     * 当前游戏类型 (gameType0_gameType1)
     */
    static readonly GAME_TYPE_X: string = "HRYKN3wJ_GameTypeX";

    /**
     * 禁止自动登录
     */
    static readonly DISABLE_AUTO_LOGIN: string = "J8fAEezI_DisableAutoLogin";

    /**
     * 刚刚退出房间的标志，用于防止 HallScene 自动加入
     */
    static readonly JUST_QUITTED_ROOM: string = "KsMJdcbU_JustQuittedRoom";

    /**
     * 私有化类默认构造器
     */
    private constructor() {
        throw new Error("该类不能实例化");
    }
}
