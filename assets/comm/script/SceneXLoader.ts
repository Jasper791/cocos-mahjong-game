// @import
import Async from "./Async";
import LoadingWndFactory from "./LoadingWndFactory";
import ResKeyDef from "./ResKeyDef";

// @const
const RES_0 = "0";
const RES_1 = "1";
const BUNDLE_HALL = "hall";
const BUNDLE_GAME_RES = "game_res";
const LOAD_TIMEOUT_MS = 120000; // 120s 兜底超时，慢网络下大 bundle 需要更长时间
const PROGRESS_RESET_THRESHOLD = 20000; // 20s 内有进度更新则重置超时计时

/**
 * 场景 X 加载器
 */
export default class SceneXLoader {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 是否正在加载场景（防重复加载锁）
     */
    private static _bLoading: boolean = false;

    /**
     * 加载大厅场景（复用已验证正常工作的 startLoad 流程）
     * 用于游戏场景结算/退出后返回大厅
     */
    static loadHallScene(): void {
        cc.log(`[SceneXLoader.loadHallScene] 开始加载大厅场景, 复用 startLoad('${BUNDLE_HALL}', '${ResKeyDef.SCENE_HALL}')`);
        SceneXLoader.startLoad(BUNDLE_HALL, ResKeyDef.SCENE_HALL);
    }

    /**
     * 安全地隐藏 LoadingWnd
     */
    private static __safeHideLoadingWnd(): void {
        try {
            const oWnd = LoadingWndFactory.getCreatedWnd();
            if (null != oWnd) {
                oWnd.hide();
                cc.log("[SceneXLoader] LoadingWnd 已隐藏");
            }
        } catch (e) {
            cc.error("[SceneXLoader] 隐藏 LoadingWnd 异常:", e);
        }
    }

