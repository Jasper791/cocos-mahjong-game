import GlobalDef from "./GlobalDef";

export default class ScreenAdapter {
    private static _oInstance: ScreenAdapter = null;

    private _bInited: boolean = false;
    private static _bPreInited: boolean = false;
    private static _bAudioResumed: boolean = false;
    private static _bIsInWebView: boolean = false;
    private static _nWebViewCheckTimer: number = 0;
    private static _nWebViewCheckCount: number = 0;
    private static _nLastWidth: number = 0;
    private static _nLastHeight: number = 0;

    /**
     * 尺寸检测是否已停止
     * 登录成功进入 HallScene 后停止所有尺寸检测，避免场景切换时尺寸调整干扰
     */
    private static _bSizeMonitorStopped: boolean = false;

    private constructor() {
    }

    /**
     * 停止所有尺寸检测
     * - 清除 WebView 尺寸监测定时器
     * - 移除 resize 回调
     * - 后续所有尺寸调整方法将被跳过
     * 
     * 调用时机：
     * 1. UserLoginScene 点击钱包登录按钮时
     * 2. HallScene 加载时
     */
    static stopSizeMonitor(): void {
        if (ScreenAdapter._bSizeMonitorStopped) {
            return;
        }
        ScreenAdapter._bSizeMonitorStopped = true;

        // 停止 WebView 尺寸监测定时器
        if (ScreenAdapter._nWebViewCheckTimer > 0) {
            clearInterval(ScreenAdapter._nWebViewCheckTimer);
            ScreenAdapter._nWebViewCheckTimer = 0;
            cc.log("[ScreenAdapter] WebView 尺寸监测定时器已停止");
        }

        // 移除 resize 回调
        if (cc.sys.isBrowser) {
            cc.view.setResizeCallback(null);
        }

        cc.log("[ScreenAdapter] 所有尺寸检测已停止");
    }

    /**
     * 尺寸检测是否已停止
     */
    static isSizeMonitorStopped(): boolean {
        return ScreenAdapter._bSizeMonitorStopped;
    }

    private static _detectWebView(): boolean {
        if (ScreenAdapter._bIsInWebView) {
            return true;
        }

        if (typeof navigator === 'undefined' || !navigator.userAgent) {
            return false;
        }

        let strUserAgent = navigator.userAgent.toLowerCase();
        if (strUserAgent.indexOf('wv') !== -1 ||
            strUserAgent.indexOf('webview') !== -1 ||
            (strUserAgent.indexOf('android') !== -1 && strUserAgent.indexOf('browser') === -1) ||
            (strUserAgent.indexOf('iphone') !== -1 && strUserAgent.indexOf('safari') === -1)) {
            ScreenAdapter._bIsInWebView = true;
            return true;
        }

        return false;
    }

    static getInstance(): ScreenAdapter {
        if (null == ScreenAdapter._oInstance) {
            ScreenAdapter._oInstance = new ScreenAdapter();
        }
        return ScreenAdapter._oInstance;
    }

    static preInit(): void {
        if (ScreenAdapter._bPreInited) {
            return;
        }

        ScreenAdapter._bPreInited = true;

        // 【关键修复】在最顶层拦截所有全屏请求
        // Cocos Creator 引擎内部会自动尝试 requestFullscreen，
        // 这在公网环境下会因为脱离用户手势上下文而被浏览器拒绝
        // 通过全局 monkey-patch 彻底禁止任何全屏请求
        ScreenAdapter._blockFullscreenRequests();

        if (!cc.sys.isBrowser) {
            return;
        }

        // 禁用引擎自动全屏
        try {
            cc.view.enableAutoFullScreen(false);
        } catch (e) {
            cc.warn("[ScreenAdapter] enableAutoFullScreen failed:", e);
        }

        ScreenAdapter._setupViewportMeta();
        ScreenAdapter._setupBrowserEnv();
        ScreenAdapter._setupAudioResumeOnInteraction();

        // WebView 环境下，在引擎启动前就设置好初始 CSS 尺寸
        // 防止引擎初始化时获取到 0x0 的窗口尺寸
        if (ScreenAdapter._detectWebView()) {
            ScreenAdapter._preSetupWebViewCanvas();
        }
    }

