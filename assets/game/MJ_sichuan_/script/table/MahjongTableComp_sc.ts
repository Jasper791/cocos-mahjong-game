//#region @import
import MahjongChiPengGangGroupFactory from "./MahjongChiPengGangGroupFactory_sc";
import MahjongInHandGroupComp from "./MahjongInHandGroupComp_sc";
import MahjongTileDef from "../MahjongTileDef_sc";
import MsgBus from "../../../../comm/script/MsgBus";
import UserData from "../../../../bizdata/script/UserData";
import { mod_MJ_sichuan_Protocol } from "../msg/AllMsg.ver_MJ_sichuan_";
import MahjongSeatIndexer from "./MahjongSeatIndexer_sc";
import MahjongTileOpComp from "./MahjongTileOpComp_sc";
import PlayerInfoPaneComp from "./PlayerInfoPaneComp_sc";
import { __addMahjongChiPengGangGroup } from "./__addMahjongChiPengGangGroup_sc";
import { __addPlayer } from "./__addPlayer.ver_MJ_sichuan_";
import { __checkChuPaiAndPlayAnim } from "./msc0.__checkChuPaiAndPlayAnim";
import { __doMahjongChuPai } from "./__doMahjongChuPai_sc";
import { __getMahjongInHandGroupCompOrElseCreate } from "./__getMahjongInHandGroupCompOrElseCreate_sc";
import { __getMahjongOutputGroupCompOrElseCreate } from "./__getMahjongOutputGroupCompOrElseCreate_sc";
import { __putZhuangJiaFlag } from "./__putZhuangJiaFlag_sc";
import { __redirectActUserId } from "./__redirectActUserId_sc";
import { __removePlayerByUserId } from "./__removePlayerByUserId.ver_MJ_sichuan_";
import { __resetAllMahjongInHandState } from "./__resetAllMahjongInHandState_sc";
import { __updateAllTotalScore } from "./__updateAllTotalScore_sc";
import { __updateMahjongInHand } from "./__updateMahjongInHand_sc";
import { __updateMahjongMoPai } from "./__updateMahjongMoPai_sc";
import { __updateMahjongOutput } from "./__updateMahjongOutput_sc";
//#endregion

// @const
const { ccclass } = cc._decorator;

/**
 * 玩家数据
 */
export type PlayerData = {
    /** 用户 Id */
    userId: number, 
    /** 用户名称 */
    userName: string,
    /** 头像 */
    headImg: string,
    /** 性别, -1 = 未知, 0 = 女, 1 = 男, 2 = 双性 */
    sex: number,
    /** 客户端 IP 地址 */
    clientIpAddr: string,
    /** 座位索引 */
    seatIndex: number,
    /** 当前分数 */
    currScore: number,
    /** 总分数 */
    totalScore: number,
    /** 服务器端座位索引 */
    seatIndexAtServer: number,
    /** 房主标志 */
    roomOwnerFlag: boolean,
    /** 庄家标志 */
    zhuangJiaFlag: boolean,
    /** 离线标志 */
    offlineFlag?: boolean,
    /** 手里的麻将牌数值列表 */
    mahjongInHand?: Array<number>,
    /** 麻将摸牌 */
    mahjongMoPai?: number,
}

/**
 * 麻将牌桌组件
 */
@ccclass
export default class MahjongTableComp extends cc.Component {
    /**
     * 玩家数据字典
     */
    readonly _oPlayerDataMap: { [nUserId: number]: PlayerData } = {};

    /**
     * 最大玩家数量
     */
    _nMaxPlayer: number = 0;

    /**
     * 座位索引器
     */
    _oMahjongSeatIndexer: MahjongSeatIndexer = null;

    /**
     * 各玩家的缺门花色, 值为 MahjongTileDef.getSuit() 的返回值 (20 万 / 40 条 / 80 饼)
     */
    readonly _oQueMenSuitMap: { [nUserId: number]: number } = {};

    // /**
    //  * onLoad
    //  */
    // onLoad(): void {
    // }

    /**
     * start
     */
    start(): void {
        // 注册 UI 事件
        __regUIEvent(this);
    }

    // /**
    //  * update
    //  * 
    //  * @param nDeltaTime 变化时间
    //  */
    // update (nDeltaTime: number): void {
    // }

