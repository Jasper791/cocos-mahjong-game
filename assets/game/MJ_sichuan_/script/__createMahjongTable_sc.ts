// @import
import AllMahjongValImg from "./AllMahjongValImg_sc";
import HuFormula from "./hupattern/HuFormula_sc";
import MahjongTableComp from "./table/MahjongTableComp_sc";
import MahjongTableFactory from "./table/MahjongTableFactory_sc";
import MahjongTileDef from "./MahjongTileDef_sc";
import MahjongTileOpComp from "./table/MahjongTileOpComp_sc";
import MJ_sichuan_Scene from "./MJ_sichuan_Scene";
import MsgBus from "../../../comm/script/MsgBus";
import UserData from "../../../bizdata/script/UserData";
import { mod_MJ_sichuan_Protocol } from "./msg/AllMsg.ver_MJ_sichuan_";

/**
 * 创建麻将牌桌, 
 * XXX 注意: 在这里同步数据
 * 
 * @param SELF this 指针
 * @param nMaxPlayer 最大玩家数量
 * @param oSyncRoomDataResult 同步数据结果
 * @param bForceCreate 强制创建新麻将牌桌, false = 不强制创建, 尽量使用旧的
 */
export function __createMahjongTable(SELF: MJ_sichuan_Scene, nMaxPlayer: number, oSyncRoomDataResult: any, bForceCreate: boolean = false): void {
    if (null == SELF ||
        null == oSyncRoomDataResult) {
        return;
    }

    if (bForceCreate) {
        cc.find("Canvas/MahjongTableArea").removeAllChildren();
    }

    // 麻将牌桌组件
    let oTableComp: MahjongTableComp = null;

    if (cc.find("Canvas/MahjongTableArea").childrenCount <= 0) {
        // 创建麻将牌桌
        let oTableNode = MahjongTableFactory.create(nMaxPlayer);

        if (null == oTableNode) {
            cc.log("创建牌桌为空");
            return;
        }

        // 获取牌桌组件
        oTableComp = oTableNode.getComponent(MahjongTableComp);

        if (null == oTableComp) {
            cc.log("麻将牌桌组件为空");
            return;
        }

        cc.find("Canvas/MahjongTableArea").addChild(oTableNode);
    }
    else {
        // 获取麻将牌桌组件
        oTableComp = cc.find("Canvas/MahjongTableArea").getComponentInChildren(MahjongTableComp);
    }

    if (null == oTableComp) {
        cc.log("麻将牌桌组件为空");
        return;
    }

    // 获取玩家列表 (刚建房时该字段可能为空, 做好保护)
    let oPlayerList: any[] = Array.isArray(oSyncRoomDataResult.player)
        ? oSyncRoomDataResult.player
        : [];

    // 获取第一视角用户
    let oFirstPlayer = oPlayerList.find((oPlayer: { userId: number; }) => 
        null != oPlayer && oPlayer.userId == UserData.getMyData().getUserId());

    // 添加第一视角玩家
    if (null != oFirstPlayer) {
        oTableComp.addPlayer(oFirstPlayer, true);
    }

    // 当选中某个玩家时
    oTableComp.onSelectedAPlayer = (oCurrPlayer) => {
        // 显示玩家信息
        SELF.showPlayerInfoDialog(oCurrPlayer);
    }

    for (let oPlayer of oPlayerList) {
        if (null == oPlayer) {
            continue;
        }

        // 添加玩家
        oTableComp.addPlayer(oPlayer);

        // 设置离线状态 (无论在线/离线都需要调用, 确保 OfflineMark 正确显示/隐藏)
        oTableComp.setPlayerOffline(oPlayer.userId, !!oPlayer.offlineFlag);

        // 更新玩家手牌
        // XXX 注意: 刚建房 / 牌局未开始时 mahjongInHand 可能为空,
        // mahjongMoPai 为 -1 表示没有摸牌
        oTableComp.updateMahjongInHand(
            oPlayer.userId,
            oPlayer.mahjongInHand || [],
            oPlayer.mahjongMoPai
        );

        // 设置庄家标志
        if (oPlayer.zhuangJiaFlag) {
            oTableComp.putZhuangJiaFlag(oPlayer.userId);
        }

        // 恢复缺门显示 ( 进房 / 断线重连时, Player.queMen 已带有已选花色 )
        if (oPlayer.queMen) {
            SELF.putQueMen(oPlayer.userId, oPlayer.queMen);
        }

        if (oPlayer.userId == UserData.getMyData().getUserId()) {
            // 如果是自己, 
            // 就可以操作麻将牌
            oTableComp.onAMahjongTileClick = (oMahjongTileOpNode) => {
                __onAMahjongTileClick(
                    SELF, oTableComp, oMahjongTileOpNode
                );

                __hintMahjongCanHu(
                    SELF, oTableComp, oMahjongTileOpNode
                );
            };

            // 倒计时归零时, 自动出牌
            oTableComp.onAutoChuPai = (nT: number) => {
                __autoChuPai(SELF, oTableComp, nT);
            };
        }
    }

    // 所有玩家都落座之后,
    // 显示碰杠
    for (let oPlayer of oPlayerList) {
        if (null == oPlayer) {
            continue;
        }

        // 根据用户 Id 清除吃碰杠展示
        oTableComp.clearChiPengGangByUserId(oPlayer.userId);

        // 显示麻将碰杠
        __showMahjongPengGang(oTableComp, oPlayer);
        // XXX 注意: 一定是先展示碰杠,
        // 再更新已经打出的牌!
        // 因为显示碰杠牌是调用的 doMahjongPeng、doMahjongGang,
        // 这几个函数在执行的时候会检查并扣除最后打出的那张牌,
        // 如果先更新了已经打出的牌, 
        // 那么就有可能会出现某个已经打出的牌被 "碰掉" 的 Bug...

        // 更新玩家已经打出的麻将牌
        oTableComp.updateMahjongOutput(
            oPlayer.userId,
            oPlayer.mahjongOutput || []
        );
    }

    // 调整指针指向
    oTableComp.redirectActUserId(
        oSyncRoomDataResult.currActUserId, 
        oSyncRoomDataResult.currRoundIndex, 
        oSyncRoomDataResult.remainCardNum, 
        oSyncRoomDataResult.remainTime
    );
}

