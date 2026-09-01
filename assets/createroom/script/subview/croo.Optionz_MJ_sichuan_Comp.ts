//#region @import
import RuleKeyAndValComp from "../../../comm/script/RuleKeyAndValComp";
//#endregion

//#region 常量定义 @const
const { ccclass } = cc._decorator;

const KEY_PAYMENT_WAY = 1002;
const KEY_MAX_PLAYER  = 1003;
const KEY_MAX_ROUND   = 1004;

const MAX_ROUND_CONFIG: { [strKey: string]: Array<{ maxRound : number, desc: string, }> } = {
    "0/4": [
        { maxRound: 4, desc: "4局(房卡x4)", }, 
        { maxRound: 8, desc: "8局(房卡x4)", }, 
        { maxRound: 16, desc: "16局(房卡x6)", },
        { maxRound: 32, desc: "32局(房卡x8)", },
    ],

    "1/4": [
        { maxRound: 4, desc: "4局(房卡x4)", }, 
        { maxRound: 8, desc: "8局(房卡x4)", }, 
        { maxRound: 16, desc: "16局(房卡x6)", },
        { maxRound: 32, desc: "32局(房卡x8)", },
    ],

    "2/4": [
        { maxRound: 4, desc: "4局(房卡x2/人)", }, 
        { maxRound: 8, desc: "8局(房卡x2/人)", }, 
        { maxRound: 16, desc: "16局(房卡x3/人)", },
        { maxRound: 32, desc: "32局(房卡x4/人)", },
    ]
};
//#endregion

@ccclass
export default class Optionz_MJ_sichuan_Comp extends cc.Component {
    start(): void {
        __regUIEvent(this);
        this.changeMaxRoundDesc();
    }

    changeMaxRoundDesc(): void {
        let oRuleKeyAndValCompArray = this.getComponentsInChildren(RuleKeyAndValComp);

        if (null == oRuleKeyAndValCompArray || 
            oRuleKeyAndValCompArray.length <= 0) {
            return;
        }

        let nPaymentWay = -1;
        let nMaxPlayer = 4;
        let oMaxRoundCompArray: Array<RuleKeyAndValComp> = [];

        for (let oCustomComp of oRuleKeyAndValCompArray) {
            if (KEY_MAX_ROUND == oCustomComp._nKey) {
                oMaxRoundCompArray.push(oCustomComp);
            }

            if (!oCustomComp.getComponent(cc.Toggle).isChecked) {
                continue;
            }

            if (KEY_PAYMENT_WAY == oCustomComp._nKey) {
                nPaymentWay = oCustomComp._nVal;
            }
        }

        let strTempKey = `${nPaymentWay}/${nMaxPlayer}`;

        if (!(strTempKey in MAX_ROUND_CONFIG)) {
            return;
        }

        let oCurrConf = MAX_ROUND_CONFIG[strTempKey];
        let nLoopCount = Math.min(
            oCurrConf.length, 
            oMaxRoundCompArray.length
        );

        for (let nIndex = 0; nIndex < nLoopCount ; nIndex++) {
            let oRoundConf = oCurrConf[nIndex];

            if (null == oRoundConf) {
                continue;
            }

            let oMaxRoundComp = oMaxRoundCompArray[nIndex];

            oMaxRoundComp._nVal = oRoundConf.maxRound;

            cc.find("Label", oMaxRoundComp.node)
                .getComponent(cc.Label)
                .string = oRoundConf.desc;
        }
    }
}

///////////////////////////////////////////////////////////////////////

function __regUIEvent(SELF: Optionz_MJ_sichuan_Comp): void {
    if (null == SELF) {
        return;
    }

    let oCustomCompArray = SELF.getComponentsInChildren(RuleKeyAndValComp);

    for (let oCustomComp of oCustomCompArray) {
        if (KEY_PAYMENT_WAY != oCustomComp._nKey) {
            continue;
        }

        oCustomComp.node.on("toggle", () => {
            SELF.changeMaxRoundDesc();
        });
    }
}