// @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import HeadImgLoader from "../../../../comm/script/HeadImgLoader";
import HuPatternDef from "../HuPatternDef_gd";
import MahjongTileDef from "../MahjongTileDef_gd";
import RuleSetting from "../RuleSetting_gd";
import { __createMahjongAnGangGroup } from "./__createMahjongAnGangGroup_gd";
import { __createMahjongBuGangGroup } from "./__createMahjongBuGangGroup_gd";
import { __createMahjongChiGroup } from "./__createMahjongChiGroup_gd";
import { __createMahjongMingGangGroup } from "./__createMahjongMingGangGroup_gd";
import { __createMahjongPengGroup } from "./__createMahjongPengGroup_gd";
import { __createMahjongTile } from "./__createMahjongTile_gd";

// @const
const { ccclass } = cc._decorator;

/**
 * 麻将吃碰杠
 */
type MahjongChiPengGang = {
    /** 类型, 1 = 吃牌, 2 = 碰牌, 3 = 明杠, 4 = 暗杠, 5 = 补杠 */
    kind: number,
    /** 碰或者杠的是哪一张麻将牌 */
    tX: number,
    /** 吃的第一张麻将牌 */
    t0?: number,
    /** 吃的第二张麻将牌 */
    t1?: number,
    /** 吃的第三张麻将牌 */
    t2?: number,
    /** 来自用户 Id */
    fromUserId: number,
}

/**
 * 结算条目
 */
type SettlementItem = {
    /** 用户 Id */
    userId: number,
    /** 用户名称 */
    userName: string,
    /** 头像 */
    headImg: string, 
    /** 服务器端的座位索引 */
    seatIndexAtServer: number,
    /** 房主标志 */
    roomOwnerFlag: boolean,
    /** 庄家标志 */
    zhuangJiaFlag: boolean,
    /** 胡牌模式数组 */
    huPatternArray: Array<{ key: number, val: number, }>,
    /** 杠牌模式数组 */
    gangPatternArray: Array<{ key: number, val: number, }>,
    /** 麻将吃碰杠 ( 包括明杠、暗杠、补杠 ) 数组 */
    mahjongChiPengGangArray: Array<MahjongChiPengGang>,
    /** 手中的麻将牌 ( 数组 ) */
    mahjongInHand: Array<number>,
    /** 胡牌或者自摸的麻将牌 */
    mahjongHuOrZiMo: number,
    /** 是否自摸 */
    ziMo: boolean,
    /** 是否点炮 */
    dianPao: boolean,
    /** 是否胡牌 */
    hu: boolean,
    /** 当前分数 */
    currScore: number,
    /** 总分数 */
    totalScore: number,
}

/**
 * 麻将单局结算窗口
 * 
 * @look "MJ_guangdong/res/1/prefab/RoundSettlementWnd.prefab"
 */
@ccclass
export default class RoundSettlementWndComp extends cc.Component {
    /**
     * 我的用户 Id
     */
    private _nMyUserId: number = -1;

    /**
     * 房间 Id
     */
    private _nRoomId: number = -1;

    /**
     * 玩法说明
     */
    private _strPlayMethodDesc: string = "";

    /**
     * 结算玩家数组
     */
    private _oSettlementItemArray: Array<SettlementItem> = null;

    // /**
    //  * onLoad
    //  */
    // onLoad(): void {
    // }