///////////////////////////////////////////////////////////////////////

/**
 * 碰杠玩家
 */
type PengGangPlayer = {
    userId: number,
    mahjongPengGang: Array<{ 
        kind: number,
        tX: number,
        t0: number, 
        t1: number, 
        t2: number, 
        fromUserId: number, 
    }>,
}

/**
 * 显示麻将碰杠
 * 
 * @param oTableComp 麻将牌桌组件
 * @param oPengGangPlayer 碰杠玩家
 */
function __showMahjongPengGang(
    oTableComp: MahjongTableComp, oPengGangPlayer: PengGangPlayer): void {
    if (null == oTableComp || 
        null == oPengGangPlayer) {
        return;
    }

    // 没有碰杠数据时直接返回 (刚建房 / 牌局未开始时字段可能为空)
    const oPengGangList = oPengGangPlayer.mahjongPengGang;

    if (null == oPengGangList || !Array.isArray(oPengGangList)) {
        return;
    }

    for (let oAPengGang of oPengGangList) {
        if (null == oAPengGang) {
            continue;
        }

        switch (oAPengGang.kind) {
            case 2: // 碰
                oTableComp.doMahjongPeng(
                    oPengGangPlayer.userId,
                    oAPengGang.tX,
                    oAPengGang.fromUserId,
                );
                break;
            
            case 3: // 明杠
                oTableComp.doMahjongMingGang(
                    oPengGangPlayer.userId,
                    oAPengGang.tX,
                    oAPengGang.fromUserId,
                );
                break;

            case 4: // 暗杠
                oTableComp.doMahjongAnGang(
                    oPengGangPlayer.userId,
                    oAPengGang.tX,
                    oPengGangPlayer.userId == UserData.getMyData().getUserId() ? 1 : 0,
                );
                break;

            case 5: // 补杠
                oTableComp.doMahjongBuGang(
                    oPengGangPlayer.userId,
                    oAPengGang.tX,
                );
                break;

            default:
                break;
        }
    }
}

