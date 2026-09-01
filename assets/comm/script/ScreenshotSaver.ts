/**
 * 截图保存工具
 *
 * 支持 WebView 调用手机 App 原生截屏/保存到相册，按优先级尝试以下方案：
 *   方案 1: 自研 App 注入接口 window.saveImageToPhotosAlbum(base64, callback)
 *   方案 2: Android JavascriptInterface 对象 window.AndroidNative.saveImageToPhotosAlbum(base64)
 *   方案 3: iOS WKScriptMessageHandler window.webkit.messageHandlers.saveImageToPhotosAlbum
 *   方案 4: 微信 JS-SDK wx.previewImage
 *   方案 5: Cocos 原生 JSB 反射 jsb.reflection.callStaticMethod
 *   方案 6: 浏览器 <a download> 触发下载
 *   方案 7: 全屏 HTML 覆盖图，用户长按保存（兜底）
 */
export default class ScreenshotSaver {
    /**
     * 截取节点（通过其 TempCamera 子节点）并保存到本地/相册
     *
     * @param oNode 包含 TempCamera 子节点的节点
     * @param strFilename 文件名（不含扩展名），如 "room_result_123"
     */
    static captureAndSave(oNode: cc.Node, strFilename: string): void {
        if (null == oNode) {
            cc.warn("[ScreenshotSaver] oNode 为空");
            return;
        }

        cc.log(`[ScreenshotSaver] 开始截图保存流程, filename=${strFilename}`);

        // 获取临时摄像机
        let oTempCamera = cc.find("TempCamera", oNode);
        if (null == oTempCamera) {
            cc.warn("[ScreenshotSaver] 未找到 TempCamera 节点");
            return;
        }

        let oCameraComp = oTempCamera.getComponent(cc.Camera);
        if (null == oCameraComp) {
            cc.warn("[ScreenshotSaver] TempCamera 节点上无 cc.Camera 组件");
            return;
        }

        // 创建 RenderTexture
        let oTempTexture = new cc.RenderTexture();
        oTempTexture.initWithSize(oTempCamera.width, oTempCamera.height);

        // 保存旧的目标纹理
        let oOldTargetTexture = oCameraComp.targetTexture;
        oCameraComp.targetTexture = oTempTexture;
        oCameraComp.render();

        let oData = oTempTexture.readPixels();

        if (!oData || oData.length === 0) {
            cc.error("[ScreenshotSaver] readPixels 返回空数据");
            oCameraComp.targetTexture = oOldTargetTexture;
            return;
        }

        cc.log(`[ScreenshotSaver] 像素读取成功, 字节数=${oData.length}, 尺寸=${oTempTexture.width}x${oTempTexture.height}`);

        // 生成 base64 图片
        let strBase64 = ScreenshotSaver.__renderTextureToBase64(oTempTexture, oData);

        // 恢复相机状态
        oCameraComp.targetTexture = oOldTargetTexture;

        // 保存图片
        ScreenshotSaver.saveBase64Image(strBase64, strFilename);
    }

    /**
     * 保存 base64 图片到本地/相册
     * 按优先级尝试多种方案
     *
     * @param strBase64Data base64 图片数据（含 data:image/jpeg;base64, 前缀）
     * @param strFilename 文件名（不含扩展名）
     */
    static saveBase64Image(strBase64Data: string, strFilename: string): void {
        if (!strBase64Data || strBase64Data.length === 0) {
            cc.error("[ScreenshotSaver] base64 数据为空");
            return;
        }

        let strFullFilename = `${strFilename}.jpg`;
        cc.log(`[ScreenshotSaver] 开始保存图片, filename=${strFullFilename}, base64长度=${strBase64Data.length}`);

        // 方案 1: 自研 App 注入接口 window.saveImageToPhotosAlbum
        if (ScreenshotSaver.__saveByInjectedInterface(strBase64Data, strFullFilename)) {
            return;
        }

        // 方案 2: Android JavascriptInterface 对象 window.AndroidNative
        if (ScreenshotSaver.__saveByAndroidJavascriptInterface(strBase64Data, strFullFilename)) {
            return;
        }

        // 方案 3: iOS WKScriptMessageHandler window.webkit.messageHandlers
        if (ScreenshotSaver.__saveByIOSMessageHandler(strBase64Data, strFullFilename)) {
            return;
        }

        // 方案 4: 微信 JS-SDK
        if (ScreenshotSaver.__saveByWeChatJSSDK(strBase64Data, strFullFilename)) {
            return;
        }

        // 方案 5: Cocos 原生 JSB 反射
        if (ScreenshotSaver.__saveByJSBReflection(strBase64Data, strFullFilename)) {
            return;
        }

        // 方案 6: 浏览器 <a download> 下载
        if (ScreenshotSaver.__saveByAnchorDownload(strBase64Data, strFullFilename)) {
            return;
        }

        // 方案 7: 兜底 - 全屏覆盖图，用户长按保存
        cc.warn("[ScreenshotSaver] 所有自动保存方案均不可用，使用兜底方案: 全屏覆盖图");
        ScreenshotSaver.__showFullscreenImageOverlay(strBase64Data);
    }

