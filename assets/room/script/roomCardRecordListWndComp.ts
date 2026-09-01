// ============================================================
//  房卡兑换记录列表窗口
//  ----------------------------------------------------------------
//  【项目通信协议 & 调用方式统一规范】
//  本组件所有协议调用方式，与 club / record / passport / chat / game 等
//  所有业务模块完全一致：
//    1) 从 hall.AllMsg.ts 导入 mod_hallServerProtocol（协议集中加载点已
//       在 hall.AllMsg.ts 统一 apply 了 proto 新增但未重新 pbjs 生成
//       的消息补丁，与 MsgRecognizer.addProtocol("hall", ...) 对齐）
//    2) 发送命令：mod_hallServerProtocol.msg.XxxCmd.create({...}) 构造
//       msgCode：mod_hallServerProtocol.msg.HallServerMsgCodeDef._XxxCmd
//    3) 无任何手写 fallback protobuf encode/decode 代码，禁止组件内部
//       以 makeProtobufjsCls 等方式自行制造 proto Message 兼容类（那是
//       之前不规范的做法，现已移除）
//  参考对齐：record/script/subview/rcd7.RecordListWndComp
//            club/script/subview/JoinedClubListWndComp
//            userlogin/script/usr0.UserLoginScene
// ============================================================
const { ccclass } = cc._decorator;

import AlertDialogFactory from "../../comm/script/AlertDialogFactory";
import AudioMajordomo from "../../comm/script/AudioMajordomo";
import MsgBus from "../../comm/script/MsgBus";
import UserData from "../../bizdata/script/UserData";
import { Web3WalletManager } from "../../comm/script/Web3WalletManager";
import ModConfig from "../../hall/script/hall.ModConfig";
// 【规范统一】唯一合法入口：从 hall.AllMsg 导入 mod_hallServerProtocol
//  hall.AllMsg.ts 已在模块加载阶段 applyHallProtocolMissingPatch()，
//  故 ChainDepositRecord / GetRoomCardExchangeRecordCmd / Result 及
//  HallServerMsgCodeDef._GetRoomCardExchangeRecordCmd (211)
//  HallServerMsgCodeDef._GetRoomCardExchangeRecordResult (212) 均已可用
import { mod_hallServerProtocol } from "../../hall/script/msg/hall.AllMsg";
// 单条记录组件：拆分到单独文件（Cocos Creator 2.x 一个 .ts 只允许有一个 @ccclass，否则 __classname__ / __cid__ 冲突）
import DepositItemXComp, { ExchangeRoomCardRecord } from "./DepositItemXComp";

@ccclass
export default class RoomCardRecordListWndComp extends cc.Component {
    private readonly PAGE_SIZE: number = 50;
    private readonly TIMEOUT_SEC: number = 5;

    private _listContainerNode: cc.Node = null;
    private _scrollView: cc.ScrollView = null;
    private _records: Array<ExchangeRoomCardRecord> = [];
    private _itemHeight: number = 0;

    start() {
        // ----- BlockInputEvents 修复 -----
        const blocker = this.node.getComponent(cc.BlockInputEvents);
        if (blocker) {
            blocker.enabled = false;
        }

        // ----- 返回按钮（对齐战绩列表 __regUIEvent） -----
        __regGoBackAndMaskEvent(this);

        // ----- 容器节点预取（与战绩一致：content） -----
        this._listContainerNode = cc.find('PrimeWnd/Center/BG/ScrollView/view/content', this.node);
        const svNode = cc.find('PrimeWnd/Center/BG/ScrollView', this.node);
        if (svNode) this._scrollView = svNode.getComponent(cc.ScrollView);
        if (!this._listContainerNode) {
            // fallback：战绩模式（没有 BG 子层时也能兼容）
            this._listContainerNode = cc.find('PrimeWnd/Center/ScrollView/view/content', this.node);
            const sv2 = cc.find('PrimeWnd/Center/ScrollView', this.node);
            if (sv2) this._scrollView = sv2.getComponent(cc.ScrollView);
        }

        // ----- 缓存模板 item 高度 -----
        const tplNode = cc.find('Template/deposit_item', this.node);
        if (tplNode) {
            this._itemHeight = tplNode.getContentSize().height || 160;
        } else {
            cc.warn('[RoomCardRecordListWndComp] 未找到 Template/deposit_item 模板节点，无法动态渲染');
            this.showError('缺少记录模板', '请检查预制体 RoomCardRecordListWnd 根节点下是否存在 Template/deposit_item');
            return;
        }

        // ----- 延迟发起查询（对齐战绩 start -> __turnToPage 异步时序） -----
        this.scheduleOnce(() => this.queryExchangeRoomCardRecords(), 0.1);
    }

