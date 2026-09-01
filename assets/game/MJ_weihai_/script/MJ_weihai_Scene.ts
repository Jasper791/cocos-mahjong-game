//#region @import
import AllMahjongValImg from "./AllMahjongValImg";
import AppSetting from "../../../bizdata/script/AppSetting";
import AudioMajordomo from "../../../comm/script/AudioMajordomo";
import CachingKeyDef from "../../../bizdata/script/CachingKeyDef";
import CachedData from "../../../bizdata/script/CachedData";
import LocalBrowser from "../../../comm/script/LocalBrowser";
import ModConfig from "./ModConfig.ver_MJ_weihai_";
import MsgBus from "../../../comm/script/MsgBus";
import MsgRecognizer from "../../../comm/script/MsgRecognizer";
import PlayerInfoDialogComp from "./subview/PlayerInfoDialogComp";
import RoomInfoDialogComp from "./subview/RoomInfoDialogComp";
import RuleSetting from "./RuleSetting";
import ScreenAdapter from "../../../comm/script/ScreenAdapter";
import SceneXLoader from "../../../comm/script/SceneXLoader";
import UserData from "../../../bizdata/script/UserData";
import Ver from "../../../comm/script/Ver";
import { __createMahjongTable } from "./__createMahjongTable";
import { __onMsgHandler } from "./resulthandler/__onMsgHandler.ver_MJ_weihai_";
import { __regUIEvent } from "./__regUIEvent.ver_MJ_weihai_";
import { mod_chatServerProtocol, mod_MJ_weihai_Protocol } from "./msg/AllMsg.ver_MJ_weihai_";
//#endregion

// @const
const { ccclass } = cc._decorator;
const BG_MUSIC = "1/audio/BGMusic_Mahjong_";

/**
 * 吃碰杠胡操作提示参数
 */
type ChiPengGangHuOpHintParam = mod_MJ_weihai_Protocol.msg.MahjongChiPengGangHuOpHintResult

/**
 * 同步房间数据结果
 */
type ISyncRoomDataResult = mod_MJ_weihai_Protocol.msg.ISyncRoomDataResult;

/**
 * 威海麻将场景
 */
@ccclass
export default class MJ_weihai_Scene extends cc.Component {
    /**
     * 当前实例引用
     */
    private static _oInstance: MJ_weihai_Scene = null;

    /**
     * 获取当前实例
     */
    static getInstance(): MJ_weihai_Scene {
        return MJ_weihai_Scene._oInstance;
    }

    /**
     * 房间号
     */
    _nRoomId: number = -1;

    /**
     * 房主用户 Id
     */
    _nRoomOwnerId: number = -1;

    /**
     * 当前牌局索引
     */
    _nCurrRoundIndex: number = -1;
    
    /**
     * 最大玩家数量
     */
    _nMaxPlayer: number = 2;

    /**
     * 当前玩家数量
     */
    _nCurrPlayerCount: number = 0;

    /**
     * onLoad
     */
    onLoad(): void {
        MJ_weihai_Scene._oInstance = this;

        ScreenAdapter.preInit();
        ScreenAdapter.getInstance().init();

        // 【修复】添加 null 检查，避免节点不存在时崩溃
        let oRoomInfoDialog = cc.find("Canvas/SubViewPlaceHolder/RoomInfoDialog");
        if (null != oRoomInfoDialog) {
            oRoomInfoDialog.addComponent(RoomInfoDialogComp);
        } else {
            cc.warn("[MJ_weihai_Scene] RoomInfoDialog 节点不存在");
        }

        let oPlayerInfoDialog = cc.find("Canvas/SubViewPlaceHolder/PlayerInfoDialog");
        if (null != oPlayerInfoDialog) {
            oPlayerInfoDialog.addComponent(PlayerInfoDialogComp);
        } else {
            cc.warn("[MJ_weihai_Scene] PlayerInfoDialog 节点不存在");
        }
    }

