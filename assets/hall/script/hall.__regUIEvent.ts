// @import
import AppSetting from "../../bizdata/script/AppSetting";
import AudioMajordomo from "../../comm/script/AudioMajordomo";
import ConfirmDialogFactory from "../../comm/script/ConfirmDialogFactory";
import ErrorHintFactory from "../../comm/script/ErrorHintFactory";
import GlobalDef from "../../comm/script/GlobalDef";
import HallScene from "./hall.HallScene";
import JoinRoomDialogComp from "./subview/hall.JoinRoomDialogComp";
import JoinRoomDialogFactory from "./subview/hall.JoinRoomDialogFactory";
import JoinRoomResultHandler from "./resulthandler/hall.JoinRoomResultHandler";
import ModConfig from "./hall.ModConfig";
import MsgBus from "../../comm/script/MsgBus";
import { setOnErrorHintCallback } from "../../comm/script/MsgBusHelper";
import NoticeDialogComp from "./subview/hall.NoticeDialogComp";
import NoticeDialogFactory from "./subview/hall.NoticeDialogFactory";
import PrefabXFactory from "../../comm/script/PrefabXFactory";
import ResKeyDef from "../../comm/script/ResKeyDef";
// 注意: 不要静态 import ../../room/script/*（属于 room 子 bundle）
//       hall 主 bundle 初始化时 room bundle 尚未 loadBundle，模块未注册
//       必须点击时用 PrefabXFactory.useSpecifyFactoryCreate 动态加载
import SceneXLoader from "../../comm/script/SceneXLoader";
import UserData from "../../bizdata/script/UserData";
import { Web3WalletManager } from "../../comm/script/Web3WalletManager";
import { mod_hallServerProtocol } from "./msg/hall.AllMsg";
import { LoadingManager } from "../../resources/components/scripts/Loading/LoadingManager";

// @const
const LOCAL_STORAGE_KEY_GAME_PRESETTING: string = "rzf8Tvgi5F4N4WNGnkvQnQEL_GamePreSetting_";
const BUNDLE_CLUB = "club";

/** 加入房间超时时间(秒): 超时无回包则提示并恢复"加入"按钮 */
const JOIN_ROOM_TIMEOUT_SEC = 10;

/**
 * 键和值
 */
type KeyAndVal = {
    /** 关键字 */
    key?: number,
    /** 数值 */
    val?: number,
}

/**
 * 注册场景 UI 事件
 * 
 * @param SELF this 指针
 */
