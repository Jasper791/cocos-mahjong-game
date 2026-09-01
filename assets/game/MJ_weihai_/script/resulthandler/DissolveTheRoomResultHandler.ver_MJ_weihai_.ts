//#region @import
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_weihai_";
import { mod_MJ_weihai_Protocol } from "../msg/AllMsg.ver_MJ_weihai_";
//#endregion

/**
 * 解散房间结果
 */
type IDissolveTheRoomResult = mod_MJ_weihai_Protocol.msg.IDissolveTheRoomResult;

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
        if (null == oResult) {
            return;
        }

        clearQuitTimeout();

        if (!oResult.ok) {
            cc.warn("解散房间失败");
            return;
        }

        // 清除缓存的房间数据
        CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);

        // 标记刚刚退出了房间，防止 HallScene 自动加入
        CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);

        // 返回大厅
        SceneXLoader.loadHallScene();
    }
}