    /**
     * 检测是否有原生保存接口可用
     */
    static hasNativeSaveInterface(): boolean {
        // 方案 1: window.saveImageToPhotosAlbum
        if (window["saveImageToPhotosAlbum"] && typeof window["saveImageToPhotosAlbum"] === "function") {
            return true;
        }

        // 方案 2: Android JavascriptInterface
        if (window["AndroidNative"] && typeof window["AndroidNative"]["saveImageToPhotosAlbum"] === "function") {
            return true;
        }

        // 方案 3: iOS WKScriptMessageHandler
        if (window["webkit"] && window["webkit"]["messageHandlers"]
            && window["webkit"]["messageHandlers"]["saveImageToPhotosAlbum"]) {
            return true;
        }

        // 方案 4: 微信 JS-SDK
        if (window["wx"] && typeof window["wx"]["previewImage"] === "function") {
            return true;
        }

        // 方案 5: Cocos 原生 JSB
        if (typeof jsb !== "undefined" && jsb.reflection
            && (cc.sys.os === cc.sys.OS_ANDROID || cc.sys.os === cc.sys.OS_IOS)) {
            return true;
        }

        return false;
    }

    // ===================================================================
    // 内部实现
    // ===================================================================

    /**
     * 将 RenderTexture 像素数据转为 base64 JPEG
     */
    private static __renderTextureToBase64(oTexture: cc.RenderTexture, oData: Uint8Array): string {
        let oHTMLCanvas = document.createElement("canvas");
        let oCtx = oHTMLCanvas.getContext("2d");
        oHTMLCanvas.width = oTexture.width;
        oHTMLCanvas.height = oTexture.height;

        let nRowByteCount = oHTMLCanvas.width * 4;

        // 翻转 Y 轴写入像素
        for (let nRow0 = 0; nRow0 < oHTMLCanvas.height; nRow0++) {
            let nRow1 = oHTMLCanvas.height - 1 - nRow0;
            let oImgData = oCtx.createImageData(oHTMLCanvas.width, 1);
            let nStart = nRow1 * nRowByteCount;

            for (let nI = 0; nI < nRowByteCount; nI++) {
                oImgData.data[nI] = oData[nStart + nI];
            }

            oCtx.putImageData(oImgData, 0, nRow0);
        }

        return oHTMLCanvas.toDataURL("image/jpeg", 0.92);
    }

    /**
     * 方案 1: 自研 App 注入接口 window.saveImageToPhotosAlbum
     * 原生端通过 webView.addJavascriptInterface 或 evaluateJavascript 注入
     */
    private static __saveByInjectedInterface(strBase64Data: string, strFilename: string): boolean {
        let fnSave = window["saveImageToPhotosAlbum"];
        if (!fnSave || typeof fnSave !== "function") {
            return false;
        }

        try {
            cc.log("[ScreenshotSaver] 尝试方案1: window.saveImageToPhotosAlbum");
            // 支持回调或同步返回
            let ret = fnSave(strBase64Data, (bSuccess: boolean, strErr?: string) => {
                if (bSuccess) {
                    cc.log(`[ScreenshotSaver] 方案1成功: 图片已保存到相册, filename=${strFilename}`);
                } else {
                    cc.warn(`[ScreenshotSaver] 方案1失败: ${strErr || "未知错误"}, 回退到下一方案`);
                    // 回退到浏览器下载
                    if (!ScreenshotSaver.__saveByAnchorDownload(strBase64Data, strFilename)) {
                        ScreenshotSaver.__showFullscreenImageOverlay(strBase64Data);
                    }
                }
            });

            // 某些实现可能同步返回 boolean
            if (ret === false) {
                cc.warn("[ScreenshotSaver] 方案1同步返回 false, 尝试下一方案");
                return false;
            }

            return true;
        } catch (e) {
            cc.warn("[ScreenshotSaver] 方案1异常:", e);
            return false;
        }
    }

