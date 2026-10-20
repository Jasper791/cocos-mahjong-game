//#region @import
import RuleKeyAndValComp from "../../../comm/script/RuleKeyAndValComp";
//#endregion

//#region 常量定义 @const
const { ccclass } = cc._decorator;

const KEY_PAYMENT_WAY = 1002;
const KEY_MAX_PLAYER  = 1003;
const KEY_MAX_ROUND   = 1004;

// 玩法选项 key 范围(对应 ruleMap.wangfa 的 2001 ~ 2016)
const KEY_WANFA_MIN = 2001;
const KEY_WANFA_MAX = 2016;


const ruleMap = {
   wangfa:[{
    value:2001,
    label:'血战到底'
   },{
    value:2002,
    label:'血流成河'
   },{
    value:2003,
    label:'换三张'
   },{
    value:2004,
    label:'刮风下雨'
   },
   {
    value:2005,
    label:'一炮多响'
   },
   {
    value:2006,
    label:'不荒庄'
   },
   {
    value:2007,
    label:'查花猪'
   },
   {
    value:2008,
    label:'自摸加番'
   },{
    value:2009,
    label:'杠上开花'
   },{
    value:2010,
    label:'16番封顶'
   },{
    value:2011,
    label:'64番封顶'
   },{
    value:2012,
    label:'飘分'
   },{
    value:2013,
    label:'七小对'
   },{
    value:2014,
    label:'清一色'
   },{
    value:2015,
    label:'大对对'
   },{
    value:2016,
    label:'金钩钓'
   }
]
}

const MAX_ROUND_CONFIG: { [strKey: string]: Array<{ maxRound : number, desc: string, }> } = {
    "0/4": [
        { maxRound: 4, desc: "4局(房卡x4)0", }, 
        { maxRound: 8, desc: "8局(房卡x4)", }, 
        { maxRound: 16, desc: "16局(房卡x6)", },
        { maxRound: 32, desc: "32局(房卡x8)", },
    ],

    "1/4": [
        { maxRound: 6, desc: "6局(房卡x1)", }, 
        { maxRound: 12, desc: "12局(房卡x2)", },
        { maxRound: 24, desc: "24局(房卡x4)", },
    ],

    "2/4": [
        { maxRound: 4, desc: "4局(房卡x1/人)2", }, 
        { maxRound: 8, desc: "8局(房卡x2/人)", }, 
        { maxRound: 16, desc: "16局(房卡x2/人)", },
        { maxRound: 32, desc: "32局(房卡x4/人)", },
    ]
};
//#endregion

@ccclass
export default class Optionz_MJ_sichuan_Comp extends cc.Component {
    start(): void {
        __regUIEvent(this);
        // this.checkAllWanFa();
        this.changeMaxRoundDesc();
    }

    /**
     * 默认勾选玩法选项(2001 ~ 2016)
     * 互斥组内只勾选第一项(血战到底、16番封顶),其余全部勾选
     * 直接设置 isChecked 不会触发 "toggle" 事件
     */
    checkAllWanFa(): void {
        let oRuleKeyAndValCompArray = this.getComponentsInChildren(RuleKeyAndValComp);

        for (let oComp of oRuleKeyAndValCompArray) {
            if (null == oComp || 
                oComp._nKey < KEY_WANFA_MIN || 
                oComp._nKey > KEY_WANFA_MAX) {
                continue;
            }

            let oToggle = oComp.getComponent(cc.Toggle);

            if (null != oToggle) {
                oToggle.isChecked = true
            }
        }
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
        // 付费方式:切换后刷新局数描述
        if (KEY_PAYMENT_WAY == oCustomComp._nKey) {
            oCustomComp.node.on("toggle", () => {
                SELF.changeMaxRoundDesc();
            });
            continue;
        }
    }
}
