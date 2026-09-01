// @import
import ModConfig from "./ModConfig.ver_MJ_guangdong_";
import MahjongTileDef from "./MahjongTileDef_gd";

// @const
const PREFAB_NAME = "0/prefab/AllMahjongValImg";

/**
 * 所有麻将值,
 * 
 * 因为在发布正式版本的时候, 
 * 所有麻将牌值会被打入到一张图片合集中!
 * 这时候直接使用 Bundle 加载图片名称的方式会导致图片显示不出来...
 * 为了避免上述问题,
 * 建立了 AllMahjongVal 阈值体,
 * 在该预制体中设置了所有麻将牌花图片 ( 算是一种提前缓存 )!
 * 而当前类就是读取这个预制体中的图片...
 */
export default class AllMahjongValImg {
    /**
     * 缓存节点
     */
    private static _oCachedNode: cc.Node = null;

    /**
     * 是否正在异步加载预制体
     */
    private static _bLoadingPrefab: boolean = false;

    /**
     * 类默认构造器
     */
    private constructor() {
    }

    /**
     * 获取麻将图片
     * 
     * @param nMahjongVal 麻将值
     */
    static getSpriteFrame(nMahjongVal: number): cc.SpriteFrame {
        if (-1 == MahjongTileDef.getValidVal(nMahjongVal)) {
            return null;
        }

        // 获取子节点
        const strChildName = `MahjongVal_${nMahjongVal}_`;
        const oChildNode = cc.find(strChildName, AllMahjongValImg.getCachedNode());
        
        if (null == oChildNode) {
            cc.error(`未找到子节点, childName = ${strChildName}`);
            return;
        }

        return oChildNode.getComponent(cc.Sprite).spriteFrame;
    }

    /**
     * 预先加载预制体 (供 Scene.start() 调用, 确保首次进入场景时预制体已缓存)
     * @param funDone 加载完成后的回调 (可选)
     */
    static preload(funDone?: () => void): void {
        // 如果缓存节点已存在, 直接回调
        if (null != AllMahjongValImg._oCachedNode) {
            if (funDone) funDone();
            return;
        }
        let oBundle = ModConfig.getResBundle();
        if (null == oBundle) {
            cc.error("preload: oBundle is null (main bundle)");
            if (funDone) funDone();
            return;
        }
        // 先尝试同步 get (如果资源已被 Bundle 缓存)
        let oCachedPrefab = oBundle.get(PREFAB_NAME, cc.Prefab);
        if (null != oCachedPrefab) {
            const oNode = cc.instantiate(oCachedPrefab) as unknown as cc.Node;
            if (null != oNode) {
                AllMahjongValImg._oCachedNode = oNode;
                cc.log(`AllMahjongValImg preload: 从缓存获取成功`);
            }
            if (funDone) funDone();
            return;
        }
        // 否则异步 load (避免重复请求)
        if (AllMahjongValImg._bLoadingPrefab) {
            // 已在加载中, 把回调挂起来
            cc.warn(`AllMahjongValImg preload: 已在加载中, 回调延迟执行`);
            const prevCb: any = AllMahjongValImg["_funPreloadDone"];
            AllMahjongValImg["_funPreloadDone"] = () => {
                if (prevCb) prevCb();
                if (funDone) funDone();
            };
            return;
        }
        AllMahjongValImg._bLoadingPrefab = true;
        cc.log(`AllMahjongValImg preload: 异步加载中, path=${PREFAB_NAME}`);
        oBundle.load(PREFAB_NAME, cc.Prefab, (err: Error, oLoadedPrefab: cc.Prefab) => {
            AllMahjongValImg._bLoadingPrefab = false;
            if (err) {
                cc.error(`AllMahjongValImg preload 失败: ${err.message}`);
            } else if (null == AllMahjongValImg._oCachedNode && oLoadedPrefab) {
                const oNode = cc.instantiate(oLoadedPrefab) as cc.Node;
                if (null != oNode) {
                    AllMahjongValImg._oCachedNode = oNode;
                    cc.log(`AllMahjongValImg preload: 异步加载成功`);
                }
            }
            const cb = AllMahjongValImg["_funPreloadDone"];
            AllMahjongValImg["_funPreloadDone"] = null;
            if (cb) cb();
            if (funDone) funDone();
        });
    }

    /**
     * 获取缓存节点
     * 
     * @return Cocos 节点
     */
    private static getCachedNode(): cc.Node {
        if (null != AllMahjongValImg._oCachedNode) {
            // 如果已有缓存节点,
            // 直接返回...
            return AllMahjongValImg._oCachedNode;
        }

        // 获取 Bundle
        let oBundle = ModConfig.getResBundle();

        if (null == oBundle) {
            cc.error("oBundle is null (main bundle)");
            return null;
        }

        // 先尝试从缓存中获取 (同步路径, 已加载过资源时直接返回)
        let oCachedPrefab = oBundle.get(PREFAB_NAME, cc.Prefab);

        if (null == oCachedPrefab) {
            // 如果缓存中没有, 先异步加载一次 (标记正在加载中, 避免重复请求)
            if (!AllMahjongValImg._bLoadingPrefab) {
                AllMahjongValImg._bLoadingPrefab = true;
                cc.warn(`AllMahjongValImg 预制体未缓存, 异步加载: ${PREFAB_NAME}`);
                oBundle.load(PREFAB_NAME, cc.Prefab, (err: Error, oLoadedPrefab: cc.Prefab) => {
                    AllMahjongValImg._bLoadingPrefab = false;
                    if (err) {
                        cc.error(`AllMahjongValImg 异步加载失败: ${err.message}`);
                        return;
                    }
                    if (null == AllMahjongValImg._oCachedNode && oLoadedPrefab) {
                        const oNode = cc.instantiate(oLoadedPrefab) as cc.Node;
                        if (null != oNode) {
                            AllMahjongValImg._oCachedNode = oNode;
                            cc.log(`AllMahjongValImg 异步加载成功, 已缓存节点`);
                        }
                    }
                });
            }
            cc.error("\"所有麻将牌值\" 预制体为空");
            return null;
        }

        const oNewNode = cc.instantiate(oCachedPrefab) as unknown as cc.Node;

        if (null == oNewNode) {
            cc.error("\"创建新节点失败\" 预制体为空");
            return null;
        }

        AllMahjongValImg._oCachedNode = oNewNode;
        return AllMahjongValImg._oCachedNode;
    }
}