    /**
     * start
     */
    start(): void {
        // 【关键】尽早预加载麻将牌值预制体，避免开局后所有牌面空白
        AllMahjongValImg.preload();

        if (!CC_DEBUG) {
            cc.log = (oMsg: any): void => {
                console.log(oMsg);
            }

            cc.error = (oError: any): void => {
                console.error(oError);
            }

            cc.warn = (oMsg: any): void => {
                console.warn(oMsg);
            }

            cc.log("重新定义 log()、error()、warn() 函数");
        }

        // 清理其他游戏场景的旧协议，避免消息码冲突
        MsgRecognizer.removeProtocolByName("MJ_sichuan_");
        MsgRecognizer.removeProtocolByName("MJ_guangdong_");
        // 添加协议
        MsgRecognizer.addProtocol("MJ_weihai_", mod_MJ_weihai_Protocol);
        MsgRecognizer.addProtocol("chat", mod_chatServerProtocol);

        // 获取规则设置
        let oRuleItemArray = CachedData.getInstance().get(CachingKeyDef.RULE_ITEM_ARRAY);

        if (null == oRuleItemArray) {
            cc.error("房间规则设置为空，强制返回大厅");
            // 【修复】房间规则为空时强制返回大厅，避免卡在空白场景
            CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
            CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
            SceneXLoader.loadHallScene();
            return;
        }

        // 创建规则设置
        let oRuleSetting = new RuleSetting(oRuleItemArray);
        this._nMaxPlayer = oRuleSetting.getMaxPlayer();

        // 消息处理
        __onMsgHandler(this);
        // 注册 UI 事件
        __regUIEvent(this, oRuleSetting);

        // 同步房间数据 - 使用协议消息码（历史版本方式）
        MsgBus.getInstance().sendMsg(
            mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef._SyncRoomDataCmd,
            mod_MJ_weihai_Protocol.msg.SyncRoomDataCmd.create({
            })
        );

        // 发送已准备好指令 - 使用协议消息码（历史版本方式）
        MsgBus.getInstance().sendMsg(
            mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef._PrepareCmd,
            mod_MJ_weihai_Protocol.msg.PrepareCmd.create({
                yes: 1,
            })
        );

        // 播放背景音乐
        AudioMajordomo.getInstance().playBGMusic(
            ModConfig.GAME_RES_BUNDLE_NAME, 
            BG_MUSIC, 
            AppSetting.getInstance()._bEnableBGMusic
        );

        // 加载完场景之后, 先不要撤掉进度条窗口!
        // 等待同步房间数据完成之后再撤掉...
        // @see SyncRoomDataResultHandler
        //LoadingWndFactory.getCreatedWnd().hide();

        // 【修复】设置版本号，添加 null 检查
        let oLabelVer = cc.find("Canvas/Label_Ver_");
        if (null != oLabelVer) {
            let oLabelComp = oLabelVer.getComponent(cc.Label);
            if (null != oLabelComp) {
                oLabelComp.string = Ver._strCurr;
            }
        }

        // 上报地理位置（威海麻将特色）
        let funReportGeoLocation = () => {
            LocalBrowser.getGeoLocation((oGeoCoordz) => {
                if (null == oGeoCoordz) {
                    oGeoCoordz = {
                        latitude: 0,
                        longitude: 0,
                        altitude: 0,
                    };
                }

                // 通过消息汇报地理位置
                MsgBus.getInstance().sendMsg(
                    mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef._ReportGeoLocationCmd,
                    mod_MJ_weihai_Protocol.msg.ReportGeoLocationCmd.create({
                        latitude: oGeoCoordz.latitude,
                        longitude: oGeoCoordz.longitude,
                        altitude: oGeoCoordz.altitude,
                        clientIpAddr: "", // 有 proxyServer 来填充
                    })
                );
            });
        }

        funReportGeoLocation();
        this.schedule(funReportGeoLocation, 30, cc.macro.REPEAT_FOREVER);
    }

    /**
     * update - 仅保留心跳/断线检查, 消息队列由 MsgBusHelper.update() 统一处理
     *
     * @param nDeltaTime 变化时间
     */
    update(nDeltaTime: number): void {
    }

    /**
     * 处理消息 (已废弃, 保留仅供参考, 实际由 MsgBusHelper 统一处理)
     */
    private _handleMsg(oMsgWrapper: { msgClazzName: string, msgBody: any, }): void {
        if (!oMsgWrapper || !oMsgWrapper.msgClazzName) {
            return;
        }

        cc.log(`收到消息: ${oMsgWrapper.msgClazzName}`);

        if ("function" == typeof(MsgBus.getInstance().onMsgHandler)) {
            MsgBus.getInstance().onMsgHandler(oMsgWrapper.msgClazzName, oMsgWrapper.msgBody);
        }
    }

