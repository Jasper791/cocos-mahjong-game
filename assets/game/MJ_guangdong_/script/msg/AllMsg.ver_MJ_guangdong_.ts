// @import
import mod_chatServerProtocol = require("./mod_chatServerProtocol_gd");
import mod_MJ_guangdong_Protocol = require("./mod_MJ_guangdong_Protocol");
import { mod_commProtocol } from "../../../../comm/script/msg/comm.AllMsg";

// 强制修复消息码定义 - 无条件重建，确保广东麻将使用 20xx 消息码
// 防止被其他游戏协议（如威海麻将 10xx）污染
(function fixMsgCodeDef() {
    if (!mod_MJ_guangdong_Protocol || !mod_MJ_guangdong_Protocol.msg) {
        return;
    }

    const valuesById: any = {};
    const values: any = Object.create(valuesById);
    
    function addMsgCode(name: string, code: number) {
        values[valuesById[code] = name] = code;
    }

    // 广东麻将消息码定义（20xx 范围）
    addMsgCode("_Dummy", 0);
    addMsgCode("_JoinRoomBroadcast", 2001);
    addMsgCode("_DissolveTheRoomCmd", 2002);
    addMsgCode("_DissolveTheRoomResult", 2003);
    addMsgCode("_DissolveTheRoomBroadcast", 2004);
    addMsgCode("_DissolutionVoteCmd", 2005);
    addMsgCode("_DissolutionVoteResult", 2006);
    addMsgCode("_DissolutionVoteBroadcast", 2007);
    addMsgCode("_DissolveSuccezzBroadcast", 2008);
    addMsgCode("_FireAPlayerCmd", 2009);
    addMsgCode("_FireAPlayerResult", 2010);
    addMsgCode("_FireAPlayerBroadcast", 2011);
    addMsgCode("_QuitRoomCmd", 2012);
    addMsgCode("_QuitRoomResult", 2013);
    addMsgCode("_QuitRoomBroadcast", 2014);
    addMsgCode("_SyncRoomDataCmd", 2015);
    addMsgCode("_SyncRoomDataResult", 2016);
    addMsgCode("_PrepareCmd", 2017);
    addMsgCode("_PrepareResult", 2018);
    addMsgCode("_PrepareBroadcast", 2019);
    addMsgCode("_OfficialStartCmd", 2020);
    addMsgCode("_OfficialStartResult", 2021);
    addMsgCode("_OfficialStartBroadcast", 2022);
    addMsgCode("_SelectPiaoHintBroadcast", 2023);
    addMsgCode("_RoundStartedBroadcast", 2024);
    addMsgCode("_MahjongInHandChangedResult", 2025);
    addMsgCode("_MahjongInHandChangedBroadcast", 2026);
    addMsgCode("_MahjongMoPaiResult", 2027);
    addMsgCode("_MahjongMoPaiBroadcast", 2028);
    addMsgCode("_RedirectActUserIdBroadcast", 2029);
    addMsgCode("_OpRemainTimeBroadcast", 2030);
    addMsgCode("_MahjongChuPaiCmd", 2031);
    addMsgCode("_MahjongChuPaiResult", 2032);
    addMsgCode("_MahjongChuPaiBroadcast", 2033);
    addMsgCode("_MahjongChiPengGangHuOpHintResult", 2034);
    addMsgCode("_MahjongChiCmd", 2035);
    addMsgCode("_MahjongChiResult", 2036);
    addMsgCode("_MahjongChiBroadcast", 2037);
    addMsgCode("_MahjongPengCmd", 2038);
    addMsgCode("_MahjongPengResult", 2039);
    addMsgCode("_MahjongPengBroadcast", 2040);
    addMsgCode("_MahjongGangCmd", 2041);
    addMsgCode("_MahjongMingGangResult", 2042);
    addMsgCode("_MahjongAnGangResult", 2043);
    addMsgCode("_MahjongBuGangResult", 2044);
    addMsgCode("_MahjongMingGangBroadcast", 2045);
    addMsgCode("_MahjongAnGangBroadcast", 2046);
    addMsgCode("_MahjongBuGangBroadcast", 2047);
    addMsgCode("_MahjongHuCmd", 2048);
    addMsgCode("_MahjongHuOrZiMoResult", 2049);
    addMsgCode("_MahjongHuOrZiMoBroadcast", 2050);
    addMsgCode("_MahjongGuoCmd", 2051);
    addMsgCode("_MahjongGuoResult", 2052);
    addMsgCode("_MahjongHuangZhuangBroadcast", 2053);
    addMsgCode("_RoundSettlementBroadcast", 2054);
    addMsgCode("_RoomSettlementBroadcast", 2055);
    addMsgCode("_MahjongLiangGangDingBroadcast", 2056);
    addMsgCode("_GuiPaiBroadcast", 2100);
    addMsgCode("_MaiMaResultBroadcast", 2101);
    addMsgCode("_PlayerOnlineStatusBroadcast", 2102);

    mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef = values;
    mod_MJ_guangdong_Protocol["msgCodeDef"] = values;
    console.log("[AllMsg.ver_MJ_guangdong_] 消息码强制修复完成, _SyncRoomDataCmd =", values._SyncRoomDataCmd, "_PrepareCmd =", values._PrepareCmd);
})();

// 设置消息定义
if (null == mod_MJ_guangdong_Protocol["msgCodeDef"]) {
    mod_MJ_guangdong_Protocol["msgCodeDef"] = mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef;
}

if (null == mod_chatServerProtocol["msgCodeDef"]) {
    mod_chatServerProtocol["msgCodeDef"] = mod_chatServerProtocol.msg.ChatServerMsgCodeDef;
}

// @export
export { 
    mod_commProtocol,
    mod_chatServerProtocol,
    mod_MJ_guangdong_Protocol,
};
