// @import
import AllMahjongValImg from "../AllMahjongValImg";
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import LoadingWndFactory from "../../../../comm/script/LoadingWndFactory";
import MJ_weihai_Scene from "../MJ_weihai_Scene";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import { mod_MJ_weihai_Protocol } from "../msg/AllMsg.ver_MJ_weihai_";

/**
 * 同步房间数据结果
 */
type SyncRoomDataResult = mod_MJ_weihai_Protocol.msg.SyncRoomDataResult;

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
            cc.log("[SyncRoomDataResultHandler] 房间已解散，直接返回大厅");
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
            // cc.find 在节点 inactive 时会返回 null，导致场景更新失败
            let oScene = MJ_weihai_Scene.getInstance();
            if (null == oScene) {
                // 备用方案：尝试通过 cc.find 查找
                cc.warn("[SyncRoomDataResultHandler] getInstance() 返回 null, 尝试 cc.find 备用方案");
                let oSceneNode = cc.find("Canvas/Script");
                if (null != oSceneNode) {
                    oScene = oSceneNode.getComponent(MJ_weihai_Scene);
                }
            }

            if (null != oScene) {
                cc.log(`[SyncRoomDataResultHandler] 更新麻将桌, roomId = ${oResult.roomId}`);
                oScene.updateMahjongTable(oResult);
            } else {
                cc.error("[SyncRoomDataResultHandler] 未找到 MJ_weihai_Scene 实例，无法更新房间数据");
            }

            // 隐藏加载窗口
            LoadingWndFactory.getCreatedWnd().hide();
        });
    }
}
