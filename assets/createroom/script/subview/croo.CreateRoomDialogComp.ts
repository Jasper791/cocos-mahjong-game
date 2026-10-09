//#region @import
import RuleKeyAndValComp from "../../../comm/script/RuleKeyAndValComp";
//#endregion

// @const
const { ccclass } = cc._decorator;
const RULE_KEY_PAYMENT_WAY = 1002;

const GAME_TYPE_0_MAHJONG = 1;

const GAME_TYPE_1_WEIHAI = 1001;
const GAME_TYPE_1_GUANGDONG = 1002;
const GAME_TYPE_1_SICHUAN = 1003;

const NODE_NAME_TO_GAME_TYPE_MAP: { [key: string]: number } = {
    "MJ_weihai_": GAME_TYPE_1_WEIHAI,
    "MJ_guangdong_": GAME_TYPE_1_GUANGDONG,
    "MJ_sichuan_": GAME_TYPE_1_SICHUAN,
};

const GAME_TYPE_TO_NODE_NAME_MAP: { [key: number]: string } = {
    [GAME_TYPE_1_WEIHAI]: "MJ_weihai_",
    [GAME_TYPE_1_GUANGDONG]: "MJ_guangdong_",
    [GAME_TYPE_1_SICHUAN]: "MJ_sichuan_",
};

const ALL_GAME_TYPES = [GAME_TYPE_1_WEIHAI, GAME_TYPE_1_GUANGDONG, GAME_TYPE_1_SICHUAN];

/**
 * 规则项目
 */
type RuleItem = {
    /** 关键字 */
    key?: number, 
    /** 数值 */
    val?: number,
}

/**
 * 创建房间对话框组件
 */
@ccclass
export default class CreateRoomDialogComp extends cc.Component {
    /**
     * 仅显示亲友圈圈主支付
     */
    _bOnlyShowClubCreatorPayment: boolean = false;

    /**
     * 固定玩法模式
     */
    _bFixGameMode: boolean = false;

    /**
     * 当前游戏类型 0
     */
    _nCurrGameType0: number = GAME_TYPE_0_MAHJONG;

    /**
     * 当前游戏类型 1
     */
    _nCurrGameType1: number = GAME_TYPE_1_WEIHAI;

    start(): void {
        __regUIEvent(this);

        this.scheduleOnce(() => {
            this.switchGameType(GAME_TYPE_0_MAHJONG, GAME_TYPE_1_WEIHAI);
        });
    }

    /**
     * 设置仅显示亲友圈圈主支付
     * 
     * @param bVal 布尔值
     */
    putOnlyShowClubCreatorPayment(bVal: boolean): CreateRoomDialogComp {
        this._bOnlyShowClubCreatorPayment = bVal;
        return this;
    }

    /**
     * 设置固定玩法模式
     * 
     * @param bVal 布尔值
     */
    putFixGameMode(bVal: boolean): CreateRoomDialogComp {
        this._bFixGameMode = bVal;
        return this;
    }

    /**
     * 切换游戏类型
     * 
     * @param nGameType0 游戏类型 0
     * @param nGameType1 游戏类型 1
     */
    switchGameType(nGameType0: number, nGameType1: number): void {
        this._nCurrGameType0 = nGameType0;
        this._nCurrGameType1 = nGameType1;

        let oRuleItemArray = this.onLoadPreSetting(nGameType0, nGameType1);

        __showOnlyGameTypeOptions(this, nGameType1);

        __updateTabButtonSelectedState(this, nGameType1);

        __restoreByRuleItemArray(this, oRuleItemArray);

        // 确保默认选中"房主支付"模式
        __ensureDefaultPaymentWay(this, nGameType1);

        this.renewDisplay();
    }

    /**
     * 刷新显示
     */
    renewDisplay(): void {
        if (this._bOnlyShowClubCreatorPayment) {
            let oContentNode = cc.find("PrimeDialog/Center/ScrollView/view/content", this.node);
            let oThatCompArray = oContentNode.getComponentsInChildren(RuleKeyAndValComp);

            oThatCompArray = oThatCompArray || [];

            for (let oThatComp of oThatCompArray) {
                if (null != oThatComp && 
                    oThatComp._nKey == RULE_KEY_PAYMENT_WAY) {
                    let bYes = (oThatComp._nVal == 0);
                    oThatComp.node.active = bYes;
                    oThatComp.node.getComponent(cc.Toggle).isChecked = bYes;
                }
            }
        }
    }

