// @import
import mod_qrcode = require("../../../comm/script/qrcode/qrcode");
import ScreenshotSaver from "../../../comm/script/ScreenshotSaver";

// @const
const { ccclass } = cc._decorator;

/**
 * 说明
 */
@ccclass
export default class ShareAppDialogComp extends cc.Component {
    /**
     * 标题
     */
    _strCaption: string = null;

    /**
     * 说明
     */
    _strDesc: string = null;

    /**
     * 链接地址
     */
    _strLinkAddr: string = null;

    /**
     * onLoad - 绑定按钮事件，添加缺失的组件
     */
    onLoad(): void {
        cc.log("[ShareAppDialog] onLoad 开始");

        // ===== 关闭按钮 =====
        let oCloseBtn = cc.find("PrimeDialog/Button_Close_", this.node);
        if (oCloseBtn) {
            // 确保有 Button 组件（预制体里已有）
            if (!oCloseBtn.getComponent(cc.Button)) {
                oCloseBtn.addComponent(cc.Button);
            }
            // 绑定点击事件（两种方式都绑定，确保可用）
            oCloseBtn.on(cc.Node.EventType.TOUCH_END, this.__onClickClose, this);
            cc.log("[ShareAppDialog] 关闭按钮绑定成功");
        } else {
            cc.warn("[ShareAppDialog] 未找到关闭按钮: PrimeDialog/Button_Close_");
        }

        // ===== 保存图片按钮 =====
        let oSaveBtn = cc.find("PrimeDialog/Save_Button", this.node);
        if (oSaveBtn) {
            // 动态添加 Button 组件（预制体里只有 Sprite，没有 Button）
            if (!oSaveBtn.getComponent(cc.Button)) {
                let oBtnComp = oSaveBtn.addComponent(cc.Button);
                let oSprite = oSaveBtn.getComponent(cc.Sprite);
                if (oSprite && oBtnComp) {
                    oBtnComp.target = oSaveBtn;
                    oBtnComp.transition = cc.Button.Transition.SCALE;
                    oBtnComp.zoomScale = 1.1;
                    oBtnComp.duration = 0.1;
                    cc.log("[ShareAppDialog] 已为 Save_Button 动态添加 Button 组件");
                }
            }
            // 绑定点击事件
            oSaveBtn.on(cc.Node.EventType.TOUCH_END, this.__onClickSave, this);
            cc.log("[ShareAppDialog] 保存按钮绑定成功");
        } else {
            cc.warn("[ShareAppDialog] 未找到保存按钮: PrimeDialog/Save_Button");
            // 备用方案：打印所有子节点帮助调试
            let oPrime = cc.find("PrimeDialog", this.node);
            if (oPrime) {
                cc.log("[ShareAppDialog] PrimeDialog 子节点:", oPrime.children.map(c => c.name));
            }
        }

        cc.log("[ShareAppDialog] onLoad 完成");
    }

    /**
     * 点击关闭按钮
     */
    private __onClickClose(): void {
        cc.log("[ShareAppDialog] 点击关闭按钮");
        this.node.destroy();
    }

    /**
     * 点击保存图片按钮
     * 功能：1. 同时复制邀请文案到剪贴板（Caption + Desc + 链接）
     *       2. 触发图片保存/下载
     */
    private __onClickSave(): void {
        cc.log("[ShareAppDialog] 点击保存图片按钮");
        // 先复制邀请文案，确保 WebView 中即使下载失败也有文案可以粘贴分享
        __copyInviteTextToClipboard(this);
        // 截图并保存（支持 WebView 调用原生截屏、浏览器下载、全屏长按保存等）
        ScreenshotSaver.captureAndSave(this.node, `share_${Date.now()}`);
    }

    /**
     * 设置标题
     *
     * @param strVal 字符串值
     */
    putCaption(strVal: string): ShareAppDialogComp {
        this._strCaption = strVal;
        return this;
    }

