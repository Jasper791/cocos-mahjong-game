//#region @import
import AllMahjongValImg from "./AllMahjongValImg_sc";
import AppSetting from "../../../bizdata/script/AppSetting";
import AudioMajordomo from "../../../comm/script/AudioMajordomo";
import CachingKeyDef from "../../../bizdata/script/CachingKeyDef";
import CachedData from "../../../bizdata/script/CachedData";
import GlobalDef from "../../../comm/script/GlobalDef";
import ModConfig from "./ModConfig.ver_MJ_sichuan_";
import MsgBus from "../../../comm/script/MsgBus";
import MsgRecognizer from "../../../comm/script/MsgRecognizer";
import MahjongTableComp from "./table/MahjongTableComp_sc";
import PlayerInfoDialogComp from "./subview/PlayerInfoDialogComp_sc";
import RoomInfoDialogComp from "./subview/RoomInfoDialogComp_sc";
import RuleSetting from "./RuleSetting_sc";
import ScreenAdapter from "../../../comm/script/ScreenAdapter";
import SceneXLoader from "../../../comm/script/SceneXLoader";
import UserData from "../../../bizdata/script/UserData";
import Ver from "../../../comm/script/Ver";
import { __createMahjongTable } from "./__createMahjongTable_sc";
import { __onMsgHandler } from "./resulthandler/__onMsgHandler.ver_MJ_sichuan_";
import { __regUIEvent, clearQuitTimeout } from "./__regUIEvent.ver_MJ_sichuan_";
import { mod_chatServerProtocol, mod_MJ_sichuan_Protocol } from "./msg/AllMsg.ver_MJ_sichuan_";
import DissolveRoomVoteDialogComp from "./subview/DissolveRoomVoteDialogComp.ver_MJ_sichuan_";
import DissolveRoomConfirmDialogComp from "./subview/DissolveRoomConfirmDialogComp.ver_MJ_sichuan_";
import ErrorHintFactory from "../../../comm/script/ErrorHintFactory";
import { setErrorCodeHook, clearErrorCodeHook } from "../../../comm/script/MsgBusHelper";
//#endregion

// @const
const { ccclass } = cc._decorator;
const BG_MUSIC = "1/audio/BGMusic_Mahjong_";

/**
 * 吃碰杠胡操作提示参数
 */
type ChiPengGangHuOpHintParam = mod_MJ_sichuan_Protocol.msg.MahjongChiPengGangHuOpHintResult

/**
 * 同步房间数据结果
 */
type ISyncRoomDataResult = mod_MJ_sichuan_Protocol.msg.ISyncRoomDataResult;

/**
 * 四川麻将场景
 */
@ccclass
export default class MJ_sichuan_Scene extends cc.Component {
    /**
     * 当前实例引用
     */
    private static _oInstance: MJ_sichuan_Scene = null;