    /**
     * start
     */
    start(): void {
        cc.find("Button_Continue_", this.node)
            .on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            // 继续游戏
            this.onContinueTheGame();
        });
    }

    // /**
    //  * update
    //  * 
    //  * @param nDeltaTime 变化时间
    //  */
    // update(nDeltaTime: number): void {
    // }

    /**
     * 设置我的用户 Id
     * 
     * @param nVal 用户 Id 数值
     * @return this 指针
     */
    putMyUserId(nVal: number): RoundSettlementWndComp {
        this._nMyUserId = nVal;
        return this;
    }

    /**
     * 设置房间 Id
     * 
     * @param nVal 
     * @return this 指针
     */
    putRoomId(nVal: number): RoundSettlementWndComp {
        this._nRoomId = nVal;
        return this;
    }

    /**
     * 设置玩法说明
     * 
     * @param strVal 字符串值
     * @return this 指针
     */
    putPlayMethodDesc(strVal: string): RoundSettlementWndComp {
        this._strPlayMethodDesc = strVal;
        return this;
    }

    /**
     * 设置结算条目数组
     * 
     * @param oVal 结算条目数组
     * @return this 指针
     */
    putSettlementItemArray(oVal: Array<SettlementItem>): RoundSettlementWndComp {
        this._oSettlementItemArray = oVal;
        return this;
    }

    /**
     * 刷新显示
     */
    renewDisplay(): void {
        if (null == this._oSettlementItemArray || 
            this._oSettlementItemArray.length <= 0) {
            return;
        }

        // 设置房间 Id
        cc.find("RoomIdArea/CurrRoomId", this.node)
            .getComponent(cc.Label)
            .string = "房" + this._nRoomId.toString();

        // 获取玩法说明
        cc.find("PlayMethodDesc", this.node)
            .getComponent(cc.Label)
            .string = this._strPlayMethodDesc;

        // 获取缓存的房间规则
        let oCachedRoom = CachedData.getInstance().get(CachingKeyDef.CACHED_ROOM);
        let oRuleSetting: RuleSetting = null;
        if (null != oCachedRoom && null != oCachedRoom.ruleSetting) {
            oRuleSetting = oCachedRoom.ruleSetting as RuleSetting;
        }

        let oWinnerArray = [];

        for (let oSettlementItem of this._oSettlementItemArray) {
            if (null == oSettlementItem) {
                continue;
            }

            // 获取玩家节点并绑定数据
            let oItemXNode = cc.find(`TranscriptArea/Item_${oSettlementItem.seatIndexAtServer}_`, this.node);
            __bindSettlementItem(this, oItemXNode, oSettlementItem, this._oSettlementItemArray, oRuleSetting);

            if (oSettlementItem.currScore > 0) {
                oWinnerArray.push(oSettlementItem.userId);
            }
        }

        if (oWinnerArray.length <= 0) {
            cc.find("TitleArea/DrawGame", this.node).active = true;
        } else {
            cc.find("TitleArea/Win", this.node).active = oWinnerArray.includes(this._nMyUserId);
            cc.find("TitleArea/Lose", this.node).active = !oWinnerArray.includes(this._nMyUserId);
        }
    }

    /**
     * 当继续游戏
     */
    onContinueTheGame(): void {
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 绑定结算玩家
 * 
 * @param SELF this 指针
 * @param oItemXNode 结算条目
 * @param oSettlementItem 结算项目
 * @param oAllSettlementItems 所有结算项目数组
 * @param oRuleSetting 规则设置
 */
function __bindSettlementItem(
    SELF: RoundSettlementWndComp, 
    oItemXNode: cc.Node, 
    oSettlementItem: SettlementItem,
    oAllSettlementItems: Array<SettlementItem>,
    oRuleSetting: RuleSetting
): void {
    if (null == SELF ||
        null == oItemXNode || 
        null == oSettlementItem) {
        return;
    }

    oItemXNode.active = true;

    // 用户名称
    cc.find("PlayerInfoArea/UserName", oItemXNode)
        .getComponent(cc.Label)
        .string = oSettlementItem.userName;

    // 用户 Id
    cc.find("PlayerInfoArea/UserId", oItemXNode)
        .getComponent(cc.Label)
        .string = oSettlementItem.userId.toString();

    cc.find("PlayerInfoArea/Flag_X_/FangZhu", oItemXNode).active = oSettlementItem.roomOwnerFlag;
    cc.find("PlayerInfoArea/Flag_X_/ZhuangJia", oItemXNode).active = oSettlementItem.zhuangJiaFlag;

    HeadImgLoader.loadAndShow(
        cc.find("PlayerInfoArea/HeadJPG", oItemXNode),
        oSettlementItem.headImg
    );

    // 设置胡牌模式列表
    let strHuPatternStr = __getHuPatternStr(oSettlementItem, oAllSettlementItems, oRuleSetting);
    cc.find("HuPattern", oItemXNode).active = (0 != oSettlementItem.currScore);
    cc.find("HuPattern", oItemXNode).getComponent(cc.Label).string = strHuPatternStr;

    // 获取麻将列表区域
    let oMahjongListArea = cc.find("MahjongListArea", oItemXNode);
    oMahjongListArea.removeAllChildren();

    // 绑定麻将吃碰杠数组
    __bindMahjongChiPengGangArray(
        SELF, 
        oMahjongListArea, 
        oSettlementItem.mahjongChiPengGangArray
    );

    // 获取麻将手牌
    let oMahjongInHand = oSettlementItem.mahjongInHand;

    if (null != oMahjongInHand &&
        oMahjongInHand.length > 0) {
        for (let nMahjongVal of oMahjongInHand) {
            // 创建麻将牌节点
            oMahjongListArea.addChild(__createMahjongTile(SELF, nMahjongVal));
        }
    }

    if (oSettlementItem.mahjongHuOrZiMo > 0) {
        // 添加麻将胡牌
        oMahjongListArea.addChild(__createSpace(SELF));
        oMahjongListArea.addChild(__createMahjongTile(SELF, oSettlementItem.mahjongHuOrZiMo));
    }

    cc.find("IconArea/Hu", oItemXNode).active = oSettlementItem.hu;
    cc.find("IconArea/DianPao", oItemXNode).active = oSettlementItem.dianPao;
    cc.find("IconArea/ZiMo", oItemXNode).active = oSettlementItem.ziMo;

    const oScoreNode = cc.find("Score", oItemXNode);

    // 计算底分 (2^番数)
    let nDiFen = __calculateDiFen(oSettlementItem, oAllSettlementItems, oRuleSetting);
    let strScoreVal = "";

    if (oSettlementItem.currScore > 0) {
        strScoreVal = "+" + oSettlementItem.currScore;
        // 如有杠分或买马分，显示底分
        if (nDiFen > 0 && nDiFen < oSettlementItem.currScore) {
            strScoreVal += "(底分" + nDiFen + ")";
        }
        oScoreNode.color = new cc.Color(255, 64, 32, 255);
        oScoreNode.active = true;
    } else if (oSettlementItem.currScore == 0) {
        oScoreNode.active = false;
    } else {
        strScoreVal = oSettlementItem.currScore.toString();
        if (nDiFen > 0 && Math.abs(nDiFen) < Math.abs(oSettlementItem.currScore)) {
            strScoreVal += "(底分" + nDiFen + ")";
        }
        oScoreNode.color = new cc.Color(140, 180, 140, 255);
        oScoreNode.active = true;
    }

    oScoreNode.getComponent(cc.Label).string = strScoreVal;
}

/**
 * 计算底分 (2^番数)
 * 
 * @param oSettlementItem 结算项目
 * @param oAllSettlementItems 所有结算项目数组
 * @param oRuleSetting 规则设置
 * @returns 底分 (2^番数)
 */
function __calculateDiFen(
    oSettlementItem: SettlementItem,
    oAllSettlementItems: Array<SettlementItem>,
    oRuleSetting: RuleSetting
): number {
    if (null == oSettlementItem || oSettlementItem.currScore == 0) {
        return 0;
    }

    // 计算番数总和 (从 huPatternArray 中获取)
    let nTotalFan = 0;
    if (null != oSettlementItem.huPatternArray) {
        for (let oPattern of oSettlementItem.huPatternArray) {
            if (null != oPattern) {
                nTotalFan += oPattern.val;
            }
        }
    }

    // 加上自摸加番
    if (null != oRuleSetting && 
        oSettlementItem.ziMo && 
        oRuleSetting.isZiMoJiaFan()) {
        nTotalFan += 1;
    }

    // 加上庄家输牌加番
    if (null != oAllSettlementItems) {
        for (let oOtherItem of oAllSettlementItems) {
            if (null == oOtherItem) {
                continue;
            }
            if (oOtherItem.userId == oSettlementItem.userId) {
                continue;
            }
            if (oOtherItem.currScore <= 0 && oOtherItem.zhuangJiaFlag) {
                nTotalFan += 1;
                break;
            }
        }
    }

    // 底分 = 2^番数
    if (nTotalFan > 0 && nTotalFan <= 20) {
        return Math.pow(2, nTotalFan);
    }

    return 0;
}

/**
 * 获取胡牌模式字符串, 区分胡牌者番型和输牌者庄家加番
 * 
 * @param oSettlementItem 结算项目
 * @param oAllSettlementItems 所有结算项目数组
 * @param oRuleSetting 规则设置
 */
function __getHuPatternStr(
    oSettlementItem: SettlementItem, 
    oAllSettlementItems: Array<SettlementItem>,
    oRuleSetting: RuleSetting
): string {
    if (null == oSettlementItem) {
        return "";
    }

    let oFinalStrArray = [];

    // 【关键修复】杠分显示：独立计算净杠款（谁开杠谁收钱，与胡牌输赢无关）
    // 传统广东麻将规则：明杠1番/家、暗杠2番/家，每位玩家的净杠款 = 自己收杠 - 付别人杠。
    // 例：玩家A开杠3番(明1+暗2)，共3个玩家 → A收杠 = (3-1)*3 = 6
    //     另一个玩家B开杠0番 → B付杠 = 0 - (3+0+0) = -3（付给A 3分）
    // 显示时：谁开杠不一定就显示+N，还要扣除自己应付别人的杠款，用净杠款显示才与 currScore 吻合。
    if (null != oAllSettlementItems && oAllSettlementItems.length > 1) {
        const nPlayerCount = oAllSettlementItems.length;
        // 先计算每位玩家自己的杠番总和（明杠1番/张，暗杠2番/张，补杠1番/张 — 该总和已由 countGangFan 写入 gangPatternArray）
        const oSelfGangFanMap: { [userId: number]: number } = {};
        let nAllGangFanSum = 0;
        for (let oItem of oAllSettlementItems) {
            if (null == oItem) continue;
            let nSelfFan = 0;
            if (null != oItem.gangPatternArray) {
                for (let oP of oItem.gangPatternArray) {
                    if (null != oP) nSelfFan += oP.val;
                }
            }
            oSelfGangFanMap[oItem.userId] = nSelfFan;
            nAllGangFanSum += nSelfFan;
            console.info('[RoundSettlement] 玩家 ' + oItem.userId + ' 杠番: ' + nSelfFan + ', currScore: ' + oItem.currScore);
        }
        console.info('[RoundSettlement] 玩家数: ' + nPlayerCount + ', 总杠番: ' + nAllGangFanSum);
        
        // 当前玩家的净杠款 = 应收的杠款 - 所有玩家杠番总和（每个人都要付开杠者杠款，包括自己那份杠自己不付）
        //   = (nPlayerCount-1)*selfFan - (nAllGangFanSum - selfFan)
        //   = nPlayerCount * selfFan - nAllGangFanSum
        const nSelfFan = oSelfGangFanMap[oSettlementItem.userId] || 0;
        const nNetGangScore = nPlayerCount * nSelfFan - nAllGangFanSum;
        console.info('[RoundSettlement] 当前玩家 ' + oSettlementItem.userId + ' 自杠番: ' + nSelfFan + ', 净杠款: ' + nNetGangScore);

        if (nNetGangScore > 0) {
            oFinalStrArray.push(`杠 (+${nNetGangScore}分)`);
        } else if (nNetGangScore < 0) {
            oFinalStrArray.push(`杠 (${nNetGangScore}分)`);
        }
        // 净杠款=0 不显示
    }

    // 胡牌者番型
    let oHuPatternStr: string = null;
    if (null != oSettlementItem.huPatternArray && 
        oSettlementItem.huPatternArray.length > 0) {
        oHuPatternStr = HuPatternDef.getConcatStrVal(oSettlementItem.huPatternArray, "，");
    }

    // 区分胡牌者番型和输牌者庄家加番
    // 只有赢家才显示番型详情
    if (oSettlementItem.currScore > 0) {
        if (null != oHuPatternStr && oHuPatternStr.length > 0) {
            oFinalStrArray.push(oHuPatternStr);
        }

        // 输牌者庄家加番: 检查是否有对手是庄家
        if (null != oAllSettlementItems) {
            let nLoserIsZhuangJia = false;
            for (let oOtherItem of oAllSettlementItems) {
                if (null == oOtherItem) {
                    continue;
                }
                // 跳过自己
                if (oOtherItem.userId == oSettlementItem.userId) {
                    continue;
                }
                // 输牌者: currScore <= 0 且是庄家
                if (oOtherItem.currScore <= 0 && oOtherItem.zhuangJiaFlag) {
                    nLoserIsZhuangJia = true;
                    break;
                }
            }

            if (nLoserIsZhuangJia) {
                oFinalStrArray.push("庄家输牌 +1番");
            }
        }

        // 自摸加番: 检查规则是否开启
        if (null != oRuleSetting && 
            oSettlementItem.ziMo && 
            oRuleSetting.isZiMoJiaFan()) {
            oFinalStrArray.push("自摸加番 +1番");
        }

        // 杠上开花加番: 检查是否有杠上开花番型
        if (null != oSettlementItem.huPatternArray) {
            for (let oPattern of oSettlementItem.huPatternArray) {
                // 4003 = 杠上开花
                if (null != oPattern && oPattern.key == 4003) {
                    // 杠上开花已经在番型中显示, 这里不再重复
                    break;
                }
            }
        }
    } else {
        // 输牌者: 只显示杠分
        if (null != oHuPatternStr && oHuPatternStr.length > 0) {
            oFinalStrArray.push(oHuPatternStr);
        }
    }

    if (oFinalStrArray.length <= 0) {
        return "";
    } else {
        return oFinalStrArray.join("，");
    }
}

/**
 * 绑定麻将吃碰杠数组
 * 
 * @param SELF this 指针
 * @param oMahjongListArea 麻将列表区域
 * @param oMahjongChiPengGangArray 麻将吃碰杠数组
 */
function __bindMahjongChiPengGangArray(
    SELF: RoundSettlementWndComp, oMahjongListArea: cc.Node, oMahjongChiPengGangArray: Array<MahjongChiPengGang>): void {
    if (null == SELF || 
        null == oMahjongListArea || 
        null == oMahjongChiPengGangArray || 
        oMahjongChiPengGangArray.length <= 0) {
        return;
    }

    // 先添加吃碰杠
    for (let oMahjongChiPengGang of oMahjongChiPengGangArray) {
        if (null == oMahjongChiPengGang) {
            continue;
        }
        
        let oNewNode = null;

        switch (oMahjongChiPengGang.kind) {
            case 1: // 吃
                oNewNode = __createMahjongChiGroup(
                    SELF, 
                    oMahjongChiPengGang.t0, 
                    oMahjongChiPengGang.t1, 
                    oMahjongChiPengGang.t2
                );
                break;

            case 2: // 碰
                oNewNode = __createMahjongPengGroup(
                    SELF, 
                    oMahjongChiPengGang.tX
                );
                break;

            case 3: // 明杠
                oNewNode = __createMahjongMingGangGroup(
                    SELF, 
                    oMahjongChiPengGang.tX
                );
                break;

            case 4: // 暗杠
                oNewNode = __createMahjongAnGangGroup(
                    SELF, 
                    oMahjongChiPengGang.tX
                );
                break;

            case 5: // 补杠
                oNewNode = __createMahjongBuGangGroup(
                    SELF, 
                    oMahjongChiPengGang.tX
                );
                break;

            default:
                break;
        }

        oMahjongListArea.addChild(oNewNode);
        oMahjongListArea.addChild(__createSpace(SELF));
    }
}

/**
 * 创建空白
 * 
 * @param SELF this 指针
 * @return Cocos 节点
 */
function __createSpace(SELF: RoundSettlementWndComp): cc.Node {
    // 获取预制体
    let oPrefab = cc.find("Template/Space", SELF.node);
    // 创建并返回新节点
    return cc.instantiate(oPrefab);
}