    /**
     * 初始化牌桌
     * 
     * @param nMaxPlayer 最大玩家数量
     */
    init(nMaxPlayer: number): MahjongTableComp {
        nMaxPlayer = Math.max(2, nMaxPlayer);
        nMaxPlayer = Math.min(4, nMaxPlayer);

        this._nMaxPlayer = nMaxPlayer;
        this._oMahjongSeatIndexer = new MahjongSeatIndexer(this._nMaxPlayer);
        return this;
    }

    /**
     * 添加玩家
     * 
     * @param oPlayerData 玩家数据
     * @param bIsFirst 是否是第一视角
     */
    addPlayer(oPlayerData: PlayerData, bIsFirst: boolean = false): void {
        __addPlayer(this, oPlayerData, bIsFirst);
    }

    /**
     * 根据用户 Id 移除一个玩家
     * 
     * @param nUserId 用户 Id
     */
    removePlayerByUserId(nUserId: number): void {
        __removePlayerByUserId(this, nUserId);
    }

    /**
     * 设置玩家离线状态
     * 
     * @param nUserId 用户 Id
     * @param bOffline 是否离线
     */
    setPlayerOffline(nUserId: number, bOffline: boolean): void {
        if (nUserId <= 0) {
            return;
        }

        let oPlayerData = this._oPlayerDataMap[nUserId];

        if (null == oPlayerData) {
            cc.warn(`未找到玩家数据, userId = ${nUserId}`);
            return;
        }

        oPlayerData.offlineFlag = bOffline;

        const nSeatIndexAtClient = this._oMahjongSeatIndexer.getSeatIndexAtClient(oPlayerData.seatIndexAtServer);
        let oPlayerInfoAreaNode = cc.find(
            `Seat_${nSeatIndexAtClient}_/PlayerInfoArea`,
            this.node
        );

        if (null != oPlayerInfoAreaNode) {
            oPlayerInfoAreaNode.opacity = bOffline ? 100 : 255;
        }
    }

    /**
     * 当选择一个玩家时
     * 
     * @param oCurrPlayer 当前玩家
     */
    onSelectedAPlayer(oCurrPlayer: PlayerData): void {
        if (null == oCurrPlayer) {
            return;
        }
    }

    /**
     * 更新麻将手牌
     * 
     * @param nUserId 用户 Id
     * @param oMahjongInHand 手中的麻将牌数值数组
     * @param nMoPai 麻将摸牌
     * @param nState 状态, 0 = 正常状态, 1 = 躺倒 ( 正面朝上 ), 2 = 躺倒 ( 背面朝上 ), 3 = 提起
     */
    updateMahjongInHand(nUserId: number, oMahjongInHand: Array<number>, nMoPai: number = -1, nState = 0): void {
        __updateMahjongInHand(this, nUserId, oMahjongInHand, nMoPai, nState);
    }

    /**
     * 根据用户 Id 获取手中的麻将牌数值数组
     * 
     * @param nUserId 用户 Id
     * @return 手中的麻将牌数值数组
     */
    getMahjongInHand(nUserId: number): Array<number> {
        if (nUserId <= 0) {
            return null;
        }

        // 获取玩家
        let oPlayerData = this._oPlayerDataMap[nUserId];

        if (null == oPlayerData) {
            cc.error(`未找到玩家数据, userId = ${nUserId}`);
            return null;
        } else {
            return oPlayerData.mahjongInHand;
        }
    }

    /**
     * 更新麻将摸牌
     * 
     * @param nUserId 用户 Id
     * @param nMahjongMoPai 麻将摸牌
     * @param nState 状态
     */
    updateMahjongMoPai(nUserId: number, nMahjongMoPai: number, nState: number = 0): void {
        __updateMahjongMoPai(this, nUserId, nMahjongMoPai, nState);
    }

    /**
     * 根据用户 Id 获取麻将摸牌
     * 
     * @param nUserId 用户 Id
     * @return 麻将摸牌
     */
    getMahjongMoPai(nUserId: number): number {
        if (nUserId <= 0) {
            return -1;
        }

        // 获取玩家
        let oPlayerData = this._oPlayerDataMap[nUserId];

        if (null == oPlayerData) {
            cc.error(`未找到玩家数据, userId = ${nUserId}`);
            return -1;
        } else {
            return oPlayerData.mahjongMoPai;
        }
    }