    /**
     * onDestroy
     */
    onDestroy(): void {
        // 【关键修复】先停止所有调度任务，防止悬挂的 schedule（如 __redirectActUserId 的倒计时）
        // 在场景销毁后仍继续执行，导致访问 _oPlayerDataMap 时出现「未找到玩家, userId = -1」报错
        this.unscheduleAllCallbacks();

        // 停止场景根节点上的所有 Tween 动画，避免销毁后动画回调访问无效节点
        cc.Tween.stopAllByTarget(this.node);

        if (MJ_weihai_Scene._oInstance === this) {
            MJ_weihai_Scene._oInstance = null;
        }

        // 【关键修复】不再主动清除 onMsgHandler
        // 原因：清除后到 HallScene.onLoad() 设置新 handler 之间有一帧窗口期，
        // 此期间到达的消息（如 ReconnResult/GetMyDetailzResult）会被丢弃
        // HallScene.onLoad() 会立即覆盖 onMsgHandler，无需在此清除

        // 【修复】延迟移除协议，确保解散相关消息（DissolveTheRoomResult/DissolveSuccezzBroadcast）
        // 能在场景切换过程中被正确处理
        // 原代码立即移除协议，导致解散结果消息无法被处理，客户端无法返回大厅
        setTimeout(() => {
            MsgRecognizer.removeProtocolByName("MJ_weihai_");
            MsgRecognizer.removeProtocolByName("chat");
            cc.log("[MJ_weihai_Scene] 延迟移除 MJ_weihai_ 和 chat 协议完成");
        }, 3000);
    }

    /**
     * 设置当前牌局索引
     * 
     * @param nVal 整数值
     */
    putCurrRoundIndex(nVal: number): MJ_weihai_Scene {
        this._nCurrRoundIndex = nVal;
        return this;
    }

    /**
     * 更新麻将牌桌
     * 
     * @param oSyncRoomDataResult 同步房间数据结果
     */
    updateMahjongTable(oSyncRoomDataResult: ISyncRoomDataResult): void {
        if (null == oSyncRoomDataResult || 
            null == oSyncRoomDataResult.ruleItem) {
            return;
        }

        // 创建规则设置
        let oRuleSetting = new RuleSetting(oSyncRoomDataResult.ruleItem);

        // 设置房间 Id 和当前牌局索引
        this._nRoomId = oSyncRoomDataResult.roomId;
        this._nCurrRoundIndex = oSyncRoomDataResult.currRoundIndex;
        // 设置房主用户 Id
        this._nRoomOwnerId = oSyncRoomDataResult.roomOwnerId;
        // 设置最大玩家数量
        this._nMaxPlayer = oRuleSetting.getMaxPlayer();
        // 设置当前玩家数量
        if (oSyncRoomDataResult.player && Array.isArray(oSyncRoomDataResult.player)) {
            this._nCurrPlayerCount = oSyncRoomDataResult.player.length;
        } else {
            this._nCurrPlayerCount = 0;
        }
        cc.log(`[MJ_weihai_Scene] 当前玩家数量: ${this._nCurrPlayerCount}, 最大玩家数: ${this._nMaxPlayer}`);

        if (oSyncRoomDataResult.currRoundIndex >= 0) {
            // 如果已经开局就隐藏解散和要求按钮
            this.hideInvite();
        }

        // 缓存数据
        __doCaching(oRuleSetting, oSyncRoomDataResult);

        // 更新房间信息面板
        this.initRoomInfoDialog(
            oRuleSetting, 
            oSyncRoomDataResult
        );

        __createMahjongTable(
            this, this._nMaxPlayer, oSyncRoomDataResult
        );
    }

    /**
     * 更新规则设置面板
     * 
     * @param oRuleSetting 规则设置
     * @param oSyncRoomDataResult 同步房间数据结果
     */
    private initRoomInfoDialog(oRuleSetting: RuleSetting, oSyncRoomDataResult: any): void {
        if (null == oRuleSetting || 
            null == oSyncRoomDataResult) {
            return;
        }

        // 设置当前牌局索引
        this._nCurrRoundIndex = oSyncRoomDataResult.currRoundIndex;

        cc.find("Canvas/RoomIdArea/CurrRoomId")
            .getComponent(cc.Label)
            .string = "房" + oSyncRoomDataResult.roomId;

        // 房间信息对话框默认是显示的, 可以参考 MJ_weihai_Scene.fire
        // cc.find("Canvas/SubViewPlaceHolder/RoomInfoDialog").active = true;
        let oRoomInfoDialog = cc.find("Canvas/SubViewPlaceHolder/RoomInfoDialog");
        if (null != oRoomInfoDialog) {
            let oRoomInfoDialogComp = oRoomInfoDialog.getComponent(RoomInfoDialogComp);
            if (null != oRoomInfoDialogComp) {
                oRoomInfoDialogComp
                    .putRoomId(oSyncRoomDataResult.roomId)
                    .putMaxPlayerAndMaxRoundDesc(oRuleSetting.getMaxPlayerAndMaxRoundDesc())
                    .putPaymentWayDesc(oRuleSetting.getPaymentWayDesc())
                    .putPlayMethodDesc(oRuleSetting.getPlayMethodDesc())
                    .renewDisplay();
            }
        }
    }