    /**
     * 当创建房间时调用
     * 
     * @param nGameType0 游戏类型 0
     * @param nGameType1 游戏类型 1
     * @param oRuleItemArray 规则键值数组
     */
    onCreateRoom(nGameType0: number, nGameType1: number, oRuleItemArray: Array<RuleItem>): void {
        if (nGameType0 <= 0 ||
            nGameType1 <= 0 ||
            null == oRuleItemArray ||
            oRuleItemArray.length <= 0) {
            return;
        }
    }

    /**
     * 根据键值数组恢复选项
     * 
     * @param nGameType0 游戏类型 0
     * @param nGameType1 游戏类型 1
     * @return 规则项目数组
     */
    onLoadPreSetting(nGameType0: number, nGameType1: number): Array<RuleItem> {
        if (nGameType0 <= 0 || 
            nGameType1 <= 0) {
            return null;
        } else {
            return null;
        }
    }

    /**
     * 关闭对话框
     */
    close(): void {
        this.node.destroy();
    }
}

///////////////////////////////////////////////////////////////////////

function __regUIEvent(SELF: CreateRoomDialogComp): void {
    if (null == SELF) {
        return;
    }

    let oNode: cc.Node = null;

    oNode = cc.find("PrimeDialog/Top/Button_GoBack_", SELF.node);
    if (null != oNode) {
        oNode.on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            SELF.node.destroy();
        });
    }

    oNode = cc.find("PrimeDialog/Bottom/Button_Create_", SELF.node);
    if (null != oNode) {
        oNode.on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            let oRuleItemArray = __collectRuleItemArray(SELF);
            
            SELF.onCreateRoom(
                SELF._nCurrGameType0, 
                SELF._nCurrGameType1, 
                oRuleItemArray
            );
        });
    }

    let oMahjongGroupNode = cc.find("PrimeDialog/Left/MahjongGroup", SELF.node);
    if (null != oMahjongGroupNode) {
        for (let oChildNode of oMahjongGroupNode.children) {
            if (null == oChildNode) {
                continue;
            }

            let strNodeName = oChildNode.name;
            let nGameType1 = NODE_NAME_TO_GAME_TYPE_MAP[strNodeName];

            if (nGameType1 && nGameType1 > 0) {
                oChildNode.on(cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
                    SELF.switchGameType(GAME_TYPE_0_MAHJONG, nGameType1);
                });
            }
        }
    }
}

function __showOnlyGameTypeOptions(SELF: CreateRoomDialogComp, nGameType1: number): void {
    let oContentNode = cc.find("PrimeDialog/Center/ScrollView/view/content", SELF.node);
    
    for (let nType1 of ALL_GAME_TYPES) {
        let strTypeName = GAME_TYPE_TO_NODE_NAME_MAP[nType1];
        let oOptionNode = cc.find(`Optionz_${strTypeName}`, oContentNode);
        
        if (null != oOptionNode) {
            oOptionNode.active = (nType1 == nGameType1);
        }
    }
}

function __updateTabButtonSelectedState(SELF: CreateRoomDialogComp, nGameType1: number): void {
    let oMahjongGroupNode = cc.find("PrimeDialog/Left/MahjongGroup", SELF.node);
    
    for (let nType1 of ALL_GAME_TYPES) {
        let strTabName = GAME_TYPE_TO_NODE_NAME_MAP[nType1];
        let oTabNode = cc.find(strTabName, oMahjongGroupNode);
        
        if (null != oTabNode) {
            let oCheckmarkNode = cc.find("checkmark", oTabNode);
            let oBackgroundNode = cc.find("Background", oTabNode);
            
            let bIsSelected = (nType1 == nGameType1);
            
            if (null != oCheckmarkNode) {
                oCheckmarkNode.active = bIsSelected;
            }
            
            if (null != oBackgroundNode) {
                let oSprite = oBackgroundNode.getComponent(cc.Sprite);
                if (null != oSprite) {
                    oSprite.node.active = bIsSelected;
                }
            }
        }
    }
}

function __collectRuleItemArray(SELF: CreateRoomDialogComp): Array<RuleItem> {
    if (null == SELF) {
        return null;
    }

    let strTypeName = GAME_TYPE_TO_NODE_NAME_MAP[SELF._nCurrGameType1];
    let oRootNode = cc.find(`PrimeDialog/Center/ScrollView/view/content/Optionz_${strTypeName}`, SELF.node);
    
    if (null == oRootNode) {
        return null;
    }

    let oCustomCompArray = oRootNode.getComponentsInChildren(RuleKeyAndValComp);

    if (!Array.isArray(oCustomCompArray) || 
        oCustomCompArray.length <= 0) {
        return null;
    }

    let oKeyAndValArray = [];

    for (let oCustomComp of oCustomCompArray) {
        if (null == oCustomComp || 
            !oCustomComp.node.activeInHierarchy) {
            continue;
        }

        let oToggleComp = oCustomComp.node.getComponent(cc.Toggle);

        if (null == oToggleComp || 
            !oToggleComp.isChecked) {
            continue;
        }

        oKeyAndValArray.push({
            key: oCustomComp._nKey,
            val: oCustomComp._nVal,
        });
    }

    return oKeyAndValArray;
}

