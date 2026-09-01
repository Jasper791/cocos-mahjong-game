//#region @import
import AppSetting from "../../../bizdata/script/AppSetting";
import AudioMajordomo from "../../../comm/script/AudioMajordomo";
import ConfirmDialogFactory from "../../../comm/script/ConfirmDialogFactory";
import DissolveRommDialogConfirmComp from "./subview/DissolveRoomConfirmDialogComp.ver_MJ_guangdong_";
import DissolveRoomDialogConfirmFactory from "./subview/DissolveRoomConfirmDialogFactory.ver_MJ_guangdong_";
import GlobalDef from "../../../comm/script/GlobalDef";
import MahjongChiChoiceQuestionComp from "./subview/MahjongChiChoiceQuestionComp_gd";
import MahjongChiChoiceQuestionFactory from "./subview/MahjongChiChoiceQuestionFactory_gd";
import MahjongTableComp from "./table/MahjongTableComp_gd";
import MahjongTileDef from "./MahjongTileDef_gd";
import MJ_guangdong_Scene from "./MJ_guangdong_Scene";
import MsgBus from "../../../comm/script/MsgBus";
import PrefabXFactory from "../../../comm/script/PrefabXFactory";
import RoomInfoDialogComp from "./subview/RoomInfoDialogComp_gd";
import RuleSetting from "./RuleSetting_gd";
import UserData from "../../../bizdata/script/UserData";
import SceneXLoader from "../../../comm/script/SceneXLoader";
import CachedData from "../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../bizdata/script/CachingKeyDef";
import { mod_chatServerProtocol, mod_MJ_guangdong_Protocol } from "./msg/AllMsg.ver_MJ_guangdong_";
//#endregion

// 退出房间超时定时器 ID（用于兜底机制）
let _nQuitTimeoutId: number = 0;

/**
 * 清除退出房间超时定时器（供结果处理器调用）
 */
export function clearQuitTimeout(): void {
    if (_nQuitTimeoutId > 0) {
        clearTimeout(_nQuitTimeoutId);
        _nQuitTimeoutId = 0;
        cc.log("[QuitRoomTimeout] 已清除超时定时器");
    }
}

/**
 * 设置退出房间超时兜底（60秒后强制返回大厅，与服务端投票倒计时一致）
 */
function __setQuitTimeout(SELF: MJ_guangdong_Scene): void {
    // 清除旧的定时器
    clearQuitTimeout();

    // 设置新的 60 秒超时
    _nQuitTimeoutId = setTimeout(() => {
        cc.warn("[QuitRoomTimeout] 超时未收到回包，强制返回大厅");
        _nQuitTimeoutId = 0;

        // 清理房间缓存
        CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
        CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);

        // 强制返回大厅
        SceneXLoader.loadHallScene();
    }, 60000);

    cc.log("[QuitRoomTimeout] 已设置 60 秒超时兜底");
}

/**
 * 发送退出房间相关消息并设置超时兜底
 */
