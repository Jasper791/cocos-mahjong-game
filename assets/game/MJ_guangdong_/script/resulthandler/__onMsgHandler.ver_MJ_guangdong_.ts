//#region @import
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import MsgBus from "../../../../comm/script/MsgBus";
// @handler
import DissolutionVoteBroadcastHandler from "./DissolutionVoteBroadcastHandler.ver_MJ_guangdong_";
import DissolveTheRoomBroadcastHandler from "./DissolveTheRoomBroadcastHandler.ver_MJ_guangdong_";
import DissolveTheRoomResultHandler from "./DissolveTheRoomResultHandler.ver_MJ_guangdong_";
import DissolveSuccezzBroadcastHandler from "./DissolveSuccezzBroadcastHandler.ver_MJ_guangdong_";
import JoinRoomBroadcastHandler from "./JoinRoomBroadcastHandler.ver_MJ_guangdong_";
import FireAPlayerBroadcastHandler from "./FireAPlayerBroadcastHandler_gd";
import FireAPlayerResultHandler from "./FireAPlayerResultHandler_gd";
import MahjongAnGangBroadcastHandler from "./MahjongAnGangBroadcastHandler_gd";
import MahjongAnGangResultHandler from "./MahjongAnGangResultHandler_gd";
import MahjongBuGangBroadcastHandler from "./MahjongBuGangBroadcastHandler_gd";
import MahjongBuGangResultHandler from "./MahjongBuGangResultHandler_gd";
import MahjongChiBroadcastHandler from "./MahjongChiBroadcastHandler_gd";
import MahjongChiPengGangHuOpHintResultHandler from "./MahjongChiPengGangHuOpHintResultHandler_gd";
import MahjongChiResultHandler from "./MahjongChiResultHandler_gd";
import MahjongChuPaiBroadcastHandler from "./MahjongChuPaiBroadcastHandler_gd";
import MahjongChuPaiResultHandler from "./MahjongChuPaiResultHandler_gd";
import MahjongHuangZhuangBroadcastHandler from "./MahjongHuangZhuangBroadcastHandler_gd";
import MahjongHuOrZiMoBroadcastHandler from "./MahjongHuOrZiMoBroadcastHandler_gd";
import MahjongHuOrZiMoResultHandler from "./MahjongHuOrZiMoResultHandler_gd";
import MahjongInHandChangedBroadcastHandler from "./MahjongInHandChangedBroadcastHandler_gd";
import MahjongInHandChangedResultHandler from "./MahjongInHandChangedResultHandler_gd";
import MahjongMingGangBroadcastHandler from "./MahjongMingGangBroadcastHandler_gd";
import MahjongMingGangResultHandler from "./MahjongMingGangResultHandler_gd";
import MahjongMoPaiBroadcastHandler from "./MahjongMoPaiBroadcastHandler_gd";
import MahjongMoPaiResultHandler from "./MahjongMoPaiResultHandler_gd";
import MahjongPengBroadcastHandler from "./MahjongPengBroadcastHandler_gd";
import MahjongPengResultHandler from "./MahjongPengResultHandler_gd";
import PrepareBroadcastHandler from "./PrepareBroadcastHandler.ver_MJ_guangdong_";
import PrepareResultHandler from "./PrepareResultHandler.ver_MJ_guangdong_";
import PlayerOnlineStatusBroadcastHandler from "./PlayerOnlineStatusBroadcastHandler.ver_MJ_guangdong_";
import QuitRoomBroadcastHandler from "./QuitRoomBroadcastHandler_gd";
import QuitRoomResultHandler from "./QuitRoomResultHandler_gd";
import ReconnResultHandler from "./mgd0.ReconnResultHandler";
import RedirectActUserIdBroadcastHandler from "./RedirectActUserIdBroadcastHandler_gd";
import RoomSettlementBroadcastHandler from "./RoomSettlementBroadcastHandler_gd";
import RoundSettlementBroadcastHandler from "./RoundSettlementBroadcastHandler_gd";
import RoundStartedBroadcastHandler from "./RoundStartedBroadcastHandler_gd";
import SendEmojiResultHandler from "./SendEmojiResultHandler.ver_MJ_guangdong_";
import SendEmojiBroadcastHandler from "./SendEmojiBroadcastHandler.ver_MJ_guangdong_";
import SendQuickMsgResultHandler from "./SendQuickMsgResultHandler.ver_MJ_guangdong_";
import SendQuickMsgBroadcastHandler from "./SendQuickMsgBroadcastHandler.ver_MJ_guangdong_";
import SyncRoomDataResultHandler from "./SyncRoomDataResultHandler_gd";
import DingPiaoResultHandler from "./DingPiaoResultHandler_gd";
import DingPiaoBroadcastHandler from "./DingPiaoBroadcastHandler_gd";
import MahjongLiangGangDingBroadcastHandler from "./MahjongLiangGangDingBroadcastHandler_gd";
import SelectPiaoHintBroadcastHandler from "./SelectPiaoHintBroadcastHandler_gd";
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
    oMap["MahjongChiBroadcast"] = MahjongChiBroadcastHandler;
    oMap["MahjongChiPengGangHuOpHintResult"] = MahjongChiPengGangHuOpHintResultHandler;
    oMap["MahjongChiResult"] = MahjongChiResultHandler;
    oMap["MahjongChuPaiBroadcast"] = MahjongChuPaiBroadcastHandler;
    oMap["MahjongChuPaiResult"] = MahjongChuPaiResultHandler;
    oMap["MahjongHuangZhuangBroadcast"] = MahjongHuangZhuangBroadcastHandler;
    oMap["MahjongHuOrZiMoBroadcast"] = MahjongHuOrZiMoBroadcastHandler;
    oMap["MahjongHuOrZiMoResult"] = MahjongHuOrZiMoResultHandler;
    oMap["MahjongInHandChangedBroadcast"] = MahjongInHandChangedBroadcastHandler;
    oMap["MahjongInHandChangedResult"] = MahjongInHandChangedResultHandler;
    oMap["DingPiaoResult"] = DingPiaoResultHandler;
    oMap["DingPiaoBroadcast"] = DingPiaoBroadcastHandler;
    oMap["MahjongLiangGangDingBroadcast"] = MahjongLiangGangDingBroadcastHandler;
    oMap["SelectPiaoHintBroadcast"] = SelectPiaoHintBroadcastHandler;
    oMap["MahjongMingGangBroadcast"] = MahjongMingGangBroadcastHandler;
    oMap["MahjongMingGangResult"] = MahjongMingGangResultHandler;
    oMap["MahjongMoPaiBroadcast"] = MahjongMoPaiBroadcastHandler;
    oMap["MahjongMoPaiResult"] = MahjongMoPaiResultHandler;
    oMap["MahjongPengBroadcast"] = MahjongPengBroadcastHandler;
    oMap["MahjongPengResult"] = MahjongPengResultHandler;
    oMap["PrepareBroadcast"] = PrepareBroadcastHandler;
    oMap["PrepareResult"] = PrepareResultHandler;
    oMap["PlayerOnlineStatusBroadcast"] = PlayerOnlineStatusBroadcastHandler;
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

    return oMap;
}

/**
 * 消息处理
 * 
 * @param SELF this 指针
 */
export function __onMsgHandler(SELF: MJ_guangdong_Scene): void {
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
