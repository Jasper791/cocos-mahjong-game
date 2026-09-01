// @import
import PrefabXFactory from "../../../../comm/script/PrefabXFactory";
import ModConfig from "../ModConfig.ver_MJ_guangdong_";
import PlayerInfoPaneComp from "./PlayerInfoPaneComp_gd";

// 预制体名称
const PREFAB_NAME = "0/prefab/PlayerInfoPane";

/**
 * 玩家信息工厂类
 */
export default class PlayerInfoPaneFactory {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
        throw new Error("该类不能实例化");
    }

    /**
     * 创建玩家信息节点
     * 
     * @return Cocos 节点
     */
    static create(): cc.Node {
        return PrefabXFactory.create(ModConfig.BUNDLE_NAME, PREFAB_NAME, PlayerInfoPaneComp);
    }
}
