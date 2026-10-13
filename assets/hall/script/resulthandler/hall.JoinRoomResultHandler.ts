// @import
import CachedData from "../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../bizdata/script/CachingKeyDef";
import ErrorHintFactory from "../../../comm/script/ErrorHintFactory";
import HallScene from "../hall.HallScene";
import LoadingWndFactory from "../../../comm/script/LoadingWndFactory";
import ResKeyDef from "../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../comm/script/SceneXLoader";
import { mod_hallServerProtocol } from "../msg/hall.AllMsg";

/**
 * 玩法和 Bundle 字典
 */
const GAME_TYPE_X_AND_RES_MAP: { [strGameTypeX: string]: { bundleName: string, sceneName: string, } } = {
    // 麻将 - 威海麻将
    "1_1001": {
        bundleName: "MJ_weihai_",
        sceneName: ResKeyDef.SCENE_GAME_MJ_WEIHAI_,
    },
    // 麻将 - 广东麻将
    "1_1002": {
        bundleName: "MJ_guangdong_",
        sceneName: ResKeyDef.SCENE_GAME_MJ_GUANGDONG_,
    },
    // 麻将 - 四川麻将
    "1_1003": {
        bundleName: "MJ_sichuan_",
        sceneName: ResKeyDef.SCENE_GAME_MJ_SICHUAN_,
    },
}

/**
 * 加入房间结果
 */
type JoinRoomResult = mod_hallServerProtocol.msg.JoinRoomResult;

/**
 * 加入房间结果处理器
 */
export default class JoinRoomResultHandler {
    /**
     * 存储当前加入房间对话框节点，用于在加入失败时关闭
     */
    private static _oJoinRoomDialogNode: cc.Node = null;

    /**
     * 设置加入房间对话框节点
     */
    static setJoinRoomDialogNode(oNode: cc.Node): void {
        JoinRoomResultHandler._oJoinRoomDialogNode = oNode;
    }

    /**
     * 重新启用加入房间对话框的 "加入" 按钮
     *
     * 当服务端返回 ErrorHintResult (如房间已满、游戏已开始等) 时,
     * 服务端不会发送 JoinRoomResult, 因此 JoinRoomResultHandler.handle 不会被调用.
     * 此时对话框仍然打开, 但 "加入" 按钮已被禁用 (防止重复点击),
     * 需要重新启用按钮, 让玩家可以修改房间号后重试.
     */
    static reEnableJoinRoomDialog(): void {
        let oDialogNode = JoinRoomResultHandler._oJoinRoomDialogNode;
        if (null == oDialogNode) {
            return;
        }

        HallScene.setJoinRoomCmdSending(false);

        oDialogNode["_bJoining"] = false;

        let oJoinBtn = cc.find("PrimeDialog/Center/ButtonArea/Button_JoinRoom_", oDialogNode);
        if (null != oJoinBtn) {
            let oBtnComp = oJoinBtn.getComponent(cc.Button);
            if (null != oBtnComp) {
                oBtnComp.interactable = true;
            }
        }
    }

    /**
     * 处理结果
     *
     * @param oResult 结果对象
     */
    static handle(oResult: JoinRoomResult): void {
        if (null == oResult ||
            oResult.roomId <= 0 ||
            oResult.gameType0 <= 0 ||
            oResult.gameType1 <= 0) {
            HallScene.setJoinRoomCmdSending(false);

            let oLoadingWnd = LoadingWndFactory.getCreatedWnd();
            if (null != oLoadingWnd) {
                oLoadingWnd.hide();
            }

            cc.warn(`加入房间失败: roomId=${oResult?.roomId}, gameType0=${oResult?.gameType0}, gameType1=${oResult?.gameType1}`);

            // 给出明确提示 (手动输入/链接加入/自动加入时都能看到)
            const oHint = ErrorHintFactory.getCreatedHint();
            if (oHint) {
                oHint.putErrorCode(-1).putErrorMsg("房间号错误或房间不存在，请核对后重试").renewDisplay();
            }

            // 对话框还开着: 恢复"加入"按钮, 保留已输入号码让玩家修改; 不再直接关闭
            const oDialogNode = JoinRoomResultHandler._oJoinRoomDialogNode;
            if (null != oDialogNode && oDialogNode.isValid) {
                JoinRoomResultHandler.reEnableJoinRoomDialog();
            }
            return;
        }

        cc.log(`加入房间, roomId = ${oResult.roomId}, gameType0 = ${oResult.gameType0}, gameType1 = ${oResult.gameType1}`);

        HallScene.setJoinRoomCmdSending(false);

        JoinRoomResultHandler.__closeJoinRoomDialog();

        // 暂存规则设置
        CachedData.getInstance().set(CachingKeyDef.RULE_ITEM_ARRAY, oResult.ruleItem);

        // 获取游戏类型
        let strGameTypeX = `${oResult.gameType0}_${oResult.gameType1}`;
        // 缓存游戏类型，供游戏场景使用
        CachedData.getInstance().set(CachingKeyDef.GAME_TYPE_X, strGameTypeX);
        // 获取游戏类型和资源
        let oGameTypeXAndRes = GAME_TYPE_X_AND_RES_MAP[strGameTypeX];

        if (null != oGameTypeXAndRes) {
            // 加载场景
            SceneXLoader.startLoad(
                oGameTypeXAndRes.bundleName,
                oGameTypeXAndRes.sceneName
            );
        }
    }

    /**
     * 关闭加入房间对话框
     */
    private static __closeJoinRoomDialog(): void {
        if (null == JoinRoomResultHandler._oJoinRoomDialogNode) {
            return;
        }

        let oDialogNode = JoinRoomResultHandler._oJoinRoomDialogNode;
        JoinRoomResultHandler._oJoinRoomDialogNode = null;

        let oMask = cc.find("Mask", oDialogNode);
        if (null != oMask) {
            cc.tween(oMask).to(0.12, { opacity: 0 }).start();
        }

        let oPrimeDialog = cc.find("PrimeDialog", oDialogNode);
        if (null != oPrimeDialog) {
            cc.tween(oPrimeDialog)
                .to(0.12, { position: cc.v3(0, 0), opacity: 128, scale: 0.84 })
                .call(() => { oDialogNode.destroy(); })
                .start();
        } else {
            oDialogNode.destroy();
        }
    }
}
