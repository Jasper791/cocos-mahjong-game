import LoadingWndComp from "../LoadingWndComp";

/**
 * 加载窗口管理器。
 *
 * 使用方式与 AlertDialogFactory 一致：
 * 先通过 initByNode 初始化场景中的 LoadingWnd，之后再调用 show/hide。
 */
export class LoadingManager {

    /** 缓存节点 */
    private static _cachedNode: cc.Node = null;

    /** 私有化类默认构造器 */
    private constructor() {
    }

    /**
     * 根据场景节点初始化。
     */
    public static initByNode(node: cc.Node): void {

        if (!node) {
            return;
        }

        this._cachedNode = node;
        cc.game.addPersistRootNode(node);

        if (!node.getComponent(LoadingWndComp)) {
            node.addComponent(LoadingWndComp);
        }

        node.getComponent(LoadingWndComp).hide();
    }

    /**
     * 获取已初始化的 Loading 组件。
     */
    public static getCreatedLoading(): LoadingWndComp {

        if (!this._cachedNode || !this._cachedNode.isValid) {
            return null;
        }

        return this._cachedNode.getComponent(LoadingWndComp);
    }

    /**
     * 显示 Loading。
     */
    public static show(text: string = "Loading..."): void {

        const loading = this.getCreatedLoading();
        if (!loading) {
            cc.warn("LoadingManager 尚未初始化，请先调用 initByNode");
            return;
        }

        loading.putHint(text).putCurrProgress(0).renewDisplay(true);
    }

    /**
     * 隐藏 Loading。
     */
    public static hide(): void {

        const loading = this.getCreatedLoading();
        if (loading) {
            loading.hide();
        }
    }

    /**
     * 修改提示文字。
     */
    public static setText(text: string): void {

        const loading = this.getCreatedLoading();
        if (loading) {
            loading.putHint(text).renewDisplay(true);
        }
    }

    /**
     * 设置进度。
     */
    public static setProgress(progress: number): void {

        const loading = this.getCreatedLoading();
        if (loading) {
            loading.putCurrProgress(progress).renewDisplay(true);
        }
    }

    /**
     * 设置进度和文字。
     */
    public static setProgressWithText(progress: number, text: string): void {

        const loading = this.getCreatedLoading();
        if (loading) {
            loading.putHint(text).putCurrProgress(progress).renewDisplay(true);
        }
    }

    /**
     * 是否显示。
     */
    public static isShowing(): boolean {

        const loading = this.getCreatedLoading();
        return !!loading && loading.node.active;
    }
}
