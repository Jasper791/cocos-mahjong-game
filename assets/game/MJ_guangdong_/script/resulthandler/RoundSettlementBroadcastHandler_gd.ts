// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import MahjongTableComp from "../table/MahjongTableComp_gd";
import MJ_guangdong_Scene from "../MJ_guangdong_Scene";
import MsgBus from "../../../../comm/script/MsgBus";
import MsgBusHelper from "../../../../comm/script/MsgBusHelper";
import RoomSettlementBroadcastHandler from "./RoomSettlementBroadcastHandler_gd";
import RoundSettlementWndComp from "../settlement/RoundSettlementWndComp_gd";
import RoundSettlementWndFactory from "../settlement/RoundSettlementWndFactory_gd";
import RuleSetting from "../RuleSetting_gd";
import TextSpineAnimUtil from "../TextSpineAnimUtil_gd";
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 牌局结算广播
 */
type RoundSettlementBroadcast = mod_MJ_guangdong_Protocol.msg.RoundSettlementBroadcast;

/**
 * 牌局结算广播处理器
 */
export default class RoundSettlementBroadcastHandler {
    /**
     * 处理广播
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: RoundSettlementBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        cc.log(`收到牌局结算广播`);

        setTimeout(() => {
            // 延迟创建牌局结算结果并显示
            __createRoundSettlementWndAndShow(oBroadcast)
        }, 5000);
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 创建牌局结算结果并显示
 * 
 * @param oBroadcast 牌局结算广播
 */
function __createRoundSettlementWndAndShow(oBroadcast: RoundSettlementBroadcast): void {
    if (null == oBroadcast) {
        return;
    }

    RoundSettlementWndFactory.createAsync((oNewWnd) => {
        if (null == oNewWnd) {
            return;
        }

        let oXArray = [];

        for (let oSettlementItem of oBroadcast.settlementItem) {
            if (null == oSettlementItem) {
                continue;
            }

            // 获取已缓存的用户
            let oCachedUser = UserData.getByUserId(oSettlementItem.userId);

            let oX = {
                userId:                     oSettlementItem.userId,
                userName:                   oCachedUser.getUserName(),
                headImg:                    oCachedUser.getHeadImg(),
                sex:                        oCachedUser.getSex(),
                currScore:                  oSettlementItem.currScore,
                totalScore:                 oSettlementItem.totalScore,
                seatIndexAtServer:          oSettlementItem.seatIndex,
                roomOwnerFlag:              oSettlementItem.roomOwnerFlag,
                zhuangJiaFlag:              oSettlementItem.zhuangJiaFlag,
                hu:                         oSettlementItem.hu,
                dianPao:                    oSettlementItem.dianPao,
                ziMo:                       oSettlementItem.ziMo,
                huPatternArray:             oSettlementItem.huPattern,
                gangPatternArray:           oSettlementItem.gangPattern,
                mahjongChiPengGangArray:    oSettlementItem.mahjongChiPengGang,
                mahjongInHand:              oSettlementItem.mahjongInHand,
                mahjongHuOrZiMo:            oSettlementItem.mahjongHuOrZiMo,
            };

            oXArray.push(oX);
        }

        // 获取缓存的房间
        let oCachedRoom = CachedData.getInstance().get(CachingKeyDef.CACHED_ROOM);
        // 获取创建组件
        let oWndComp = oNewWnd.getComponent(RoundSettlementWndComp)
            .putMyUserId(UserData.getMyData().getUserId())
            .putRoomId(__getRoomId(oCachedRoom))
            .putPlayMethodDesc(__getPlayMethodDesc(oCachedRoom))
            .putSettlementItemArray(oXArray);

        oWndComp.renewDisplay();
        oWndComp.onContinueTheGame = () => {
            let oSceneComp = MJ_guangdong_Scene.getInstance();
            if (null == oSceneComp) {
                return;
            }

            oSceneComp.hideChiPengGangHuOpHint();
            oSceneComp.hideInvite();

            // 隐藏可以胡牌的提示
            cc.find("Canvas/InteractionArea/HintMahjongCanHuArea").active = false;

            // 清理麻将桌
            cc.find("Canvas/MahjongTableArea")
                .getComponentInChildren(MahjongTableComp)
                .updateAllTotalScore(oXArray)
                .clearDesktop();

            TextSpineAnimUtil.clear();

            if (RoomSettlementBroadcastHandler.hasData()) {
                // 如果房间结算有数据,
                RoomSettlementBroadcastHandler.openWnd();
                return;
            }

            // 【关键修复】在发送消息前检查连接状态
            let oHelper = MsgBusHelper.getActiveInstance();
            if (null != oHelper && "ensureConnection" in oHelper) {
                oHelper.ensureConnection(10000).then(() => {
                    __sendContinueGameMsg(oNewWnd);
                });
                return;
            }

            // 直接发送（兼容旧逻辑）
            __sendContinueGameMsg(oNewWnd);
        };

        // 添加结算窗口
        cc.Canvas.instance.node.addChild(oNewWnd);
    });
}

/**
 * 获取房间 Id
 * 
 * @param oCachedRoom 已缓存的房间
 * @return 房间 Id
 */
function __getRoomId(oCachedRoom: any): number {
    return (null == oCachedRoom) ? -1 : oCachedRoom.roomId;
}

/**
 * 获取玩法说明文本
 * 
 * @param oCachedRoom 已缓存的房间
 * @return 玩法说明文本
 */
function __getPlayMethodDesc(oCachedRoom: any): string {
    if (null == oCachedRoom || 
        null == oCachedRoom.ruleSetting) {
        return "";
    }

    // 获取规则设置
    let oRuleSetting = oCachedRoom.ruleSetting as RuleSetting;

    if (null == oRuleSetting) {
        return "";
    }

    return oRuleSetting.getMaxPlayerAndMaxRoundDesc() 
        + "，" + oRuleSetting.getPaymentWayDesc() 
        + "，" + oRuleSetting.getPlayMethodDesc();
}

/**
 * 发送继续游戏的消息
 * 
 * @param oNewWnd 结算窗口（用于关闭）
 */
function __sendContinueGameMsg(oNewWnd: cc.Node): void {
    // 发送数据同步指令
    MsgBus.getInstance().sendMsg(
        mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._SyncRoomDataCmd,
        mod_MJ_guangdong_Protocol.msg.SyncRoomDataCmd.create({
        })
    );

    // 发送已准备好指令
    MsgBus.getInstance().sendMsg(
        mod_MJ_guangdong_Protocol.msg.MJ_guangdong_MsgCodeDef._PrepareCmd,
        mod_MJ_guangdong_Protocol.msg.PrepareCmd.create({ 
            yes: 1,
        })
    );

    // 关闭窗口
    if (null != oNewWnd) {
        oNewWnd.destroy();
    }
}
