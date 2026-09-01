// @import
import CachedData from "../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../bizdata/script/CachingKeyDef";
import LoadingWndFactory from "../../../comm/script/LoadingWndFactory";
import HallScene from "../hall.HallScene";
import MsgBus from "../../../comm/script/MsgBus";
import { mod_hallServerProtocol } from "../msg/hall.AllMsg";

/**
 * 获取已经加入的房间 Id 结果
 */
type GetJoinedRoomIdResult = mod_hallServerProtocol.msg.GetJoinedRoomIdResult;

/**
 * 获取已经加入的房间 Id 结果处理器
 */
export default class GetJoinedRoomIdResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: GetJoinedRoomIdResult): void {
        if (null == oResult ||
            oResult.roomId <= 0) {
            // 不在任何房间是正常情况，无需弹窗
            cc.log("[GetJoinedRoomIdResultHandler] 用户未在房间中, roomId = " + (oResult ? oResult.roomId : "null"));

            let oLoadingWnd = LoadingWndFactory.getCreatedWnd();
            if (null != oLoadingWnd) {
                oLoadingWnd.hide();
            }

            let oHallScene = HallScene.getInstance();
            if (null != oHallScene) {
                oHallScene.scheduleOnce(() => {
                    oHallScene.tryAppInteralAction();
                }, 0.5);
            } else {
                cc.warn("GetJoinedRoomIdResultHandler: HallScene 实例为空");
            }

            return;
        }

        // 检查是否刚刚退出了房间（防止自动加入）
        let bJustQuitted = CachedData.getInstance().get(CachingKeyDef.JUST_QUITTED_ROOM);
        if (bJustQuitted) {
            // 清除标志，本次不再自动加入
            CachedData.getInstance().remove(CachingKeyDef.JUST_QUITTED_ROOM);
            cc.log("已退出房间，不再自动加入, roomId = " + oResult.roomId);

            let oLoadingWnd = LoadingWndFactory.getCreatedWnd();
            if (null != oLoadingWnd) {
                oLoadingWnd.hide();
            }

            let oHallScene = HallScene.getInstance();
            if (null != oHallScene) {
                oHallScene.scheduleOnce(() => {
                    oHallScene.tryAppInteralAction();
                }, 2);
            }

            return;
        }

        cc.log(`我已经加入了房间, roomId = ${oResult.roomId}`);

        if (HallScene.isJoinRoomCmdSending()) {
            cc.log("JoinRoomCmd 正在发送中, 跳过 GetJoinedRoomIdResult 自动加入");
            return;
        }

        HallScene.setJoinRoomCmdSending(true);

        MsgBus.getInstance().sendMsg(
            mod_hallServerProtocol.msg.HallServerMsgCodeDef._JoinRoomCmd,
            mod_hallServerProtocol.msg.JoinRoomCmd.create({
                roomId: oResult.roomId,
            })
        );
    }
}
