// @import
import AllMahjongValImg from "../AllMahjongValImg_gd";
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import LoadingWndFactory from "../../../../comm/script/LoadingWndFactory";
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 同步房间数据结果
 */
type SyncRoomDataResult = mod_MJ_guangdong_Protocol.msg.SyncRoomDataResult;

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
            cc.log("[SyncRoomDataResultHandler_gd] 房间已解散，直接返回大厅");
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

        // 通过静态引用获取场景实例, 避免 cc.find 空指针
        const oScene = MJ_guangdong_Scene.getInstance();

        // 等待 AllMahjongValImg 预制体加载完成再创建麻将桌，否则麻将牌全是空白
        AllMahjongValImg.preload(() => {
            if (null != oScene) {
                oScene.updateMahjongTable(oResult);
            } else {
                cc.warn("SyncRoomDataResultHandler_gd: MJ_guangdong_Scene 实例为空");
            }

            // 隐藏加载窗口
            LoadingWndFactory.getCreatedWnd().hide();
        });
    }
}
