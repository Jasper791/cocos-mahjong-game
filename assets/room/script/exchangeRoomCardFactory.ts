// @import
import PrefabXFactory from "../../comm/script/PrefabXFactory";

// @const
const BUNDLE_NAME = "room";
const PREFAB_PATH = "exchangeRoomCard";

/**
 * 兑换房卡对话框工厂类
 *
 * XXX 注意: exchangeRoomCard.prefab 预制体上已经绑定了
 * ExchangeRoomCard 组件, 因此 oType 传 null, 不再额外调用 addComponent!
 *
 * 屏幕适配由调用方通过 useSpecifyFactoryCreate 的 bFitScreen 参数控制,
 * 与 RecordListWnd 等其他对话框保持一致
 */
export default class ExchangeRoomCardFactory {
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
        PrefabXFactory.createAsync(BUNDLE_NAME, PREFAB_PATH, null, (oDialogNode) => {
            // 添加 BlockInputEvents 组件, 阻止触摸事件穿透到下层场景
            // 与 RecordListWnd 等弹窗预制体保持一致 ( 该组件在 prefab 中已挂载 )
            if (null != oDialogNode && null == oDialogNode.getComponent(cc.BlockInputEvents)) {
                oDialogNode.addComponent(cc.BlockInputEvents);
            }
            funCallback(oDialogNode);
        });
    }
}