    onDestroy() {
        this.unscheduleAllCallbacks();
    }

    // ============================================================
    //  查询：调用方式与战绩/俱乐部完全一致：
    //    MsgBus.getInstance().sendMsg(
    //        mod_XxxProtocol.msg.XxxServerMsgCodeDef._XxxCmd,
    //        mod_XxxProtocol.msg.XxxCmd.create({...}),
    //        result => this.onXxxResult(result),
    //        "XxxResult"
    //    )
    // ============================================================
    private queryExchangeRoomCardRecords(): void {
        const userId = UserData.getMyData() ? UserData.getMyData().getUserId() : 0;
        const walletAddress = (Web3WalletManager.getInstance && Web3WalletManager.getInstance())
            ? Web3WalletManager.getInstance().getWalletAddress() || ''
            : '';
        if (!userId || !walletAddress) {
            cc.warn('[RoomCardRecordListWndComp] userId 或 walletAddress 为空: userId=' + userId + ', wallet=' + walletAddress);
            this.showError(
                '无法查询兑换记录',
                (!userId ? '当前未登录，缺少 userId；' : '') +
                (!walletAddress ? '当前未连接 Web3 钱包，请先连接钱包。' : '')
            );
            return;
        }
        const msgBus = MsgBus.getInstance();
        if (!msgBus.isReady()) {
            this.showError('网络未连接', '请检查游戏连接后，重新打开「兑换记录」');
            return;
        }
        cc.log('[RoomCardRecordListWndComp] 查询房卡兑换记录: userId=' + userId + ', walletAddress=' + walletAddress);

        // ----【规范统一】msgCode 直接取 HallServerMsgCodeDef 枚举 ----
        //     和 record 模块 RecordServerMsgCodeDef._GetRecordListCmd、
        //     club 模块 ClubServerMsgCodeDef._GetJoinedClubListCmd 用法一致
        const cmdMsgCode = mod_hallServerProtocol.msg.HallServerMsgCodeDef._GetRoomCardExchangeRecordCmd;
        if (typeof cmdMsgCode !== 'number') {
            // 枚举缺失通常是 hallProtocolMissingPatch 未正常加载，给予明确提示，便于运维定位
            this.showError(
                '前端协议枚举缺失',
                'HallServerMsgCodeDef._GetRoomCardExchangeRecordCmd 未定义。\n请确认 hall.AllMsg.ts 已加载并正确调用 hallProtocolMissingPatch.apply()。'
            );
            return;
        }

        // ---- 5 秒超时兜底 ----
        this.scheduleOnce(() => {
            cc.warn('[RoomCardRecordListWndComp] 查询兑换记录超时(' + this.TIMEOUT_SEC + 's)');
            this.showError(
                '查询兑换记录超时',
                '请检查网络或稍后重试。\n如果服务端尚未提供该接口(msgCode=211/212)，\n请先在服务端 hallServerProtocol.proto \n新增 GetRoomCardExchangeRecordCmd/Result 并落库查询 t_chain_deposit 表。'
            );
        }, this.TIMEOUT_SEC);

        try {
            // ----【规范统一】用官方生成风格的 .create() 构造 pbjs Message 实例 ----
            const msgBody = mod_hallServerProtocol.msg.GetRoomCardExchangeRecordCmd.create({
                userId: userId,
                walletAddress: walletAddress,
                address: walletAddress,
                page: 1,
                pageSize: this.PAGE_SIZE,
                size: this.PAGE_SIZE,
            });
            msgBus.sendMsg(
                cmdMsgCode,
                msgBody,
                (result: any) => this.onExchangeRecordResult(result),
                'GetRoomCardExchangeRecordResult'
            );
        } catch (e: any) {
            this.unscheduleAllCallbacks(); // 发送阶段已失败，取消超时
            const raw = e?.message || String(e) || '未知错误';
            cc.error('[RoomCardRecordListWndComp] 发送兑换记录查询失败: ' + raw);
            this.showError('发送查询失败', '请确认 mod_hallServerProtocol.msg.GetRoomCardExchangeRecordCmd 已在 hall.AllMsg.ts 补丁就绪。\n\n原始错误：' + raw);
        }
    }

