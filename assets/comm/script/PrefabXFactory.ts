// @import
import Async from "./Async";
import GlobalDef from "./GlobalDef";

// @const
const DIR_SCRIPT = "script";
const PROMISE___ES_MODULE = "__esModule";
const PROMISE_DEFAULT = "default";
const FUNC_CREATE_ASYNC = "createAsync";

/**
 * 预制体 X 工厂类
 */
export default class PrefabXFactory {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 将节点按设计分辨率等比缩放到适配屏幕尺寸, 并居中显示
     *
     * 根据当前可视区域宽高与设计分辨率的比值,
     * 取较小值进行等比缩放, 确保预制体完整显示在屏幕内
     *
     * @param oNode 要适配的节点
     * @param nDesignWidth 设计宽度, 默认 1920
     * @param nDesignHeight 设计高度, 默认 1080
     */
    static fitToScreen(oNode: cc.Node, nDesignWidth?: number, nDesignHeight?: number): void {
        if (null == oNode) {
            return;
        }

        const nW = (null != nDesignWidth) ? nDesignWidth : GlobalDef._nStandardScreenWidth;
        const nH = (null != nDesignHeight) ? nDesignHeight : GlobalDef._nStandardScreenHeight;

        let oVisibleSize = cc.view.getVisibleSize();
        let nScaleX = oVisibleSize.width / nW;
        let nScaleY = oVisibleSize.height / nH;

        // 取较小的缩放比例, 确保完整显示
        let nScale = Math.min(nScaleX, nScaleY);

        if (nScale > 0) {
            oNode.scale = nScale;
            oNode.setPosition(0, 0, 0);
        }
    }

    /**
     * 创建预制体, 
     * 
     * XXX 注意: 如果使用该函数创建预制体, 那么必须要保证相关的 Bundle 已经被加载过...
     * 0 级资源 ( 存放于 res/0 目录下的所有文件 ) 必然会被提前加载,
     * 而 1 级资源就必须使用 createAsync 来加载!
     * 
     * @param strBundleName Bundle 名称 (传 "main" 或主包时会自动使用 cc.assetManager.main)
     * @param strPrefabPath 预制体路径
     * @param oType 要绑定的组件类型, 也就是会调用 addComponent(...) 添加组件
     * @return Cocos 节点对象
     * @see createAsync
     */
    static create(strBundleName: string, strPrefabPath: string, oType: new() => cc.Component): cc.Node {
        if (null == strBundleName || 
            null == strPrefabPath) {
            return null;
        }

        // 获取 Bundle (支持主包)
        let oBundle = PrefabXFactory.__getBundle(strBundleName);

        if (null == oBundle) {
            cc.error(`Bundle is null, bundleName = ${strBundleName}`);
            return null;
        }

        // 获取已经缓存的预制体
        const oCachedPrefab = oBundle.get(strPrefabPath) as cc.Prefab;
        
        if (null == oCachedPrefab) {
            cc.log(`预制体为空, prefabPath = ${strPrefabPath}`);
            return null;
        }

        let oNewNode = cc.instantiate(oCachedPrefab);

        if (!oNewNode) {
            cc.error(`创建新节点失败, prefabPath = ${strPrefabPath}`);
            return null;
        }

        if (null != oType) {
            // 添加组件
            oNewNode.addComponent(oType);
        }

        return oNewNode;
    }

