// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_weihai_";
import { mod_MJ_weihai_Protocol } from "../msg/AllMsg.ver_MJ_weihai_";

/**
 * 退出房间结果
 */
type IQuitRoomResult = mod_MJ_weihai_Protocol.msg.IQuitRoomResult;

/**
 * 退出房间结果处理器
 */
export default class QuitRoomResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 广播对象
     */
    static handle(oResult: IQuitRoomResult): void {
        if (null == oResult || 
            !oResult.ok) {
            return;
        }

        clearQuitTimeout();

        // 标记刚刚退出了房间，防止 HallScene 自动加入
        CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);

        SceneXLoader.loadHallScene();
    }
}