    /**
     * 全局拦截 requestFullscreen，彻底禁止全屏请求
     * 这是最可靠的方式，不受 cc.sys.isBrowser 或引擎版本影响
     */
    private static _blockFullscreenRequests(): void {
        if (typeof document === "undefined" || typeof HTMLElement === "undefined") {
            return;
        }

        const oProto = HTMLElement.prototype as any;

        // 保存原始方法
        const _origRequestFullscreen = oProto.requestFullscreen;
        const _origWebkitRequestFullscreen = oProto.webkitRequestFullscreen;
        const _origMsRequestFullscreen = oProto.msRequestFullscreen;

        // 拦截 requestFullscreen
        if (_origRequestFullscreen) {
            oProto.requestFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 requestFullscreen 调用");
                return Promise.reject(new Error("Fullscreen disabled"));
            };
        }

        // 拦截 webkitRequestFullscreen
        if (_origWebkitRequestFullscreen) {
            oProto.webkitRequestFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 webkitRequestFullscreen 调用");
            };
        }

        // 拦截 msRequestFullscreen
        if (_origMsRequestFullscreen) {
            oProto.msRequestFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 msRequestFullscreen 调用");
            };
        }

        // 同时拦截 exitFullscreen（防止引擎异常退出全屏逻辑）
        const _origExitFullscreen = (document as any).exitFullscreen;
        if (_origExitFullscreen) {
            (document as any).exitFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 exitFullscreen 调用");
                return Promise.reject(new Error("Fullscreen disabled"));
            };
        }

        cc.log("[ScreenAdapter] 全屏请求拦截已启用");
    }

    /**
     * 在引擎启动前预设置 WebView 中 Canvas 的 CSS 尺寸
     * 这是解决 WebView 黑屏问题的关键：
     * Cocos Creator 引擎在初始化时会读取 canvas 的显示尺寸，
     * 如果此时 canvas 没有正确的 CSS 尺寸，引擎会将其设置为 0，
     * 导致后续的渲染都基于 0 尺寸进行，最终黑屏。
     */
    private static _preSetupWebViewCanvas(): void {
        // 立即设置 body 和 html 的尺寸
        let nWidth = window.innerWidth || document.documentElement.clientWidth || screen.width;
        let nHeight = window.innerHeight || document.documentElement.clientHeight || screen.height;

        if (nWidth <= 0 || nHeight <= 0) {
            // 如果还是 0，使用屏幕尺寸作为后备
            nWidth = screen.width;
            nHeight = screen.height;
        }

        cc.log(`[ScreenAdapter] WebView 预设置 Canvas 尺寸: ${nWidth}x${nHeight}`);

        // 使用 requestAnimationFrame 确保在 DOM 准备好后设置
        let fnSetup = () => {
            let oCanvas = document.getElementById("GameCanvas") as HTMLCanvasElement;
            if (null == oCanvas) {
                oCanvas = document.querySelector("canvas") as HTMLCanvasElement;
            }

            if (null != oCanvas) {
                // 关键：设置 Canvas 的 CSS 显示尺寸（不修改物理尺寸）
                oCanvas.style.width = nWidth + "px";
                oCanvas.style.height = nHeight + "px";
                oCanvas.style.display = "block";
                oCanvas.style.position = "absolute";
                oCanvas.style.left = "0";
                oCanvas.style.top = "0";
                oCanvas.style.backgroundColor = "#000";

                cc.log(`[ScreenAdapter] WebView Canvas CSS 尺寸已设置: ${nWidth}x${nHeight}`);
            }
        };

        // 立即执行一次
        fnSetup();

        // 使用 setTimeout 确保 DOM 完全加载后再执行
        setTimeout(fnSetup, 100);
        setTimeout(fnSetup, 300);
    }

    private static _setupAudioResumeOnInteraction(): void {
        if (ScreenAdapter._bAudioResumed) {
            return;
        }

        let fnResumeAudio = () => {
            if (ScreenAdapter._bAudioResumed) {
                return;
            }
            ScreenAdapter._bAudioResumed = true;

            cc.audioEngine.resumeAll();

            if (cc.sys.isBrowser) {
                let oAudioContext = (cc.audioEngine as any)._audioContext;
                if (oAudioContext && oAudioContext.state === 'suspended') {
                    oAudioContext.resume().catch(() => {});
                }
            }

            document.removeEventListener('click', fnResumeAudio);
            document.removeEventListener('touchstart', fnResumeAudio);
        };

        document.addEventListener('click', fnResumeAudio);
        document.addEventListener('touchstart', fnResumeAudio);
    }

    private static _setupViewportMeta(): void {
        let oMeta = document.querySelector('meta[name="viewport"]') as HTMLMetaElement;
        if (null == oMeta) {
            oMeta = document.createElement("meta");
            oMeta.name = "viewport";
            document.head.appendChild(oMeta);
        }
        oMeta.content = "width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover";
    }

    private static _setupBrowserEnv(): void {
        if (null != document.body) {
            document.body.style.margin = "0";
            document.body.style.padding = "0";
            document.body.style.overflow = "hidden";
            document.body.style.width = "100%";
            document.body.style.height = "100%";
            document.body.style.backgroundColor = "#000";
            document.body.style.position = "fixed";
            document.body.style.left = "0";
            document.body.style.top = "0";
        }

        let oHtml = document.documentElement;
        if (null != oHtml) {
            oHtml.style.margin = "0";
            oHtml.style.padding = "0";
            oHtml.style.overflow = "hidden";
            oHtml.style.width = "100%";
            oHtml.style.height = "100%";
            oHtml.style.backgroundColor = "#000";
        }
    }

    init(): void {
        if (this._bInited) {
            // 后续场景加载：WebView 和浏览器都调整 Canvas
            if (cc.sys.isBrowser) {
                ScreenAdapter._adjustCanvas();
            }
            return;
        }

        this._bInited = true;

        let bIsWebView = ScreenAdapter._detectWebView();

        // WebView 使用 FIXED_HEIGHT 策略配合横屏适配
        // 浏览器使用 FIXED_WIDTH 策略
        let ePolicy = bIsWebView
            ? cc.ResolutionPolicy.FIXED_HEIGHT
            : cc.ResolutionPolicy.FIXED_WIDTH;

        cc.view.setDesignResolutionSize(
            GlobalDef._nStandardScreenWidth,
            GlobalDef._nStandardScreenHeight,
            ePolicy
        );

        if (cc.sys.isBrowser) {
            // 先调整 Canvas CSS 尺寸
            ScreenAdapter._adjustCanvas();

            if (bIsWebView) {
                // WebView: 设置横屏方向 + 启用 resizeWithBrowserSize
                cc.view.resizeWithBrowserSize(true);
                cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);

                // 通过引擎 API 强制设置帧尺寸
                ScreenAdapter._forceSetWebViewFrameSize();

                // 启动 WebView 尺寸监测循环（持续 5 秒）
                ScreenAdapter._startWebViewSizeMonitor();
            } else {
                // 普通浏览器: 直接使用窗口尺寸
                let nWidth = window.innerWidth;
                let nHeight = window.innerHeight;
                cc.view.setFrameSize(nWidth, nHeight);
            }

            // 统一的 resize 回调
            cc.view.setResizeCallback(() => {
                ScreenAdapter._adjustCanvas();
                if (ScreenAdapter._detectWebView()) {
                    ScreenAdapter._forceSetWebViewFrameSize();
                }
            });

            cc.game.on(cc.game.EVENT_SHOW, () => {
                // 尺寸检测已停止时跳过所有尺寸调整
                if (ScreenAdapter._bSizeMonitorStopped) {
                    return;
                }
                if (cc.sys.isBrowser) {
                    if (ScreenAdapter._detectWebView()) {
                        cc.view.resizeWithBrowserSize(true);
                        cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);
                        ScreenAdapter._adjustCanvas();
                        ScreenAdapter._forceSetWebViewFrameSize();
                    }
                }
            });

            cc.director.on(cc.Director.EVENT_AFTER_SCENE_LAUNCH, () => {
                // 尺寸检测已停止时跳过所有尺寸调整
                if (ScreenAdapter._bSizeMonitorStopped) {
                    return;
                }
                if (ScreenAdapter._detectWebView()) {
                    cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);
                    // 场景切换后也要调整 Canvas，防止尺寸丢失
                    ScreenAdapter._adjustCanvas();
                    ScreenAdapter._forceSetWebViewFrameSize();
                } else {
                    ScreenAdapter._adjustCanvas();
                }
            });
        }
    }

    /**
     * 强制通过引擎 API 设置 WebView 的帧尺寸
     * 使用 cc.view.setFrameSize() 而不是直接修改 canvas.width/height
     * 因为后者会清空 Canvas 内容并破坏引擎渲染状态
     */
    private static _forceSetWebViewFrameSize(): void {
        // 尺寸检测已停止时跳过所有尺寸调整
        if (ScreenAdapter._bSizeMonitorStopped) {
            return;
        }

        if (!ScreenAdapter._detectWebView()) {
            return;
        }

        let nWidth = window.innerWidth;
        let nHeight = window.innerHeight;

        // 获取后备尺寸
        if (nWidth <= 0 || nHeight <= 0) {
            nWidth = document.documentElement.clientWidth || screen.width;
            nHeight = document.documentElement.clientHeight || screen.height;
        }

        if (nWidth <= 0 || nHeight <= 0) {
            cc.warn(`[ScreenAdapter] WebView 窗口尺寸异常: ${nWidth}x${nHeight}`);
            return;
        }

        // 关键修复：通过引擎 API 设置帧尺寸
        // 这会让引擎重新计算渲染区域，但不会清空 Canvas 内容
        cc.view.setFrameSize(nWidth, nHeight);

        // 同时更新 CSS 尺寸
        ScreenAdapter._updateCanvasCSSSize(nWidth, nHeight);

        cc.log(`[ScreenAdapter] WebView 帧尺寸已设置: ${nWidth}x${nHeight}`);
    }

    /**
     * 更新 Canvas 的 CSS 显示尺寸
     * 注意：只修改 CSS 尺寸，不修改物理尺寸（canvas.width/height）
     * 因为修改物理尺寸会清空 Canvas 内容
     */
    private static _updateCanvasCSSSize(nWidth: number, nHeight: number): void {
        let oCanvas = document.getElementById("GameCanvas") as HTMLCanvasElement;
        if (null == oCanvas) {
            oCanvas = document.querySelector("canvas") as HTMLCanvasElement;
        }

        if (null == oCanvas) {
            return;
        }

        // 只设置 CSS 尺寸，保持物理尺寸不变
        oCanvas.style.width = nWidth + "px";
        oCanvas.style.height = nHeight + "px";
        oCanvas.style.display = "block";
        oCanvas.style.position = "absolute";
        oCanvas.style.left = "0";
        oCanvas.style.top = "0";
    }

    /**
     * 启动 WebView 尺寸监测循环
     * 持续监测窗口尺寸变化，及时修正 Canvas 尺寸
     * 这是解决 WebView 黑屏问题的核心机制：
     * WebView 初始加载时 window.innerWidth/innerHeight 可能为 0，
     * 或者引擎的 resizeWithBrowserSize 没有正确触发，
     * 通过定时检查可以确保 Canvas 最终获得正确的尺寸
     */
    private static _startWebViewSizeMonitor(): void {
        // 尺寸检测已停止时不启动监测
        if (ScreenAdapter._bSizeMonitorStopped) {
            return;
        }

        if (ScreenAdapter._nWebViewCheckTimer > 0) {
            return;
        }

        ScreenAdapter._nWebViewCheckCount = 0;
        ScreenAdapter._nLastWidth = 0;
        ScreenAdapter._nLastHeight = 0;

        // 每 200ms 检查一次，持续 5 秒（25 次）
        ScreenAdapter._nWebViewCheckTimer = setInterval(() => {
            ScreenAdapter._nWebViewCheckCount++;

            let nWidth = window.innerWidth;
            let nHeight = window.innerHeight;

            // 获取后备尺寸
            if (nWidth <= 0 || nHeight <= 0) {
                nWidth = document.documentElement.clientWidth || screen.width;
                nHeight = document.documentElement.clientHeight || screen.height;
            }

            if (nWidth > 0 && nHeight > 0) {
                // 只有当尺寸有效且与上次不同时才更新
                if (nWidth !== ScreenAdapter._nLastWidth || nHeight !== ScreenAdapter._nLastHeight) {
                    cc.log(`[ScreenAdapter] WebView 尺寸监测: ${nWidth}x${nHeight} (第 ${ScreenAdapter._nWebViewCheckCount} 次)`);
                    ScreenAdapter._forceSetWebViewFrameSize();
                    ScreenAdapter._adjustCanvas();
                    ScreenAdapter._nLastWidth = nWidth;
                    ScreenAdapter._nLastHeight = nHeight;
                }
            }

            // 5 秒后停止监测
            if (ScreenAdapter._nWebViewCheckCount >= 25) {
                clearInterval(ScreenAdapter._nWebViewCheckTimer);
                ScreenAdapter._nWebViewCheckTimer = 0;
                cc.log("[ScreenAdapter] WebView 尺寸监测完成");
            }
        }, 1000) as unknown as number;

        cc.log("[ScreenAdapter] WebView 尺寸监测已启动");
    }

    private static _adjustCanvas(): void {
        // 尺寸检测已停止时跳过所有尺寸调整
        if (ScreenAdapter._bSizeMonitorStopped) {
            return;
        }

        let oCanvas = document.getElementById("GameCanvas") as HTMLCanvasElement;
        if (null == oCanvas) {
            oCanvas = document.querySelector("canvas") as HTMLCanvasElement;
        }

        if (null == oCanvas) {
            return;
        }

        let oParent = oCanvas.parentElement;
        if (oParent) {
            oParent.style.position = "fixed";
            oParent.style.left = "0";
            oParent.style.top = "0";
            oParent.style.width = "100%";
            oParent.style.height = "100%";
            oParent.style.overflow = "hidden";
            oParent.style.backgroundColor = "#000";
            oParent.style.margin = "0";
            oParent.style.padding = "0";
        }

        // 获取当前窗口尺寸
        let nWidth = window.innerWidth;
        let nHeight = window.innerHeight;

        // 获取后备尺寸
        if (nWidth <= 0 || nHeight <= 0) {
            nWidth = document.documentElement.clientWidth || screen.width;
            nHeight = document.documentElement.clientHeight || screen.height;
        }

        // 统一的 Canvas CSS 设置（WebView 和浏览器都使用相同逻辑）
        // 重要：不修改 canvas.width/height（物理尺寸），只修改 CSS 尺寸
        // 因为修改物理尺寸会清空 Canvas 内容，破坏引擎渲染
        oCanvas.style.display = "block";
        oCanvas.style.backgroundColor = "#000";
        oCanvas.style.zIndex = "1";
        oCanvas.style.margin = "0";
        oCanvas.style.padding = "0";
        oCanvas.style.transform = "";
        oCanvas.style.transformOrigin = "";
        oCanvas.style.position = "absolute";
        oCanvas.style.left = "0";
        oCanvas.style.top = "0";

        // 设置 CSS 尺寸（只影响显示大小，不影响渲染分辨率）
        if (nWidth > 0 && nHeight > 0) {
            oCanvas.style.width = nWidth + "px";
            oCanvas.style.height = nHeight + "px";
        }
    }
}
