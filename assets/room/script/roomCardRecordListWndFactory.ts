// @import
import PrefabXFactory from "../../comm/script/PrefabXFactory";
import RoomCardRecordListWndComp from "./roomCardRecordListWndComp";

// @const
const BUNDLE_NAME = "room";
const PREFAB_PATH = "RoomCardRecordListWnd";

/**
 * 房卡记录列表窗口工厂类
 */
export default class RoomCardRecordListWndFactory {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 创建对话框
     *
     * @param funCallback 回调函数
     */
    static createAsync(funCallback: (oDialogNode: cc.Node) => void): void {
        PrefabXFactory.createAsync(BUNDLE_NAME, PREFAB_PATH, RoomCardRecordListWndComp, (oDialogNode) => {
            if (null != oDialogNode && null == oDialogNode.getComponent(cc.BlockInputEvents)) {
                oDialogNode.addComponent(cc.BlockInputEvents);
            }
            funCallback(oDialogNode);
        });
    }
}
