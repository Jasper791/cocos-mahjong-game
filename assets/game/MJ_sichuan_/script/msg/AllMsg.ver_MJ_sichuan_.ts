// @import
import mod_chatServerProtocol = require("./mod_chatServerProtocol_sc");
import mod_MJ_sichuan_Protocol = require("./mod_MJ_sichuan_Protocol");
import { mod_commProtocol } from "../../../../comm/script/msg/comm.AllMsg";

// 修复消息码定义：确保使用四川麻将的消息码（30xx 范围）而不是其他麻将的
(function fixMsgCodeDef() {
    if (!mod_MJ_sichuan_Protocol || !mod_MJ_sichuan_Protocol.msg) {
        return;
    }

    const msgCodeDef = mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef;
    if (!msgCodeDef) {
        return;
    }

    // 检查当前消息码是否正确（四川麻将应该是 30xx，不是 10xx 或 20xx）
    // @ts-ignore - 运行时检查，防止协议污染
    if (msgCodeDef._SyncRoomDataCmd === 1015 || msgCodeDef._SyncRoomDataCmd === 2015) {
        console.warn("[AllMsg.ver_MJ_sichuan_] 检测到消息码定义错误，正在修复...");

        // 重新创建消息码定义对象
        const valuesById: any = {};
        const values: any = Object.create(valuesById);

        function addMsgCode(name: string, code: number) {
            values[valuesById[code] = name] = code;
        }

        // 四川麻将消息码定义（30xx 范围）
        addMsgCode("_Dummy", 0);
        addMsgCode("_JoinRoomBroadcast", 3001);
        addMsgCode("_DissolveTheRoomCmd", 3002);
        addMsgCode("_DissolveTheRoomResult", 3003);
        addMsgCode("_DissolveTheRoomBroadcast", 3004);
        addMsgCode("_DissolutionVoteCmd", 3005);
        addMsgCode("_DissolutionVoteResult", 3006);
        addMsgCode("_DissolutionVoteBroadcast", 3007);
        addMsgCode("_DissolveSuccezzBroadcast", 3008);
        addMsgCode("_FireAPlayerCmd", 3009);
        addMsgCode("_FireAPlayerResult", 3010);
        addMsgCode("_FireAPlayerBroadcast", 3011);
        addMsgCode("_QuitRoomCmd", 3012);
        addMsgCode("_QuitRoomResult", 3013);
        addMsgCode("_QuitRoomBroadcast", 3014);
        addMsgCode("_SyncRoomDataCmd", 3015);
        addMsgCode("_SyncRoomDataResult", 3016);
        addMsgCode("_PrepareCmd", 3021);
        addMsgCode("_PrepareResult", 3022);
        addMsgCode("_PrepareBroadcast", 3023);
        addMsgCode("_OfficialStartCmd", 3024);
        addMsgCode("_OfficialStartResult", 3025);
        addMsgCode("_OfficialStartBroadcast", 3026);
        addMsgCode("_RoundStartedBroadcast", 3031);
        addMsgCode("_MahjongInHandChangedResult", 3032);
        addMsgCode("_MahjongInHandChangedBroadcast", 3033);
        addMsgCode("_MahjongMoPaiResult", 3034);
        addMsgCode("_MahjongMoPaiBroadcast", 3035);
        addMsgCode("_RedirectActUserIdBroadcast", 3036);
        addMsgCode("_OpRemainTimeBroadcast", 3037);
        addMsgCode("_MahjongChuPaiCmd", 3038);
        addMsgCode("_MahjongChuPaiResult", 3039);
        addMsgCode("_MahjongChuPaiBroadcast", 3040);
        addMsgCode("_MahjongChiPengGangHuOpHintResult", 3041);
        addMsgCode("_MahjongPengCmd", 3045);
        addMsgCode("_MahjongPengResult", 3046);
        addMsgCode("_MahjongPengBroadcast", 3047);
        addMsgCode("_MahjongGangCmd", 3048);
        addMsgCode("_MahjongMingGangResult", 3049);
        addMsgCode("_MahjongAnGangResult", 3050);
        addMsgCode("_MahjongBuGangResult", 3051);
        addMsgCode("_MahjongMingGangBroadcast", 3052);
        addMsgCode("_MahjongAnGangBroadcast", 3053);
        addMsgCode("_MahjongBuGangBroadcast", 3054);
        addMsgCode("_MahjongHuCmd", 3058);
        addMsgCode("_MahjongHuOrZiMoResult", 3059);
        addMsgCode("_MahjongHuOrZiMoBroadcast", 3060);
        addMsgCode("_MahjongGuoCmd", 3061);
        addMsgCode("_MahjongGuoResult", 3062);
        addMsgCode("_MahjongHuangZhuangBroadcast", 3063);
        addMsgCode("_RoundSettlementBroadcast", 3064);
        addMsgCode("_RoomSettlementBroadcast", 3065);
        addMsgCode("_HuanSanZhangHintBroadcast", 3100);
        addMsgCode("_HuanSanZhangCmd", 3101);
        addMsgCode("_HuanSanZhangResult", 3102);
        addMsgCode("_HuanSanZhangBroadcast", 3103);
        addMsgCode("_QueMenBroadcast", 3104);
        addMsgCode("_ChaJiaoResultBroadcast", 3105);
        addMsgCode("_HuaZhuResultBroadcast", 3106);
        addMsgCode("_GangFengYuResultBroadcast", 3107);
        addMsgCode("_MultiHuBroadcast", 3108);
        addMsgCode("_PlayerOnlineStatusBroadcast", 3109);
        addMsgCode("_DingQueCmd", 3110);
        addMsgCode("_OpeningPhaseBroadcast", 3111);

        mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef = values;
        console.log("[AllMsg.ver_MJ_sichuan_] 消息码定义修复完成");
    }

    console.log("[AllMsg.ver_MJ_sichuan_] _SyncRoomDataCmd =", msgCodeDef._SyncRoomDataCmd);
    console.log("[AllMsg.ver_MJ_sichuan_] _PrepareCmd =", msgCodeDef._PrepareCmd);
})();

// 设置消息定义
if (null == mod_MJ_sichuan_Protocol["msgCodeDef"]) {
    mod_MJ_sichuan_Protocol["msgCodeDef"] = mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef;
}

if (null == mod_chatServerProtocol["msgCodeDef"]) {
    mod_chatServerProtocol["msgCodeDef"] = mod_chatServerProtocol.msg.ChatServerMsgCodeDef;
}

// @export
export { 
    mod_commProtocol,
    mod_chatServerProtocol,
    mod_MJ_sichuan_Protocol,
};