    /**
     * 开始加载场景
     * 
     * @param strBundleName Bundle 名称
     * @param strSceneName 场景名称
     */
    static startLoad(strBundleName: string, strSceneName: string): void {
        if (null == strBundleName || 
            null == strSceneName) {
            return;
        }

        // 【修复】防重复加载锁：如果正在加载中，直接忽略后续请求
        if (SceneXLoader._bLoading) {
            cc.warn(`[SceneXLoader.startLoad] 已有场景正在加载中, 忽略本次请求: bundle=${strBundleName}, scene=${strSceneName}`);
            return;
        }
        SceneXLoader._bLoading = true;

        cc.log(`[SceneXLoader.startLoad] 入参校验通过, bundleName=${strBundleName}, sceneName=${strSceneName}`);

        // 【关键修复】立即显示 LoadingWnd 并启用 BlockInputEvents，防止快速点击穿透
        try {
            const oWnd = LoadingWndFactory.getCreatedWnd();
            if (null != oWnd) {
                oWnd.putCurrProgress(0.01).putHint("正在加载...").renewDisplay(true);
            }
        } catch (e) {
            cc.error("[SceneXLoader.startLoad] 显示 LoadingWnd 异常:", e);
        }

        // 【修复】可重置的超时机制：
        // 每次有进度更新时重置超时计时器，只有长时间无进度才真正超时
        let bCompleted = false;
        let nTimeoutId: any = null;
        let nLastProgressTime = Date.now();

        const __resetTimeout = () => {
            if (nTimeoutId) {
                clearTimeout(nTimeoutId);
            }
            nTimeoutId = setTimeout(() => {
                if (!bCompleted) {
                    // 检查距离上次进度更新是否超过阈值
                    const nIdleTime = Date.now() - nLastProgressTime;
                    if (nIdleTime < PROGRESS_RESET_THRESHOLD) {
                        // 仍有进度更新，重置超时继续等待
                        cc.log(`[SceneXLoader.startLoad] 检测到进度更新, 重置超时, idleTime=${nIdleTime}ms`);
                        __resetTimeout();
                        return;
                    }
                    cc.error(`[SceneXLoader.startLoad] 加载超时(${LOAD_TIMEOUT_MS}ms), 且 ${nIdleTime}ms 内无进度更新, 强制隐藏 LoadingWnd! bundle=${strBundleName}, scene=${strSceneName}`);
                    SceneXLoader.__safeHideLoadingWnd();
                    SceneXLoader._bLoading = false;
                    bCompleted = true;
                }
            }, LOAD_TIMEOUT_MS);
        };

        const __markProgress = () => {
            nLastProgressTime = Date.now();
        };

        const __markComplete = () => {
            if (!bCompleted) {
                bCompleted = true;
                SceneXLoader._bLoading = false;
                if (nTimeoutId) {
                    clearTimeout(nTimeoutId);
                    nTimeoutId = null;
                }
            }
        };

        __resetTimeout();

        // Bundle
        let oLoadedBundle: cc.AssetManager.Bundle = null;
        let oGameResBundle: cc.AssetManager.Bundle = null;

        Async.serial(
            // step000:
            // 事先加载场景 Bundle 和 game_res Bundle
            (funYesContinue) => {
                cc.log(`[SceneXLoader.startLoad] step000: 开始加载场景 Bundle: ${strBundleName}`);
                cc.assetManager.loadBundle(strBundleName, (oError: Error, oBundle: cc.AssetManager.Bundle) => {
                    if (null != oError) {
                        cc.error(`[SceneXLoader.startLoad] step000: 加载场景 Bundle 失败, bundleName = ${strBundleName}, error = ${oError.message}`);
                        SceneXLoader.__safeHideLoadingWnd();
                        __markComplete();
                        return;
                    }
                    cc.log(`[SceneXLoader.startLoad] step000: 场景 Bundle 加载成功: ${strBundleName}`);
                    __markProgress();
                    oLoadedBundle = oBundle;

                    // 同时加载 game_res Bundle
                    cc.log(`[SceneXLoader.startLoad] step000: 开始加载 game_res Bundle`);
                    cc.assetManager.loadBundle(BUNDLE_GAME_RES, (oError2: Error, oBundle2: cc.AssetManager.Bundle) => {
                        if (null != oError2) {
                            cc.warn(`[SceneXLoader.startLoad] step000: 加载 game_res Bundle 失败, error = ${oError2.message}`);
                            // game_res 加载失败不阻止流程, 后续步骤会 fallback
                        } else {
                            cc.log(`[SceneXLoader.startLoad] step000: game_res Bundle 加载成功`);
                            oGameResBundle = oBundle2;
                        }
                        __markProgress();
                        funYesContinue();
                    });
                });
            },

            // step010:
            // 预加载 game_res Bundle 中的零级资源目录
            (funYesContinue) => {
                cc.log(`[SceneXLoader.startLoad] step010: 开始预加载资源目录`);

                // 定义进度更新回调
                const funOnProgress = (nCompletedCount: number, nTotalCount: number) => {
                    if (nTotalCount <= 0) {
                        return;
                    }
                    // 每次进度更新都重置超时计时器
                    __markProgress();
                    LoadingWndFactory.getCreatedWnd()
                        .putCurrProgress(nCompletedCount / nTotalCount)
                        .putHint("请稍候...")
                        .renewDisplay(true);
                };

                // 从 game_res Bundle 预加载 0 目录
                const oTargetBundle = oGameResBundle || oLoadedBundle;
                
                if (null == oTargetBundle) {
                    cc.error("[SceneXLoader.startLoad] step010: 没有可用的 Bundle");
                    SceneXLoader.__safeHideLoadingWnd();
                    __markComplete();
                    return;
                }

                oTargetBundle.preloadDir(
                    RES_0, 
                    funOnProgress,
                    (oError: Error) => {
                        if (null != oError) {
                            cc.error(`[SceneXLoader.startLoad] step010: 预加载 ${RES_0} 目录失败, error = ${oError.message}`);
                            SceneXLoader.__safeHideLoadingWnd();
                            __markComplete();
                            return;
                        }
                        cc.log(`[SceneXLoader.startLoad] step010: preloadDir ${RES_0} 完成`);
                        __markProgress();

                        // 预加载 1 目录 (1 级资源需要在游戏开始前加载)
                        oTargetBundle.preloadDir(
                            RES_1,
                            funOnProgress,
                            (oError2: Error) => {
                                if (null != oError2) {
                                    cc.warn(`[SceneXLoader.startLoad] step010: 预加载 ${RES_1} 目录失败 (非致命), error = ${oError2.message}`);
                                } else {
                                    cc.log(`[SceneXLoader.startLoad] step010: preloadDir ${RES_1} 完成`);
                                }
                                __markProgress();

                                // 加载 0 目录资源到内存 (添加进度回调防止超时误判)
                                oTargetBundle.loadDir(
                                    RES_0,
                                    (nCompleted: number, nTotal: number) => {
                                        __markProgress();
                                        if (nTotal > 0) {
                                            LoadingWndFactory.getCreatedWnd()
                                                .putCurrProgress(nCompleted / nTotal * 0.5 + 0.5)
                                                .putHint("加载资源中...")
                                                .renewDisplay(true);
                                        }
                                    },
                                    (oError3: Error) => {
                                        if (null != oError3) {
                                            cc.error(`[SceneXLoader.startLoad] step010: loadDir ${RES_0} 失败, error = ${oError3.message}`);
                                            SceneXLoader.__safeHideLoadingWnd();
                                            __markComplete();
                                            return;
                                        }
                                        cc.log(`[SceneXLoader.startLoad] step010: loadDir ${RES_0} 完成`);
                                        __markProgress();

                                        // 加载 1 目录资源到内存 (添加进度回调防止超时误判)
                                        oTargetBundle.loadDir(
                                            RES_1,
                                            (nCompleted2: number, nTotal2: number) => {
                                                __markProgress();
                                                if (nTotal2 > 0) {
                                                    LoadingWndFactory.getCreatedWnd()
                                                        .putCurrProgress(0.5 + nCompleted2 / nTotal2 * 0.5)
                                                        .putHint("加载资源中...")
                                                        .renewDisplay(true);
                                                }
                                            },
                                            (oError4: Error) => {
                                                if (null != oError4) {
                                                    cc.warn(`[SceneXLoader.startLoad] step010: loadDir ${RES_1} 失败 (非致命), error = ${oError4.message}`);
                                                } else {
                                                    cc.log(`[SceneXLoader.startLoad] step010: loadDir ${RES_1} 完成`);
                                                }
                                                __markProgress();
                                                funYesContinue();
                                            }
                                        );
                                    }
                                );
                            }
                        );
                    }
                );
            },

            // step020:
            // 预加载场景 + 加载场景 + 切换场景（与历史版本一致的三步流程）
            (funYesContinue) => {
                cc.log(`[SceneXLoader.startLoad] step020: 开始 preloadScene + loadScene: ${strSceneName}`);
                if (null == oLoadedBundle) {
                    cc.error("[SceneXLoader.startLoad] step020: oLoadedBundle is null");
                    SceneXLoader.__safeHideLoadingWnd();
                    __markComplete();
                    return;
                }

                oLoadedBundle.preloadScene(strSceneName, (oError: Error) => {
                    if (null != oError) {
                        cc.error(`[SceneXLoader.startLoad] step020: 预加载场景失败, bundleName = ${strBundleName}, sceneName = ${strSceneName}, error = ${oError.message}`);
                        SceneXLoader.__safeHideLoadingWnd();
                        __markComplete();
                        return;
                    }
                    cc.log(`[SceneXLoader.startLoad] step020: preloadScene 完成, 开始 loadScene: ${strSceneName}`);
                    __markProgress();

                    // 【关键修复】恢复 bundle.loadScene 步骤（历史版本有此步骤）
                    // bundle.loadScene 将场景资源加载到内存，director.loadScene 再切换到场景
                    // 缺少此步骤可能导致 director.loadScene 找不到场景资源
                    oLoadedBundle.loadScene(strSceneName, (oError: Error) => {
                        if (null != oError) {
                            cc.error(`[SceneXLoader.startLoad] step020: 加载场景失败, bundleName = ${strBundleName}, sceneName = ${strSceneName}, error = ${oError.message}`);
                            SceneXLoader.__safeHideLoadingWnd();
                            __markComplete();
                            return;
                        }
                        cc.log(`[SceneXLoader.startLoad] step020: loadScene 完成, 开始 director.loadScene: ${strSceneName}`);
                        __markProgress();

                        cc.director.loadScene(strSceneName, (errLoadSceneRuntime) => {
                            cc.log(`[SceneXLoader.startLoad] step020: director.loadScene 回调触发, err = ${errLoadSceneRuntime ? errLoadSceneRuntime.message : "null"}`);
                            __markComplete();
                            SceneXLoader.__safeHideLoadingWnd();
                            cc.log(`[SceneXLoader.startLoad] step020: 已隐藏 LoadingWnd, 场景切换完成`);
                        });
                    });
                });
            },
        );
    }
}
