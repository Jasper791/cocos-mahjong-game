// TODO: 按项目实际目录调整 Loading 组件的路径
import Loading from "./Loading";

/** 场景 / 预制体中 Loading 窗口节点的名字 */
const WND_NODE_NAME = "CustomLoadingWnd";

/** 代码内置兜底 Loading 节点的名字 */
const FALLBACK_NODE_NAME = "__LoadingManagerFallback";

/**
 * 加载窗口管理器 (任意位置、任意场景直接调用)。
 *
 * 用法:
 *   LoadingManager.show("正在加入房间...");
 *   LoadingManager.hide();
 *
 * 不需要先调用 initByNode。取用顺序:
 *   1. 已缓存的 LoadingWnd 节点
 *   2. 当前场景根节点下名为 LoadingWnd 的节点 (自动 initByNode)
 *   3. 通过 configure() 配置的预制体 (异步加载, 加载期间先用兜底 Loading)
 *   4. 代码内置的兜底 Loading (半透明遮罩 + 转圈 + 文字), 保证任何场景都能显示
 *
 * 建议在游戏启动时调用一次 configure(), 让所有场景都用你自己的 LoadingWnd 样式.
 */
export class LoadingManager {

    /** 缓存节点 (带 Loading 组件) */
    private static _cachedNode: cc.Node = null;

    /** 内置兜底节点 */
    private static _fallbackNode: cc.Node = null;
    private static _fallbackLabel: cc.Label = null;

    /** 预制体配置 */
    // 默认指向 assets/resources/comm/prefab/Loading.prefab
    // (cc.resources 只能加载 resources 目录下的资源, 请把预制体放到这里)
    private static _prefabPath: string = "components/prefabs/Loading";
    private static _bundleName: string = "resources";
    private static _prefabLoading: boolean = false;
    private static _prefabFailed: boolean = false;

    /** 当前期望状态 (异步加载 / 切场景后也能恢复显示) */
    private static _visible: boolean = false;
    private static _text: string = "Loading...";
    private static _progress: number = 0;

    /** 私有化类默认构造器 */
    private constructor() {
    }

    /**
     * 配置 LoadingWnd 预制体 (可选)。
     * 配置后, 场景里没有 LoadingWnd 节点时会自动实例化它.
     *
     * @param prefabPath 预制体路径 (不带扩展名), 例如 "comm/prefab/LoadingWnd"
     * @param bundleName 所在 bundle, 默认 resources
     */
    public static configure(prefabPath: string, bundleName: string = "resources"): void {
        this._prefabPath = prefabPath || "";
        this._bundleName = bundleName || "resources";
        this._prefabFailed = false;
    }

    /**
     * 根据场景节点初始化 (可选, 保持向后兼容)。
     */
    public static initByNode(node: cc.Node): void {

        if (!node) {
            return;
        }

        this._cachedNode = node;

        // 已经是常驻节点时重复调用没有副作用; 非根节点会被引擎忽略
        cc.game.addPersistRootNode(node);

        if (!node.getComponent(Loading)) {
            node.addComponent(Loading);
        }

        // node.getComponent(Loading).hide();
    }

    /**
     * 获取可用的 Loading 组件, 没有则返回 null (此时会使用内置兜底)。
     */
    public static getCreatedLoading(): Loading {

        // 未初始化或节点已被销毁(例如切场景) 时, 尝试从场景里找
        if (!this._cachedNode || !this._cachedNode.isValid) {
            this._cachedNode = null;

            const node = cc.find(WND_NODE_NAME);
            if (node && node.isValid) {
                this.initByNode(node);
            }
        }

        if (!this._cachedNode) {
            return null;
        }

        return this._cachedNode.getComponent(Loading);
    }

    /**
     * 显示 Loading。
     */
    public static show(text: string = "Loading..."): void {
        this._visible = true;
        this._text = text;
        this._progress = 0;
        this.__apply();
    }

    /**
     * 隐藏 Loading。
     */
    public static hide(): void {
        this._visible = false;
        this.__apply();
    }

    /**
     * 修改提示文字 (仅在显示状态下生效)。
     */
    public static setText(text: string): void {
        this._text = text;
        if (this._visible) {
            this.__apply();
        }
    }

    /**
     * 设置进度 (仅在显示状态下生效)。
     */
    public static setProgress(progress: number): void {
        this._progress = progress;
        if (this._visible) {
            this.__apply();
        }
    }

    /**
     * 设置进度和文字 (仅在显示状态下生效)。
     */
    public static setProgressWithText(progress: number, text: string): void {
        this._progress = progress;
        this._text = text;
        if (this._visible) {
            this.__apply();
        }
    }

    /**
     * 是否显示。
     */
    public static isShowing(): boolean {

        const loading = this.getCreatedLoading();
        if (loading) {
            return loading.isShowing();
        }

        return !!this._fallbackNode && this._fallbackNode.isValid && this._fallbackNode.active;
    }

    ///////////////////////////////////////////////////////////////////

