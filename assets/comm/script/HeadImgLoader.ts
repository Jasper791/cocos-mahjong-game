/**
 * 头像加载器
 */
export default class HeadImgLoader {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 加载并显示
     * 
     * @param oShowingAtNode 显示节点
     * @param strHeadImg 头像路径 (http 开头为远程 URL, 否则为 resources 本地路径)
     */
    static loadAndShow(oShowingAtNode: cc.Node, strHeadImg: string): void {
        if (null == oShowingAtNode || 
            null == oShowingAtNode.getComponent(cc.Sprite)) {
            return;
        }
        
        if (null == strHeadImg || 
            strHeadImg.length <= 0) {
            return;
        }

        const oSprite = oShowingAtNode.getComponent(cc.Sprite);

        // 判断是远程 URL 还是本地 resources 路径
        if (strHeadImg.startsWith("http://") || strHeadImg.startsWith("https://")) {
            // 远程 URL - 加载 Texture2D, 再用 SpriteFrame 包装
            cc.assetManager.loadRemote(strHeadImg, (oError: Error, oTexture: cc.Texture2D) => {
                if (null != oError) {
                    cc.error(oError);
                    return;
                }

                oSprite.spriteFrame = new cc.SpriteFrame(oTexture);
            });
        } else {
            // 本地 resources 路径 - 加载 Texture2D, 再用 SpriteFrame 包装
            // 注意: 图片 importer 为 texture 时, 必须先加载 Texture2D
            cc.resources.load(strHeadImg, cc.Texture2D, (oError: Error, oTexture: cc.Texture2D) => {
                if (null != oError) {
                    cc.error(oError);
                    return;
                }

                oSprite.spriteFrame = new cc.SpriteFrame(oTexture);
            });
        }
    }
}
