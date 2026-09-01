//#region @import
import DateTimeUtil from "../../../../comm/script/DateTimeUtil";
import HeadImgLoader from "../../../../comm/script/HeadImgLoader";
import ScreenshotSaver from "../../../../comm/script/ScreenshotSaver";
//#endregion

// @const
const { ccclass } = cc._decorator;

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
    /** 服务端座位索引 */
    seatIndexAtServer: number,
    /** 房主标志 */
    roomOwnerFlag: boolean,
    /** 坐庄次数 */
    zuoZhuangTimez: number,
    /** 自摸次数 */
    ziMoTimez: number,
    /** 点炮次数 */
    dianPaoTimez: number,
    /** 胡牌次数 */
    huPaiTimez: number,
    /** 总分数 */
    totalScore: number,
    /** 大赢家 */
    bigWinner: boolean,
}

/**
 * 房间结算窗口组件
 */
@ccclass
export default class RoomSettlementWndComp extends cc.Component {
    /**
     * 房间 Id
     */
    private _nRoomId: number = -1;

    /**
     * 房间创建时间
     */
    private _nRoomCreateTime: number = -1;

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
        // 注册 UI 事件
        __regUIEvent(this);
    }

    // /**
    //  * update
    //  * 
    //  * @param nDeltaTime 变化时间
    //  */
    // update(nDeltaTime: number): void {
    // }

    /**
     * 设置房间 Id
     * 
     * @param nVal 
     * @return this 指针
     */
    putRoomId(nVal: number): RoomSettlementWndComp {
        this._nRoomId = nVal;
        return this;
    }

    /**
     * 设置房间创建时间
     * 
     * @param nVal 房间创建时间
     */
    putRoomCreateTime(nVal: number): RoomSettlementWndComp {
        this._nRoomCreateTime = nVal;
        return this;
    }

    /**
     * 设置玩法说明
     * 
     * @param strVal 字符串值
     * @return this 指针
     */
    putPlayMethodDesc(strVal: string): RoomSettlementWndComp {
        this._strPlayMethodDesc = strVal;
        return this;
    }

    /**
     * 设置结算条目数组
     * 
     * @param oVal 结算条目数组
     * @return this 指针
     */
    putSettlementItemArray(oVal: Array<SettlementItem>): RoomSettlementWndComp {
        this._oSettlementItemArray = oVal;
        return this;
    }

    /**
     * 刷新显示
     */
    renewDisplay(): void {
        // 房间 Id
        cc.find("PrimeWnd/Top/RoomIdArea/CurrRoomId", this.node)
            .getComponent(cc.Label)
            .string = "房" + this._nRoomId;

        // 房间创建时间
        cc.find("PrimeWnd/Top/RoomIdArea/RoomCreateTime", this.node)
            .getComponent(cc.Label)
            .string = DateTimeUtil.getYYYYMMddHHmmzzStr(this._nRoomCreateTime);

        // 玩法说明
        cc.find("PrimeWnd/Center/PlayMethodDesc", this.node)
            .getComponent(cc.Label)
            .string = this._strPlayMethodDesc;

        for (let oSettlementItem of this._oSettlementItemArray) {
            if (null == oSettlementItem) {
                continue;
            }

            let oItemXNode = cc.find(`PrimeWnd/Center/TranscriptArea/Item_${oSettlementItem.seatIndexAtServer}_`, this.node);

            if (null == oItemXNode) {
                continue;
            }

            oItemXNode.active = true;

            HeadImgLoader.loadAndShow(
                cc.find("PlayerInfoArea/HeadJPG", oItemXNode),
                oSettlementItem.headImg
            );

            // 用户名称
            cc.find("PlayerInfoArea/UserName", oItemXNode)
                .getComponent(cc.Label)
                .string = oSettlementItem.userName;

            // 用户 Id
            cc.find("PlayerInfoArea/UserId", oItemXNode)
                .getComponent(cc.Label)
                .string = "ID：" + oSettlementItem.userId;

            // 设置房主标志
            cc.find("PlayerInfoArea/RoomOwnerFlag", oItemXNode).active = oSettlementItem.roomOwnerFlag;

            // 坐庄次数
            cc.find("ZuoZhuang/Val", oItemXNode)
                .getComponent(cc.Label)
                .string = oSettlementItem.zuoZhuangTimez.toString();

            // 胡牌次数
            cc.find("HuPai/Val", oItemXNode)
                .getComponent(cc.Label)
                .string = oSettlementItem.huPaiTimez.toString();

            // 自摸次数
            cc.find("ZiMo/Val", oItemXNode)
                .getComponent(cc.Label)
                .string = oSettlementItem.ziMoTimez.toString();

            // 点炮次数
            cc.find("DianPao/Val", oItemXNode)
                .getComponent(cc.Label)
                .string = oSettlementItem.dianPaoTimez.toString();

            // 总分
            cc.find("TotalScoreVal", oItemXNode)
                .getComponent(cc.Label)
                .string = oSettlementItem.totalScore.toString();

            if (oSettlementItem.totalScore > 0) {
                cc.find("BG_0_", oItemXNode).active = false;
                cc.find("BG_1_", oItemXNode).active = true;
                cc.find("TotalScoreKey", oItemXNode).color = cc.Color.WHITE;
                cc.find("TotalScoreVal", oItemXNode).color = cc.Color.WHITE;
            }

            // 显示大赢家
            cc.find("DaYingJia", oItemXNode).active = oSettlementItem.bigWinner;
        }
    }

    /**
     * 回退事件
     */
    onBackward(): void {
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 注册 UI 事件
 * 
 * @param SELF this 指针
 */
function __regUIEvent(SELF: RoomSettlementWndComp): void {
    if (null == SELF) {
        return;
    }

    // 添加返回按钮事件
    cc.find("PrimeWnd/Top/Button_Back_", SELF.node).on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            if ("function" == typeof(SELF.onBackward)) {
                // 执行返回逻辑
                SELF.onBackward();
            }
        }
    );

    // WebView / 浏览器环境下不显示战绩分享按钮 (截图功能在 WebView 中受限)
    if (cc.sys.isBrowser) {
        cc.find("PrimeWnd/Bottom/Button_RoomResultShare_", SELF.node).active = false;
        return;
    }

    // 战绩分享
    cc.find("PrimeWnd/Bottom/Button_RoomResultShare_", SELF.node).on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            // 隐藏分享按钮（保留返回按钮），避免被截入图中
            cc.find("PrimeWnd/Bottom/Button_RoomResultShare_", SELF.node).active = false;

            // 截图并保存（支持 WebView 调用原生截屏、浏览器下载、全屏长按保存等）
            ScreenshotSaver.captureAndSave(SELF.node, `room_result_${Date.now()}`);

            // 恢复分享按钮
            cc.find("PrimeWnd/Bottom/Button_RoomResultShare_", SELF.node).active = true;
        }
    );
}