    /**
     * 更新已打出的麻将牌数组
     * 
     * @param nUserId 用户 Id
     * @param oMahjongOutputArray 已打出的麻将牌数组
     */
    updateMahjongOutput(nUserId: number, oMahjongOutputArray: Array<number>): void {
        __updateMahjongOutput(this, nUserId, oMahjongOutputArray);
    }

    /**
     * 执行出牌
     * 
     * @param nUserId 用户 Id
     * @param nT 麻将牌
     */
    doMahjongChuPai(nUserId: number, nT: number): void {
        __doMahjongChuPai(this, nUserId, nT);
    }

    /**
     * 执行碰牌
     * 
     * @param nCmderUserId 命令用户 Id
     * @param nT 麻将碰牌
     * @param nFromUserId 来自用户 Id
     */
    doMahjongPeng(nCmderUserId: number, nT: number, nFromUserId: number): void {
        __addMahjongChiPengGangGroup(this, "peng", nCmderUserId, nT, nFromUserId, (nCmderSeatIndexAtClient, nFromSeatIndexAtClient) => {
            return MahjongChiPengGangGroupFactory.createPengGroup(
                nCmderSeatIndexAtClient, nT, nFromSeatIndexAtClient
            );
        });
    }

    /**
     * 执行明杠
     * 
     * @param nCmderUserId 命令用户 Id
     * @param nT 麻将碰牌
     * @param nFromUserId 来自用户 Id
     * @param nSeq 发生次序
     */
    doMahjongMingGang(nCmderUserId: number, nT: number, nFromUserId: number): void {
        __addMahjongChiPengGangGroup(this, "mingGang", nCmderUserId, nT, nFromUserId, (nCmderSeatIndexAtClient, nFromSeatIndexAtClient) => {
            return MahjongChiPengGangGroupFactory.createMingGangGroup(
                nCmderSeatIndexAtClient, nT, nFromSeatIndexAtClient
            );
        });
    }

    /**
     * 执行暗杠
     * 
     * @param nCmderUserId 命令用户 Id
     * @param nT 暗杠麻将牌
     * @param nShow 是否展示? 1 = 展示, 0 = 不展示
     */
    doMahjongAnGang(nCmderUserId: number, nT: number, nShow: number = 0): void {
        __addMahjongChiPengGangGroup(this, "anGang", nCmderUserId, nT, nCmderUserId, (nCmderSeatIndexAtClient/*, nFromSeatIndexAtClient*/) => {
            return MahjongChiPengGangGroupFactory.createAnGangGroup(
                nCmderSeatIndexAtClient, nT, nShow
            );
        });
    }

    /**
     * 执行补杠
     * 
     * @param nCmderUserId 命令用户 Id
     * @param nT 补杠麻将牌
     */
    doMahjongBuGang(nCmderUserId: number, nT: number): void {
        __addMahjongChiPengGangGroup(this, "buGang", nCmderUserId, nT, nCmderUserId, (nCmderSeatIndexAtClient/*, nFromSeatIndexAtClient*/) => {
            return MahjongChiPengGangGroupFactory.createBuGangGroup(
                nCmderSeatIndexAtClient, nT
            );
        });
    }

    /**
     * 根据用户 Id 清除吃碰杠展示
     * 
     * @param nUserId 用户 Id
     */
    clearChiPengGangByUserId(nUserId: number): void {
        if (nUserId <= 0) {
            return;
        }

        let oCurrPlayer = this._oPlayerDataMap[nUserId];

        if (null == oCurrPlayer) {
            return;
        }

        let nSeatIndexAtClient = this._oMahjongSeatIndexer.getSeatIndexAtClient(oCurrPlayer.seatIndexAtServer);
        
        let oChiPengGangAreaNode = cc.find(
            `Seat_${nSeatIndexAtClient}_/MahjongChiPengGangArea`, 
            this.node
        );

        if (null != oChiPengGangAreaNode) {
            oChiPengGangAreaNode.removeAllChildren();
        }
    }