    /**
     * 获取当前实例
     */
    static getInstance(): MJ_sichuan_Scene {
        return MJ_sichuan_Scene._oInstance;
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
     * 我是否已提交定缺
     */
    private _bDingQueSubmitted: boolean = false;

    /**
     * 定缺倒计时剩余秒数
     */
    private _nDingQueLeft: number = 0;

    /**
     * 本次定缺对应的局序号, 取自 3111, 提交 3110 时原样带回
     */
    private _nDingQueRoundIndex: number = -1;

    /**
     * 各玩家缺门花色, userId -> queMen, 0 或缺省 = 还没定缺
     */
    private _oQueMenMap: { [nUserId: number]: number } = {};

    /**
     * 是否正在退出房间, 防止多个错误消息/广播重复触发退出,
     * 同时用于忽略旧房间的迟到回包
     */
    private _bLeavingRoom: boolean = false;

    /**
     * 是否正在探测房间是否还在 ( 解散投票超时之后 ),
     * 探测回包只用来判断房间状态, 不重建牌桌
     */
    private _bProbingRoom: boolean = false;

    /**
     * 四川房间错误码处理, 只按错误码判断, 不匹配文案
     * 由 MsgBusHelper 在收到 ErrorHintResult 时调用, 返回 true 表示已处理
     *
     * @param nErrorCode 错误码
     */
    private _funErrorCodeHook = (nErrorCode: number): boolean => {
        switch (nErrorCode) {
            case -30001:
                // 房间已结束或不存在: 统一退出 ( 内部防重入, 并显示提示 )
                this.exitRoomByServer(-30001);
                return true;

            case -30002:
                // 服务暂时不可用: 保留房间状态, 只提示
                if (!this.isLeavingRoom()) {
                    this.showRoomHint(-30002);
                }
                return true;

            case -30003:
                // 路由异常: 保留房间状态, 停止连续重试, 不认定房间结束
                if (!this.isLeavingRoom()) {
                    this.stopRoomRequestRetries();
                    this.showRoomHint(-30003);
                }
                return true;

            default:
                // 其他错误码 ( 包括 -1 ) 走原有的默认提示, 不当作房间结束
                return false;
        }
    };

    /**
     * onLoad
     */
    onLoad(): void {
        MJ_sichuan_Scene._oInstance = this;

        // 新进入房间一定要重置
        this._bLeavingRoom = false;
        this._bProbingRoom = false;
        setErrorCodeHook(this._funErrorCodeHook);

        ScreenAdapter.preInit();
        ScreenAdapter.getInstance().init();

        // 【修复】添加 null 检查，避免节点不存在时崩溃
        let oRoomInfoDialog = cc.find("Canvas/SubViewPlaceHolder/RoomInfoDialog");
        if (null != oRoomInfoDialog) {
            oRoomInfoDialog.addComponent(RoomInfoDialogComp);
        } else {
            cc.warn("[MJ_sichuan_Scene] RoomInfoDialog 节点不存在");
        }

        let oPlayerInfoDialog = cc.find("Canvas/SubViewPlaceHolder/PlayerInfoDialog");
        if (null != oPlayerInfoDialog) {
            oPlayerInfoDialog.addComponent(PlayerInfoDialogComp);
        } else {
            cc.warn("[MJ_sichuan_Scene] PlayerInfoDialog 节点不存在");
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
        MsgRecognizer.removeProtocolByName("MJ_weihai_");
        MsgRecognizer.removeProtocolByName("MJ_guangdong_");
        // 添加协议
        MsgRecognizer.addProtocol("MJ_sichuan_", mod_MJ_sichuan_Protocol);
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
        // 初始化定缺界面按钮
        this.initDingQueArea();

        // 同步房间数据 - 使用协议消息码（历史版本方式）
        MsgBus.getInstance().sendMsg(
            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._SyncRoomDataCmd,
            mod_MJ_sichuan_Protocol.msg.SyncRoomDataCmd.create({
            })
        );

        // 发送已准备好指令 - 使用协议消息码（历史版本方式）
        MsgBus.getInstance().sendMsg(
            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._PrepareCmd,
            mod_MJ_sichuan_Protocol.msg.PrepareCmd.create({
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

        if (MJ_sichuan_Scene._oInstance === this) {
            MJ_sichuan_Scene._oInstance = null;
        }

        // 只有当前钩子仍然是自己的时候才清除, 不影响新场景
        clearErrorCodeHook(this._funErrorCodeHook);

        // 【修复】延迟移除协议，确保解散相关消息（DissolveTheRoomResult/DissolveSuccezzBroadcast）
        // 能在场景切换过程中被正确处理
        setTimeout(() => {
            // 3 秒内已经进入新的四川房间, 就不要把新场景刚添加的协议移除掉
            if (null != MJ_sichuan_Scene.getInstance()) {
                cc.log("[MJ_sichuan_Scene] 已进入新的四川房间, 跳过移除协议");
                return;
            }

            MsgRecognizer.removeProtocolByName("MJ_sichuan_");
            MsgRecognizer.removeProtocolByName("chat");
            cc.log("[MJ_sichuan_Scene] 延迟移除 MJ_sichuan_ 和 chat 协议完成");
        }, 3000);
    }

    /**
     * 是否正在退出房间 ( 或场景已经销毁 )
     * 消息处理器据此忽略旧房间的迟到回包
     */
    isLeavingRoom(): boolean {
        return this._bLeavingRoom || !cc.isValid(this.node);
    }

    /**
     * 设置是否正在探测房间状态
     *
     * @param bVal 布尔值
     */
    setProbingRoom(bVal: boolean): void {
        this._bProbingRoom = bVal;
    }

    /**
     * 是否正在探测房间状态
     */
    isProbingRoom(): boolean {
        return this._bProbingRoom;
    }

    /**
     * 进入退出流程: 停定时器、关解散窗口、清本地房间状态. 不负责切场景.
     *
     * @return false 表示已经在退出中, 调用方应直接返回
     */
    beginLeaveRoom(): boolean {
        if (this._bLeavingRoom) {
            return false;
        }

        this._bLeavingRoom = true;
        this._bProbingRoom = false;

        clearQuitTimeout();
        this.unscheduleAllCallbacks();
        cc.Tween.stopAllByTarget(this.node);
        this.closeDissolveDialog();
        this.clearLocalRoomState();
        return true;
    }

    /**
     * 服务端判定房间已结束, 立即退出并返回大厅
     * ( -30001、DissolveTheRoomResult、同步房间数据为空 都走这里 )
     *
     * @param nErrorCode 需要提示的错误码, 缺省则不提示
     */
    exitRoomByServer(nErrorCode?: number): void {
        if (!this.beginLeaveRoom()) {
            return;
        }

        // 标记刚刚退出了房间, 防止 HallScene 自动加入
        CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);

        if (null != nErrorCode) {
            // 错误提示节点是常驻节点, 切换场景之后仍会继续显示
            this.showRoomHint(nErrorCode);
        }

        SceneXLoader.loadHallScene();
    }

    /**
     * 显示房间相关错误提示, 文案见 ErrorHintComp 的 ERROR_MSG_OVERRIDE
     *
     * @param nErrorCode 错误码
     * @param strMsg 缺省文案
     */
    showRoomHint(nErrorCode: number, strMsg: string = ""): void {
        const oHint = ErrorHintFactory.getCreatedHint();

        if (null != oHint) {
            oHint.putErrorCode(nErrorCode)
                .putErrorMsg(strMsg)
                .renewDisplay();
        }
    }

    /**
     * 停止房间相关请求的连续重试 ( 解散投票超时探测等 )
     */
    stopRoomRequestRetries(): void {
        this._bProbingRoom = false;

        const oCanvas = cc.Canvas.instance;
        if (null == oCanvas) {
            return;
        }

        const oVoteComp = oCanvas.node.getComponentInChildren(DissolveRoomVoteDialogComp);
        if (null != oVoteComp) {
            oVoteComp.stopProbe();
        }
    }

    /**
     * 关闭解散房间相关的窗口 ( 投票窗口、确认窗口 )
     */
    closeDissolveDialog(): void {
        const oCanvas = cc.Canvas.instance;
        if (null == oCanvas) {
            return;
        }

        const oVoteComp = oCanvas.node.getComponentInChildren(DissolveRoomVoteDialogComp);
        if (null != oVoteComp && cc.isValid(oVoteComp.node)) {
            oVoteComp.node.destroy();
        }

        const oConfirmComp = oCanvas.node.getComponentInChildren(DissolveRoomConfirmDialogComp);
        if (null != oConfirmComp && cc.isValid(oConfirmComp.node)) {
            oConfirmComp.node.destroy();
        }
    }

    /**
     * 清除本地房间状态: 房间号、牌局索引、缺门数据、房间缓存
     */
    clearLocalRoomState(): void {
        this._nRoomId = -1;
        this._nRoomOwnerId = -1;
        this._nCurrRoundIndex = -1;
        this._nCurrPlayerCount = 0;
        this._oQueMenMap = {};
        CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
    }

    /**
     * 设置当前牌局索引
     * 
     * @param nVal 整数值
     */
    putCurrRoundIndex(nVal: number): MJ_sichuan_Scene {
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
        cc.log(`[MJ_sichuan_Scene] 当前玩家数量: ${this._nCurrPlayerCount}, 最大玩家数: ${this._nMaxPlayer}`);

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

        // 房间信息对话框默认是显示的, 可以参考 MJ_sichuan_Scene.fire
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
        // 显示碰杠按钮（四川麻将不可吃牌）
        cc.find("Button_Peng_", oRootNode).active = oParam.opHintPeng;
        cc.find("Button_Gang_", oRootNode).active = oParam.opHintGang;
        // 显示胡按钮
        cc.find("Button_Hu_", oRootNode).active = oParam.opHintHu;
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
    hideChiPengGangHuOpHint(): MJ_sichuan_Scene {
        cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea").active = false;
        return this;
    }

    /**
     * 显示换三张选择界面
     */
    showHuanSanZhangHint(): MJ_sichuan_Scene {
        const oNode = cc.find("Canvas/InteractionArea/HuanSanZhangArea");
        if (null != oNode) {
            oNode.active = true;
        }
        return this;
    }

    /**
     * 隐藏换三张选择界面
     */
    hideHuanSanZhangHint(): MJ_sichuan_Scene {
        const oNode = cc.find("Canvas/InteractionArea/HuanSanZhangArea");
        if (null != oNode) {
            oNode.active = false;
        }
        return this;
    }

    /**
     * 初始化定缺按钮事件
     */
    private initDingQueArea(): void {
        const oRoot = cc.find("Canvas/InteractionArea/DingQueArea");

        if (null == oRoot) {
            cc.warn("[MJ_sichuan_Scene] DingQueArea 节点不存在");
            return;
        }

        // 按钮名 -> 定缺花色: 1 = 万, 2 = 条, 3 = 饼 ( 筒 )
        const oBtnArray: Array<[string, number]> = [
            ["Button_Wan_", 1],
            ["Button_Tiao_", 2],
            ["Button_Tong_", 3],
        ];

        for (const [strName, nSuit] of oBtnArray) {
            const oBtn = cc.find(strName, oRoot);

            if (null == oBtn) {
                cc.warn(`[MJ_sichuan_Scene] 未找到定缺按钮 ${strName}`);
                continue;
            }

            oBtn.on("click", () => { this.submitDingQue(nSuit); }, this);
        }
    }

    /**
     * 显示定缺界面 ( 3111, phase = 2 )
     *
     * @param nRemainTime 剩余时间, 单位 = 秒
     * @param nRoundIndex 局序号
     * @param bMeSubmitted 我是否已经提交过 ( 断线重连时可能为 true )
     */
    showDingQueHint(nRemainTime: number, nRoundIndex: number, bMeSubmitted: boolean): MJ_sichuan_Scene {
        const oRoot = cc.find("Canvas/InteractionArea/DingQueArea");

        if (null == oRoot) {
            cc.warn("[MJ_sichuan_Scene] DingQueArea 节点不存在");
            return this;
        }

        this._nDingQueRoundIndex = nRoundIndex;
        this._bDingQueSubmitted = !!bMeSubmitted;
        oRoot.active = true;

        this.setDingQueBtnInteractable(!bMeSubmitted);
        this.setDingQueTip(bMeSubmitted ? "已选择, 等待其他玩家" : "定缺中");

        // 倒计时
        this.unschedule(this.__dingQueTick);
        this._nDingQueLeft = nRemainTime > 0 ? nRemainTime : 0;
        this.__refreshDingQueCountdown();

        if (this._nDingQueLeft > 0) {
            this.schedule(this.__dingQueTick, 1);
        }

        return this;
    }

    /**
     * 隐藏定缺界面
     */
    hideDingQueHint(): MJ_sichuan_Scene {
        this.unschedule(this.__dingQueTick);
        this._bDingQueSubmitted = false;

        const oRoot = cc.find("Canvas/InteractionArea/DingQueArea");

        if (null != oRoot) {
            oRoot.active = false;
        }

        return this;
    }

    /**
     * 提交定缺 ( 发送 3110 )
     *
     * @param nSuit 1 = 万, 2 = 条, 3 = 饼 ( 筒 )
     */
    private submitDingQue(nSuit: number): void {
        if (this._bDingQueSubmitted) {
            return;
        }

        this._bDingQueSubmitted = true;

        MsgBus.getInstance().sendMsg(
            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._DingQueCmd,
            mod_MJ_sichuan_Protocol.msg.DingQueCmd.create({
                suit: nSuit,
                roundIndex: this._nDingQueRoundIndex,
            })
        );

        // 提交后锁定按钮, 等待其他玩家
        this.setDingQueBtnInteractable(false);
        this.setDingQueTip("已选择, 等待其他玩家");
    }

    /**
     * 设置定缺按钮是否可点击
     */
    private setDingQueBtnInteractable(bInteractable: boolean): void {
        const oRoot = cc.find("Canvas/InteractionArea/DingQueArea");

        if (null == oRoot) {
            return;
        }

        for (const strName of ["Button_Wan_", "Button_Tiao_", "Button_Tong_"]) {
            const oBtn = cc.find(strName, oRoot);
            const oBtnComp = null != oBtn ? oBtn.getComponent(cc.Button) : null;

            if (null != oBtnComp) {
                oBtnComp.interactable = bInteractable;
            }
        }
    }

    /**
     * 设置定缺提示文字
     */
    private setDingQueTip(strText: string): void {
        const oNode = cc.find("Canvas/InteractionArea/DingQueArea/Label_Tip_");
        const oComp = null != oNode ? oNode.getComponent(cc.Label) : null;

        if (null != oComp) {
            oComp.string = strText;
        }
    }

    /**
     * 定缺倒计时, 每秒一次
     */
    private __dingQueTick = (): void => {
        this._nDingQueLeft--;
        this.__refreshDingQueCountdown();

        if (this._nDingQueLeft <= 0) {
            this.unschedule(this.__dingQueTick);
        }
    };

    /**
     * 刷新定缺倒计时显示
     */
    private __refreshDingQueCountdown(): void {
        const oNode = cc.find("Canvas/InteractionArea/DingQueArea/Label_Countdown_");
        const oComp = null != oNode ? oNode.getComponent(cc.Label) : null;

        if (null != oComp) {
            oComp.string = String(Math.max(0, this._nDingQueLeft));
        }
    }

    /**
     * 设置某个玩家的缺门花色
     *
     * @param nUserId 用户 Id
     * @param nQueMen 缺门编号
     */
    putQueMen(nUserId: number, nQueMen: number): MJ_sichuan_Scene {
        this._oQueMenMap[nUserId] = nQueMen;
        this.renewQueMenDisplay(nUserId);
        return this;
    }

    /**
     * 获取某个玩家的缺门花色
     *
     * @param nUserId 用户 Id
     * @return 缺门编号, 0 = 未定缺
     */
    getQueMen(nUserId: number): number {
        return this._oQueMenMap[nUserId] || 0;
    }

    /**
     * 清空缺门数据和头像上的缺门标记, 新一局开始时调用
     */
    clearQueMen(): MJ_sichuan_Scene {
        this._oQueMenMap = {};

        const oTableComp = this.getTableComp();

        if (null != oTableComp) {
            oTableComp.clearAllQueMen();
        }

        return this;
    }

    /**
     * 刷新某个玩家的缺门显示
     */
    private renewQueMenDisplay(nUserId: number): void {
        const oTableComp = this.getTableComp();

        if (null != oTableComp) {
            oTableComp.setPlayerQueMen(nUserId, this.getQueMen(nUserId));
        }
    }

    /**
     * 获取牌桌组件
     */
    private getTableComp(): MahjongTableComp {
        const oTableArea = cc.find("Canvas/MahjongTableArea");
        return null != oTableArea ? oTableArea.getComponentInChildren(MahjongTableComp) : null;
    }

    /**
     * 隐藏邀请
     */
    hideInvite(): MJ_sichuan_Scene {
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
