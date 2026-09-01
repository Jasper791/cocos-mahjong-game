// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_sichuan_";

/**
 * 退出房间结果
 */
type IQuitRoomResult = mod_MJ_sichuan_Protocol.msg.IQuitRoomResult;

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
        clearQuitTimeout();

        if (null == oResult) {
            cc.warn("[QuitRoomResultHandler_sc] 结果为空");
            return;
        }

        cc.log(`[QuitRoomResultHandler_sc] 收到退出房间结果, ok=${oResult.ok}`);

        if (!oResult.ok) {
            cc.warn("[QuitRoomResultHandler_sc] 退出房间失败, ok=false");
            return;
        }

        CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
        SceneXLoader.loadHallScene();
    }
}
