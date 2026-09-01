// @import
import AudioMajordomo from "../../comm/script/AudioMajordomo";
import ModConfig from "./hall.ModConfig";

// @const
const SOUND_UH_HUH = "res/1/audio/Uh_Huh";

/**
 * 美女
 */
export default class MeiNv {
    /**
     * 单例对象
     */
    private static readonly _oInstance = new MeiNv();

    /**
     * 最后点击时间
     */
    private _nLastClickedTime: number = -1;

    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 获取单例对象
     */
    static getInstance(): MeiNv {
        return this._oInstance;
    }

    /**
     * 美女登场
     */
    entry(): void {
        const oGirlImg = cc.find("Canvas/TopPanel/girlImg");
        if (null == oGirlImg) {
            cc.error("girlImg 节点未找到");
            return;
        }

        oGirlImg.on(cc.Node.EventType.TOUCH_END, () => {
            const nCurrTime = Date.now();

            if ((nCurrTime - this._nLastClickedTime) <= 10000) {
                return;
            }

            this._nLastClickedTime = nCurrTime;

            cc.tween(oGirlImg)
                .to(0.1, { scale: 1.1, })
                .to(0.1, { scale: 1.0, })
                .start();

            AudioMajordomo.getInstance().playVoice(
                ModConfig.BUNDLE_NAME,
                SOUND_UH_HUH
            );
        });

        cc.tween(oGirlImg)
            .to(0.24, { x: -580, })
            .start();
    }
}