/**
 * 麻将牌点击事件, 事件流:
 * MahjongTileOpComp --> MahjongInHandGroupComp --> MahjongTableComp --> MJ_sichuan_Scene ( 当前类 )
 * 
 * @param SELF MJ_sichuan_Scene.this
 * @param oTableComp 麻将牌桌组件
 * @param oMahjongTileOpNode 麻将牌操作节点
 */
function __onAMahjongTileClick(SELF: MJ_sichuan_Scene, oTableComp: MahjongTableComp, oMahjongTileOpNode: cc.Node): void {
    if (null == SELF ||
        null == oTableComp ||
        null == oMahjongTileOpNode) {
        return;
    }

    // 获取当前操作组件
    let oCurrOpComp = oMahjongTileOpNode.getComponent(MahjongTileOpComp);

    if (null == oCurrOpComp) {
        return;
    }

    if (oCurrOpComp.getState() == 3) {
        // 定缺之后, 手里还有缺门花色的牌时, 只能先打缺门牌
        if (!__canChuPaiByQueMen(SELF, oTableComp, oCurrOpComp.getVal())) {
            cc.log("手里还有缺门牌, 请先打缺门牌");
            return;
        }

        MsgBus.getInstance().sendMsg(
            mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._MahjongChuPaiCmd,
            mod_MJ_sichuan_Protocol.msg.MahjongChuPaiCmd.create({
                t: oCurrOpComp.getVal(),
            })
        );
        return;
    }

    // 重制所有手中的麻将牌的状态
    oTableComp.resetAllMahjongInHandState();
    oCurrOpComp.setState(3);
}

/**
 * 倒计时归零后的自动出牌
 * 
 * @param SELF this 指针
 * @param oTableComp 麻将牌桌组件
 * @param nT 候选的麻将牌数值 ( 由 MahjongTableComp.randomChuPai 挑选 )
 */
function __autoChuPai(SELF: MJ_sichuan_Scene, oTableComp: MahjongTableComp, nT: number): void {
    if (null == SELF ||
        null == oTableComp ||
        nT <= 0) {
        return;
    }

    // 以场景里缓存的缺门为准再校验一次,
    // 如果候选牌不合规, 就改打手里的缺门牌
    if (!__canChuPaiByQueMen(SELF, oTableComp, nT)) {
        const nMyUserId = UserData.getMyData().getUserId();
        const nQueSuit = MahjongTileDef.queMenToSuit(SELF.getQueMen(nMyUserId));
        const oInHand = oTableComp.getMahjongInHand(nMyUserId) || [];
        const nMoPai = oTableComp.getMahjongMoPai(nMyUserId);
        const oAll = nMoPai > 0 ? [...oInHand, nMoPai] : oInHand;
        const nQueT = oAll.find((nVal: number) => MahjongTileDef.getSuit(nVal) == nQueSuit);

        if (undefined === nQueT) {
            return;
        }

        nT = nQueT;
    }

    cc.log(`倒计时归零, 自动出牌, t = ${nT}`);

    MsgBus.getInstance().sendMsg(
        mod_MJ_sichuan_Protocol.msg.MJ_sichuan_MsgCodeDef._MahjongChuPaiCmd,
        mod_MJ_sichuan_Protocol.msg.MahjongChuPaiCmd.create({
            t: nT,
        })
    );
}

/**
 * 提示可以胡牌的麻将
 * 
 * @param SELF this 指针
 * @param oTableComp 麻将牌桌组件
 * @param oMahjongTileOpNode 麻将牌操作节点
 */