    /**
     * 重新定向活动用户 Id, 同时修改剩余卡牌数量
     * 
     * @param nUserId 用户 Id
     * @param nCurrRoundIndex 当前牌局索引
     * @param nRemainCardNum 剩余卡牌数量
     * @param nRemainTime 剩余时间, 单位 = 秒
     */
    redirectActUserId(nUserId: number, nCurrRoundIndex: number, nRemainCardNum: number, nRemainTime: number = -1): void {
        __redirectActUserId(this, nUserId, nCurrRoundIndex, nRemainCardNum, nRemainTime);
    }

    /**
     * 倒计时结束时, 替自己自动操作:
     * 碰杠胡提示还开着 -> 发 "过"; 否则随机出一张牌
     * 
     * @param bAfterGuo 是否是 "过" 之后的二次调用
     */
    randomChuPai(bAfterGuo: boolean = false): void {
        const oMsgCodeDef = mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef;

        // 1. 碰杠胡提示还开着, 先 "过"
        const oOpArea = cc.find("Canvas/InteractionArea/ChiPengGangHuOpArea");
        if (!bAfterGuo && null != oOpArea && oOpArea.active) {
            cc.log("倒计时结束, 自动选择 [过]");
            oOpArea.active = false;
            MsgBus.getInstance().sendMsg(
                oMsgCodeDef._MahjongGuoCmd,
                mod_MJ_sichuan_Protocol.msg.MahjongGuoCmd.create({})
            );
            // 自摸后提示 "过" 完, 还得继续出牌, 稍等一下再试
            this.scheduleOnce(() => this.randomChuPai(true), 0.5);
            return;
        }

        const oGroup = cc.find("Seat_0_/MahjongInHandArea", this.node)
            .getComponentInChildren(MahjongInHandGroupComp);

        // 2. 不是我的出牌时机 / 已经出过了 / 没有摸牌, 都不处理
        if (null == oGroup ||
            !oGroup._bCanInteractive ||
            oGroup._bChuPaiAnimFinished ||
            null == oGroup._nMahjongMoPai ||
            oGroup._nMahjongMoPai <= 0) {
            return;
        }

        // 3. 候选牌 = 手牌 + 摸牌
        // doMahjongChuPai 用 delete 删牌, 数组里可能有空洞, 要过滤
        let oPool: Array<number> = (oGroup._oMahjongInHandArray || [])
            .filter(nT => null != nT && nT > 0 && nT != MahjongTileDef.MASK_VAL);

        if (oGroup._nMahjongMoPai != MahjongTileDef.MASK_VAL) {
            oPool.push(oGroup._nMahjongMoPai);
        }

        if (oPool.length <= 0) {
            return;
        }

        // 4. 定缺: 手里还有缺门牌, 就必须先打缺门
        const nQueSuit = this._oQueMenSuitMap[UserData.getMyData().getUserId()];

        if (null != nQueSuit) {
            const oQuePool = oPool.filter(nT => MahjongTileDef.getSuit(nT) == nQueSuit);

            if (oQuePool.length > 0) {
                oPool = oQuePool;
            }
        }

        // 5. 随机选一张, 直接发出牌命令,
        // 动画由服务器返回的 MahjongChuPaiResult 触发
        const nChuPai = oPool[Math.floor(Math.random() * oPool.length)];
        cc.log(`倒计时结束, 自动出牌: ${nChuPai}`);

        MsgBus.getInstance().sendMsg(
            oMsgCodeDef._MahjongChuPaiCmd,
            mod_MJ_sichuan_Protocol.msg.MahjongChuPaiCmd.create({ t: nChuPai })
        );
    }

    /**
     * 麻将牌点击事件, 事件流:
     * MahjongTileOpComp --> MahjongInHandGroupComp --> MahjongTableComp ( 当前类 )
     * 
     * @param oMahjongTileOpNode 麻将牌操作节点
     */
    onAMahjongTileClick(oMahjongTileOpNode: cc.Node): void {
        if (null == oMahjongTileOpNode) {
            return;
        }
    }

    /**
     * 重制所有手中的麻将牌的状态
     * 
     * @param nSeatIndexAtClient 客户端座位索引
     */
    resetAllMahjongInHandState(nSeatIndexAtClient: number = 0): void {
        __resetAllMahjongInHandState(this, nSeatIndexAtClient);
    }