    // ============================================================
    //  响应 → 渲染（对齐战绩 renewDisplay → __createARecordAndShow）
    // ============================================================
    private onExchangeRecordResult(result: any): void {
        this.unscheduleAllCallbacks(); // 取消超时

        // ---- 兼容 body.code：code != 0 → showError ----
        if (result && typeof result.code !== 'undefined' && Number(result.code) !== 0) {
            const msg = (result.message ? String(result.message) : '错误码 ' + result.code);
            cc.error('[RoomCardRecordListWndComp] 服务端返回错误 code=' + result.code + ', message=' + msg);
            this.clearAllItems();
            this.updateContentSize();
            this.showError('查询兑换记录失败', msg);
            return;
        }

        const list: Array<ExchangeRoomCardRecord> = this.extractRecords(result);
        this._records = list || [];

        if (this._records.length === 0) {
            cc.log('[RoomCardRecordListWndComp] 暂无兑换记录');
            this.clearAllItems();
            this.updateContentSize();
            this.showInfo(
                '暂无兑换记录',
                '链上数据通常需要 1~2 分钟同步到查询服务，\n稍后再试即可。'
            );
            return;
        }
        this.renewDisplay();
    }

    /**
     * 按「对齐德州 handleGetChainDepositList + proto 字段号 7/8/9」的优先级取数组
     *   data (field=7)  >  records (field=8)  >  list (field=9)
     * 同时把每条 ChainDepositRecord 的驼峰字段复制一份下划线命名，兼容 ExchangeRoomCardRecord 接口的双命名
     */
    private extractRecords(result: any): Array<ExchangeRoomCardRecord> {
        if (!result) return [];
        if (Array.isArray(result)) return this.normalizeArray(result as any[]);
        // 7/8/9 优先级
        if (Array.isArray(result.data)) return this.normalizeArray(result.data as any[]);
        if (Array.isArray(result.records)) return this.normalizeArray(result.records as any[]);
        if (Array.isArray(result.list)) return this.normalizeArray(result.list as any[]);
        if (result.data != null && !Array.isArray(result.data)) {
            const inner = this.extractRecords(result.data);
            if (inner && inner.length > 0) return inner;
        }
        const candidates = [
            result.recordList, result.depositList,
            result.exchangeList, result.roomCardRecordList, result.items,
        ];
        for (const c of candidates) {
            if (Array.isArray(c)) return this.normalizeArray(c as any[]);
        }
        return [];
    }

    /**
     * 驼峰 → 下划线 兼容拷贝 + 时间字段多命名映射（DepositItemXComp 两种命名都能显示）
     */
    private normalizeArray(arr: any[]): Array<ExchangeRoomCardRecord> {
        if (!arr) return [];
        const out: Array<ExchangeRoomCardRecord> = [];
        for (const r of arr) {
            if (!r) continue;
            const o: any = Object.assign({}, r);
            // 下划线冗余（保证两种命名都能显示）
            if (o.blockNumber != null) o.block_number = o.blockNumber;
            if (o.txHash != null) o.tx_hash = o.txHash;
            if (o.tokenSymbol != null) o.token_symbol = o.tokenSymbol;
            if (o.tokenAmountDisplay != null) o.token_amount_display = o.tokenAmountDisplay;
            if (o.fromAddress != null) o.from_address = o.fromAddress;
            if (o.toAddress != null) o.to_address = o.toAddress;
            if (o.tokenAddress != null) o.token_address = o.tokenAddress;
            if (o.roomCards != null) o.room_cards = o.roomCards;
            if (o.userId != null) o.user_id = o.userId;
            if (o.blockTimestamp != null) o.block_timestamp = o.blockTimestamp;
            if (o.processedAt != null) o.processed_at = o.processedAt;
            // 时间字段：createTime ↔ createdAt ↔ create_time 互通（DepositItemXComp 按 createTime 显示）
            if (o.createdAt != null && o.createTime == null) o.createTime = o.createdAt;
            if (o.createdAt != null) o.create_time = o.createdAt;
            if (o.createTime != null && o.createdAt == null) o.createdAt = o.createTime;
            if (o.updatedAt != null) o.updated_at = o.updatedAt;
            out.push(o as ExchangeRoomCardRecord);
        }
        return out;
    }

    private renewDisplay(): void {
        const list = this._records;
        // 1) 先隐藏比当前条数多的旧节点（对齐战绩 hide 兜底）
        for (let i = list.length; ; i++) {
            const name = `DepositItem_${i}_`;
            const exist = this._listContainerNode ? cc.find(name, this._listContainerNode) : null;
            if (!exist) break;
            exist.active = false;
        }
        // 2) 创建+赋值（对齐战绩 __createARecordAndShow）
        for (let idx = 0; idx < list.length; idx++) {
            __createDepositItemAndShow(this, idx, list[idx]);
        }
        // 3) content 高度 + 置顶
        this.updateContentSize();
        if (this._scrollView) this._scrollView.scrollToTop(0.1, false);
        cc.log('[RoomCardRecordListWndComp] 已渲染兑换记录条数：', list.length);
    }

