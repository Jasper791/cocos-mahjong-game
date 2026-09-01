// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";
import { clearQuitTimeout } from "../__regUIEvent.ver_MJ_guangdong_";

/**
 * 退出房间结果
 */
type IQuitRoomResult = mod_MJ_guangdong_Protocol.msg.IQuitRoomResult;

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
        if (null == oResult) {
            cc.warn("[QuitRoomResultHandler_gd] 结果为空");
            return;
        }

        cc.log(`[QuitRoomResultHandler_gd] 收到退出房间结果, ok=${oResult.ok}`);

        // 清除超时定时器
        clearQuitTimeout();

        if (!oResult.ok) {
            cc.warn("[QuitRoomResultHandler_gd] 退出房间失败, ok=false");
            return;
        }

        // 标记刚刚退出了房间，防止 HallScene 自动加入
        CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);

        SceneXLoader.loadHallScene();
    }
}
