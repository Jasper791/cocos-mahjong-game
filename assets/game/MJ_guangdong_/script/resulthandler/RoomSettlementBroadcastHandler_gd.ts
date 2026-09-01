// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import ResKeyDef from "../../../../comm/script/ResKeyDef";
import SceneXLoader from "../../../../comm/script/SceneXLoader";
import RoomSettlementWndComp from "../settlement/RoomSettlementWndComp_gd";
import RoomSettlementWndFactory from "../settlement/RoomSettlementWndFactory_gd";
import RuleSetting from "../RuleSetting_gd";
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_guangdong_Protocol } from "../msg/AllMsg.ver_MJ_guangdong_";

/**
 * 房间结算广播
 */
type RoomSettlementBroadcast = mod_MJ_guangdong_Protocol.msg.RoomSettlementBroadcast;

/**
 * 房间结算广播
 */
let g_oBroadcast: RoomSettlementBroadcast = null;

/**
 * 牌局结算广播处理器
 */
export default class RoundSettlementBroadcastHandler {
    /**
     * 处理广播
     * 
     * @param oBroadcast 广播对象
     */
    static handle(oBroadcast: RoomSettlementBroadcast): void {
        if (null == oBroadcast) {
            return;
        }

        cc.log(`收到房间结算广播`);

        // 记录房间结算广播,
        // 但是先不要弹出窗口显示...
        g_oBroadcast = oBroadcast;
    }

    /**
     * 是否有数据
     * 
     * @return true = 有数据, false = 没有数据
     */
    static hasData(): boolean {
        return null != g_oBroadcast;
    }

    /**
     * 清理残留数据（用于房间解散时重置状态）
     */
    static clear(): void {
        g_oBroadcast = null;
    }

    /**
     * 打开房间结算窗口
     */
    static openWnd(): void {
        if (null == g_oBroadcast) {
            return;
        }

        // 清除数据
        let oBroadcast = g_oBroadcast;
        g_oBroadcast = null;

        // 创建房间结算窗口
        RoomSettlementWndFactory.createAsync((oNewWnd) => {
            if (null == oNewWnd) {
                cc.warn("[RoomSettlementBroadcastHandler_gd] 结算窗口创建失败, 直接返回大厅");
                CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
                CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
                SceneXLoader.loadHallScene();
                return;
            }
    
            let oXArray = [];
    
            for (let oSettlementItem of oBroadcast.settlementItem) {
                if (null == oSettlementItem) {
                    continue;
                }
    
                // 【修复】安全获取用户缓存，处理 null 情况
                let oCachedUser = UserData.getByUserId(oSettlementItem.userId);
                let strUserName = "玩家";
                let strHeadImg = "";
                let nSex = 0;

                if (null != oCachedUser) {
                    strUserName = oCachedUser.getUserName();
                    strHeadImg = oCachedUser.getHeadImg();
                    nSex = oCachedUser.getSex();
                } else {
                    cc.warn(`[RoomSettlementBroadcastHandler_gd] 找不到用户缓存, userId = ${oSettlementItem.userId}`);
                }
    
                let oX = {
                    userId:            oSettlementItem.userId,
                    userName:          strUserName,
                    headImg:           strHeadImg,
                    sex:               nSex,
                    seatIndexAtServer: oSettlementItem.seatIndex,
                    roomOwnerFlag:     oSettlementItem.roomOwnerFlag,
                    zuoZhuangTimez:    oSettlementItem.zuoZhuangTimez,
                    huPaiTimez:        oSettlementItem.huPaiTimez,
                    ziMoTimez:         oSettlementItem.ziMoTimez,
                    dianPaoTimez:      oSettlementItem.dianPaoTimez,
                    totalScore:        oSettlementItem.totalScore,
                    bigWinner:         oSettlementItem.bigWinner,
                };
    
                oXArray.push(oX);
            }
    
            // 【修复】安全获取组件
            let oWndComp = oNewWnd.getComponent(RoomSettlementWndComp);
            if (null == oWndComp) {
                cc.warn("[RoomSettlementBroadcastHandler_gd] SettlementWndComp 组件缺失, 直接返回大厅");
                CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
                CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
                SceneXLoader.loadHallScene();
                return;
            }

            oWndComp.putSettlementItemArray(oXArray);

            // 获取缓存的房间
            let oCachedRoom = CachedData.getInstance().get(CachingKeyDef.CACHED_ROOM);

            if (null != oCachedRoom) {
                oWndComp.putRoomId(oCachedRoom.roomId)
                    .putRoomCreateTime(oCachedRoom.roomCreateTime)
                    .putPlayMethodDesc(__getPlayMethodDesc(oCachedRoom));
            }

            oWndComp.renewDisplay();
            oWndComp.onBackward = () => {
                cc.log("[RoomSettlementBroadcastHandler_gd] 结算窗口返回按钮被点击, 开始加载大厅场景");
                // 清理临时数据
                g_oBroadcast = null;
                CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
                // 标记刚刚退出了房间，防止 HallScene 自动加入
                CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
                // 返回大厅
                SceneXLoader.loadHallScene();
            };
    
            // 【修复】安全添加到画布
            if (cc.Canvas.instance && cc.Canvas.instance.node) {
                cc.Canvas.instance.node.addChild(oNewWnd);
            } else {
                cc.warn("[RoomSettlementBroadcastHandler_gd] Canvas 实例不存在, 直接返回大厅");
                CachedData.getInstance().remove(CachingKeyDef.CACHED_ROOM);
                CachedData.getInstance().set(CachingKeyDef.JUST_QUITTED_ROOM, true);
                SceneXLoader.loadHallScene();
            }
        });
    }
}

///////////////////////////////////////////////////////////////////////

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
