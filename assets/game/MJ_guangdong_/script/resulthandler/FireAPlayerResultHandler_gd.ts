// @import
import AlertDialogFactory from "../../../../comm/script/AlertDialogFactory";
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 踢出一个玩家结果
 */
type IFireAPlayerResult = mod_MJ_guangdong_Protocol.msg.IFireAPlayerResult;

/**
 * 踢出一个玩家结果处理器
 */
export default class FireAPlayerResultHandler {
    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: IFireAPlayerResult): void {
        if (null == oResult) {
            return;
        }

        AlertDialogFactory.getCreatedDialog()
            .putContentWordz("您已被房主踢出房间...")
            .renewDisplay();

        AlertDialogFactory.getCreatedDialog().onOK = () => {
            // 隐藏窗口并返回大厅
            SceneXLoader.loadHallScene();
        }
    }
}
