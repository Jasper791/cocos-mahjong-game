// @import
import DissolveRoomVoteDialogComp from "../subview/DissolveRoomVoteDialogComp.ver_MJ_sichuan_";
import DissolveRoomVoteDialogFactory from "../subview/DissolveRoomVoteDialogFactory.ver_MJ_sichuan_";
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import MsgBus from "../../../../comm/script/MsgBus";
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_sichuan_";

// @const
const CUSTOM_Z_INDEX = 0;
const CUSTOM_NODE_NAME = "custom_dissolveRoomVoteDialog.ver_rkYUEET2wZqbTWZK";
// 异步创建窗口期间的防重复标记, 超过该时间视为创建失败, 允许重新创建
const CREATING_EXPIRE_MS = 5000;

// 开始创建投票窗口的时间戳, 0 = 没有在创建
let g_nCreatingTime: number = 0;

/**
 * 解散房间广播
 */
type DissolveTheRoomBroadcast = mod_MJ_sichuan_Protocol.msg.DissolveTheRoomBroadcast;

/**
 * 解散房间广播处理器
 */
export default class DissolveTheRoomBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: DissolveTheRoomBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        // 收到解散房间广播说明服务端已接受解散请求并进入投票流程,
        // 清除发起方的 5 秒强制退出超时, 防止投票期间发起方被踢出大厅
        clearQuitTimeout();

        // 已经退出或场景不在了, 不要再弹出投票窗口
        const oScene = MJ_sichuan_Scene.getInstance();
        if (null == oScene || oScene.isLeavingRoom()) {
            return;
        }

        // 获取当前对话
        let oCurrDialog = cc.find(`Canvas/${CUSTOM_NODE_NAME}`);

        if (null != oCurrDialog) {
            // 获取解散房间对话组件
            let oDialogComp = oCurrDialog.getComponent(DissolveRoomVoteDialogComp);

            if (null != oDialogComp) {
                // 如果当前对话不为空,
                // 则刷新显示
                oDialogComp.putWaiting4PlayerArray(oBroadcast.waiting4User)
                    .renewDisplay();
                return;
            }
        }

        // 两条广播连续到达时, 避免异步创建出两个窗口
        if (g_nCreatingTime > 0 && 
            Date.now() - g_nCreatingTime < CREATING_EXPIRE_MS) {
            return;
        }
        g_nCreatingTime = Date.now();

        DissolveRoomVoteDialogFactory.createAsync((oNewDialog) => {
            g_nCreatingTime = 0;

            if (null == oNewDialog) {
                return;
            }

            // 异步加载期间可能已经开始退出, 或者场景已经销毁
            const oSceneNow = MJ_sichuan_Scene.getInstance();
            if (null == oSceneNow || 
                oSceneNow.isLeavingRoom() || 
                null == cc.Canvas.instance) {
                oNewDialog.destroy();
                return;
            }

            const oDialogComp = oNewDialog.getComponent(DissolveRoomVoteDialogComp);

            // 倒计时结束后仍然没有结果, 就同步一次房间数据探测房间是否还在.
            // 房间已被销毁时服务端会返回 -30001 ( 或空玩家列表 ), 走统一退出;
            // 房间还在的话, 探测回包不会重建牌桌.
            oDialogComp.onProbeRoom = () => {
                const oProbeScene = MJ_sichuan_Scene.getInstance();
                if (null == oProbeScene || oProbeScene.isLeavingRoom()) {
                    return;
                }

                oProbeScene.setProbingRoom(true);
                MsgBus.getInstance().sendMsg(
                    mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._SyncRoomDataCmd,
                    mod_MJ_sichuan_Protocol.msg.SyncRoomDataCmd.create({})
                );
            };

            oDialogComp
                .putMyselfUserId(UserData.getMyData().getUserId())
                .putFromUserId(oBroadcast.fromUserId)
                .putFromUserName(oBroadcast.fromUserName)
                .putReason(oBroadcast.reason)
                .putWaiting4PlayerArray(oBroadcast.waiting4User)
                .putRemainTime(oBroadcast.remainTime)
                .renewDisplay();

            cc.Canvas.instance.node.addChild(oNewDialog, CUSTOM_Z_INDEX, CUSTOM_NODE_NAME);
        });
    }
}