    /**
     * ( 异步方式 ) 创建预制体
     * 
     * @param strBundleName Bundle 名称
     * @param strPrefabPath 预制体路径
     * @param oType 要绑定的组件类型, 也就是会调用 addComponent(...) 添加组件; 传 null 则不添加 ( 适用于预制体上已绑定组件的场景 )
     * @param funCallback 回调函数
     * @param bFitScreen 是否适配屏幕大小 ( 等比缩放 + 居中 ), 默认 false
     */
    static createAsync(strBundleName: string, strPrefabPath: string, oType: (new() => cc.Component) | null, funCallback: (oNewDialog: cc.Node) => void, bFitScreen?: boolean): void {
        // 确保回调函数不为空
        const funCbFinally = funCallback || function() {
        };

        if (null == strBundleName || 
            null == strPrefabPath) {
            funCbFinally(null);
            return;
        }

        let oThatBundle = PrefabXFactory.__getBundle(strBundleName);

        Async.serial(
            // step000: 先加载 Bundle (主包无需加载)
            (funYesContinue) => {
                if (null != oThatBundle) {
                    funYesContinue();
                    return;
                }

                cc.assetManager.loadBundle(strBundleName, (oError: Error, oLoadedBundle: cc.AssetManager.Bundle) => {
                    if (null != oError) {
                        cc.error(oError);
                        funCbFinally(null);
                        return;
                    }

                    if (null == oLoadedBundle) {
                        cc.error(`Bundle is null, bundleName = ${strBundleName}`);
                        funCbFinally(null);
                        return;
                    }

                    oThatBundle = oLoadedBundle;
                    funYesContinue();
                });
            },

            // stepFinally: 加载预制体
            () => {
                // 获取缓存预制体
                let oCachedPrefab = oThatBundle.get(strPrefabPath) as cc.Prefab;

                if (null != oCachedPrefab) {
                    // 创建新节点
                    let oNewNode = cc.instantiate(oCachedPrefab);
                    if (null != oType) {
                        oNewNode.addComponent(oType);
                    }
                    if (bFitScreen) {
                        PrefabXFactory.fitToScreen(oNewNode);
                    }
                    funCbFinally(oNewNode);
                    return;
                }

                // 加载预制体
                oThatBundle.load(strPrefabPath, cc.Prefab, (oError: Error, oLoadedPrefab: cc.Prefab) => {
                    if (null != oError) {
                        cc.log(oError);
                        funCbFinally(null);
                        return;
                    }

                    if (null == oLoadedPrefab) {
                        cc.log(`加载预制体为空, prefabPath = ${strPrefabPath}`);
                        funCbFinally(null);
                        return;
                    }

                    // 创建新节点
                    let oNewNode = cc.instantiate(oLoadedPrefab);

                    if (null == oNewNode) {
                        cc.error(`创建新节点失败, prefabPath = ${strPrefabPath}`);
                        funCbFinally(null);
                        return;
                    }

                    // 添加代码组件
                    if (null != oType) {
                        oNewNode.addComponent(oType);
                    }
                    if (bFitScreen) {
                        PrefabXFactory.fitToScreen(oNewNode);
                    }
                    funCbFinally(oNewNode);
                });
            },
        );
    }

