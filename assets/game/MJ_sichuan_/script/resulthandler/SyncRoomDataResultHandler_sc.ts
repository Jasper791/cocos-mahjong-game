// @import
import AllMahjongValImg from "../AllMahjongValImg_sc";
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import LoadingWndFactory from "../../../../comm/script/LoadingWndFactory";
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";

/**
 * 同步房间数据结果
 */
type SyncRoomDataResult = mod_MJ_sichuan_Protocol.msg.SyncRoomDataResult;

/**
 * 同步房间数据结果处理器
 */
export default class SyncRoomDataResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: SyncRoomDataResult): void {
        if (null == oResult) {
            return;
        }

        cc.log(`同步房间数据, result = ${JSON.stringify(oResult)}`);

        // 【修复】检查房间是否已解散
        // 当玩家列表为空时，说明房间已解散，直接返回大厅
        // 注意：字段名是 player（单数），类型是 IPlayer[]
        let bRoomDissolved = false;
        if (!oResult.player || !Array.isArray(oResult.player) || oResult.player.length === 0) {
            bRoomDissolved = true;
        }

        if (bRoomDissolved) {
            cc.log("[SyncRoomDataResultHandler_sc] 房间已解散，直接返回大厅");

            const oExitScene = MJ_sichuan_Scene.getInstance();
            if (null != oExitScene) {
                // 统一退出: 关解散窗口、停定时器、清状态、回大厅 ( 内部防重入 )
                oExitScene.exitRoomByServer();
            } else {
                // 场景已经不在了, 保持原有兜底
                // 清除缓存的房间数据
                CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
                // 标记刚刚退出了房间，防止 HallScene 自动加入
                CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
                // 返回大厅
                SceneXLoader.loadHallScene();
            }

            // 隐藏加载窗口
            LoadingWndFactory.getCreatedWnd().hide();
            return;
        }

        // 解散投票超时后的探测回包: 房间还在, 只用来判断房间状态, 不重建牌桌
        const oProbeScene = MJ_sichuan_Scene.getInstance();
        if (null != oProbeScene && oProbeScene.isProbingRoom()) {
            oProbeScene.setProbingRoom(false);
            cc.log("[SyncRoomDataResultHandler_sc] 探测结果: 房间仍然存在, 跳过重建牌桌");
            return;
        }

        // 等待 AllMahjongValImg 预制体加载完成再创建麻将桌，否则麻将牌全是空白
        AllMahjongValImg.preload(() => {
            // 【关键修复】使用 getInstance() 获取场景实例，替代 cc.find("Canvas/Script")
            let oScene = MJ_sichuan_Scene.getInstance();
            if (null == oScene) {
                cc.warn("[SyncRoomDataResultHandler_sc] getInstance() 返回 null, 尝试 cc.find 备用方案");
                let oSceneNode = cc.find("Canvas/Script");
                if (null != oSceneNode) {
                    oScene = oSceneNode.getComponent(MJ_sichuan_Scene);
                }
            }

            // 加载牌值图片期间已经开始退出房间, 不要再更新牌桌
            if (null != oScene && oScene.isLeavingRoom()) {
                return;
            }

            if (null != oScene) {
                cc.log(`[SyncRoomDataResultHandler_sc] 更新麻将桌, roomId = ${oResult.roomId}`);
                oScene.updateMahjongTable(oResult);
            } else {
                cc.error("[SyncRoomDataResultHandler_sc] 未找到 MJ_sichuan_Scene 实例");
            }

            // 隐藏加载窗口
            LoadingWndFactory.getCreatedWnd().hide();
        });
    }
}
