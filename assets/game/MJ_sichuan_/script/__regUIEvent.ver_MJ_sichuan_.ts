//#region @import
import AppSetting from "../../../bizdata/script/AppSetting";
import AudioMajordomo from "../../../comm/script/AudioMajordomo";
import ConfirmDialogFactory from "../../../comm/script/ConfirmDialogFactory";
import DissolveRommDialogConfirmComp from "./subview/DissolveRoomConfirmDialogComp.ver_MJ_sichuan_";
import DissolveRoomDialogConfirmFactory from "./subview/DissolveRoomConfirmDialogFactory.ver_MJ_sichuan_";
import GlobalDef from "../../../comm/script/GlobalDef";
import MahjongTableComp from "./table/MahjongTableComp_sc";
import MJ_sichuan_Scene from "./MJ_sichuan_Scene";
import MsgBus from "../../../comm/script/MsgBus";
import PrefabXFactory from "../../../comm/script/PrefabXFactory";
import RoomInfoDialogComp from "./subview/RoomInfoDialogComp_sc";
import RuleSetting from "./RuleSetting_sc";
import UserData from "../../../bizdata/script/UserData";
import { mod_chatServerProtocol, mod_MJ_sichuan_Protocol } from "./msg/AllMsg.ver_MJ_sichuan_";
//#endregion

let _nQuitTimeoutId: number = 0;

export function clearQuitTimeout(): void {
    if (_nQuitTimeoutId > 0) {
        clearTimeout(_nQuitTimeoutId);
        _nQuitTimeoutId = 0;
        cc.log("[QuitRoomTimeout] 已清除超时定时器");
    }
}

function __setQuitTimeout(SELF: MJ_sichuan_Scene): void {
    clearQuitTimeout();
    _nQuitTimeoutId = setTimeout(() => {
        _nQuitTimeoutId = 0;

        // 多人房间退出会先进入解散投票, 服务端不会立即返回退出成功.
        // 超时不能自行退出或清空房间数据, 只做一次房间状态探测,
        // 房间是否已经结束由服务端的回包 ( -30001 / 解散成功 / 同步数据为空 ) 决定.
        if (null == SELF || SELF.isLeavingRoom()) {
            return;
        }

        cc.warn("[QuitRoomTimeout] 超时未收到退出回包, 仅探测房间状态, 不自行退出");
        SELF.setProbingRoom(true);
        MsgBus.getInstance().sendMsg(
            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._SyncRoomDataCmd,
            mod_MJ_sichuan_Protocol.msg.SyncRoomDataCmd.create({
            })
        );
    }, 60000);
    cc.log("[QuitRoomTimeout] 已设置 60 秒超时探测");
}

function __sendQuitMsg(SELF: MJ_sichuan_Scene, nMsgCode: number, oMsgBody: any): void {
    MsgBus.getInstance().sendMsg(nMsgCode, oMsgBody);
    __setQuitTimeout(SELF);
}

/**
 * 注册场景 UI 事件
 * 
 * @param SELF this 指针
 * @param oRuleSetting 规则设置
 * 
 * @see {SELF.showChiPengGangHuOpHint}
 */
