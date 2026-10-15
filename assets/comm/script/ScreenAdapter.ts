import GlobalDef from "./GlobalDef";

/**
 * 屏幕/浏览器/WebView 横屏适配管理器
 *
 * 方案:
 *   - 始终使用 GlobalDef 中的标准设计分辨率(1920x1080)
 *   - WebView: FIXED_HEIGHT 策略 + setOrientation(LANDSCAPE)
 *   - 浏览器: FIXED_WIDTH 策略
 *   - 物理尺寸通过 cc.view.setFrameSize() 设置
 *   - 画布的旋转 / margin / 尺寸完全交给引擎管理，本类只负责背景色和铺满
 *
 * 死循环防护(三层):
 *   1. 关闭 resizeWithBrowserSize，避免引擎自己监听 resize 与本类互相触发
 *   2. 尺寸未变化时不再调用 setFrameSize(去重)
 *   3. 重入锁: setFrameSize 同步触发的 resize 回调直接忽略
 */
export default class ScreenAdapter {
    private static _oInstance: ScreenAdapter = null;

    private _bInited: boolean = false;
    private static _bPreInited: boolean = false;
    private static _bAudioResumed: boolean = false;

    /** WebView 判定结果缓存(UA 不会变，只算一次) */
    private static _bWebViewChecked: boolean = false;
    private static _bIsInWebView: boolean = false;

    private static _nWebViewCheckTimer: number = 0;
    private static _nWebViewCheckCount: number = 0;

    /** 尺寸检测是否已停止(进入大厅后停止，避免场景切换时被干扰) */
    private static _bSizeMonitorStopped: boolean = false;

    /** 重入锁: setFrameSize / setOrientation 会同步触发 resize 回调 */
    private static _bInResize: boolean = false;
    /** 上一次已应用到引擎的帧尺寸，用于去重 */
    private static _nAppliedWidth: number = 0;
    private static _nAppliedHeight: number = 0;

    /** 自己监听的 window 事件(替代引擎的 resizeWithBrowserSize) */
    private static _nWindowResizeTimer: number = 0;
    private static _fnWindowResize: () => void = null;

    /** 缓存 canvas 引用，避免每次都查 DOM */
    private static _oCanvas: HTMLCanvasElement = null;

    private constructor() {
    }

    static getInstance(): ScreenAdapter {
        if (null == ScreenAdapter._oInstance) {
            ScreenAdapter._oInstance = new ScreenAdapter();
        }
        return ScreenAdapter._oInstance;
    }

    // ------------------------------------------------------------------
    // 对外接口
    // ------------------------------------------------------------------

    /**
     * 停止所有尺寸检测
     * - 清除 WebView 尺寸监测定时器
     * - 移除 window resize / orientationchange 监听
     * - 后续所有尺寸调整方法都会被跳过
     *   (引擎的 resize 回调保留，但内部有标志位拦截，不会再做任何事)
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

        if (ScreenAdapter._nWebViewCheckTimer > 0) {
            clearInterval(ScreenAdapter._nWebViewCheckTimer);
            ScreenAdapter._nWebViewCheckTimer = 0;
            cc.log("[ScreenAdapter] WebView 尺寸监测定时器已停止");
        }

        ScreenAdapter._removeWindowResizeListener();

        cc.log("[ScreenAdapter] 所有尺寸检测已停止");
    }

    static isSizeMonitorStopped(): boolean {
        return ScreenAdapter._bSizeMonitorStopped;
    }

    /**
     * 引擎启动前调用(只执行一次)
     */
    static preInit(): void {
        if (ScreenAdapter._bPreInited) {
            return;
        }
        ScreenAdapter._bPreInited = true;

        // 拦截所有全屏请求(公网环境下脱离用户手势会被浏览器拒绝)
        ScreenAdapter._blockFullscreenRequests();

        if (!cc.sys.isBrowser) {
            return;
        }

        try {
            cc.view.enableAutoFullScreen(false);
        } catch (e) {
            cc.warn("[ScreenAdapter] enableAutoFullScreen failed:", e);
        }

        ScreenAdapter._setupViewportMeta();
        ScreenAdapter._setupBrowserEnv();
        ScreenAdapter._setupAudioResumeOnInteraction();

        // WebView 下提前设好 canvas 的显示样式，防止引擎初始化时读到 0x0
        if (ScreenAdapter._detectWebView()) {
            ScreenAdapter._preSetupWebViewCanvas();
        }
    }