export function __regUIEvent(SELF: HallScene): void {
    //
    // 添加房卡
    //
    const oBtnAddRoomCard = cc.find("Canvas/TopPanel/RoomCardArea/Button_AddRoomCard_");
    if (oBtnAddRoomCard) {
        oBtnAddRoomCard.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                // 播放点击音效
                AudioMajordomo.getInstance().playSound(
                    ModConfig.BUNDLE_NAME,
                    "res/1/audio/ButtonClicked_0_"
                );

                PrefabXFactory.useSpecifyFactoryCreate(
                    "room",
                    "exchangeRoomCardFactory",
                    (oDialogNode) => {
                        if (null == oDialogNode) {
                            return;
                        }

                        // 添加兑换房卡对话框
                        const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                        if (oSubViewPlaceHolder) {
                            oSubViewPlaceHolder.addChild(oDialogNode);
                        }
                    },
                    true
                );
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/TopPanel/RoomCardArea/Button_AddRoomCard_");
    }

    //
    // 刷新玩家信息
    //
    const oRefreshBtn = cc.find("Canvas/TopPanel/RoomCardArea/RefreshButton");
    if (oRefreshBtn) {
        // 确保按钮有 Button 组件（用于正确的触摸响应）
        if (!oRefreshBtn.getComponent(cc.Button)) {
            cc.warn("[hall.__regUIEvent] RefreshButton 没有 cc.Button 组件, 动态添加");
            let oBtn = oRefreshBtn.addComponent(cc.Button);
            oBtn.transition = cc.Button.Transition.SCALE;
            oBtn.zoomScale = 1.1;
            oBtn.duration = 0.1;
        }

        oRefreshBtn.on(
            cc.Node.EventType.TOUCH_END, async (/*oEvent*/) => {
                cc.log("[hall.__regUIEvent] RefreshButton 被点击");

                // 播放点击音效
                AudioMajordomo.getInstance().playSound(
                    ModConfig.BUNDLE_NAME,
                    "res/1/audio/ButtonClicked_0_"
                );

                // 检查 WebSocket 连接状态
                const oMsgBus = MsgBus.getInstance();
                if (!oMsgBus.isReady()) {
                    cc.warn("[hall.__regUIEvent] WebSocket 未就绪, 尝试重新连接");
                    oMsgBus.tryInit();
                    // 使用 ErrorHintComp 显示提示
                    let oHint = ErrorHintFactory.getCreatedHint();
                    if (oHint) {
                        oHint.putErrorCode(-1).putErrorMsg("网络连接中，请稍候...").renewDisplay();
                    }
                    return;
                }

                // 获取钱包地址，如果为空则尝试重新连接钱包
                let walletAddress = Web3WalletManager.getInstance().getWalletAddress();
                cc.log("[hall.__regUIEvent] 当前钱包地址:", walletAddress || "空");

                if (!walletAddress || walletAddress.length === 0) {
                    cc.warn("[hall.__regUIEvent] 钱包地址为空, 尝试重新连接钱包");
                    // 显示连接中提示
                    let oHint = ErrorHintFactory.getCreatedHint();
                    if (oHint) {
                        oHint.putErrorCode(-1).putErrorMsg("正在连接钱包，请稍候...").renewDisplay();
                    }

                    try {
                        walletAddress = await Web3WalletManager.getInstance().connectWallet();
                        cc.log("[hall.__regUIEvent] 钱包重连成功, 地址:", walletAddress);
                    } catch (err) {
                        cc.error("[hall.__regUIEvent] 钱包连接失败:", err);
                        if (oHint) {
                            oHint.putErrorCode(-1).putErrorMsg("钱包连接失败，请重试").renewDisplay();
                        }
                        return;
                    }
                }

                // 再次检查钱包地址
                if (!walletAddress || walletAddress.length === 0) {
                    cc.warn("[hall.__regUIEvent] 钱包地址仍为空, 无法发送请求");
                    let oHint = ErrorHintFactory.getCreatedHint();
                    if (oHint) {
                        oHint.putErrorCode(-1).putErrorMsg("未获取到钱包地址").renewDisplay();
                    }
                    return;
                }

                // 发送刷新指令 (包含钱包地址)
                const cmdObj = mod_hallServerProtocol.msg.GetMyDetailzCmd.create({});
                cmdObj.walletAddress = walletAddress;

                oMsgBus.sendMsg(
                    mod_hallServerProtocol.msg.HallServerMsgCodeDef._GetMyDetailzCmd,
                    cmdObj
                );

                // 隐藏按钮 3 秒，防止重复点击
                oRefreshBtn.active = false;
                cc.log("[hall.__regUIEvent] 刷新玩家信息已发送, walletAddress =", walletAddress);

                // 3 秒后重新显示按钮
                cc.tween(oRefreshBtn)
                    .delay(3)
                    .call(() => {
                        oRefreshBtn.active = true;
                        cc.log("[hall.__regUIEvent] RefreshButton 重新显示");
                    })
                    .start();
            }
        );
        cc.log("[hall.__regUIEvent] RefreshButton 事件绑定成功");
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/TopPanel/RoomCardArea/RefreshButton");
    }

    // 
    // 更多
    // 
    const oMoreBtn = cc.find("Canvas/TopPanel/OtherFunctionArea/MoreButton");
    if (oMoreBtn) {
        oMoreBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                __showMoreArea();
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/TopPanel/OtherFunctionArea/MoreButton");
    }

    //
    // 进入亲友圈
    // 
    const oClubBtn = cc.find("Canvas/MainButtonArea/ClubButton");
    if (oClubBtn) {
        oClubBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                // 加载亲友圈场景
                SceneXLoader.startLoad(BUNDLE_CLUB, ResKeyDef.SCENE_CLUB);
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/MainButtonArea/ClubButton");
    }

    // 
    // 创建麻将房间
    // 
    const oCreateRoomBtn = cc.find("Canvas/MainButtonArea/CreateRoomButton");
    if (oCreateRoomBtn) {
        oCreateRoomBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                PrefabXFactory.useSpecifyFactoryCreate("createroom", "croo.CreateRoomDialogFactory", (oDialogNode) => {
                    if (null == oDialogNode) {
                        return;
                    }

                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oDialogNode);
                    }

                    // 获取自定义组件
                    let oThatComp = oDialogNode.getComponent("croo.CreateRoomDialogComp");

                    oThatComp.onLoadPreSetting = (
                        nGameType0: number,
                        nGameType1: number) => {
                        // 加载预设
                        return __loadRuleItemArray(nGameType0, nGameType1);
                    }

                    // 创建房间
                    oThatComp.onCreateRoom = (
                        nGameType0: number,
                        nGameType1: number,
                        oRuleKeyAndValArray: Array<KeyAndVal>) => {
                        // 保存预设
                        __saveRuleItemArray(
                            nGameType0, nGameType1, oRuleKeyAndValArray
                        );

                        // 创建房间
                        MsgBus.getInstance().sendMsg(
                            mod_hallServerProtocol.msg.HallServerMsgCodeDef._CreateRoomCmd,
                            mod_hallServerProtocol.msg.CreateRoomCmd.create({
                                gameType0: nGameType0,
                                gameType1: nGameType1,
                                ruleItem: oRuleKeyAndValArray,
                            })
                        );
                        console.log(`[hall.__regUIEvent] 创建房间, gameType0 = ${nGameType0}, gameType1 = ${nGameType1}`, 'ruleItem', oRuleKeyAndValArray);
                        oThatComp.close();
                    };
                }, true);
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/MainButtonArea/CreateRoomButton");
    }

    // 
    // 加入房间
    // 
    const oJoinRoomBtn = cc.find("Canvas/MainButtonArea/JoinRoomButton");
    if (oJoinRoomBtn) {
        oJoinRoomBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                JoinRoomDialogFactory.createAsync((oDialogNode) => {
                    if (null == oDialogNode) {
                        return;
                    }

                    // 【修复】存储对话框节点引用，供 JoinRoomResultHandler 在失败时关闭
                    JoinRoomResultHandler.setJoinRoomDialogNode(oDialogNode);

                    // 【修复】设置错误回调:
                    // 当服务端返回 ErrorHintResult (如房间已满、游戏已开始等) 时,
                    // 服务端不会发送 JoinRoomResult, 因此 JoinRoomResultHandler 不会被调用.
                    // 此时 "加入" 按钮处于禁用状态, 需要重新启用, 让玩家可以修改房间号重试.
                    setOnErrorHintCallback(() => {
                         LoadingManager.hide();
                        JoinRoomResultHandler.reEnableJoinRoomDialog();
                    });

                    // 提示 (沿用 ErrorHintFactory, 错误码 -1 表示本地提示)
                    const showJoinHint = (strMsg: string): void => {
                        const oHint = ErrorHintFactory.getCreatedHint();
                        if (oHint) {
                            oHint.putErrorCode(-1).putErrorMsg(strMsg).renewDisplay();
                        }
                    };

                    oDialogNode.getComponent(JoinRoomDialogComp).onJoinRoom = (nNum) => {
                        if (oDialogNode["_bJoining"] || HallScene.isJoinRoomCmdSending()) {
                            cc.log("正在加入房间中, 请勿重复点击");
                            return;
                        }

                        // 本地校验: 空/非数字直接提示, 不发请求
                        if (!Number.isFinite(nNum) || nNum <= 0) {
                            showJoinHint("请输入正确的房间号");
                            return;
                        }

                        oDialogNode["_bJoining"] = true;
                        HallScene.setJoinRoomCmdSending(true);

                        // 每次加入生成一个令牌, 防止上一次的超时回调误伤本次
                        const nToken = (oDialogNode["_nJoinToken"] || 0) + 1;
                        oDialogNode["_nJoinToken"] = nToken;

                        let oJoinBtn = cc.find("PrimeDialog/Center/ButtonArea/Button_JoinRoom_", oDialogNode);
                        if (null != oJoinBtn) {
                            let oBtnComp = oJoinBtn.getComponent(cc.Button);
                            if (null != oBtnComp) {
                                oBtnComp.interactable = false;
                            }
                        }

                        MsgBus.getInstance().sendMsg(
                            mod_hallServerProtocol.msg.HallServerMsgCodeDef._JoinRoomCmd,
                            mod_hallServerProtocol.msg.JoinRoomCmd.create({
                                roomId: nNum,
                            })
                        );

                        // 超时兜底: 服务端一直不回包(如房间不存在)时, 提示并恢复按钮
                        const oHall = HallScene.getInstance();
                        if (oHall) {
                            oHall.scheduleOnce(() => {
                                if (oDialogNode.isValid &&
                                    oDialogNode["_bJoining"] &&
                                    oDialogNode["_nJoinToken"] === nToken) {
                                    showJoinHint("房间不存在或暂时无法加入，请核对房间号");
                                    LoadingManager.hide();
                                    JoinRoomResultHandler.reEnableJoinRoomDialog();
                                }
                            }, JOIN_ROOM_TIMEOUT_SEC);
                        }
                    };

                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oDialogNode);
                    }
                });
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/MainButtonArea/JoinRoomButton");
    }

    // 
    // 活动
    // 
    const oActivityBtn = cc.find("Canvas/BottomPanel/Layout/Button_Activity_");
    if (oActivityBtn) {
        oActivityBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                NoticeDialogFactory.createAsync((oDialogNode) => {
                    if (null == oDialogNode) {
                        return;
                    }

                    oDialogNode.getComponent(NoticeDialogComp)
                        .putDialogType("huodong")
                        .putWebPageURL(GlobalDef._strCdnStaticPageURI + "/activity/index.html?r=" + Math.ceil(Date.now() / 120000))
                        .renewDisplay();

                    // 添加对话框
                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oDialogNode);
                    }
                });
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/BottomPanel/Layout/Button_Activity_");
    }

    // 
    // 客服
    // 
    const oConsumerServiceBtn = cc.find("Canvas/BottomPanel/Layout/Button_ConsumerService_");
    if (oConsumerServiceBtn) {
        oConsumerServiceBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                NoticeDialogFactory.createAsync((oDialogNode) => {
                    if (null == oDialogNode) {
                        return;
                    }

                    oDialogNode.getComponent(NoticeDialogComp)
                        .putDialogType("kefu")
                        .putWebPageURL(GlobalDef._strCdnStaticPageURI + "/kefu/index.html?r=" + Math.ceil(Date.now() / 120000))
                        .renewDisplay();

                    // 添加对话框
                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oDialogNode);
                    }
                });
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/BottomPanel/Layout/Button_ConsumerService_");
    }

    // 
    // 战绩
    // 
    const oRecordBtn = cc.find("Canvas/BottomPanel/Layout/Button_Record_");
    if (oRecordBtn) {
        oRecordBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                PrefabXFactory.useSpecifyFactoryCreate("record", "rcd7.RecordListWndFactory", (oWndNode) => {
                    if (null == oWndNode) {
                        return;
                    }

                    oWndNode.getComponent("rcd7.RecordListWndComp")
                        .putUserId(UserData.getMyData().getUserId())
                        .putClubId(-1)
                        .renewDisplay();

                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oWndNode);
                    }
                }, true);
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/BottomPanel/Layout/Button_Record_");
    }

    // 
    // 设置 (BottomPanel 设置按钮，功能与 MoreArea/Button_Setting_ 一致)
    // 
    const oBtnSettingBottom = cc.find("Canvas/BottomPanel/Layout/Button_Setting");
    if (oBtnSettingBottom) {
        oBtnSettingBottom.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                // 播放点击音效
                AudioMajordomo.getInstance().playSound(
                    ModConfig.BUNDLE_NAME,
                    "res/1/audio/ButtonClicked_0_"
                );

                PrefabXFactory.useSpecifyFactoryCreate("setting", "xett.SettingDialogFactory", (oDialogNode) => {
                    if (null == oDialogNode) {
                        return;
                    }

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

                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oDialogNode);
                    }
                }, true);
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/BottomPanel/Layout/Button_Setting");
    }

    //
    // 房卡记录（调用方式与 exchangeRoomCard.record-btn 完全一致：复用 Factory 保证
    //   1) PrefabXFactory 挂载 RoomCardRecordListWndComp 组件 → start() 自动跑
    //   2) Factory 内部加 BlockInputEvents；组件内部 __regGoBackAndMaskEvent 注册返回/遮罩
    //   3) 组件 start 0.1s 后自动 queryExchangeRoomCardRecords() 发送 msgCode=211
    //
    const oRoomCardRecordBtn = cc.find("Canvas/BottomPanel/Layout/Button_RoomCardRecord");
    if (oRoomCardRecordBtn) {
        oRoomCardRecordBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                // 播放点击音效
                AudioMajordomo.getInstance().playSound(
                    ModConfig.BUNDLE_NAME,
                    "res/1/audio/ButtonClicked_0_"
                );

                // 【规范统一】与 exchangeRoomCardFactory / Button_AddRoomCard_ 调用方式一致：
                //   必须走 PrefabXFactory.useSpecifyFactoryCreate，
                //   因为 roomCardRecordListWndFactory 属于 room 子 bundle 的脚本，
                //   hall 主 bundle 初始化时 room bundle 尚未 loadBundle，
                //   直接静态 import 会触发 "Cannot find module 'roomCardRecordListWndFactory'"。
                //   useSpecifyFactoryCreate 内部先 loadBundle("room") → loadDir("script")
                //   → 最后动态 import roomCardRecordListWndFactory，保证模块已注册
                PrefabXFactory.useSpecifyFactoryCreate(
                    "room",
                    "roomCardRecordListWndFactory",
                    (oWndNode) => {
                        if (null == oWndNode) {
                            return;
                        }

                        const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                        if (oSubViewPlaceHolder) {
                            oSubViewPlaceHolder.addChild(oWndNode);
                        }
                    },
                    true
                );
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/BottomPanel/Layout/Button_RoomCardRecord");
    }

    //
    // 兑换房卡 (功能与 Button_AddRoomCard_ 一致)
    //
    const oExchangeRoomCardBtn = cc.find("Canvas/BottomPanel/Layout/exchangeRoomCardBtn");
    if (oExchangeRoomCardBtn) {
        oExchangeRoomCardBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                // 播放点击音效
                AudioMajordomo.getInstance().playSound(
                    ModConfig.BUNDLE_NAME,
                    "res/1/audio/ButtonClicked_0_"
                );

                PrefabXFactory.useSpecifyFactoryCreate(
                    "room",
                    "exchangeRoomCardFactory",
                    (oDialogNode) => {
                        if (null == oDialogNode) {
                            return;
                        }

                        // 添加兑换房卡对话框
                        const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                        if (oSubViewPlaceHolder) {
                            oSubViewPlaceHolder.addChild(oDialogNode);
                        }
                    },
                    true
                );
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/BottomPanel/Layout/exchangeRoomCardBtn");
    }

    // 
    // 分享
    // 
    const oShareBtn = cc.find("Canvas/BottomPanel/Layout/Button_ShareApp_");
    if (oShareBtn) {
        oShareBtn.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                PrefabXFactory.useSpecifyFactoryCreate("share", "sha2.ShareAppDialogFactory", (oDialogNode) => {
                    if (null == oDialogNode) {
                        return;
                    }

                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oDialogNode);
                    }

                    // XXX forSearch: share, sharing, 分享
                    oDialogNode.getComponent("sha2.ShareAppDialogComp")
                        .putCaption("【威海麻将】")
                        .putDesc("点击图片，长按两秒，\n选择【识别图中二维码】马上进入")
                        .putLinkAddr(GlobalDef._strShareAppURL)
                        .renewDisplay();
                }, true);
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/BottomPanel/Layout/Button_ShareApp_");
    }

    const oAutoHideListen = cc.find("Canvas/MoreArea/AutoHideListen");
    if (oAutoHideListen) {
        oAutoHideListen.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                __hideMoreArea();
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/MoreArea/AutoHideListen");
    }

    // 
    // 设置
    // 
    const oBtnSetting = cc.find("Canvas/MoreArea/PrimeArea/Button_Setting_");
    if (oBtnSetting) {
        oBtnSetting.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                __hideMoreArea();

                PrefabXFactory.useSpecifyFactoryCreate("setting", "xett.SettingDialogFactory", (oDialogNode) => {
                    if (null == oDialogNode) {
                        return;
                    }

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

                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oDialogNode);
                    }
                }, true);
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/MoreArea/PrimeArea/Button_Setting_");
    }

    // 
    // 退出登录
    // 
    const oBtnLogout = cc.find("Canvas/MoreArea/PrimeArea/Button_Logout_");
    if (oBtnLogout) {
        oBtnLogout.on(
            cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                __hideMoreArea();

                ConfirmDialogFactory.getCreatedDialog()
                    .putContentWordz("是否退出当前账号？")
                    .renewDisplay();

                ConfirmDialogFactory.getCreatedDialog().onCancel = () => {
                    ConfirmDialogFactory.getCreatedDialog().hide();
                }

                ConfirmDialogFactory.getCreatedDialog().onOK = () => {
                    ConfirmDialogFactory.getCreatedDialog().hide();

                    SELF.clearUkey();
                    cc.director.loadScene(ResKeyDef.SCENE_USER_LOGIN);
                }
            }
        );
    } else {
        cc.warn("[hall.__regUIEvent] 未找到节点: Canvas/MoreArea/PrimeArea/Button_Logout_");
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 显示更多区域
 */
function __showMoreArea(): void {
    // 激活节点
    cc.find("Canvas/MoreArea").active = true;

    cc.tween(cc.find("Canvas/TopPanel/OtherFunctionArea/MoreButton"))
        .to(0.1, { scale: 0, })
        .start();

    let oPrimeArea = cc.find("Canvas/MoreArea/PrimeArea");
    let nViewWidth = Math.ceil(cc.find("Canvas").width);

    cc.tween(oPrimeArea)
        .to(0.2, { x: (nViewWidth - oPrimeArea.width) >> 1, })
        .start();

    cc.tween(cc.find("Canvas/MoreArea/PrimeArea/Button_Setting_"))
        .by(0.2, { x: -24, })
        .by(0.2, { x: +24, })
        .start();

    cc.tween(cc.find("Canvas/MoreArea/PrimeArea/Button_Logout_"))
        .delay(0.2)
        .by(0.2, { x: -24, })
        .by(0.2, { x: +24, })
        .start();
}

/**
 * 隐藏更多区域
 */
function __hideMoreArea(): void {
    cc.tween(cc.find("Canvas/MoreArea/PrimeArea"))
        .by(0.1, { x: 500, })
        .call(() => { cc.find("Canvas/MoreArea").active = false; })
        .start();

    cc.tween(cc.find("Canvas/TopPanel/OtherFunctionArea/MoreButton"))
        .delay(0.1)
        .to(0.1, { scale: 2, })
        .start();
}

/**
 * 读取规则项目数组
 * 
 * @param nGameType0 游戏类型 0
 * @param nGameType1 游戏类型 1
 * @return 规则项目数组
 */
function __loadRuleItemArray(nGameType0: number, nGameType1: number): Array<KeyAndVal> {
    if (nGameType0 <= 0 || 
        nGameType1 <= 0) {
        return null;
    }

    // 游戏类型
    let strGameTypeX = `${nGameType0}_${nGameType1}`;
    // 获取 JSON 字符串
    let strJSON = cc.sys.localStorage.getItem(LOCAL_STORAGE_KEY_GAME_PRESETTING + strGameTypeX);

    if (null == strJSON) {
        return null;
    } else {
        return JSON.parse(strJSON);
    }
}

/**
 * 保存规则项目数组
 * 
 * @param nGameType0 游戏类型 0
 * @param nGameType1 游戏类型 1
 * @param oRuleItemArray 规则项目数组
 */
function __saveRuleItemArray(nGameType0: number, nGameType1: number, oRuleItemArray: Array<KeyAndVal>): void {
    if (null == oRuleItemArray || 
        oRuleItemArray.length <= 0) {
        return;
    }

    let strJSON = JSON.stringify(oRuleItemArray);

    // 游戏类型
    let strGameTypeX = `${nGameType0}_${nGameType1}`;
    cc.sys.localStorage.setItem(LOCAL_STORAGE_KEY_GAME_PRESETTING + strGameTypeX, strJSON);
}