    /**
     * 设置说明
     *
     * @param strVal 字符串值
     */
    putDesc(strVal: string): ShareAppDialogComp {
        this._strDesc = strVal;
        return this;
    }

    /**
     * 设置链接地址
     *
     * @param strVal 字符串值
     */
    putLinkAddr(strVal: string): ShareAppDialogComp {
        this._strLinkAddr = strVal;
        return this;
    }

    /**
     * 刷新显示
     */
    renewDisplay(): void {
        cc.find("PrimeDialog/Center/Caption", this.node)
            .getComponent(cc.Label)
            .string = this._strCaption;

        cc.find("PrimeDialog/Center/Desc", this.node)
            .getComponent(cc.Label)
            .string = this._strDesc;

        // 创建二维码
        __createQRCode(this);
        cc.log("[ShareAppDialog] renewDisplay 完成，二维码已生成");
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 组装邀请文案（标题 + 描述 + 链接）
 */
function __buildInviteText(SELF: ShareAppDialogComp): string {
    const parts: string[] = [];
    if (SELF._strCaption && SELF._strCaption.length > 0) {
        parts.push(SELF._strCaption);
    }
    if (SELF._strDesc && SELF._strDesc.length > 0) {
        parts.push(SELF._strDesc);
    }
    if (SELF._strLinkAddr && SELF._strLinkAddr.length > 0) {
        parts.push(SELF._strLinkAddr);
    }
    const txt = parts.join("\n");
    cc.log(`[ShareAppDialog] 组装邀请文案 (${txt.length} 字):\n${txt}`);
    return txt;
}

/**
 * 复制邀请文案到剪贴板（多方案 fallback，兼容 WebView / 浏览器 / 原生）
 * 方案 A: navigator.clipboard.writeText (现代 HTTPS 浏览器)
 * 方案 B: textarea + document.execCommand('copy') (兼容性最好，兼容 iOS/Android WebView)
 * 方案 C: input + execCommand + iOS 兼容（处理输入法/焦点问题）
 * 方案 D: 弹出 HTML 文本框让用户手动长按复制（所有方案失败时兜底）
 */
function __copyInviteTextToClipboard(SELF: ShareAppDialogComp): void {
    const strText = __buildInviteText(SELF);
    if (!strText || strText.length === 0) {
        cc.warn("[ShareAppDialog] 邀请文案为空，跳过复制");
        return;
    }

    // ===== 方案 A: navigator.clipboard (现代 HTTPS 浏览器) =====
    if (cc.sys.isBrowser && navigator.clipboard && typeof navigator.clipboard.writeText === "function"
        && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
        try {
            navigator.clipboard.writeText(strText)
                .then(() => {
                    cc.log("[ShareAppDialog] 复制成功 (方案A: navigator.clipboard)");
                })
                .catch((err) => {
                    cc.warn("[ShareAppDialog] clipboard 失败，回退方案B:", err);
                    __copyTextByExecCommand(SELF, strText);
                });
            return;
        } catch (e) {
            cc.warn("[ShareAppDialog] clipboard 抛异常，回退方案B:", e);
        }
    }

    // ===== 方案 B/C: textarea/input + execCommand =====
    __copyTextByExecCommand(SELF, strText);
}

/**
 * execCommand 复制（兼容大多数 WebView，尤其是 iOS/Android 内嵌浏览器）
 * 
 * 【关键修复】iOS WKWebView 和 Android WebView 要求 textarea 必须在屏幕可见区域内
 * 才能接受 focus 和 selection。之前把 textarea 放在 top:-2000px + opacity:0 会导致
 * execCommand('copy') 静默失败（返回 false 或 true 但实际没写入剪贴板）。
 * 
 * 修复方案：将 textarea 放在屏幕内 (top:0,left:0)，用 1px 尺寸 + opacity:0.01
 * 使其几乎不可见但仍然可聚焦。
 */
function __copyTextByExecCommand(SELF: ShareAppDialogComp, strText: string): void {
    try {
        const doc: any = document;
        const body: any = doc.body || doc.documentElement;

        // --- 方案 B: textarea (保留换行) ---
        const oTA: any = doc.createElement("textarea");
        oTA.value = strText;
        // 不设 readOnly，iOS WKWebView 对 readonly textarea 的 select() 支持不好
        oTA.style.position = "fixed";
        oTA.style.top = "0px";
        oTA.style.left = "0px";
        oTA.style.width = "1px";
        oTA.style.height = "1px";
        // opacity 不能为 0，iOS 要求 >0 才能聚焦
        oTA.style.opacity = "0.01";
        oTA.style.zIndex = "-1";
        oTA.style.border = "none";
        oTA.style.padding = "0";
        oTA.style.margin = "0";
        // iOS 需要font-size >= 16px 防止自动缩放
        oTA.style.fontSize = "16px";
        oTA.setAttribute("autocomplete", "off");
        oTA.setAttribute("autocorrect", "off");
        oTA.setAttribute("autocapitalize", "off");
        oTA.setAttribute("spellcheck", "false");
        body.appendChild(oTA);

        // 移动端需要先聚焦再选区
        let bCopied = false;
        try {
            // iOS WKWebView: 需要在用户手势触发的同步上下文中调用 focus
            oTA.focus();

            // iOS: 用 setSelectionRange 代替 select()
            const nLen = strText.length;
            oTA.setSelectionRange(0, nLen);

            // Android: select() 仍然需要
            if (typeof oTA.select === "function") {
                oTA.select();
            }

            bCopied = doc.execCommand("copy");
            cc.log("[ShareAppDialog] execCommand('copy') 返回:", bCopied);
        } catch (eCmd1) {
            cc.warn("[ShareAppDialog] textarea execCommand 失败:", eCmd1);
            bCopied = false;
        }

        // 清理 textarea
        try { body.removeChild(oTA); } catch (e) { /* ignore */ }

        if (bCopied) {
            cc.log("[ShareAppDialog] 复制成功 (方案B: textarea execCommand)");
            return;
        }

        // --- 方案 C: 使用 contentEditable div 选中复制 ---
        cc.warn("[ShareAppDialog] 方案B失败，尝试方案C: contentEditable div");
        const oDiv: any = doc.createElement("div");
        oDiv.contentEditable = "true";
        oDiv.style.position = "fixed";
        oDiv.style.top = "0px";
        oDiv.style.left = "0px";
        oDiv.style.width = "1px";
        oDiv.style.height = "1px";
        oDiv.style.opacity = "0.01";
        oDiv.style.zIndex = "-1";
        oDiv.style.fontSize = "16px";
        oDiv.innerText = strText;
        body.appendChild(oDiv);

        try {
            oDiv.focus();
            const range = doc.createRange();
            range.selectNodeContents(oDiv);
            const sel = window.getSelection ? window.getSelection() : doc.getSelection();
            if (sel) {
                sel.removeAllRanges();
                sel.addRange(range);
            }
            bCopied = doc.execCommand("copy");
            cc.log("[ShareAppDialog] 方案C execCommand('copy') 返回:", bCopied);
            if (sel) sel.removeAllRanges();
        } catch (eCmd2) {
            cc.warn("[ShareAppDialog] contentEditable 复制失败:", eCmd2);
            bCopied = false;
        }

        try { body.removeChild(oDiv); } catch (e) { /* ignore */ }

        if (bCopied) {
            cc.log("[ShareAppDialog] 复制成功 (方案C: contentEditable execCommand)");
            return;
        }

    } catch (eOuter) {
        cc.error("[ShareAppDialog] execCommand 复制流程异常:", eOuter);
    }

    // ===== 方案 D: 所有自动复制都失败，弹窗让用户长按手动复制 =====
    cc.warn("[ShareAppDialog] 所有复制方案都失败，使用方案D: 弹窗手动复制");
    __showManualCopyDialog(SELF, strText);
}

/**
 * 手动复制对话框（兜底方案）
 * 弹出全屏文本框 + "完成"按钮，用户可以长按选中全部→复制
 */
function __showManualCopyDialog(SELF: ShareAppDialogComp, strText: string): void {
    const gameContainer = (document.getElementById("Cocos2dGameContainer") as any) || document.body;

    // 遮罩
    const mask = document.createElement("div");
    mask.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2147483645;";

    // 内容框
    const box = document.createElement("div");
    box.style.cssText = `
        position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);
        width:86%;max-width:560px;background:#fff;border-radius:14px;
        padding:24px 20px 18px;z-index:2147483647;
        font-family:sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.35);
    `;

    const title = document.createElement("div");
    title.textContent = "📋 请长按下方文字，选择『复制』";
    title.style.cssText = "color:#222;font-size:17px;font-weight:600;margin-bottom:14px;text-align:center;";

    const ta = document.createElement("textarea");
    ta.value = strText;
    ta.readOnly = true;
    ta.style.cssText = `
        width:100%;min-height:180px;box-sizing:border-box;
        border:1px solid #e0e0e0;border-radius:8px;
        padding:12px 14px;font-size:15px;line-height:1.6;color:#333;
        background:#fafafa;resize:vertical;
    `;
    ta.onfocus = () => {
        try { ta.setSelectionRange(0, 999999); } catch (e) { /* ignore */ }
    };

    const btnClose = document.createElement("div");
    btnClose.textContent = "完成";
    btnClose.style.cssText = `
        margin-top:18px;text-align:center;line-height:44px;
        background:linear-gradient(135deg,#ff7a45,#ff4d4f);color:#fff;
        border-radius:8px;font-size:17px;font-weight:600;cursor:pointer;
    `;

    const closeAll = () => {
        if (mask.parentNode) mask.parentNode.removeChild(mask);
        if (box.parentNode) box.parentNode.removeChild(box);
    };

    btnClose.onclick = () => {
        closeAll();
    };
    mask.onclick = closeAll;

    box.appendChild(title);
    box.appendChild(ta);
    box.appendChild(btnClose);
    gameContainer.appendChild(mask);
    gameContainer.appendChild(box);

    // 尝试自动全选，方便用户直接复制
    setTimeout(() => {
        try {
            ta.focus();
            ta.setSelectionRange(0, 999999);
        } catch (e) { /* ignore */ }
    }, 150);
}

/**
 * 创建二维码
 *
 * @param SELF this 指针
 */
function __createQRCode(SELF: ShareAppDialogComp): void {
    if (null == SELF ||
        null == SELF._strLinkAddr) {
        return;
    }

    let qrCode = mod_qrcode.QRCode(-1, "H");
    qrCode.addData(SELF._strLinkAddr);
    qrCode.make();

    let oG = cc.find("PrimeDialog/Center/QRCodeArea/QRCode", SELF.node)
        .getComponent(cc.Graphics);

    oG.fillColor = cc.Color.BLACK;

    //块宽高
    var tileW = oG.node.width / qrCode.getModuleCount();
    var tileH = oG.node.height / qrCode.getModuleCount();

    for (var nRow = 0; nRow < qrCode.getModuleCount(); nRow++) {
        for (var nCol = 0; nCol < qrCode.getModuleCount(); nCol++) {
            if (!qrCode.isDark(nRow, nCol)) {
                continue;
            }

            var w = (Math.ceil((nCol + 1) * tileW) - Math.floor(nCol * tileW));
            var h = (Math.ceil((nRow + 1) * tileW) - Math.floor(nRow * tileW));
            oG.rect(Math.round(nCol * tileW), Math.round(nRow * tileH), w, h);
            oG.fill();
        }
    }
}