    /**
     * 方案 2: Android JavascriptInterface 对象 window.AndroidNative.saveImageToPhotosAlbum
     * 原生端通过 webView.addJavascriptInterface(nativeObj, "AndroidNative") 注入
     */
    private static __saveByAndroidJavascriptInterface(strBase64Data: string, strFilename: string): boolean {
        let oAndroidNative = window["AndroidNative"];
        if (!oAndroidNative || typeof oAndroidNative["saveImageToPhotosAlbum"] !== "function") {
            return false;
        }

        try {
            cc.log("[ScreenshotSaver] 尝试方案2: window.AndroidNative.saveImageToPhotosAlbum");
            let ret = oAndroidNative.saveImageToPhotosAlbum(strBase64Data);

            // Android @JavascriptInterface 方法通常同步返回
            if (ret === true || ret === undefined) {
                cc.log(`[ScreenshotSaver] 方案2成功: 图片已保存到相册, filename=${strFilename}`);
                return true;
            }

            cc.warn("[ScreenshotSaver] 方案2返回 false, 尝试下一方案");
            return false;
        } catch (e) {
            cc.warn("[ScreenshotSaver] 方案2异常:", e);
            return false;
        }
    }

    /**
     * 方案 3: iOS WKScriptMessageHandler window.webkit.messageHandlers.saveImageToPhotosAlbum
     * 原生端通过 WKUserContentController.add(self, name: "saveImageToPhotosAlbum") 注册
     */
    private static __saveByIOSMessageHandler(strBase64Data: string, strFilename: string): boolean {
        let oWebkit = window["webkit"];
        if (!oWebkit || !oWebkit["messageHandlers"] || !oWebkit["messageHandlers"]["saveImageToPhotosAlbum"]) {
            return false;
        }

        try {
            cc.log("[ScreenshotSaver] 尝试方案3: window.webkit.messageHandlers.saveImageToPhotosAlbum");
            oWebkit.messageHandlers.saveImageToPhotosAlbum.postMessage({
                action: "saveImageToPhotosAlbum",
                filename: strFilename,
                data: strBase64Data,
            });

            cc.log(`[ScreenshotSaver] 方案3已发送消息到原生端, filename=${strFilename}`);
            // iOS postMessage 无同步返回值，假设发送成功
            return true;
        } catch (e) {
            cc.warn("[ScreenshotSaver] 方案3异常:", e);
            return false;
        }
    }

    /**
     * 方案 4: 微信 JS-SDK wx.previewImage
     * 适用于在微信内置浏览器中打开 H5 的场景
     */
    private static __saveByWeChatJSSDK(strBase64Data: string, strFilename: string): boolean {
        let oWx = window["wx"];
        if (!oWx || typeof oWx["previewImage"] !== "function") {
            return false;
        }

        try {
            cc.log("[ScreenshotSaver] 尝试方案4: 微信 wx.previewImage");
            oWx.previewImage({
                current: strBase64Data,
                urls: [strBase64Data],
            });

            cc.log(`[ScreenshotSaver] 方案4成功: 微信预览图片已弹出, filename=${strFilename}`);
            return true;
        } catch (e) {
            cc.warn("[ScreenshotSaver] 方案4异常:", e);
            return false;
        }
    }

