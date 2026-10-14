// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import RoomSettlementBroadcastHandler_sc from "./RoomSettlementBroadcastHandler_sc";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_sichuan_";

/**
 * 解散成功广播
 */
type DissolveSuccezzBroadcast = mod_MJ_sichuan_Protocol.msg.DissolveSuccezzBroadcast;

/**
 * 解散房间广播处理器
 */
export default class DissolveSuccezzBroadcastHandler {
    /**
     * 处理结果
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: DissolveSuccezzBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        // 进入退出流程: 关闭解散窗口、停止定时器、清理本地房间状态.
        // 如果已经被 -30001 等其他路径处理过, 就不要重复切场景.
        const oCurrScene = MJ_sichuan_Scene.getInstance();
        if (null != oCurrScene && !oCurrScene.beginLeaveRoom()) {
            cc.log("[DissolveSuccezzBroadcastHandler] 房间已在退出流程中, 忽略重复广播");
            return;
        }

        cc.log("[DissolveSuccezzBroadcastHandler] 收到房间解散成功广播, 2000ms后返回大厅");
        clearQuitTimeout();

        setTimeout(() => {
            // 无论如何都清理房间缓存 + 设置标记，防止 HallScene 自动入房
            CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
            CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
            RoomSettlementBroadcastHandler_sc.clear();

            // 【修复】使用 GameScene 实例检查场景是否仍然存在
            let bSceneValid = false;
            try {
                let oInstance = MJ_sichuan_Scene.getInstance();
                if (null != oInstance && null != oInstance.node && oInstance.node.isValid) {
                    bSceneValid = true;
                }
            } catch (e) {
                cc.warn("[DissolveSuccezzBroadcastHandler_sc] 检查场景实例时出错: " + e);
            }

            if (!bSceneValid) {
                cc.log("[DissolveSuccezzBroadcastHandler_sc] 场景已销毁，直接返回大厅");
                SceneXLoader.loadHallScene();
                return;
            }

            // 如果所有人都同意解散,
            if (RoomSettlementBroadcastHandler_sc.hasData()) {
                // 如果有房间结算数据, 弹出结算窗口等玩家点击返回
                cc.log("[DissolveSuccezzBroadcastHandler_sc] 检测到房间结算数据, 弹出结算窗口");
                try {
                    RoomSettlementBroadcastHandler_sc.openWnd();
                } catch (e) {
                    cc.error("[DissolveSuccezzBroadcastHandler_sc] 打开结算窗口失败: " + e);
                    SceneXLoader.loadHallScene();
                }
                return;
            }

            cc.log("[DissolveSuccezzBroadcastHandler_sc] 无房间结算数据, 直接返回大厅");
            // 返回大厅
            SceneXLoader.loadHallScene();
        }, 2000);
    }
}