export function __regUIEvent(SELF: MJ_sichuan_Scene, oRuleSetting: RuleSetting): void {
    if (null == SELF) {
        return;
    }

    // 房间信息按钮
    cc.find("Canvas/InteractionArea/Button_RoomInfo_").on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            cc.find("Canvas/SubViewPlaceHolder/RoomInfoDialog").active = true;
            cc.find("Canvas/SubViewPlaceHolder/RoomInfoDialog")
                .getComponent(RoomInfoDialogComp)
                .renewDisplay();
        }
    );

    // 邀请好友
    cc.find("Canvas/InteractionArea/Button_Invite_").on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            let strShareAppURL = GlobalDef._strShareAppURL + "?jr=" + SELF._nRoomId.toString(36);

            // 标题
            let strCaption = "【四川麻将】房间号：" + SELF._nRoomId;

            // 描述
            let strDesc = oRuleSetting.getMaxPlayerAndMaxRoundDesc() + "，" + oRuleSetting.getPaymentWayDesc()
                + "\n" + oRuleSetting.getPlayMethodDesc();

            let strFull = strCaption + "\n" + strDesc + "\n" + strShareAppURL;
            cc.log(`邀请好友文案:\n${strFull}`);

            // 复制到剪贴板（原生环境用 jsb，网页环境用 navigator.clipboard）
            if (cc.sys.isNative) {
                (<any>jsb).copyTextToClipboard && (<any>jsb).copyTextToClipboard(strFull);
                return Promise.resolve(true);
            }

            // 2. 现代 API（需要 HTTPS + 用户手势）
            if (navigator.clipboard && (<any>window).isSecureContext) {
                return navigator.clipboard.writeText(strFull)
                    .then(() => true)
                    .catch(() => fallbackCopy(strFull));
            }

            // 3. 兜底方案
            return Promise.resolve(fallbackCopy(strFull));

            // PrefabXFactory.useSpecifyFactoryCreate("share", "sha2.ShareAppDialogFactory", (oDialogNode) => {
            //     if (null == oDialogNode) {
            //         return;
            //     }

            //     // App 分享链接
            //     let strShareAppURL = GlobalDef._strShareAppURL + "?jr=" + SELF._nRoomId.toString(36);
            //     cc.log(`App 分享链接, shareAppURL = ${strShareAppURL}`);

            //     cc.find("Canvas/SubViewPlaceHolder").addChild(oDialogNode);

            //     oDialogNode.getComponent("sha2.ShareAppDialogComp")
            //         .putCaption("【四川麻将】房间号：" + SELF._nRoomId)
            //         .putDesc(oRuleSetting.getMaxPlayerAndMaxRoundDesc() + "，" + oRuleSetting.getPaymentWayDesc() + "\n" + oRuleSetting.getPlayMethodDesc())
            //         .putLinkAddr(strShareAppURL)
            //         .renewDisplay();
            // });
        }
    );

    function fallbackCopy(text: string): boolean {
        const textarea = document.createElement('textarea');
        textarea.value = text;

        // 防止页面滚动和键盘弹出（iOS 很重要）
        textarea.style.position = 'fixed';
        textarea.style.top = '0';
        textarea.style.left = '0';
        textarea.style.opacity = '0';
        textarea.setAttribute('readonly', 'readonly');

        document.body.appendChild(textarea);

        let ok = false;
        try {
            // iOS 需要用 Range 选中
            if (/ipad|iphone|ipod/i.test(navigator.userAgent)) {
                const range = document.createRange();
                range.selectNodeContents(textarea);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);
                textarea.setSelectionRange(0, text.length);
            } else {
                textarea.select();
            }
            ok = document.execCommand('copy');
        } catch (e) {
            ok = false;
        }

        document.body.removeChild(textarea);
        return ok;
    };

    // 更多按钮点击事件
    __button_more_onTouchEnd(SELF);
    __button_quitRoom_onTouchEnd(SELF);
    __button_setting_onTouchEnd(SELF);
    __autoHideListen_onTouchEnd(SELF);

    // 快速消息、表情动画点击事件
    __button_quickMsg_onTouchEnd(SELF);
    __button_emoji_onTouchEnd(SELF);

    // 注册麻将碰、杠、胡按钮事件（四川麻将不可吃牌）
    __button_peng_onTouchEnd(SELF);
    __button_gang_onTouchEnd(SELF);
    __button_hu_onTouchEnd(SELF);
    __button_guo_onTouchEnd(SELF);
}

///////////////////////////////////////////////////////////////////////

//#region 更多区域按钮逻辑
/**
 * 更多按钮事件
 * 
 * @param SELF 
 */
function __button_more_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    if (null == SELF) {
        return;
    }

    cc.find("Canvas/InteractionArea/Button_More_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            __showMoreArea();
        });
}

/**
 * 显示更多区域
 */