    /**
     * 把期望状态应用到实际的 Loading 上
     */
    private static __apply(): void {

        const loading = this.getCreatedLoading();

        if (loading) {
            this.__hideFallback();

            if (this._visible) {
                if (!loading.isShowing()) {
                    loading.show(this._text);
                }
                loading.setProgressWithText(this._progress, this._text);
            } else {
                loading.hide();
            }
            return;
        }

        if (!this._visible) {
            this.__hideFallback();
            return;
        }

        // 没有 LoadingWnd: 尝试异步加载预制体, 同时先显示内置兜底
        this.__loadPrefab();
       // this.__showFallback();
    }

    /**
     * 异步加载 LoadingWnd 预制体, 完成后切换到它
     */
    private static __loadPrefab(): void {

        if (!this._prefabPath || this._prefabLoading || this._prefabFailed) {
            return;
        }

        this._prefabLoading = true;

        const onLoaded = (err: any, prefab: cc.Prefab): void => {
            this._prefabLoading = false;

            if (err || !prefab) {
                this._prefabFailed = true;
                this.__showFallback();
                cc.warn(`[LoadingManager] 加载预制体失败: ${this._bundleName}/${this._prefabPath}, 继续使用内置 Loading`, err);
                return;
            }

            const scene = cc.director.getScene();
            if (!scene) {
                // 正在切场景, 下次 show 会再来 (预制体已缓存)
                return;
            }

            if (!this.getCreatedLoading()) {
                const node = cc.instantiate(prefab);
                node.name = WND_NODE_NAME;
                scene.addChild(node);
                this.initByNode(node);
            }

            this.__apply();
        };

        const run = (bundle: any): void => {
            bundle.load(this._prefabPath, cc.Prefab, onLoaded);
        };

        if (this._bundleName === "resources") {
            cc.resources.load(this._prefabPath, cc.Prefab, onLoaded);
            return;
        }

        const bundle = cc.assetManager.getBundle(this._bundleName);
        if (bundle) {
            run(bundle);
        } else {
            cc.assetManager.loadBundle(this._bundleName, (err: any, b: any) => {
                if (err || !b) {
                    onLoaded(err || new Error("bundle not found"), null);
                } else {
                    run(b);
                }
            });
        }
    }

    /**
     * 显示内置兜底 Loading
     */
    private static __showFallback(): void {

        const node = this.__ensureFallback();
        if (!node) {
            cc.warn("[LoadingManager] 当前没有场景, 暂时无法显示 Loading");
            return;
        }

        // 每次显示都按当前屏幕尺寸重绘遮罩
        const size = cc.winSize;
        node.setContentSize(size);
        node.setPosition(size.width / 2, size.height / 2);

        const g = node.getChildByName("Mask").getComponent(cc.Graphics);
        g.clear();
        g.fillColor = cc.color(0, 0, 0, 160);
        g.rect(-size.width / 2, -size.height / 2, size.width, size.height);
        g.fill();

        let strText = this._text || "";
        if (this._progress > 0) {
            const nPercent = Math.min(100, Math.round(this._progress <= 1 ? this._progress * 100 : this._progress));
            strText += ` ${nPercent}%`;
        }
        this._fallbackLabel.string = strText;

        node.active = true;
    }

    /**
     * 隐藏内置兜底 Loading
     */
    private static __hideFallback(): void {
        if (this._fallbackNode && this._fallbackNode.isValid) {
            this._fallbackNode.active = false;
        }
    }

    /**
     * 创建 (或复用) 内置兜底节点: 遮罩 + 转圈 + 文字, 常驻、屏蔽触摸
     */
    private static __ensureFallback(): cc.Node {

        if (this._fallbackNode && this._fallbackNode.isValid) {
            return this._fallbackNode;
        }

        const scene = cc.director.getScene();
        if (!scene) {
            return null;
        }

        const root = new cc.Node(FALLBACK_NODE_NAME);
        root.zIndex = cc.macro.MAX_ZINDEX;
        root.addComponent(cc.BlockInputEvents);

        // 遮罩
        const mask = new cc.Node("Mask");
        mask.addComponent(cc.Graphics);
        root.addChild(mask);

        // 转圈
        const spinner = new cc.Node("Spinner");
        const sg = spinner.addComponent(cc.Graphics);
        sg.lineWidth = 6;
        sg.strokeColor = cc.Color.WHITE;
        sg.arc(0, 0, 26, 0, Math.PI * 1.5, true);
        sg.stroke();
        spinner.setPosition(0, 30);
        root.addChild(spinner);

        cc.tween(spinner)
            .by(1, { angle: -360 })
            .repeatForever()
            .start();

        // 文字
        const labelNode = new cc.Node("Hint");
        const label = labelNode.addComponent(cc.Label);
        label.fontSize = 28;
        label.lineHeight = 36;
        labelNode.color = cc.Color.WHITE;
        labelNode.setPosition(0, -30);
        root.addChild(labelNode);

        scene.addChild(root);
        cc.game.addPersistRootNode(root);

        this._fallbackNode = root;
        this._fallbackLabel = label;

        return root;
    }
}