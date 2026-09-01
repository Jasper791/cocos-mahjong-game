// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import RoomSettlementBroadcastHandler from "./RoomSettlementBroadcastHandler_gd";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_guangdong_";

/**
 * 解散成功广播
 */
type DissolveSuccezzBroadcast = mod_MJ_guangdong_Protocol.msg.DissolveSuccezzBroadcast;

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
        cc.log("[DissolveSuccezzBroadcastHandler] 收到房间解散成功广播, 2000ms后返回大厅");

        // 清除超时定时器
        clearQuitTimeout();

        setTimeout(() => {
            // 无论如何都清理房间缓存 + 设置标记，防止 HallScene 自动入房
            CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
            CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);

            // 清理残留的结算数据，防止 hasData() 误判
            RoomSettlementBroadcastHandler.clear();

            // 【修复】使用 GameScene 实例检查场景是否仍然存在，而非 cc.find 可能找不到的节点
            let bSceneValid = false;
            try {
                let oInstance = MJ_guangdong_Scene.getInstance();
                if (null != oInstance && null != oInstance.node && oInstance.node.isValid) {
                    bSceneValid = true;
                }
            } catch (e) {
                cc.warn("[DissolveSuccezzBroadcastHandler] 检查场景实例时出错: " + e);
            }

            if (!bSceneValid) {
                cc.log("[DissolveSuccezzBroadcastHandler] 场景已销毁，直接返回大厅");
                SceneXLoader.loadHallScene();
                return;
            }

            // 如果所有人都同意解散,
            if (RoomSettlementBroadcastHandler.hasData()) {
                // 如果有房间结算数据, 弹出结算窗口等玩家点击返回
                cc.log("[DissolveSuccezzBroadcastHandler] 检测到房间结算数据, 弹出结算窗口");
                try {
                    RoomSettlementBroadcastHandler.openWnd();
                } catch (e) {
                    cc.error("[DissolveSuccezzBroadcastHandler] 打开结算窗口失败: " + e);
                    // 结算窗口打开失败，直接返回大厅
                    SceneXLoader.loadHallScene();
                }
                return;
            }

            cc.log("[DissolveSuccezzBroadcastHandler] 无房间结算数据, 直接返回大厅");
            // 返回大厅
            SceneXLoader.loadHallScene();
        }, 2000);
    }
}