    /**
     * 场景 onLoad 阶段调用
     */
    init(): void {
        if (this._bInited) {
            // 后续场景加载: 只刷新容器样式
            if (cc.sys.isBrowser) {
                ScreenAdapter._adjustCanvas();
            }
            return;
        }
        this._bInited = true;

        const bIsWebView = ScreenAdapter._detectWebView();

        // WebView: FIXED_HEIGHT(保持高度 1080); 浏览器: FIXED_WIDTH(保持宽度 1920)
        const ePolicy = bIsWebView
            ? cc.ResolutionPolicy.FIXED_HEIGHT
            : cc.ResolutionPolicy.FIXED_WIDTH;

        cc.view.setDesignResolutionSize(
            GlobalDef._nStandardScreenWidth,
            GlobalDef._nStandardScreenHeight,
            ePolicy
        );

        if (!cc.sys.isBrowser) {
            return;
        }

        ScreenAdapter._adjustCanvas();

        if (bIsWebView) {
            // 关键: 关闭引擎自带的 resize 监听。
            // 否则引擎内部 setFrameSize 与本类的回调/定时器互相触发，
            // 在 TP 钱包等 WebView 中会造成死循环 (Maximum call stack size exceeded)
            cc.view.resizeWithBrowserSize(false);
            cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);

            ScreenAdapter._forceSetWebViewFrameSize();
            ScreenAdapter._startWebViewSizeMonitor();
            ScreenAdapter._addWindowResizeListener();

            const oSize = ScreenAdapter._getPhysicalSize();
            cc.log(`[ScreenAdapter] WebView 模式: FIXED_HEIGHT, frame=${oSize.width}x${oSize.height}`);
        } else {
            const oSize = ScreenAdapter._getPhysicalSize();
            cc.view.setFrameSize(oSize.width, oSize.height);
            cc.log(`[ScreenAdapter] 浏览器模式: FIXED_WIDTH, frame=${oSize.width}x${oSize.height}`);
        }

        // 统一的 resize 回调(引擎内部 setFrameSize 也会同步触发它)
        cc.view.setResizeCallback(() => {
            // 由我们主动 setFrameSize 引起的回调 -> 忽略，避免死循环
            if (ScreenAdapter._bInResize || ScreenAdapter._bSizeMonitorStopped) {
                return;
            }
            ScreenAdapter._adjustCanvas();
            if (ScreenAdapter._detectWebView()) {
                ScreenAdapter._forceSetWebViewFrameSize();
            }
        });

        cc.game.on(cc.game.EVENT_SHOW, () => {
            if (ScreenAdapter._bSizeMonitorStopped) {
                return;
            }
            if (ScreenAdapter._detectWebView()) {
                // 切回前台: 重新让引擎按当前尺寸判断是否需要旋转
                ScreenAdapter._applyLandscapeOrientation();
                ScreenAdapter._adjustCanvas();
                ScreenAdapter._forceSetWebViewFrameSize();
            }
        });