function __restoreByRuleItemArray(SELF: CreateRoomDialogComp, oRuleItemArray: Array<RuleItem>): void {
    if (null == SELF || 
        null == oRuleItemArray ||
        oRuleItemArray.length <= 0) {
        return;
    }

    let strTypeName = GAME_TYPE_TO_NODE_NAME_MAP[SELF._nCurrGameType1];
    let oRootNode = cc.find(`PrimeDialog/Center/ScrollView/view/content/Optionz_${strTypeName}`, SELF.node);
    
    if (null == oRootNode) {
        return;
    }

    let oRuleItemMap = {};

    for (let oRuleItem of oRuleItemArray) {
        if (null == oRuleItem) {
            continue;
        }

        oRuleItemMap[oRuleItem.key] = oRuleItem.val;
    }

    let oCustomCompArray = oRootNode.getComponentsInChildren(RuleKeyAndValComp);

    if (!Array.isArray(oCustomCompArray) || 
        oCustomCompArray.length <= 0) {
        return;
    }

    for (let oCustomComp of oCustomCompArray) {
        if (null == oCustomComp) {
            continue;
        }

        let oToggleComp = oCustomComp.node.getComponent(cc.Toggle);

        if (null == oToggleComp) {
            continue;
        }

        oToggleComp.isChecked = (oRuleItemMap[oCustomComp._nKey] == oCustomComp._nVal);
        oToggleComp.node.dispatchEvent(new cc.Event("toggle", true));
    }
}

/**
 * 确保默认选中"房主支付"模式 (key=1002, val=1)
 */
function __ensureDefaultPaymentWay(SELF: CreateRoomDialogComp, nGameType1: number): void {
    if (null == SELF) {
        return;
    }

    let strTypeName = GAME_TYPE_TO_NODE_NAME_MAP[nGameType1];
    let oRootNode = cc.find(`PrimeDialog/Center/ScrollView/view/content/Optionz_${strTypeName}`, SELF.node);

    if (null == oRootNode) {
        return;
    }

    let oCustomCompArray = oRootNode.getComponentsInChildren(RuleKeyAndValComp);

    if (!Array.isArray(oCustomCompArray) ||
        oCustomCompArray.length <= 0) {
        return;
    }

    // 检查当前是否有支付方式选中
    let bHasSelectedPayment = false;
    for (let oCustomComp of oCustomCompArray) {
        if (null == oCustomComp || oCustomComp._nKey != RULE_KEY_PAYMENT_WAY) {
            continue;
        }
        let oToggleComp = oCustomComp.node.getComponent(cc.Toggle);
        if (null != oToggleComp && oToggleComp.isChecked) {
            bHasSelectedPayment = true;
            break;
        }
    }

    if (bHasSelectedPayment) {
        return;
    }

    // 没有选中的支付方式, 默认选中"房主支付" (val=1)
    for (let oCustomComp of oCustomCompArray) {
        if (null == oCustomComp || oCustomComp._nKey != RULE_KEY_PAYMENT_WAY) {
            continue;
        }
        // val=1 表示房主支付
        if (oCustomComp._nVal == 1) {
            let oToggleComp = oCustomComp.node.getComponent(cc.Toggle);
            if (null != oToggleComp) {
                oToggleComp.isChecked = true;
                oToggleComp.node.dispatchEvent(new cc.Event("toggle", true));
                // 触发选项变更事件, 刷新描述文本
                __notifyPaymentWayChange(SELF, nGameType1);
            }
            break;
        }
    }
}

/**
 * 通知支付方式变更, 刷新选项描述
 */
function __notifyPaymentWayChange(SELF: CreateRoomDialogComp, nGameType1: number): void {
    if (null == SELF) {
        return;
    }

    let strTypeName = GAME_TYPE_TO_NODE_NAME_MAP[nGameType1];
    let oOptionNode = cc.find(`PrimeDialog/Center/ScrollView/view/content/Optionz_${strTypeName}`, SELF.node);

    if (null == oOptionNode) {
        return;
    }

    // 调用对应游戏类型的刷新方法
    let oOptionComp = oOptionNode.getComponent(cc.Component) as any;
    if (null != oOptionComp && typeof oOptionComp.changeMaxRoundOrMaxCircleDesc === "function") {
        oOptionComp.changeMaxRoundOrMaxCircleDesc();
    }
}