    private clearAllItems(): void {
        if (!this._listContainerNode) return;
        const toDestroy: cc.Node[] = [];
        for (const c of this._listContainerNode.children) toDestroy.push(c);
        toDestroy.forEach(n => n.destroy());
    }

    private updateContentSize(): void {
        if (!this._listContainerNode || !this._scrollView) return;
        const h = this._itemHeight || 160;
        const spacing = 12;
        const topPad = 20;
        const bottomPad = 40;
        const n = this._records.length;
        const total = Math.max(
            this._scrollView.node.getContentSize().height,
            n * (h + spacing) + topPad + bottomPad
        );
        const old = this._listContainerNode.getContentSize();
        this._listContainerNode.setContentSize(old.width, total);
    }

    // ============================================================
    //  提示
    // ============================================================
    private showError(title: string, detail: string): void {
        cc.error('[RoomCardRecordListWndComp] ' + title + ' - ' + detail);
        try {
            const dlg = AlertDialogFactory.getCreatedDialog();
            if (dlg) {
                dlg.putContentWordz(title + '\n\n' + detail).renewDisplay();
                dlg.onOK = () => { };
            }
        } catch (_) { /* 静默降级 */ }
    }

    private showInfo(title: string, detail: string): void {
        cc.log('[RoomCardRecordListWndComp] ' + title + ' - ' + detail);
        try {
            const dlg = AlertDialogFactory.getCreatedDialog();
            if (dlg) {
                dlg.putContentWordz(title + '\n\n' + detail).renewDisplay();
                dlg.onOK = () => { };
            }
        } catch (_) { /* 静默降级 */ }
    }
}

// ============================================================
//  工具函数：外部化（与战绩列表 __createARecordAndShow 风格一致）
// ============================================================

/**
 * 创建单条 deposit_item 并显示（对齐战绩 __createARecordAndShow）
 */
function __createDepositItemAndShow(
    SELF: RoomCardRecordListWndComp,
    nIndex: number,
    rec: ExchangeRoomCardRecord
): void {
    if (!SELF || !rec) return;
    const container = (SELF as any)._listContainerNode as cc.Node;
    if (!container) return;

    const nodeName = `DepositItem_${nIndex}_`;
    let thatNode = cc.find(nodeName, container);

    if (!thatNode) {
        const tpl = cc.find('Template/deposit_item', SELF.node);
        if (!tpl) {
            cc.warn('[RoomCardRecordListWndComp] 未找到 Template/deposit_item 模板节点');
            return;
        }
        thatNode = cc.instantiate(tpl);
        thatNode.name = nodeName;
        thatNode.addComponent(DepositItemXComp);
        container.addChild(thatNode, 1, nodeName);
    }

    thatNode.active = true;

    const itemHeight = (SELF as any)._itemHeight as number || 160;
    const spacing = 12;
    const topPad = 20;
    const y = -(topPad + nIndex * (itemHeight + spacing));
    thatNode.setPosition(0, y, 0);

    const comp = thatNode.getComponent(DepositItemXComp);
    if (comp) {
        comp.putRecord(rec).renewDisplay();
    } else {
        cc.warn('[RoomCardRecordListWndComp] deposit_item 节点缺少 DepositItemXComp');
    }
}

/**
 * 注册返回按钮 + Mask 点击关闭（对齐战绩 __regUIEvent）
 */
function __regGoBackAndMaskEvent(SELF: RoomCardRecordListWndComp): void {
    const goBackBtn = cc.find('PrimeWnd/Top/Button_GoBack_', SELF.node);
    if (goBackBtn) {
        if (!goBackBtn.getComponent(cc.Button)) {
            const b = goBackBtn.addComponent(cc.Button);
            b.transition = cc.Button.Transition.SCALE;
            b.zoomScale = 1.1;
        }
        goBackBtn.on(cc.Node.EventType.TOUCH_END, () => {
            AudioMajordomo.getInstance().playSound(
                ModConfig.BUNDLE_NAME,
                'res/1/audio/ButtonClicked_0_'
            );
            SELF.node.destroy();
        });
    }

    const maskNode = cc.find('Mask', SELF.node);
    if (maskNode) {
        if (!maskNode.getComponent(cc.Button)) {
            const b = maskNode.addComponent(cc.Button);
            b.transition = cc.Button.Transition.NONE;
        }
        maskNode.on(cc.Node.EventType.TOUCH_END, () => {
            SELF.node.destroy();
        });
    }
}