    /**
     * ( 异步方式 ) 使用具体工厂创建预制体
     * 
     * @param strBundleName Bundle 名称
     * @param strFactoryClazz 工厂类
     * @param funCallback 回调函数
     * @param bFitScreen 是否适配屏幕大小 ( 等比缩放 + 居中 ), 默认 false
     */
    static useSpecifyFactoryCreate(strBundleName: string, strFactoryClazz: string, funCallback: (oNewDialog: cc.Node) => void, bFitScreen?: boolean): void {
        // 确保回调函数不为空
        const funCbFinally = funCallback || function() {
        };

        const funCbWrapped = (oNewNode: cc.Node) => {
            if (bFitScreen && oNewNode) {
                PrefabXFactory.fitToScreen(oNewNode);
            }
            funCbFinally(oNewNode);
        };

        if (null == strBundleName || 
            null == strFactoryClazz) {
            funCbFinally(null);
            return;
        }

        let oThatBundle = PrefabXFactory.__getBundle(strBundleName);

        Async.serial(
            // step000: 先加载 Bundle (主包无需加载)
            (funYesContinue) => {
                if (null != oThatBundle) {
                    funYesContinue();
                    return;
                }

                cc.assetManager.loadBundle(strBundleName, (oError: Error, oLoadedBundle: cc.AssetManager.Bundle) => {
                    if (null != oError) {
                        cc.error(oError);
                        funCbFinally(null);
                        return;
                    }

                    if (null == oLoadedBundle) {
                        cc.error(`Bundle is null, bundleName = ${strBundleName}`);
                        funCbFinally(null);
                        return;
                    }

                    oThatBundle = oLoadedBundle;
                    funYesContinue();
                });
            },

            // step010: 加载 script 目录所有脚本 (仅适用于非 game_res Bundle)
            (funYesContinue) => {
                if (null == oThatBundle) {
                    cc.error(`Bundle 为空, bundleName = ${strBundleName}`);
                    return;
                }

                // game_res Bundle 没有 script 目录, 跳过加载
                if ("game_res" === strBundleName || 
                    ("main" !== strBundleName && !strBundleName.startsWith("MJ_"))) {
                    funYesContinue();
                    return;
                }

                // 对于 MJ_xxx_ Bundle, 也需要检查是否为 game_res (因为 __getBundle 可能返回 game_res)
                if (null != oThatBundle && 
                    "game_res" === oThatBundle.name) {
                    funYesContinue();
                    return;
                }

                oThatBundle.loadDir(DIR_SCRIPT, (oError) => {
                    if (null != oError) {
                        cc.error(oError);
                        funCbFinally(null);
                        return;
                    }

                    funYesContinue();
                });
            },

            // stepFinally: 动态引用工厂类并创建预制体
            () => {
                // 动态引用类
                let oPromise = import(strFactoryClazz);

                if (null == oPromise) {
                    cc.error(`导入类失败, factoryClazz = ${strFactoryClazz}`);
                    return;
                }

                oPromise.then((oResult) => {
                    if (!oResult[PROMISE___ES_MODULE]) {
                        // 如果加载的不是 ES 模块,
                        cc.error(`非 ES 模块, factoryClazz = ${strFactoryClazz}`);
                        return;
                    }

                    // 创建函数
                    let funCreateAsync = oResult[PROMISE_DEFAULT][FUNC_CREATE_ASYNC];

                    if ("function" != typeof(funCreateAsync)) {
                        // 如果不是函数,
                        cc.error(`在 ${strFactoryClazz} 类中未找到 ${FUNC_CREATE_ASYNC} 函数`);
                        return;
                    }

                    // 创建预制体
                    funCreateAsync(funCbWrapped);
                });
            }
        );
    }

    /**
     * 获取 Bundle (支持主包和 game_res)
     * 
     * @param strBundleName Bundle 名称
     * @returns Bundle 实例
     */
    private static __getBundle(strBundleName: string): cc.AssetManager.Bundle {
        if (null == strBundleName) {
            return null;
        }

        // 如果是 "main", 返回主包
        if ("main" === strBundleName) {
            return cc.assetManager.main;
        }

        // 如果是 game_res, 返回 game_res Bundle
        if ("game_res" === strBundleName) {
            let oBundle = cc.assetManager.getBundle("game_res");
            if (null != oBundle) {
                return oBundle;
            }
            // fallback 到主包
            return cc.assetManager.main;
        }

        // 如果是以 "MJ_" 开头的游戏 Bundle, 返回 game_res Bundle (资源已移至 game_res)
        if (strBundleName.startsWith("MJ_")) {
            // 尝试获取 game_res Bundle
            let oBundle = cc.assetManager.getBundle("game_res");
            if (null != oBundle) {
                return oBundle;
            }
            // fallback: 尝试获取原 Bundle
            oBundle = cc.assetManager.getBundle(strBundleName);
            if (null != oBundle) {
                return oBundle;
            }
            // 最后 fallback 到主包
            return cc.assetManager.main;
        }

        // 其他 Bundle 直接获取
        return cc.assetManager.getBundle(strBundleName);
    }
}