function __showMoreArea(): void {
    // 激活节点
    cc.find("Canvas/MoreArea").active = true;

    cc.tween(cc.find("Canvas/InteractionArea/Button_More_"))
        .to(0.1, { scale: 0, })
        .start();

    let oPrimeArea = cc.find("Canvas/MoreArea/PrimeArea");
    let nViewWidth = Math.ceil(cc.find("Canvas").width);

    cc.tween(oPrimeArea)
        .to(0.2, { x: -((nViewWidth - oPrimeArea.width) >> 1), })
        .start();

    cc.tween(cc.find("Canvas/MoreArea/PrimeArea/Button_Setting_"))
        .by(0.2, { x: -24, })
        .by(0.2, { x: +24, })
        .start();

    cc.tween(cc.find("Canvas/MoreArea/PrimeArea/Button_QuitRoom_"))
        .delay(0.2)
        .by(0.2, { x: -24, })
        .by(0.2, { x: +24, })
        .start();
}

/**
 * 退出房间按钮点击事件
 */
function __button_quitRoom_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    if (null == SELF) {
        return;
    }

    // 【修复】添加节点 null 检查
    let oBtnQuitRoom = cc.find("Canvas/MoreArea/PrimeArea/Button_QuitRoom_");
    if (null == oBtnQuitRoom) {
        cc.warn("Button_QuitRoom_ 节点不存在, 跳过事件注册");
        return;
    }

    oBtnQuitRoom.on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            __hideMoreArea();

            // 获取当前牌局
            const nCurrRoundIndex = SELF._nCurrRoundIndex;
            // 获取当前玩家数量
            const nCurrPlayerCount = SELF._nCurrPlayerCount;
            // 获取房主 Id
            const nRoomOwnerId = SELF._nRoomOwnerId;
            let bIsRoomOwner = (UserData.getMyData().getUserId() == nRoomOwnerId);

            cc.log(`[QuitRoom] nCurrPlayerCount=${nCurrPlayerCount}, nCurrRoundIndex=${nCurrRoundIndex}, bIsRoomOwner=${bIsRoomOwner}`);

            // 如果房间只有一个人，允许直接退出/解散
            if (nCurrPlayerCount <= 1) {
                cc.log(`[QuitRoom] 房间只有 ${nCurrPlayerCount} 人, 允许直接退出`);

                const nMsgCode = bIsRoomOwner
                    ? mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._DissolveTheRoomCmd
                    : mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._QuitRoomCmd;
                const oCmd = bIsRoomOwner
                    ? mod_MJ_sichuan_Protocol.msg.DissolveTheRoomCmd.create({ reason: 1 })
                    : mod_MJ_sichuan_Protocol.msg.QuitRoomCmd.create({});

                let oConfirmDialog = ConfirmDialogFactory.getCreatedDialog();
                if (null == oConfirmDialog) {
                    __sendQuitMsg(SELF, nMsgCode, oCmd);
                    return;
                }

                oConfirmDialog
                    .putContentWordz(bIsRoomOwner ? "当前房间只有您一人，是否确定解散房间？" : "当前房间只有您一人，是否确定退出房间？")
                    .renewDisplay();

                oConfirmDialog.onCancel = () => {
                    oConfirmDialog.hide();
                }

                oConfirmDialog.onOK = () => {
                    oConfirmDialog.hide();
                    cc.log(`[QuitRoom] 确认退出, 发送 ${bIsRoomOwner ? "DissolveTheRoomCmd" : "QuitRoomCmd"}`);
                    __sendQuitMsg(SELF, nMsgCode, oCmd);
                }
                return;
            }

            if (nCurrRoundIndex < 0) {
                // 获取房主 Id
                const nRoomOwnerId = SELF._nRoomOwnerId;
                let bIsRoomOwner = (UserData.getMyData().getUserId() == nRoomOwnerId);

                let oConfirmDialog = ConfirmDialogFactory.getCreatedDialog();
                if (null == oConfirmDialog) {
                    cc.warn("ConfirmDialog 为空, 直接发送指令");
                    if (bIsRoomOwner) {
                        __sendQuitMsg(SELF,
                            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._DissolveTheRoomCmd,
                            mod_MJ_sichuan_Protocol.msg.DissolveTheRoomCmd.create({
                                reason: 1,
                            })
                        );
                    } else {
                        __sendQuitMsg(SELF,
                            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._QuitRoomCmd,
                            mod_MJ_sichuan_Protocol.msg.QuitRoomCmd.create({
                            })
                        );
                    }
                    return;
                }

                if (bIsRoomOwner) {
                    // 如果是房主, 那么走解散逻辑
                    oConfirmDialog
                        .putContentWordz("牌局尚未开始，是否确定解散当前房间？")
                        .renewDisplay();

                    oConfirmDialog.onCancel = () => {
                        oConfirmDialog.hide();
                    }

                    oConfirmDialog.onOK = () => {
                        oConfirmDialog.hide();
                        __sendQuitMsg(SELF,
                            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._DissolveTheRoomCmd,
                            mod_MJ_sichuan_Protocol.msg.DissolveTheRoomCmd.create({
                                reason: 1,
                            })
                        );
                    }
                } else {
                    // 如果不是房主, 那么走退出房间逻辑...
                    oConfirmDialog
                        .putContentWordz("是否确定退出当前房间？")
                        .renewDisplay();

                    oConfirmDialog.onCancel = () => {
                        oConfirmDialog.hide();
                    }

                    oConfirmDialog.onOK = () => {
                        oConfirmDialog.hide();
                        __sendQuitMsg(SELF,
                            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._QuitRoomCmd,
                            mod_MJ_sichuan_Protocol.msg.QuitRoomCmd.create({
                            })
                        );
                    }
                }

                return;
            }

            DissolveRoomDialogConfirmFactory.createAsync((oNewDialog) => {
                if (null == oNewDialog) {
                    cc.warn("DissolveRoomConfirmDialog 加载失败, 直接发送解散指令");
                    __sendQuitMsg(SELF,
                        mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._DissolveTheRoomCmd,
                        mod_MJ_sichuan_Protocol.msg.DissolveTheRoomCmd.create({
                            reason: 1,
                        })
                    );
                    return;
                }

                oNewDialog.getComponent(DissolveRommDialogConfirmComp).onDissolveRoom = (nSelectedReason) => {
                    __sendQuitMsg(SELF,
                        mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._DissolveTheRoomCmd,
                        mod_MJ_sichuan_Protocol.msg.DissolveTheRoomCmd.create({
                            reason: nSelectedReason,
                        })
                    );

                    oNewDialog.destroy();
                };

                cc.Canvas.instance.node.addChild(oNewDialog);
            });
        }
    );
}