function __sendQuitMsg(SELF: MJ_guangdong_Scene, nMsgCode: number, oMsgBody: any): void {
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
export function __regUIEvent(SELF: MJ_guangdong_Scene, oRuleSetting: RuleSetting): void {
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
            PrefabXFactory.useSpecifyFactoryCreate("share", "sha2.ShareAppDialogFactory", (oDialogNode) => {
                if (null == oDialogNode) {
                    return;
                }

                // App 分享链接
                let strShareAppURL = GlobalDef._strShareAppURL + "?jr=" + SELF._nRoomId.toString(36);
                cc.log(`App 分享链接, shareAppURL = ${strShareAppURL}`);

                cc.find("Canvas/SubViewPlaceHolder").addChild(oDialogNode);

                oDialogNode.getComponent("sha2.ShareAppDialogComp")
                    .putCaption("【广东麻将】房间号：" + SELF._nRoomId)
                    .putDesc(oRuleSetting.getMaxPlayerAndMaxRoundDesc() + "，" + oRuleSetting.getPaymentWayDesc() + "\n" + oRuleSetting.getPlayMethodDesc())
                    .putLinkAddr(strShareAppURL)
                    .renewDisplay();
            });
        }
    );

    // 更多按钮点击事件
    __button_more_onTouchEnd(SELF);
    __button_quitRoom_onTouchEnd(SELF);
    __button_setting_onTouchEnd(SELF);
    __autoHideListen_onTouchEnd(SELF);

    // 快速消息、表情动画点击事件
    __button_quickMsg_onTouchEnd(SELF);
    __button_emoji_onTouchEnd(SELF);

    // 注册麻将吃、碰、杠、胡按钮事件
    __button_chi_onTouchEnd(SELF);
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
function __button_more_onTouchEnd(SELF: MJ_guangdong_Scene): void {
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
function __button_quitRoom_onTouchEnd(SELF: MJ_guangdong_Scene): void {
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

            cc.log(`[QuitRoom] nCurrPlayerCount=${nCurrPlayerCount}, nCurrRoundIndex=${nCurrRoundIndex}, bIsRoomOwner=${bIsRoomOwner}, nRoomOwnerId=${nRoomOwnerId}`);

            // 如果房间只有一个人，允许直接退出/解散
            if (nCurrPlayerCount <= 1) {
                cc.log(`[QuitRoom] 房间只有 ${nCurrPlayerCount} 人, 允许直接退出`);
                
                // 房主发送解散指令，非房主发送退出指令
                const nMsgCode = bIsRoomOwner
                    ? mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._DissolveTheRoomCmd
                    : mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._QuitRoomCmd;
                const oCmd = bIsRoomOwner
                    ? mod_MJ_guangdong_Protocol.msg.DissolveTheRoomCmd.create({ reason: 1 })
                    : mod_MJ_guangdong_Protocol.msg.QuitRoomCmd.create({});

                let oConfirmDialog = ConfirmDialogFactory.getCreatedDialog();
                if (null == oConfirmDialog) {
                    cc.log(`[QuitRoom] ConfirmDialog 为空, 直接发送 ${bIsRoomOwner ? "DissolveTheRoomCmd" : "QuitRoomCmd"}`);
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
                            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._DissolveTheRoomCmd,
                            mod_MJ_guangdong_Protocol.msg.DissolveTheRoomCmd.create({
                                reason: 1,
                            })
                        );
                    } else {
                        __sendQuitMsg(SELF,
                            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._QuitRoomCmd,
                            mod_MJ_guangdong_Protocol.msg.QuitRoomCmd.create({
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
                            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._DissolveTheRoomCmd,
                            mod_MJ_guangdong_Protocol.msg.DissolveTheRoomCmd.create({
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
                            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._QuitRoomCmd,
                            mod_MJ_guangdong_Protocol.msg.QuitRoomCmd.create({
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
                        mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._DissolveTheRoomCmd,
                        mod_MJ_guangdong_Protocol.msg.DissolveTheRoomCmd.create({
                            reason: 1,
                        })
                    );
                    return;
                }

                oNewDialog.getComponent(DissolveRommDialogConfirmComp).onDissolveRoom = (nSelectedReason) => {
                    __sendQuitMsg(SELF,
                        mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._DissolveTheRoomCmd,
                        mod_MJ_guangdong_Protocol.msg.DissolveTheRoomCmd.create({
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
function __button_setting_onTouchEnd(SELF: MJ_guangdong_Scene): void {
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
function __autoHideListen_onTouchEnd(SELF: MJ_guangdong_Scene): void {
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
function __button_quickMsg_onTouchEnd(SELF: MJ_guangdong_Scene) {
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
function __button_emoji_onTouchEnd(SELF: MJ_guangdong_Scene) {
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

//#region 吃、碰、杠、胡、过按钮事件
/**
 * 吃牌按钮事件
 * 
 * @param SELF this 指针
 */
function __button_chi_onTouchEnd(SELF: MJ_guangdong_Scene): void {
    if (null == SELF) {
        return;
    }

    // "吃" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Chi_")
        .on(cc.Node.EventType.TOUCH_END, (oEvent: any) => {

        if (null == oEvent || 
            null == oEvent.target) {
            return;
        }

        // 获取麻将吃牌选择题,
        const oChiChoiceQuestion = oEvent.target["custom_chiChoiceQuestion"] as mod_MJ_guangdong_Protocol.msg.ChiChoiceQuestion;
        // 关于 custom_chiChoiceQuestion 这个值是什么时候设置的,
        // 可以参考 MJ_guangdong_Scene#showChiPengGangHuOpHint

        if (null == oChiChoiceQuestion) {
            cc.error("麻将吃牌选择题为空");
            return;
        }

        let nOptionCounter = 0;
        oChiChoiceQuestion.displayOptionA && ++nOptionCounter;
        oChiChoiceQuestion.displayOptionB && ++nOptionCounter;
        oChiChoiceQuestion.displayOptionC && ++nOptionCounter;

        if (nOptionCounter <= 0) {
            cc.error("没有可以选择的选项");
            return;
        }

        if (1 == nOptionCounter) {
            // 如果只有一个选项,
            // 那就不用展示什么选择题了,
            // 直接发送 "吃" 指令
            let nSelectedOption = 0;

            if (oChiChoiceQuestion.displayOptionB) {
                nSelectedOption = 1;
            } else if (oChiChoiceQuestion.displayOptionC) {
                nSelectedOption = 2;
            }

            // 创建并发送指令
            MsgBus.getInstance().sendMsg(
                mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._MahjongChiCmd,
                mod_MJ_guangdong_Protocol.msg.MahjongChiCmd.create({ 
                    selectedOption: nSelectedOption, 
                })
            );

            // 隐藏操作提示
            SELF.hideChiPengGangHuOpHint();
            return;
        }

        // 如果吃牌选项 > 1 个,
        // 那么就需要用户做出选择...
        // 
        // 创建选择题节点
        let oQuestionNode = MahjongChiChoiceQuestionFactory.create();
        let oQuestionComp = oQuestionNode.getComponent(MahjongChiChoiceQuestionComp);
        oQuestionComp.putAllOption(
            oChiChoiceQuestion.chiT, 
            oChiChoiceQuestion.displayOptionA, 
            oChiChoiceQuestion.displayOptionB, 
            oChiChoiceQuestion.displayOptionC
        );
        oQuestionComp.renewDisplay();

        oQuestionComp.onAnswerQuestion = (strOptionX) => {
            let nSelectedOption = 0;

            if ("OptionB" == strOptionX) {
                nSelectedOption = 1;
            } else if ("OptionC" == strOptionX) {
                nSelectedOption = 2;
            }

            // 创建并发送指令
            MsgBus.getInstance().sendMsg(
                mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._MahjongChiCmd,
                mod_MJ_guangdong_Protocol.msg.MahjongChiCmd.create({ 
                    selectedOption: nSelectedOption, 
                })
            );
            oQuestionNode.destroy();
        };

        cc.Canvas.instance.node.addChild(oQuestionNode);

        // 隐藏操作提示
        SELF.hideChiPengGangHuOpHint();
    });
}

/**
 * 碰牌按钮事件
 * 
 * @param SELF this 指针
 */
function __button_peng_onTouchEnd(SELF: MJ_guangdong_Scene): void {
    if (null == SELF) {
        return;
    }

    // "碰" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Peng_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

        cc.log("执行 \"碰\" 操作");

        // 创建并发送 "碰" 指令
        MsgBus.getInstance().sendMsg(
            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._MahjongPengCmd,
            mod_MJ_guangdong_Protocol.msg.MahjongPengCmd.create({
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
function __button_gang_onTouchEnd(SELF: MJ_guangdong_Scene): void {
    if (null == SELF) {
        return;
    }

    // "杠" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Gang_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

        cc.log("执行 \"杠\" 操作");

        // 创建并发送 "杠" 指令
        MsgBus.getInstance().sendMsg(
            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._MahjongGangCmd,
            mod_MJ_guangdong_Protocol.msg.MahjongGangCmd.create({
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
function __button_hu_onTouchEnd(SELF: MJ_guangdong_Scene): void {
    if (null == SELF) {
        return;
    }

    // "胡" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Hu_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

        cc.log("执行 \"胡\" 操作");

        MsgBus.getInstance().sendMsg(
            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._MahjongHuCmd,
            mod_MJ_guangdong_Protocol.msg.MahjongHuCmd.create({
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
function __button_guo_onTouchEnd(SELF: MJ_guangdong_Scene): void {
    if (null == SELF) {
        return;
    }

    // "过" 按钮
    cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea/Button_Guo_")
        .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {

        cc.log("执行 \"过\" 操作");

        // 创建并发送 "过" 指令
        MsgBus.getInstance().sendMsg(
            mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._MahjongGuoCmd,
            mod_MJ_guangdong_Protocol.msg.MahjongGuoCmd.create({
            })
        );

        // 隐藏操作提示
        SELF.hideChiPengGangHuOpHint();
    });
}
//#endregion
