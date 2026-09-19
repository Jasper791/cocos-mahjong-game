const { ccclass, property } = cc._decorator;

@ccclass('EditBoxFix')
export default class EditBoxFix extends cc.Component {

    @property(cc.EditBox)
    public editBox: cc.EditBox = null as any;

    start() {
        if (!this.editBox) {
            this.editBox = this.getComponent(cc.EditBox);
        }
        if (!this.editBox) {
            console.log('[EditBoxFix] 未找到 EditBox 组件！');
            return;
        }

        // 确保绑定 textLabel
        if (!this.editBox.textLabel) {
            const textNode = this.node.getChildByName('TEXT_LABEL');
            if (textNode) {
                this.editBox.textLabel = textNode.getComponent(cc.Label);
                console.log('[EditBoxFix] 手动绑定 TEXT_LABEL 成功');
            } else {
                console.log('[EditBoxFix] 未找到 TEXT_LABEL 子节点！');
            }
        }

        console.log('[EditBoxFix] textLabel exists:', !!this.editBox.textLabel);

        if (this.editBox.textLabel) {
            console.log('[EditBoxFix] 初始 node active:', this.editBox.textLabel.node.active);
            console.log('[EditBoxFix] 初始 node opacity:', this.editBox.textLabel.node.opacity);
        }

        // 绑定事件
        this.editBox.node.on('editing-did-began', this.onFocus, this);
        this.editBox.node.on('text-changed', this.onTextChange, this);
        this.editBox.node.on('editing-did-ended', this.onBlur, this);

        // 初始化强制显示
        this.forceShowLabel();
    }

    onFocus() {
        console.log('[EditBoxFix] 输入开始 - 强制显示 Label');
        this.forceShowLabel();
    }

    onTextChange() {
        if (this.editBox.textLabel) {
            this.editBox.textLabel.string = this.editBox.string;
        }
        console.log('[EditBoxFix] 输入变化 - 当前内容:', this.editBox.string);
        this.forceShowLabel();
    }

    onBlur() {
        if (this.editBox.textLabel) {
            this.editBox.textLabel.string = this.editBox.string;
        }
        console.log('[EditBoxFix] 输入结束 - 最终内容:', this.editBox.string);
    }

    forceShowLabel() {
        if (!this.editBox.textLabel) return;

        // 双重保险：同时设置节点与组件
        this.editBox.textLabel.node.active = true;
        this.editBox.textLabel.node.opacity = 255;
        this.editBox.textLabel.enabled = true;

        console.log(
            '[EditBoxFix] 强制设置后 - active:',
            this.editBox.textLabel.node.active,
            'opacity:',
            this.editBox.textLabel.node.opacity
        );

        // 延迟再设置一次，防止引擎内部覆盖
        this.scheduleOnce(() => {
            if (this.editBox && this.editBox.textLabel) {
                this.editBox.textLabel.node.active = true;
                this.editBox.textLabel.node.opacity = 255;
                console.log('[EditBoxFix] 延迟二次确认 - active:', this.editBox.textLabel.node.active);
            }
        }, 0);
    }
}