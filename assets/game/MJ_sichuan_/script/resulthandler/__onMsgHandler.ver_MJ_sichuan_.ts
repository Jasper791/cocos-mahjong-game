//#region @import
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import MsgBus from "../../../../comm/script/MsgBus";
// @handler
import DissolutionVoteBroadcastHandler from "./DissolutionVoteBroadcastHandler.ver_MJ_sichuan_";
import DissolveTheRoomBroadcastHandler from "./DissolveTheRoomBroadcastHandler.ver_MJ_sichuan_";
import DissolveTheRoomResultHandler from "./DissolveTheRoomResultHandler.ver_MJ_sichuan_";
import DissolveSuccezzBroadcastHandler from "./DissolveSuccezzBroadcastHandler.ver_MJ_sichuan_";
import JoinRoomBroadcastHandler from "./JoinRoomBroadcastHandler.ver_MJ_sichuan_";
import FireAPlayerBroadcastHandler from "./FireAPlayerBroadcastHandler_sc";
import FireAPlayerResultHandler from "./FireAPlayerResultHandler_sc";
import MahjongAnGangBroadcastHandler from "./MahjongAnGangBroadcastHandler_sc";
import MahjongAnGangResultHandler from "./MahjongAnGangResultHandler_sc";
import MahjongBuGangBroadcastHandler from "./MahjongBuGangBroadcastHandler_sc";
import MahjongBuGangResultHandler from "./MahjongBuGangResultHandler_sc";
import MahjongChiPengGangHuOpHintResultHandler from "./MahjongChiPengGangHuOpHintResultHandler_sc";
import MahjongChuPaiBroadcastHandler from "./MahjongChuPaiBroadcastHandler_sc";
import MahjongChuPaiResultHandler from "./MahjongChuPaiResultHandler_sc";
import MahjongHuangZhuangBroadcastHandler from "./MahjongHuangZhuangBroadcastHandler_sc";
import MahjongHuOrZiMoBroadcastHandler from "./MahjongHuOrZiMoBroadcastHandler_sc";
import MahjongHuOrZiMoResultHandler from "./MahjongHuOrZiMoResultHandler_sc";
import MahjongInHandChangedBroadcastHandler from "./MahjongInHandChangedBroadcastHandler_sc";
import MahjongInHandChangedResultHandler from "./MahjongInHandChangedResultHandler_sc";
import MahjongMingGangBroadcastHandler from "./MahjongMingGangBroadcastHandler_sc";
import MahjongMingGangResultHandler from "./MahjongMingGangResultHandler_sc";
import MahjongMoPaiBroadcastHandler from "./MahjongMoPaiBroadcastHandler_sc";
import MahjongMoPaiResultHandler from "./MahjongMoPaiResultHandler_sc";
import MahjongPengBroadcastHandler from "./MahjongPengBroadcastHandler_sc";
import MahjongPengResultHandler from "./MahjongPengResultHandler_sc";
import PrepareBroadcastHandler from "./PrepareBroadcastHandler.ver_MJ_sichuan_";
import PrepareResultHandler from "./PrepareResultHandler.ver_MJ_sichuan_";
import QuitRoomBroadcastHandler from "./QuitRoomBroadcastHandler_sc";
import QuitRoomResultHandler from "./QuitRoomResultHandler_sc";
import ReconnResultHandler from "./msc0.ReconnResultHandler";
import RedirectActUserIdBroadcastHandler from "./RedirectActUserIdBroadcastHandler_sc";
import RoomSettlementBroadcastHandler from "./RoomSettlementBroadcastHandler_sc";
import RoundSettlementBroadcastHandler from "./RoundSettlementBroadcastHandler_sc";
import RoundStartedBroadcastHandler from "./RoundStartedBroadcastHandler_sc";
import SendEmojiResultHandler from "./SendEmojiResultHandler.ver_MJ_sichuan_";
import SendEmojiBroadcastHandler from "./SendEmojiBroadcastHandler.ver_MJ_sichuan_";
import SendQuickMsgResultHandler from "./SendQuickMsgResultHandler.ver_MJ_sichuan_";
import SendQuickMsgBroadcastHandler from "./SendQuickMsgBroadcastHandler.ver_MJ_sichuan_";
import SyncRoomDataResultHandler from "./SyncRoomDataResultHandler_sc";
import HuanSanZhangBroadcastHandler from "./HuanSanZhangBroadcastHandler";
import HuanSanZhangResultHandler from "./HuanSanZhangResultHandler";
import QueMenBroadcastHandler from "./QueMenBroadcastHandler";
import ChaJiaoBroadcastHandler from "./ChaJiaoBroadcastHandler";
import ChaHuaZhuBroadcastHandler from "./ChaHuaZhuBroadcastHandler";
import GangFengYuBroadcastHandler from "./GangFengYuBroadcastHandler";
import PlayerOnlineStatusBroadcastHandler from "./PlayerOnlineStatusBroadcastHandler.ver_MJ_sichuan_";
import OpeningPhaseBroadcastHandler from "./OpeningPhaseBroadcastHandler.ver_MJ_sichuan_";
//#endregion

// 消息处理器字典
let g_oMsgHandlerMap_hall: { [strKey: string]: any, } = null;

/**
 * 获取消息处理器字典
 * 
 * @return 消息处理器字典
 */
