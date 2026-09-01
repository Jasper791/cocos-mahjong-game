// @import
import mod_chatServerProtocol = require("./mod_chatServerProtocol");
import mod_MJ_weihai_Protocol = require("./mod_MJ_weihai_Protocol");
import { mod_commProtocol } from "../../../../comm/script/msg/comm.AllMsg";

/**
 * 【关键】防止威海麻将消息码定义被广东(20xx)/四川(30xx)污染
 * 当检测到 _SyncRoomDataCmd 不是 1015 时，强制重建消息码枚举对象
 */
(() => {
    const msgCodeDef = mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef;
    if (!msgCodeDef) {
        return;
    }

    // 威海麻将应该是 10xx 范围，若被污染为 2015(广东) 或 3015(四川) 则立即修复
    // @ts-ignore - 运行时检查
    if (msgCodeDef._SyncRoomDataCmd === 2015 || msgCodeDef._SyncRoomDataCmd === 3015) {
        console.warn("[AllMsg.ver_MJ_weihai_] 检测到消息码定义被污染，正在修复为 10xx 范围...");

        const valuesById: any = {};
        const values: any = Object.create(valuesById);
        function addCode(name: string, code: number) { values[valuesById[code] = name] = code; }

        addCode("_Dummy", 0);
        addCode("_JoinRoomBroadcast", 1001);
        addCode("_DissolveTheRoomCmd", 1002);
        addCode("_DissolveTheRoomResult", 1003);
        addCode("_DissolveTheRoomBroadcast", 1004);
        addCode("_DissolutionVoteCmd", 1005);
        addCode("_DissolutionVoteResult", 1006);
        addCode("_DissolutionVoteBroadcast", 1007);
        addCode("_DissolveSuccezzBroadcast", 1008);
        addCode("_FireAPlayerCmd", 1009);
        addCode("_FireAPlayerResult", 1010);
        addCode("_FireAPlayerBroadcast", 1011);
        addCode("_QuitRoomCmd", 1012);
        addCode("_QuitRoomResult", 1013);
        addCode("_QuitRoomBroadcast", 1014);
        addCode("_SyncRoomDataCmd", 1015);
        addCode("_SyncRoomDataResult", 1016);
        addCode("_ReportGeoLocationCmd", 1017);
        addCode("_ReportGeoLocationResult", 1018);
        addCode("_MeasureGeoDistanceCmd", 1019);
        addCode("_MeasureGeoDistanceResult", 1020);
        addCode("_PrepareCmd", 1021);
        addCode("_PrepareResult", 1022);
        addCode("_PrepareBroadcast", 1023);
        addCode("_OfficialStartCmd", 1024);
        addCode("_OfficialStartResult", 1025);
        addCode("_OfficialStartBroadcast", 1026);
        addCode("_SelectPiaoHintBroadcast", 1027);
        addCode("_DingPiaoCmd", 1028);
        addCode("_DingPiaoResult", 1029);
        addCode("_DingPiaoBroadcast", 1030);
        addCode("_RoundStartedBroadcast", 1031);
        addCode("_MahjongInHandChangedResult", 1032);
        addCode("_MahjongInHandChangedBroadcast", 1033);
        addCode("_MahjongMoPaiResult", 1034);
        addCode("_MahjongMoPaiBroadcast", 1035);
        addCode("_RedirectActUserIdBroadcast", 1036);
        addCode("_OpRemainTimeBroadcast", 1037);
        addCode("_MahjongChuPaiCmd", 1038);
        addCode("_MahjongChuPaiResult", 1039);
        addCode("_MahjongChuPaiBroadcast", 1040);
        addCode("_MahjongChiPengGangHuOpHintResult", 1041);
        addCode("_MahjongChiCmd", 1042);
        addCode("_MahjongChiResult", 1043);
        addCode("_MahjongChiBroadcast", 1044);
        addCode("_MahjongPengCmd", 1045);
        addCode("_MahjongPengResult", 1046);
        addCode("_MahjongPengBroadcast", 1047);
        addCode("_MahjongGangCmd", 1048);
        addCode("_MahjongMingGangResult", 1049);
        addCode("_MahjongAnGangResult", 1050);
        addCode("_MahjongBuGangResult", 1051);
        addCode("_MahjongMingGangBroadcast", 1052);
        addCode("_MahjongAnGangBroadcast", 1053);
        addCode("_MahjongBuGangBroadcast", 1054);
        addCode("_MahjongLiangDaoCmd", 1055);
        addCode("_MahjongLiangDaoResult", 1056);
        addCode("_MahjongLiangDaoBroadcast", 1057);
        addCode("_MahjongHuCmd", 1058);
        addCode("_MahjongHuOrZiMoResult", 1059);
        addCode("_MahjongHuOrZiMoBroadcast", 1060);
        addCode("_MahjongGuoCmd", 1061);
        addCode("_MahjongGuoResult", 1062);
        addCode("_MahjongHuangZhuangBroadcast", 1063);
        addCode("_RoundSettlementBroadcast", 1064);
        addCode("_RoomSettlementBroadcast", 1065);
        addCode("_MahjongLiangFengCmd", 1066);
        addCode("_MahjongLiangFengResult", 1067);
        addCode("_MahjongLiangFengBroadcast", 1068);
        addCode("_MahjongBuFengCmd", 1069);
        addCode("_MahjongBuFengResult", 1070);
        addCode("_MahjongBuFengBroadcast", 1071);
        addCode("_MahjongLiangGangDingBroadcast", 1072);
        addCode("_PlayerOnlineStatusBroadcast", 1073);

        mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef = values;
        mod_MJ_weihai_Protocol["msgCodeDef"] = values;
        console.log("[AllMsg.ver_MJ_weihai_] 威海麻将消息码修复完成");
    }
    console.log("[AllMsg.ver_MJ_weihai_] _SyncRoomDataCmd =", mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef._SyncRoomDataCmd,
                "_PrepareCmd =", mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef._PrepareCmd);
})();

// 设置消息定义
if (null == mod_MJ_weihai_Protocol["msgCodeDef"]) {
    mod_MJ_weihai_Protocol["msgCodeDef"] = mod_MJ_weihai_Protocol.msg.MJ_weihai_MsgCodeDef;
}

if (null == mod_chatServerProtocol["msgCodeDef"]) {
    mod_chatServerProtocol["msgCodeDef"] = mod_chatServerProtocol.msg.ChatServerMsgCodeDef;
}

// @export
export { 
    mod_commProtocol,
    mod_chatServerProtocol,
    mod_MJ_weihai_Protocol,
};