/**
 * 设置按钮点击事件
 * 
 * @param SELF this 指针
 */
function __button_setting_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    if (null == SELF) {
        return;
    }

    cc.find("Canvas/MoreArea/PrimeArea/Button_Setting_").on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            __hideMoreArea();

            PrefabXFactory.useSpecifyFactoryCreate("setting", "xett.SettingDialogFactory", (oDialogNode) => {
                // 添加保存事件
                oDialogNode.getComponent("xett.SettingDialogComp").onChanged = () => {
                    if (AppSetting.getInstance()._bEnableBGMusic) {
                        // 继续播放背景音乐
                        AudioMajordomo.getInstance().resumeBGMusic();
                    } else {
                        // 停止播放背景音乐
                        AudioMajordomo.getInstance().stopBGMusic();
                    }

                    AudioMajordomo.getInstance().putEnableSound(AppSetting.getInstance()._bEnableSound);
                    AudioMajordomo.getInstance().putEnableVoice(AppSetting.getInstance()._bEnableVoice);
                }

                cc.find("Canvas/SubViewPlaceHolder").addChild(oDialogNode);
            });
        }
    );
}

/**
 * 自动隐藏
 * 
 * @param SELF this 指针
 */
function __autoHideListen_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    cc.find("Canvas/MoreArea/AutoHideListen").on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            __hideMoreArea();
        }
    );
}

/**
 * 隐藏更多区域
 */
function __hideMoreArea(): void {
    cc.tween(cc.find("Canvas/MoreArea/PrimeArea"))
        .by(0.1, { x: -500, })
        .call(() => { cc.find("Canvas/MoreArea").active = false; })
        .start();

    cc.tween(cc.find("Canvas/InteractionArea/Button_More_"))
        .delay(0.1)
        .to(0.1, { scale: 1.6, })
        .start();
}
//#endregion

//#region 快速消息、表情动画
/**
 * 表情动画按钮点击事件
 * 
 * @param SELF this 指针
 */
