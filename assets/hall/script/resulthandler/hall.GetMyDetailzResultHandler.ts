// @import
import HallScene from "../hall.HallScene";
import MsgBus from "../../../comm/script/MsgBus";
import UserData from "../../../bizdata/script/UserData";
import { mod_hallServerProtocol } from "../msg/hall.AllMsg";

/**
 * 获取我的详情结果
 */
type GetMyDetailzResult = mod_hallServerProtocol.msg.GetMyDetailzResult;

/**
 * 获取我的详情结果处理器
 */
export default class GetMyDetailzResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: GetMyDetailzResult): void {
        if (null == oResult) {
            cc.warn("[GetMyDetailzResultHandler] 结果为空");
            return;
        }

        cc.log(`[GetMyDetailzResultHandler] 收到用户详情, userId = ${oResult.userId}, userName = ${oResult.userName}, roomCard = ${oResult.roomCard}`);
        cc.log(`[GetMyDetailzResultHandler] 完整结果:`, JSON.stringify(oResult));

        // 设置客户端 IP 地址
        oResult["clientIpAddr"] = oResult.lastLoginIp;
        UserData.getMyData().updateByProp(oResult);

        // 验证更新后的数据
        let oUpdatedData = UserData.getMyData();
        cc.log(`[GetMyDetailzResultHandler] 更新后: roomCard=${oUpdatedData.getRoomCard()}, userId=${oUpdatedData.getUserId()}`);

        // 通过静态引用获取 HallScene 实例, 避免 cc.find 空指针
        const oHallScene = HallScene.getInstance();
        if (null != oHallScene) {
            oHallScene.renewDisplay();
            cc.log("[GetMyDetailzResultHandler] 用户数据已刷新到 UI");
        } else {
            cc.warn("[GetMyDetailzResultHandler] HallScene 实例为空");
        }

        // 获取已经加入的房间 Id
        MsgBus.getInstance().sendMsg(
            mod_hallServerProtocol.msg.HallServerMsgCodeDef._GetJoinedRoomIdCmd,
            mod_hallServerProtocol.msg.GetJoinedRoomIdCmd.create({
            })
        );
    }
}
