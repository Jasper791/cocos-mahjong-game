// @import
import DissolveRoomVoteDialogComp from "../subview/DissolveRoomVoteDialogComp.ver_MJ_sichuan_";
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_sichuan_";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";

/**
 * 解散房间投票广播
 */
type DissolutionVoteBroadcast = mod_MJ_sichuan_Protocol.msg.DissolutionVoteBroadcast;

/**
 * 解散房间广播处理器
 */
export default class DissolutionVoteBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: DissolutionVoteBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        const oScene = MJ_sichuan_Scene.getInstance();

        // 已经在退出房间, 忽略迟到的广播
        if (null != oScene && oScene.isLeavingRoom()) {
            return;
        }

        let oDialogComp = cc.Canvas.instance.node.getComponentInChildren(DissolveRoomVoteDialogComp);

        if (null == oDialogComp) {
            return;
        }

        // 更新用户投票
        oDialogComp.updateUserVote(
            oBroadcast.userId, oBroadcast.yes
        ).renewDisplay();

        if (0 == oBroadcast.yes) {
            // 有人拒绝: 解散失败, 留在房间并恢复操作.
            // 不能自行退出, 只有收到解散成功才返回大厅
            clearQuitTimeout();

            if (null != oScene) {
                // 停止解散投票超时探测, 避免之后又被当成房间已结束
                oScene.stopRoomRequestRetries();
            }

            setTimeout(() => {
                // 窗口可能已经被其他流程关闭
                if (cc.isValid(oDialogComp.node)) {
                    oDialogComp.node.destroy();
                }
            }, 2000);
        }
    }
}