    /**
     * 方案 5: Cocos 原生 JSB 反射调用
     * 适用于 Cocos 构建为原生 App（cc.sys.isNative）的场景
     */
    private static __saveByJSBReflection(strBase64Data: string, strFilename: string): boolean {
        if (typeof jsb === "undefined" || !jsb.reflection) {
            return false;
        }

        try {
            // Android
            if (cc.sys.os === cc.sys.OS_ANDROID) {
                cc.log("[ScreenshotSaver] 尝试方案5: Android JSB 反射 saveImageToAlbum");
                let ret = jsb.reflection.callStaticMethod(
                    "org/cocos2dx/javascript/AppActivity",
                    "saveImageToAlbum",
                    "(Ljava/lang/String;)Z",
                    strBase64Data
                );

                if (ret) {
                    cc.log(`[ScreenshotSaver] 方案5成功: Android 保存到相册, filename=${strFilename}`);
                    return true;
                }

                cc.warn("[ScreenshotSaver] 方案5 Android 返回 false");
                return false;
            }

            // iOS
            if (cc.sys.os === cc.sys.OS_IOS) {
                cc.log("[ScreenshotSaver] 尝试方案5: iOS JSB 反射 saveImageToAlbum:");
                let ret = jsb.reflection.callStaticMethod(
                    "AppController",
                    "saveImageToAlbum:",
                    strBase64Data
                );

                if (ret) {
                    cc.log(`[ScreenshotSaver] 方案5成功: iOS 保存到相册, filename=${strFilename}`);
                    return true;
                }

                cc.warn("[ScreenshotSaver] 方案5 iOS 返回 false");
                return false;
            }
        } catch (e) {
            cc.warn("[ScreenshotSaver] 方案5异常:", e);
        }

        return false;
    }

    /**
     * 方案 6: 浏览器 <a download> 触发下载
     * 适用于 PC 浏览器、Android WebView（部分支持下载）
     */
    private static __saveByAnchorDownload(strBase64Data: string, strFilename: string): boolean {
        if (!cc.sys.isBrowser && !cc.sys.isMobile) {
            return false;
        }

        try {
            cc.log(`[ScreenshotSaver] 尝试方案6: <a download> 下载, filename=${strFilename}`);

            let oDownloadLink = document.createElement("a");
            oDownloadLink.href = strBase64Data;
            oDownloadLink.download = strFilename;
            oDownloadLink.style.display = "none";
            document.body.appendChild(oDownloadLink);

            // 兼容 iOS Safari 等浏览器
            let oMouseEvent;
            if (typeof MouseEvent === "function") {
                oMouseEvent = new MouseEvent("click", {
                    view: window,
                    bubbles: true,
                    cancelable: true,
                });
            } else {
                oMouseEvent = document.createEvent("MouseEvent");
                oMouseEvent.initMouseEvent(
                    "click", true, true, window, 0, 0, 0, 0, 0,
                    false, false, false, false, 0, null
                );
            }
            oDownloadLink.dispatchEvent(oMouseEvent);

            // 延迟移除
            setTimeout(() => {
                if (oDownloadLink.parentNode) {
                    oDownloadLink.parentNode.removeChild(oDownloadLink);
                }
            }, 100);

            cc.log("[ScreenshotSaver] 方案6: 下载已触发");
            return true;
        } catch (e) {
            cc.warn("[ScreenshotSaver] 方案6异常:", e);
            return false;
        }
    }

    /**
     * 方案 7: 全屏 HTML 覆盖图（兜底方案）
     * 用户可长按图片保存或分享到微信等 IM
     */
    private static __showFullscreenImageOverlay(strBase64Data: string): void {
        let oGameContainerElem = document.getElementById("Cocos2dGameContainer") || document.body;

        // 全屏图片
        let oImg = document.createElement("img");
        oImg.src = strBase64Data;
        oImg.style.cssText = "display:block;position:fixed;top:0;left:0;width:100vw;height:100vh;object-fit:contain;background:#000;z-index:2147483646;";

        // 关闭按钮
        let oClose = document.createElement("div");
        oClose.textContent = "× 关闭";
        oClose.style.cssText = "position:fixed;top:12px;right:16px;z-index:2147483647;background:#ff4444;color:#fff;padding:8px 18px;border-radius:24px;font-family:sans-serif;font-size:18px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.4);";
        oClose.title = "点击关闭";

        // 提示文字
        let oTip = document.createElement("div");
        oTip.textContent = "💡 长按图片保存到相册或分享给好友";
        oTip.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;background:rgba(0,0,0,.78);color:#fff;padding:10px 20px;border-radius:24px;font-family:sans-serif;font-size:16px;box-shadow:0 4px 16px rgba(0,0,0,.4);max-width:90vw;text-align:center;";

        let funClose = () => {
            if (oImg.parentNode) oImg.parentNode.removeChild(oImg);
            if (oClose.parentNode) oClose.parentNode.removeChild(oClose);
            if (oTip.parentNode) oTip.parentNode.removeChild(oTip);
        };
        oClose.onclick = funClose;

        oGameContainerElem.appendChild(oImg);
        oGameContainerElem.appendChild(oTip);
        oGameContainerElem.appendChild(oClose);
    }
}