    /**
     * 显示用户信息面板
     * 
     * @param oPlayerData 用户信息
     */
    showPlayerInfoDialog(oPlayerData: any): void {
        if (null == oPlayerData) {
            return;
        }

        let bCanFireAPlayer = this._nCurrRoundIndex < 0 
            && UserData.getMyData().getUserId() == this._nRoomOwnerId
            && UserData.getMyData().getUserId() != oPlayerData["userId"]; // 不能踢出自己

        cc.find("Canvas/SubViewPlaceHolder/PlayerInfoDialog").active = true;
        cc.find("Canvas/SubViewPlaceHolder/PlayerInfoDialog")
            .getComponent(PlayerInfoDialogComp)
            .putPlayerData(oPlayerData)
            .putCanFireAPlayer(bCanFireAPlayer)
            .renewDisplay();
    }

    /**
     * 显示吃碰杠胡操作提示
     * 
     * @param oParam 吃碰杠胡操作提示参数
     */
    showChiPengGangHuOpHint(oParam: ChiPengGangHuOpHintParam): void {
        if (null == oParam) {
            return;
        }

        const oRootNode = cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea");
        // 显示吃按钮并设置吃牌模式
        cc.find("Button_Chi_", oRootNode).active = oParam.opHintChi;
        cc.find("Button_Chi_", oRootNode).attr({ custom_chiChoiceQuestion: oParam.chiChoiceQuestion, });
        // 显示碰杠按钮
        cc.find("Button_Peng_", oRootNode).active = oParam.opHintPeng;
        cc.find("Button_Gang_", oRootNode).active = oParam.opHintGang;
        // 显示胡按钮
        cc.find("Button_Hu_", oRootNode).active = oParam.opHintHu;
        // 显示亮风和补风按钮
        cc.find("Button_LiangFeng_", oRootNode).active = oParam.opHintLiangFeng;
        cc.find("Button_LiangFeng_", oRootNode).attr({ 
            custom_chiPengGangHuOpHintParam: oParam,
            custom_liangFengChoiceQuestion: oParam.liangFengChoiceQuestion, 
        });
        cc.find("Button_BuFeng_", oRootNode).active = oParam.opHintBuFeng;
        oRootNode.active = true;

        cc.tween(oRootNode)
            .to(0.00, { scaleX: 0.0 })
            .to(0.12, { scaleX: 1.0 })
            .call(() => { oRootNode.getComponent(cc.Widget).updateAlignment(); })
            .start()
    }

    /**
     * 隐藏吃碰杠胡操作提示
     */
    hideChiPengGangHuOpHint(): MJ_weihai_Scene {
        cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea").active = false;
        return this;
    }

    /**
     * 显示选择飘提示
     */
    showSelectPiaoHint(): MJ_weihai_Scene {
        cc.find("Canvas/InteractionArea/SelectPiaoHintArea").active = true;
        return this;
    }

    /**
     * 隐藏邀请
     */
    hideInvite(): MJ_weihai_Scene {
        cc.find("Canvas/InteractionArea/Button_Invite_").active = false;
        return this;
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 缓存数据
 * 
 * @param oRuleSetting 规则设置
 * @param oSyncRoomDataResult 同步房间数据结果
 */
function __doCaching(oRuleSetting: RuleSetting, oSyncRoomDataResult: ISyncRoomDataResult): void {
    if (null == oRuleSetting || 
        null == oSyncRoomDataResult) {
        return;
    }

    CachedData.getInstance().set(CachingKeyDef.CACHED_ROOM, {
        roomId: oSyncRoomDataResult.roomId,
        roomCreateTime: oSyncRoomDataResult.roomCreateTime,
        roomOwnerId: oSyncRoomDataResult.roomOwnerId,
        ruleSetting: oRuleSetting,
    });

    for (let oCurrPlayer of oSyncRoomDataResult.player) {
        if (null == oCurrPlayer) {
            continue;
        }

        UserData.checkIn(
            oCurrPlayer.userId, 
            oCurrPlayer.userName, 
            oCurrPlayer.headImg, 
            oCurrPlayer.sex, 
            oCurrPlayer.clientIpAddr
        );
    }
}
