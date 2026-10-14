//#region @import
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";
import MJ_sichuan_Scene from "../MJ_sichuan_Scene";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_sichuan_";
//#endregion

/**
 * 解散房间结果
 */
type IDissolveTheRoomResult = mod_MJ_sichuan_Protocol.msg.IDissolveTheRoomResult;

/**
 * 解散房间结果处理器
 */
export default class DissolveTheRoomResultHandler {
    /**
     * 处理结果
     *
     * @param oResult 结果对象
     */
    static handle(oResult: IDissolveTheRoomResult): void {
        clearQuitTimeout();

        if (null == oResult) {
            return;
        }

        if (!oResult.ok) {
            cc.warn("解散房间失败");
            return;
        }

        // 与 -30001、同步房间数据为空 共用同一套退出清理
        const oScene = MJ_sichuan_Scene.getInstance();
        if (null != oScene) {
            oScene.exitRoomByServer();
            return;
        }

        // 场景已经不在了, 保持原有兜底
        // 清除缓存的房间数据
        CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);

        // 标记刚刚退出了房间，防止 HallScene 自动加入
        CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);

        // 返回大厅
        SceneXLoader.loadHallScene();
    }
}
