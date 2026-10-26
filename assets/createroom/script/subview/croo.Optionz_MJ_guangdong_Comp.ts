//#region @import
import RuleKeyAndValComp from "../../../comm/script/RuleKeyAndValComp";
//#endregion

//#region 常量定义 @const
const { ccclass } = cc._decorator;

const KEY_PAYMENT_WAY = 1002;
const KEY_MAX_PLAYER  = 1003;
const KEY_MAX_ROUND   = 1004;
const KEY_MAX_CIRCLE  = 1005;

const MAX_ROUND_AND_MAX_CIRCLE_CONFIG: { [strKey: string]: Array<{ maxRound : number, maxCircle: number, desc: string, }> } = {
    "0/2": [ 
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1)",  }, 
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2)", }, 
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4)", },
    ],

    "0/3": [
        { maxRound: +5, maxCircle: 0, desc: "5局(房卡x1)", }, 
        { maxRound: 10, maxCircle: 0, desc: "10局(房卡x2)", }, 
        { maxRound: 20, maxCircle: 0, desc: "20局(房卡x4)", },
    ],

    "0/4": [
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1)", }, 
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2)", }, 
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4)", },
    ],

    "1/2": [ 
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1)",  }, 
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2)", }, 
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4)", },
    ],

    "1/3": [
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1)",  }, 
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2)", }, 
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4)", },
    ],

    "1/4": [
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1)", }, 
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2)", }, 
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4)", },
    ],

    "2/2": [
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1/人)",  }, 
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2/人)", }, 
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4/人)", },
    ],

    "2/3": [
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1/人)",  }, 
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2/人)", },
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4/人)", },
    ],

    "2/4": [
        { maxRound: +6, maxCircle: 0, desc: "6局(房卡x1)", },
        { maxRound: 12, maxCircle: 0, desc: "12局(房卡x2/人)", }, 
        { maxRound: 24, maxCircle: 0, desc: "24局(房卡x4/人)", },
    ]
};
//#endregion

@ccclass
export default class Optionz_MJ_guangdong_Comp extends cc.Component {
    start(): void {
        __regUIEvent(this);
        this.changeMaxRoundOrMaxCircleDesc();
    }

    changeMaxRoundOrMaxCircleDesc(): void {
        let oRuleKeyAndValCompArray = this.getComponentsInChildren(RuleKeyAndValComp);

        if (null == oRuleKeyAndValCompArray || 
            oRuleKeyAndValCompArray.length <= 0) {
            return;
        }

        let nPaymentWay = -1;
        let nMaxPlayer = -1;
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

            if (KEY_MAX_PLAYER == oCustomComp._nKey) {
                nMaxPlayer = oCustomComp._nVal;
            }
        }

        // cc.find("ValGroup/Option_JvShu_",   this.node).active = (nMaxPlayer <= 3);
        // cc.find("ValGroup/Option_QuanShu_", this.node).active = (nMaxPlayer >= 4);

        let strTempKey = `${nPaymentWay}/${nMaxPlayer}`;

        if (!(strTempKey in MAX_ROUND_AND_MAX_CIRCLE_CONFIG)) {
            return;
        }

        let oCurrConf = MAX_ROUND_AND_MAX_CIRCLE_CONFIG[strTempKey];
        let nLoopCount = Math.min(
            oCurrConf.length, 
            oMaxRoundCompArray.length
        );

        for (let nIndex = 0; nIndex < nLoopCount ; nIndex++) {
            let oRoundAndCircleConf = oCurrConf[nIndex];

            if (null == oRoundAndCircleConf) {
                continue;
            }

            let oMaxRoundComp = oMaxRoundCompArray[nIndex];

            if (oRoundAndCircleConf.maxRound > 0) {
                oMaxRoundComp._nVal = oRoundAndCircleConf.maxRound;
            }

            cc.find("Label", oMaxRoundComp.node)
                .getComponent(cc.Label)
                .string = oRoundAndCircleConf.desc;
        }
    }
}

///////////////////////////////////////////////////////////////////////

function __regUIEvent(SELF: Optionz_MJ_guangdong_Comp): void {
    if (null == SELF) {
        return;
    }

    let oCustomCompArray = SELF.getComponentsInChildren(RuleKeyAndValComp);

    for (let oCustomComp of oCustomCompArray) {
        if (KEY_PAYMENT_WAY != oCustomComp._nKey && 
            KEY_MAX_PLAYER != oCustomComp._nKey) {
            continue;
        }

        oCustomComp.node.on("toggle", () => {
            SELF.changeMaxRoundOrMaxCircleDesc();
        });
    }
}