function __hintMahjongCanHu(SELF: MJ_sichuan_Scene, oTableComp: MahjongTableComp, oMahjongTileOpNode: cc.Node): void {
    if (null == SELF ||
        null == oTableComp ||
        null == oMahjongTileOpNode) {
        return;
    }

    // 获取当前操作组件
    let oCurrOpComp = oMahjongTileOpNode.getComponent(MahjongTileOpComp);

    if (null == oCurrOpComp) {
        return;
    }

    // 获取用户 Id
    let nMyUserId = UserData.getMyData().getUserId();
    // 获取玩家手牌
    let oMahjongInHand = oTableComp.getMahjongInHand(nMyUserId);
    // 获取玩家摸到的牌
    let nMahjongMoPai = oTableComp.getMahjongMoPai(nMyUserId);

    if (null == oMahjongInHand || 
        oMahjongInHand.length <= 0 || 
        nMahjongMoPai <= 0) {
        return;
    }

    // 构建测试麻将列表
    let oTestMahjongValArray = [ 
        ...oMahjongInHand, nMahjongMoPai,
    ];

    // 准备打出的麻将所在位置
    let nPreOutputMahjongAtIndex = oTestMahjongValArray.indexOf(oCurrOpComp.getVal());

    if (-1 != nPreOutputMahjongAtIndex) {
        oTestMahjongValArray.splice(nPreOutputMahjongAtIndex, 1);
    }

    let oCanHuMahjongArray = HuFormula.getCanHuMahjongArray(oTestMahjongValArray);
    cc.log(`可以胡牌的列表 = ${JSON.stringify(oCanHuMahjongArray)}`);

    let oHintAreaNode = cc.find("Canvas/InteractionArea/HintMahjongCanHuArea");

    if (oCanHuMahjongArray.length <= 0) {
        oHintAreaNode.active = false;
        return;
    }

    oCanHuMahjongArray = oCanHuMahjongArray.sort();
    let nI = 0;
    const MAX_COUNT = 8;

    for (; nI < oCanHuMahjongArray.length && nI < MAX_COUNT; nI++) {
        // 获取可以胡牌的麻将牌数值
        let nMahjongVal = oCanHuMahjongArray[nI];

        cc.find(`Pattern_${nI}_/MahjongTile/Val`, oHintAreaNode)
            .getComponent(cc.Sprite)
            .spriteFrame = AllMahjongValImg.getSpriteFrame(nMahjongVal);

        cc.find(`Pattern_${nI}_`, oHintAreaNode).active = true;
    }

    for (; nI < MAX_COUNT; nI++) {
        // 隐藏剩余的
        cc.find(`Pattern_${nI}_`, oHintAreaNode).active = false;
    }

    oHintAreaNode.active = true;
}

/**
 * 检查是否允许打出这张牌:
 * 定缺之后, 手里还有缺门花色的牌时, 只能打缺门牌
 * 
 * @param SELF this 指针
 * @param oTableComp 麻将牌桌组件
 * @param nChuPaiVal 准备打出的麻将牌数值
 * @return true = 允许, false = 不允许
 */
function __canChuPaiByQueMen(SELF: MJ_sichuan_Scene, oTableComp: MahjongTableComp, nChuPaiVal: number): boolean {
    const nMyUserId = UserData.getMyData().getUserId();
    const nQueSuit = MahjongTileDef.queMenToSuit(SELF.getQueMen(nMyUserId));

    // 还没定缺, 或者缺门无法识别, 不拦截
    if (-1 == nQueSuit) {
        return true;
    }

    // 打的就是缺门牌
    if (MahjongTileDef.getSuit(nChuPaiVal) == nQueSuit) {
        return true;
    }

    // 打的不是缺门牌, 检查手里是否还有缺门牌
    const oInHand = oTableComp.getMahjongInHand(nMyUserId) || [];
    const nMoPai = oTableComp.getMahjongMoPai(nMyUserId);
    const oAll = nMoPai > 0 ? [...oInHand, nMoPai] : oInHand;

    return !oAll.some((nVal: number) => MahjongTileDef.getSuit(nVal) == nQueSuit);
}
