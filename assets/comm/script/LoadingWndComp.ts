// @const
const { ccclass } = cc._decorator;
const MIN_PROGRESS_REAL = 0.01;
const MIN_PROGRESS_SHOW = 0.10;
const MAX_PROGRESS_REAL = 1.00;

/**
 * 加载窗口组件
 */
@ccclass
export default class LoadingWndComp extends cc.Component {
    /**
     * 当前进度
     */
    _nCurrProgress: number = 0;

    /**
     * 提示
     */
    _strHint: string = "";

    /**
     * 缓存子节点引用，避免在 node.active = false 后 cc.find() 失效
     */
    _oProgressValLabel: cc.Label = null;
    _oProgressBar: cc.ProgressBar = null;
    _oHintLabel: cc.Label = null;
    _oBlockInput: cc.BlockInputEvents = null;

    // /**
    //  * onLoad
    //  */
    // onLoad(): void {
    // }

    // /**
    //  * start
    //  */
    // start(): void {
    // }

    // /**
    //  * update
    //  * 
    //  * @param nDeltaTime 变化时间
    //  */
    // update(nDeltaTime: number): void {
    // }

    /**
     * 设置当前进度
     * 
     * @param nVal 进度值
     */
    putCurrProgress(nVal: number): LoadingWndComp {
        this._nCurrProgress = nVal;
        return this;
    }

    /**
     * 设置提示
     * 
     * @param strVal 提示
     */
    putHint(strVal: string): LoadingWndComp {
        this._strHint = strVal;
        return this;
    }

    /**
     * 初始化缓存子节点引用
     */
    private __initChildRefs(): void {
        if (null != this._oProgressValLabel) {
            return;
        }

        if (null == this.node) {
            return;
        }

        // 确保 node 处于 active 状态才能 find 子节点
        const bWasActive = this.node.active;
        this.node.active = true;

        const oProgressValNode = cc.find("ProgressVal", this.node);
        if (null != oProgressValNode) {
            this._oProgressValLabel = oProgressValNode.getComponent(cc.Label);
        }

        const oProgressBarNode = cc.find("MyProgressBar", this.node);
        if (null != oProgressBarNode) {
            this._oProgressBar = oProgressBarNode.getComponent(cc.ProgressBar);
        }

        const oHintNode = cc.find("Hint", this.node);
        if (null != oHintNode) {
            this._oHintLabel = oHintNode.getComponent(cc.Label);
        }

        this._oBlockInput = this.node.getComponent(cc.BlockInputEvents);

        // 恢复原状态
        this.node.active = bWasActive;
    }

    /**
     * 刷新显示
     * 
     * @param bBlockInput 是否阻断输入 (默认 false, 不阻断其他组件交互)
     */
    renewDisplay(bBlockInput: boolean = false): void {
        let nCurrProgress = this._nCurrProgress;
        nCurrProgress = Math.max(MIN_PROGRESS_REAL, nCurrProgress);
        nCurrProgress = Math.min(MAX_PROGRESS_REAL, nCurrProgress);

        // 先激活 node 以便 cc.find() 查找子节点
        this.node.active = true;

        // 确保子节点引用已缓存
        this.__initChildRefs();

        // 根据参数决定是否阻断输入
        // 默认 false: LoadingWnd 只显示进度，不阻断其他组件的触摸交互
        // 设为 true: 适用于场景加载等必须阻断的场景
        if (null != this._oBlockInput) {
            this._oBlockInput.enabled = bBlockInput;
        }

        if (null != this._oProgressValLabel) {
            this._oProgressValLabel.string = (nCurrProgress * 100).toFixed(0) + "%";
        }

        if (null != this._oProgressBar) {
            this._oProgressBar.progress = Math.max(MIN_PROGRESS_SHOW, nCurrProgress);
        }

        if (null != this._oHintLabel) {
            if (this._oHintLabel.string != this._strHint) {
                this._oHintLabel.string = this._strHint;
                cc.Tween.stopAllByTarget(this._oHintLabel.node);

                // 【修复 Cocos 2.4.x Bug】repeatForever 前面不能有 2+ 个 Action
                // 正确写法：把多个步骤放入 repeatForever(cc.tween().to().to()) 内部
                cc.tween(this._oHintLabel.node)
                    .repeatForever(
                        cc.tween()
                            .to(1, { opacity: 0, })
                            .to(1, { opacity: 255, })
                    )
                    .start();
            }
        }
    }

    /**
     * 隐藏加载对话框
     */
    hide(): void {
        // 【关键修复】先禁用 BlockInputEvents，确保立即解除输入阻塞
        // 否则 LoadingWnd 隐藏过程中仍然会拦截所有按钮点击事件
        if (null != this._oBlockInput) {
            this._oBlockInput.enabled = false;
        } else if (null != this.node) {
            // 兼容未缓存引用的情况
            const oBlockInput = this.node.getComponent(cc.BlockInputEvents);
            if (null != oBlockInput) {
                oBlockInput.enabled = false;
            }
        }

        // 立即隐藏 LoadingWnd
        this.node.active = false;

        // 清除进度 (使用缓存的引用，避免 node.active = false 后 cc.find 失效)
        this._nCurrProgress = 0;
        if (null != this._oProgressBar) {
            this._oProgressBar.progress = MIN_PROGRESS_SHOW;
        }

        // 清除提示文字
        this._strHint = "";
        if (null != this._oHintLabel) {
            cc.Tween.stopAllByTarget(this._oHintLabel.node);
            this._oHintLabel.string = "";
        }
    }
}
