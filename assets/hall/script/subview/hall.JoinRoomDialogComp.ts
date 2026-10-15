// @import
import ErrorHintFactory from "../../../comm/script/ErrorHintFactory";
// TODO: 按项目实际目录调整 LoadingManager 的路径
import { LoadingManager } from "../../../resources/components/scripts/Loading/LoadingManager";

// @const
const { ccclass } = cc._decorator;

/** 加入房间 loading 的兜底超时(秒), 防止服务端无响应时一直转圈 */
const JOIN_LOADING_TIMEOUT_SEC = 10;

/**
 * 加入房间对话框组件
 */
@ccclass
export default class JoinRoomDialogComp extends cc.Component {
    /**
     * 当前数字
     */
    _strCurrNum: string = "";

    // /**
    //  * onLoad
    //  */
    // onLoad(): void {
    // }

    /**
     * start
     */
    start(): void {
        // 注册 UI 事件
        __regUIEvent(this);

        // 增加缓动效果
        cc.tween(cc.find("Mask", this.node))
            .to(0.00, { opacity: 0, })
            .to(0.48, { opacity: 160, })
            .start();

        cc.tween(cc.find("PrimeDialog", this.node))
            .to(0.00, { position: cc.v3(0, 0), opacity: 128, })
            .to(0.12, { opacity: 255, scale: 1.20, })
            .to(0.12, { opacity: 255, scale: 1.00, })
            .start();
    }

    // /**
    //  * update
    //  * 
    //  * @param nDeltaTime 变化时间
    //  */
    // update(nDeltaTime: number): void {
    // }

    /**
     * 隐藏加入房间 loading.
     * 加入成功 / 失败的消息处理里也可调用: HallScene 中拿到 JoinRoomRes 后
     * 直接 LoadingManager.hide() 即可, 这里的定时器只是兜底.
     */
    hideJoinLoading(): void {
        this.unschedule(this.hideJoinLoading);
        LoadingManager.hide();
    }

    /**
     * 销毁时确保 loading 被关掉
     */
    onDestroy(): void {
        this.unschedule(this.hideJoinLoading);
        LoadingManager.hide();
    }

    /**
     * 当数字输入完成
     * 
     * @param nNum 数字
     * @override
     */
    onJoinRoom(nNum: number): void {
        cc.log(`数字 = ${nNum}`);
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 注册 UI 时间
 * 
 * @param SELF this 指针
 */
function __regUIEvent(SELF: JoinRoomDialogComp): void {
    if (null == SELF) {
        return;
    }

    // 关闭对话
    cc.find("PrimeDialog/Top/Button_Close_", SELF.node)
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            // 增加缓动效果
            cc.tween(cc.find("Mask", SELF.node))
                .to(0.12, { opacity: 0 })
                .start();

            cc.tween(cc.find("PrimeDialog", SELF.node))
                .to(0.12, { position: cc.v3(0, 0), opacity: 128, scale: 0.84 })
                .call(() => { SELF.node.destroy(); })
                .start();
        }
    );

    // 数字按钮事件, 0 ~ 9
    for (let nNum = 0; nNum <= 9; nNum++) {
        cc.find(`PrimeDialog/Center/ButtonArea/Button_Num_${nNum}_`, SELF.node)
            .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                SELF._strCurrNum = SELF._strCurrNum || "";

                if (SELF._strCurrNum.length >= 6) {
                    SELF._strCurrNum = SELF._strCurrNum.substring(0, 5);
                }

                SELF._strCurrNum += nNum.toString();

                // 更新当前数字
                __updateCurrNumDisplay(SELF);
            }
        );
    }

    // "重输" 按钮点击事件
    cc.find("PrimeDialog/Center/ButtonArea/Button_Reset_", SELF.node)
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            // 清除当前数字
            SELF._strCurrNum = "";
            __updateCurrNumDisplay(SELF);
        }
    );

    // "加入" 按钮点击事件
    cc.find("PrimeDialog/Center/ButtonArea/Button_JoinRoom_", SELF.node)
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            let strCurrNum = SELF._strCurrNum;

            // 房号必须为 6 位数字
            if (null == strCurrNum ||
                6 != strCurrNum.length ||
                !/^\d{6}$/.test(strCurrNum)) {
                // 显示错误提示
                let oErrorHint = ErrorHintFactory.getCreatedHint();
                if (null != oErrorHint) {
                    oErrorHint
                        .putErrorCode(1)
                        .putErrorMsg("请输入正确的房间号")
                        .renewDisplay();
                } else {
                    cc.warn("请输入正确的房间号");
                }

                return;
            }

            // 已在加入中, 忽略重复点击
            if (LoadingManager?.isShowing()) {
                return;
            }

            // 显示 loading, 并设置兜底超时
            LoadingManager.show("正在加入房间...");
            SELF.unschedule(SELF.hideJoinLoading);
            SELF.scheduleOnce(SELF.hideJoinLoading, JOIN_LOADING_TIMEOUT_SEC);

            if (null != SELF.onJoinRoom) {
                SELF.onJoinRoom(Number.parseInt(strCurrNum));
            } else {
                SELF.hideJoinLoading();
            }
        }
    );
}

/**
 * 更新当前数字
 * 
 * @param SELF this 指针
 */
function __updateCurrNumDisplay(SELF: JoinRoomDialogComp): void {
    if (null == SELF) {
        return;
    }

    // 获取字符串数字
    let strCurrNum = SELF._strCurrNum;

    if (null == strCurrNum || 
          "" == strCurrNum) {
        cc.find("PrimeDialog/Center/NumText/PleaseEnterNum", SELF.node).active = true;
        cc.find("PrimeDialog/Center/NumText/CurrNum", SELF.node).active = false;
        return;
    }

    cc.find("PrimeDialog/Center/NumText/PleaseEnterNum", SELF.node).active = false;
    cc.find("PrimeDialog/Center/NumText/CurrNum", SELF.node).active = true;

    for (let nPos = 0; nPos < 6; nPos++) {
        // 获取当前位置数字
        let strN = strCurrNum.charAt(nPos);

        let oSpriteN = null;

        if (null == strN || 
              "" == strN) {
            // 用横线代替
            oSpriteN = cc.find("PrimeDialog/Center/NumText/NumX", SELF.node)
                .getComponent(cc.Sprite)
                .spriteFrame;
        } else {
            // 真正的数字
            oSpriteN = cc.find(`PrimeDialog/Center/ButtonArea/Button_Num_${strN}_/Background/N`, SELF.node)
                .getComponent(cc.Sprite)
                .spriteFrame;
        }

        cc.find(`PrimeDialog/Center/NumText/CurrNum/Pos_${nPos}_/N`, SELF.node)
            .getComponent(cc.Sprite)
            .spriteFrame = oSpriteN;
    }
}