function __button_quickMsg_onTouchEnd(SELF: MJ_sichuan_Scene) {
    if (null == SELF) {
        return;
    }

    cc.find("Canvas/InteractionArea/Button_QuickMsg_").on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            PrefabXFactory.useSpecifyFactoryCreate("chat", "chat.QuickMsgSelectWndFactory", (oWndNode) => {
                cc.find("Canvas/SubViewPlaceHolder").addChild(oWndNode);
                oWndNode.getComponent("chat.QuickMsgSelectWndComp").onSelected = (nMsgId: number) => {
                    // 发送消息
                    MsgBus.getInstance().sendMsg(
                        mod_chatServerProtocol.msg.ChatServerMsgCodeDef._SendQuickMsgCmd,
                        mod_chatServerProtocol.msg.SendQuickMsgCmd.create({
                            msgId: nMsgId,
                        })
                    );
                }
            });
        }
    );
}

/**
 * 表情动画按钮点击事件
 * 
 * @param SELF this 指针
 */
function __button_emoji_onTouchEnd(SELF: MJ_sichuan_Scene) {
    if (null == SELF) {
        return;
    }

    cc.find("Canvas/InteractionArea/Button_Emoji_").on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            PrefabXFactory.useSpecifyFactoryCreate("chat", "chat.EmojiSelectWndFactory", (oWndNode) => {
                cc.find("Canvas/SubViewPlaceHolder").addChild(oWndNode);
                oWndNode.getComponent("chat.EmojiSelectWndComp").onSelected = (nEmojiId: number) => {
                    // 发送消息
                    MsgBus.getInstance().sendMsg(
                        mod_chatServerProtocol.msg.ChatServerMsgCodeDef._SendEmojiCmd,
                        mod_chatServerProtocol.msg.SendEmojiCmd.create({
                            emojiId: nEmojiId,
                        })
                    );
                }
            });
        }
    );
}
//#endregion

//#region 碰、杠、胡、过按钮事件
/**
 * 碰牌按钮事件
 * 
 * @param SELF this 指针
 */
function __button_peng_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    if (null == SELF) {
        return;
    }

    // "碰" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Peng_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

            cc.log("执行 \"碰\" 操作");

            // 创建并发送 "碰" 指令
            MsgBus.getInstance().sendMsg(
                mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._MahjongPengCmd,
                mod_MJ_sichuan_Protocol.msg.MahjongPengCmd.create({
                })
            );

            // 隐藏操作提示
            SELF.hideChiPengGangHuOpHint();
        });
}

/**
 * 杠牌按钮事件
 * 
 * @param SELF this 指针
 */
function __button_gang_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    if (null == SELF) {
        return;
    }

    // "杠" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Gang_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

            cc.log("执行 \"杠\" 操作");

            // 创建并发送 "杠" 指令
            MsgBus.getInstance().sendMsg(
                mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._MahjongGangCmd,
                mod_MJ_sichuan_Protocol.msg.MahjongGangCmd.create({
                })
            );

            // 隐藏操作提示
            SELF.hideChiPengGangHuOpHint();
        });
}

/**
 * 胡牌按钮事件
 * 
 * @param SELF this 指针
 */
function __button_hu_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    if (null == SELF) {
        return;
    }

    // "胡" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Hu_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

            cc.log("执行 \"胡\" 操作");

            MsgBus.getInstance().sendMsg(
                mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._MahjongHuCmd,
                mod_MJ_sichuan_Protocol.msg.MahjongHuCmd.create({
                })
            );

            // 隐藏操作提示
            SELF.hideChiPengGangHuOpHint();
        });
}

/**
 * 过牌按钮事件
 * 
 * @param SELF this 指针
 */
function __button_guo_onTouchEnd(SELF: MJ_sichuan_Scene): void {
    if (null == SELF) {
        return;
    }

    // "过" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Guo_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

            cc.log("执行 \"过\" 操作");

            // 创建并发送 "过" 指令
            MsgBus.getInstance().sendMsg(
                mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._MahjongGuoCmd,
                mod_MJ_sichuan_Protocol.msg.MahjongGuoCmd.create({
                })
            );

            // 隐藏操作提示
            SELF.hideChiPengGangHuOpHint();
        });
}
//#endregion