        cc.director.on(cc.Director.EVENT_AFTER_SCENE_LAUNCH, () => {
            if (ScreenAdapter._bSizeMonitorStopped) {
                return;
            }
            if (ScreenAdapter._detectWebView()) {
                ScreenAdapter._applyLandscapeOrientation();
                ScreenAdapter._adjustCanvas();
                ScreenAdapter._forceSetWebViewFrameSize();
            } else {
                ScreenAdapter._adjustCanvas();
            }
        });
    }

    // ------------------------------------------------------------------
    // 环境检测
    // ------------------------------------------------------------------

    private static _detectWebView(): boolean {
        if (ScreenAdapter._bWebViewChecked) {
            return ScreenAdapter._bIsInWebView;
        }
        if (typeof navigator === "undefined" || !navigator.userAgent) {
            return false;
        }

        const strUA = navigator.userAgent.toLowerCase();
        ScreenAdapter._bIsInWebView =
            strUA.indexOf("wv") !== -1 ||
            strUA.indexOf("webview") !== -1 ||
            (strUA.indexOf("android") !== -1 && strUA.indexOf("browser") === -1) ||
            (strUA.indexOf("iphone") !== -1 && strUA.indexOf("safari") === -1);
        ScreenAdapter._bWebViewChecked = true;
        return ScreenAdapter._bIsInWebView;
    }

    private static _getCanvas(): HTMLCanvasElement {
        if (null == ScreenAdapter._oCanvas || !ScreenAdapter._oCanvas.isConnected) {
            ScreenAdapter._oCanvas =
                (document.getElementById("GameCanvas") as HTMLCanvasElement) ||
                (document.querySelector("canvas") as HTMLCanvasElement);
        }
        return ScreenAdapter._oCanvas;
    }

    private static _getPhysicalSize(): { width: number, height: number } {
        let nWidth = window.innerWidth;
        let nHeight = window.innerHeight;
        if (nWidth <= 0 || nHeight <= 0) {
            nWidth = document.documentElement.clientWidth || screen.width;
            nHeight = document.documentElement.clientHeight || screen.height;
        }
        return { width: nWidth, height: nHeight };
    }

    // ------------------------------------------------------------------
    // 尺寸设置核心
    // ------------------------------------------------------------------

    /**
     * 让引擎按当前帧尺寸重新判断是否需要旋转(CSS rotate 90deg)。
     * setOrientation 可能同步触发 resize 回调，所以同样放在重入锁内。
     */
    private static _applyLandscapeOrientation(): void {
        const bOld = ScreenAdapter._bInResize;
        ScreenAdapter._bInResize = true;
        try {
            cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);
        } finally {
            ScreenAdapter._bInResize = bOld;
        }
    }

    /**
     * 通过引擎 API 设置 WebView 帧尺寸
     * @returns 是否真的应用了新尺寸
     *
     * 注意: 不手动改 canvas 的 width/height/transform。
     * 竖屏 WebView 里，引擎会给容器加 rotate(90deg) 与 margin-left 来旋转横屏游戏，
     * 手动覆盖会导致画面被推到屏幕外(只剩背景色)，也会让触摸坐标错位。
     */
    private static _forceSetWebViewFrameSize(): boolean {
        if (ScreenAdapter._bSizeMonitorStopped) {
            return false;
        }
        if (!ScreenAdapter._detectWebView()) {
            return false;
        }
        // 重入保护
        if (ScreenAdapter._bInResize) {
            return false;
        }

        const oSize = ScreenAdapter._getPhysicalSize();
        if (oSize.width <= 0 || oSize.height <= 0) {
            cc.warn(`[ScreenAdapter] WebView 窗口尺寸异常: ${oSize.width}x${oSize.height}`);
            return false;
        }

        // 去重: 尺寸没变就不再调用 setFrameSize，从源头切断循环
        if (oSize.width === ScreenAdapter._nAppliedWidth && oSize.height === ScreenAdapter._nAppliedHeight) {
            return false;
        }
        ScreenAdapter._nAppliedWidth = oSize.width;
        ScreenAdapter._nAppliedHeight = oSize.height;

        ScreenAdapter._bInResize = true;
        try {
            cc.view.setFrameSize(oSize.width, oSize.height);
            // 引擎是按"调用 setOrientation 那一刻的帧尺寸"判断是否旋转的，
            // 换了新尺寸后必须重新调用一次
            cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);
        } finally {
            ScreenAdapter._bInResize = false;
        }

        cc.log(`[ScreenAdapter] WebView 帧尺寸已设置: ${oSize.width}x${oSize.height}`);
        return true;
    }

    /**
     * WebView 初始加载时 innerWidth/innerHeight 可能为 0 或不稳定，
     * 启动一个 5 秒的轮询(25 次 x 200ms)，确保最终拿到正确尺寸。
     */
    private static _startWebViewSizeMonitor(): void {
        if (ScreenAdapter._bSizeMonitorStopped) {
            return;
        }
        if (ScreenAdapter._nWebViewCheckTimer > 0) {
            return;
        }

        ScreenAdapter._nWebViewCheckCount = 0;

        ScreenAdapter._nWebViewCheckTimer = setInterval(() => {
            ScreenAdapter._nWebViewCheckCount++;

            // 内部已带去重，尺寸没变化时什么都不做
            if (ScreenAdapter._forceSetWebViewFrameSize()) {
                ScreenAdapter._adjustCanvas();
            }

            if (ScreenAdapter._nWebViewCheckCount >= 25) {
                clearInterval(ScreenAdapter._nWebViewCheckTimer);
                ScreenAdapter._nWebViewCheckTimer = 0;
                cc.log("[ScreenAdapter] WebView 尺寸监测完成");
            }
        }, 200) as unknown as number;

        cc.log("[ScreenAdapter] WebView 尺寸监测已启动");
    }

    /**
     * 自己监听 window 的 resize / orientationchange，
     * 用来替代被关闭的 resizeWithBrowserSize(运行中旋转手机、弹出键盘仍能适配)。
     * 做了防抖，并走带去重的 _forceSetWebViewFrameSize，不会形成循环。
     */
    private static _addWindowResizeListener(): void {
        if (null != ScreenAdapter._fnWindowResize || typeof window === "undefined") {
            return;
        }

        ScreenAdapter._fnWindowResize = () => {
            if (ScreenAdapter._bSizeMonitorStopped) {
                return;
            }
            if (ScreenAdapter._nWindowResizeTimer > 0) {
                clearTimeout(ScreenAdapter._nWindowResizeTimer);
            }
            // 防抖 + 等待旋转动画结束后尺寸稳定
            ScreenAdapter._nWindowResizeTimer = setTimeout(() => {
                ScreenAdapter._nWindowResizeTimer = 0;
                if (ScreenAdapter._forceSetWebViewFrameSize()) {
                    ScreenAdapter._adjustCanvas();
                }
            }, 150) as unknown as number;
        };

        window.addEventListener("resize", ScreenAdapter._fnWindowResize);
        window.addEventListener("orientationchange", ScreenAdapter._fnWindowResize);
    }

    private static _removeWindowResizeListener(): void {
        if (null != ScreenAdapter._fnWindowResize) {
            window.removeEventListener("resize", ScreenAdapter._fnWindowResize);
            window.removeEventListener("orientationchange", ScreenAdapter._fnWindowResize);
            ScreenAdapter._fnWindowResize = null;
        }
        if (ScreenAdapter._nWindowResizeTimer > 0) {
            clearTimeout(ScreenAdapter._nWindowResizeTimer);
            ScreenAdapter._nWindowResizeTimer = 0;
        }
    }

    /**
     * 只设置背景色与基础显示样式。
     * 容器的 width/height/margin/transform/overflow 一律不碰:
     * 引擎旋转横屏游戏时依赖这些值，覆盖后画面会跑到屏幕外。
     */
    private static _adjustCanvas(): void {
        if (ScreenAdapter._bSizeMonitorStopped) {
            return;
        }

        const oCanvas = ScreenAdapter._getCanvas();
        if (null == oCanvas) {
            return;
        }

        const oParent = oCanvas.parentElement;
        if (oParent) {
            oParent.style.backgroundColor = "#000";
        }

        oCanvas.style.display = "block";
        oCanvas.style.backgroundColor = "#000";
    }

    // ------------------------------------------------------------------
    // 预设置 / 环境初始化
    // ------------------------------------------------------------------

    /**
     * 全局拦截 requestFullscreen，彻底禁止全屏请求
     */
    private static _blockFullscreenRequests(): void {
        if (typeof document === "undefined" || typeof HTMLElement === "undefined") {
            return;
        }

        const oProto = HTMLElement.prototype as any;

        if (oProto.requestFullscreen) {
            oProto.requestFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 requestFullscreen 调用");
                return Promise.reject(new Error("Fullscreen disabled"));
            };
        }
        if (oProto.webkitRequestFullscreen) {
            oProto.webkitRequestFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 webkitRequestFullscreen 调用");
            };
        }
        if (oProto.msRequestFullscreen) {
            oProto.msRequestFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 msRequestFullscreen 调用");
            };
        }
        if ((document as any).exitFullscreen) {
            (document as any).exitFullscreen = function () {
                cc.log("[ScreenAdapter] 已拦截 exitFullscreen 调用");
                return Promise.reject(new Error("Fullscreen disabled"));
            };
        }

        cc.log("[ScreenAdapter] 全屏请求拦截已启用");
    }

    /**
     * 引擎启动前预设置 WebView 中 canvas 的显示样式，
     * 防止引擎初始化时读到 0x0 导致黑屏。
     * 不设置 width/height，尺寸交给引擎。
     */
    private static _preSetupWebViewCanvas(): void {
        const fnSetup = () => {
            const oCanvas = ScreenAdapter._getCanvas();
            if (null != oCanvas) {
                oCanvas.style.display = "block";
                oCanvas.style.position = "absolute";
                oCanvas.style.left = "0";
                oCanvas.style.top = "0";
                oCanvas.style.backgroundColor = "#000";
            }
        };

        fnSetup();
        // DOM 可能尚未完全就绪，延后再执行两次
        setTimeout(fnSetup, 100);
        setTimeout(fnSetup, 300);
    }

    private static _setupAudioResumeOnInteraction(): void {
        if (ScreenAdapter._bAudioResumed) {
            return;
        }

        const fnResumeAudio = () => {
            if (ScreenAdapter._bAudioResumed) {
                return;
            }
            ScreenAdapter._bAudioResumed = true;

            cc.audioEngine.resumeAll();

            if (cc.sys.isBrowser) {
                const oAudioContext = (cc.audioEngine as any)._audioContext;
                if (oAudioContext && oAudioContext.state === "suspended") {
                    oAudioContext.resume().catch(() => {});
                }
            }

            document.removeEventListener("click", fnResumeAudio);
            document.removeEventListener("touchstart", fnResumeAudio);
        };

        document.addEventListener("click", fnResumeAudio);
        document.addEventListener("touchstart", fnResumeAudio);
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
            const oStyle = document.body.style;
            oStyle.margin = "0";
            oStyle.padding = "0";
            oStyle.overflow = "hidden";
            oStyle.width = "100%";
            oStyle.height = "100%";
            oStyle.backgroundColor = "#000";
            oStyle.position = "fixed";
            oStyle.left = "0";
            oStyle.top = "0";
        }

        const oHtml = document.documentElement;
        if (null != oHtml) {
            oHtml.style.margin = "0";
            oHtml.style.padding = "0";
            oHtml.style.overflow = "hidden";
            oHtml.style.width = "100%";
            oHtml.style.height = "100%";
            oHtml.style.backgroundColor = "#000";
        }
    }
}