function __getMsgHandlerMap(): { [strKey: string]: any, } {
    if (null != g_oMsgHandlerMap_hall) {
         return g_oMsgHandlerMap_hall;
    }

    let oMap = g_oMsgHandlerMap_hall = {};
    oMap["DissolutionVoteBroadcast"] = DissolutionVoteBroadcastHandler;
    oMap["DissolveTheRoomBroadcast"] = DissolveTheRoomBroadcastHandler;
    oMap["DissolveTheRoomResult"] = DissolveTheRoomResultHandler;
    oMap["DissolveSuccezzBroadcast"] = DissolveSuccezzBroadcastHandler;
    oMap["FireAPlayerBroadcast"] = FireAPlayerBroadcastHandler;
    oMap["FireAPlayerResult"] = FireAPlayerResultHandler;
    oMap["JoinRoomBroadcast"] = JoinRoomBroadcastHandler;
    oMap["MahjongAnGangBroadcast"] = MahjongAnGangBroadcastHandler;
    oMap["MahjongAnGangResult"] = MahjongAnGangResultHandler;
    oMap["MahjongBuGangBroadcast"] = MahjongBuGangBroadcastHandler;
    oMap["MahjongBuGangResult"] = MahjongBuGangResultHandler;
    oMap["MahjongChiPengGangHuOpHintResult"] = MahjongChiPengGangHuOpHintResultHandler;
    oMap["MahjongChuPaiBroadcast"] = MahjongChuPaiBroadcastHandler;
    oMap["MahjongChuPaiResult"] = MahjongChuPaiResultHandler;
    oMap["MahjongHuangZhuangBroadcast"] = MahjongHuangZhuangBroadcastHandler;
    oMap["MahjongHuOrZiMoBroadcast"] = MahjongHuOrZiMoBroadcastHandler;
    oMap["MahjongHuOrZiMoResult"] = MahjongHuOrZiMoResultHandler;
    oMap["MahjongInHandChangedBroadcast"] = MahjongInHandChangedBroadcastHandler;
    oMap["MahjongInHandChangedResult"] = MahjongInHandChangedResultHandler;
    oMap["MahjongMingGangBroadcast"] = MahjongMingGangBroadcastHandler;
    oMap["MahjongMingGangResult"] = MahjongMingGangResultHandler;
    oMap["MahjongMoPaiBroadcast"] = MahjongMoPaiBroadcastHandler;
    oMap["MahjongMoPaiResult"] = MahjongMoPaiResultHandler;
    oMap["MahjongPengBroadcast"] = MahjongPengBroadcastHandler;
    oMap["MahjongPengResult"] = MahjongPengResultHandler;
    oMap["PrepareBroadcast"] = PrepareBroadcastHandler;
    oMap["PrepareResult"] = PrepareResultHandler;
    oMap["QuitRoomBroadcast"] = QuitRoomBroadcastHandler;
    oMap["QuitRoomResult"] = QuitRoomResultHandler;
    oMap["ReconnResult"] = ReconnResultHandler;
    oMap["ReconnectResult"] = ReconnResultHandler;
    oMap["RedirectActUserIdBroadcast"] = RedirectActUserIdBroadcastHandler;
    oMap["RoomSettlementBroadcast"] = RoomSettlementBroadcastHandler;
    oMap["RoundSettlementBroadcast"] = RoundSettlementBroadcastHandler;
    oMap["RoundStartedBroadcast"] = RoundStartedBroadcastHandler;
    oMap["SendEmojiResult"] = SendEmojiResultHandler;
    oMap["SendEmojiBroadcast"] = SendEmojiBroadcastHandler;
    oMap["SendQuickMsgResult"] = SendQuickMsgResultHandler;
    oMap["SendQuickMsgBroadcast"] = SendQuickMsgBroadcastHandler;
    oMap["SyncRoomDataResult"] = SyncRoomDataResultHandler;
    oMap["HuanSanZhangBroadcast"] = HuanSanZhangBroadcastHandler;
    oMap["HuanSanZhangResult"] = HuanSanZhangResultHandler;
    oMap["QueMenBroadcast"] = QueMenBroadcastHandler;
    oMap["ChaJiaoBroadcast"] = ChaJiaoBroadcastHandler;
    oMap["ChaHuaZhuBroadcast"] = ChaHuaZhuBroadcastHandler;
    oMap["GangFengYuBroadcast"] = GangFengYuBroadcastHandler;
    oMap["PlayerOnlineStatusBroadcast"] = PlayerOnlineStatusBroadcastHandler;
    oMap["OpeningPhaseBroadcast"] = OpeningPhaseBroadcastHandler;

    return oMap;
}

/**
 * 消息处理
 * 
 * @param SELF this 指针
 */
export function __onMsgHandler(SELF: MJ_sichuan_Scene): void {
    // 设置消息处理函数
    MsgBus.getInstance().onMsgHandler = (strMsgClazzName, oMsgBody) => {
        if (null == strMsgClazzName || 
            null == oMsgBody) {
            return;
        }

        // 获取消息处理器字典
        const oMsgHandlerMap = __getMsgHandlerMap();

        if (!(strMsgClazzName in oMsgHandlerMap)) {
            cc.error(`无法处理的结果, resultClazzName = ${strMsgClazzName}`);
            return;
            
        }

        oMsgHandlerMap[strMsgClazzName].handle(oMsgBody);
    }
}
