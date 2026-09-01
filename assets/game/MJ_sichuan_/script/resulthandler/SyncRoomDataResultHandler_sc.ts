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
            // 清除缓存的房间数据
            CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
            // 标记刚刚退出了房间，防止 HallScene 自动加入
            CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
            // 隐藏加载窗口
            LoadingWndFactory.getCreatedWnd().hide();
            // 返回大厅
            SceneXLoader.loadHallScene();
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