    /**
     * 清理桌面, 将清理所有手牌、吃碰杠牌、已打出的牌
     */
    clearDesktop(): void {
        // 不显示指针区域
        cc.find("PointerArea", this.node).active = false;

        for (let nSeatIndex = 0; nSeatIndex < 4; nSeatIndex++) {
            // 不管是几人桌,
            // 默认都是按照 4 人桌进行清理
            let oNodeNameArray = [ 
                `Seat_${nSeatIndex}_/MahjongOutputArea`,
                `Seat_${nSeatIndex}_/MahjongChiPengGangArea`,
                `Seat_${nSeatIndex}_/MahjongInHandArea`,
            ];

            for (let strNodeName of oNodeNameArray) {
                // 查找座位节点
                let oSeatXNode = cc.find(strNodeName, this.node);
                
                if (null != oSeatXNode) {
                    oSeatXNode.removeAllChildren();
                }
            }
        }

        // 取消庄家标志
        this.putZhuangJiaFlag(-1);

        // 隐藏坠子
        // @see __updatePendant
        let oPendantNode = cc.find("Pendant", this.node);
        oPendantNode.active = false;
        cc.Tween.stopAllByTarget(oPendantNode);
    }

    /**
     * 获取展示动画的位置
     * 
     * @param nUserId 用户 Id
     * @return Cocos 节点
     */
    getShowAnimationPos(nUserId: number): cc.Node {
        if (nUserId <= 0) {
            return;
        }

        // 获取玩家
        let oPlayerData = this._oPlayerDataMap[nUserId];

        if (null == oPlayerData) {
            cc.error(`未找到玩家数据, userId = ${nUserId}`);
            return;
        }

        // 获取客户端座位索引
        const nSeatIndexAtClient = this._oMahjongSeatIndexer.getSeatIndexAtClient(oPlayerData.seatIndexAtServer);
        return cc.find(`Seat_${nSeatIndexAtClient}_/ShowAnimationPos`, this.node);
    }

    /**
     * 设置庄家标志
     * 
     * @param nUserId 用户 Id
     * @return this 指针
     */
    putZhuangJiaFlag(nUserId: number): MahjongTableComp {
        __putZhuangJiaFlag(this, nUserId);
        return this;
    }

    /**
     * 更新总分
     * 
     * @param oAllTotalScore 所有用户的总分
     * @return this 指针
     */
    updateAllTotalScore(oAllTotalScore: Array<{ userId: number, totalScore: number, }>): MahjongTableComp {
        __updateAllTotalScore(this, oAllTotalScore);
        return this;
    }

    /**
     * 检查出牌并播放动画, 
     * XXX 注意: 只能在 0 号位置上播放动画,
     * 也就是自己的...
     * 
     * @param nChuPai 要出的麻将牌
     * @param nAtPos 所在位置
     * @param funCb 回调函数
     */
    checkChuPaiAndPlayAnim(
        nChuPai: number, nAtPos: number, funCb: (bSuccezz: boolean) => void): void {
        __checkChuPaiAndPlayAnim(this, nChuPai, nAtPos, funCb);
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 注册 UI 事件
 * 
 * @param SELF this 指针
 */
function __regUIEvent(SELF: MahjongTableComp): void {
    if (null == SELF) {
        return;
    }

    SELF.node.on(
        MahjongTileOpComp.EVENT_TOUCH_END, (oEvent: cc.Event.EventCustom) => {
            if (null == oEvent) {
                return;
            }

            // 不再继续冒泡
            oEvent.stopPropagation();

            if ("function" == typeof(SELF.onAMahjongTileClick)) {
                SELF.onAMahjongTileClick(oEvent.target);
            }
        }
    );

    SELF.node.on(
        PlayerInfoPaneComp.EVENT_TOUCH_END, (oEvent: cc.Event.EventCustom) => {
            if (null == oEvent) {
                return;
            }

            // 不再继续冒泡
            oEvent.stopPropagation();

            if ("function" == typeof(SELF.onSelectedAPlayer)) {
                SELF.onSelectedAPlayer(oEvent.getUserData());
            }
        }
    );
}
