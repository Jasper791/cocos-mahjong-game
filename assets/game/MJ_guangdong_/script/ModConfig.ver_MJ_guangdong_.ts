/**
 * 模块配置
 */
export default class ModConfig {
    /**
     * Bundle 名称 (用于加载场景)
     */
    static readonly BUNDLE_NAME: string = "MJ_guangdong_";

    /**
     * 游戏资源 Bundle 名称 (存放预制体、图片、音频等)
     */
    static readonly GAME_RES_BUNDLE_NAME: string = "game_res";

    /**
     * 获取资源所在的 Bundle (game_res)
     * 因为资源已统一移至 assets/game/res/, 配置为 game_res Bundle
     */
    static getResBundle(): cc.AssetManager.Bundle {
        // 先尝试获取 game_res Bundle
        const oBundle = cc.assetManager.getBundle(ModConfig.GAME_RES_BUNDLE_NAME);
        if (null != oBundle) {
            return oBundle;
        }
        // fallback 到主包 (兼容模式)
        return cc.assetManager.main;
    }

    /**
     * 私有化类默认构造器
     */
    private constructor() {
        throw new Error("该类不能实例化");
    }
}
