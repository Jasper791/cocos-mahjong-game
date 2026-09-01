// ============================================================
//  单条房卡兑换记录组件（对齐战绩 rcd7.ARecordXComp 的单文件单 @ccclass 规范）
//  Label 映射严格按截图提供的 deposit_item 节点结构：
//    TitleArea/cardCost, TitleArea/status
//    TranscriptArea/token/{tx_hash, tokenSymbolLabel/tokenSymbol, amountDisplay/amountDisplayLabel}
//    TranscriptArea/block/block_number
// ============================================================
const { ccclass } = cc._decorator;

/**
 * 单条兑换记录字段（对齐德州 chainDeposit + t_chain_deposit 两套命名）
 */
export interface ExchangeRoomCardRecord {
    blockNumber?: number | string;
    block_number?: number | string;
    status?: number | string;
    txHash?: string;
    tx_hash?: string;
    tokenSymbol?: string;
    token_symbol?: string;
    tokenAmountDisplay?: string;
    token_amount_display?: string;
    amountDisplay?: string;
    roomCards?: number | string;
    room_cards?: number | string;
    cardCost?: number | string;
    createTime?: number | string;
    create_time?: number | string;
}

/**
 * 对齐战绩 ARecordXComp 的单条记录组件（实现 putRecord + renewDisplay 风格）
 */
@ccclass
export default class DepositItemXComp extends cc.Component {
    private _record: ExchangeRoomCardRecord = null;

    putRecord(v: ExchangeRoomCardRecord): DepositItemXComp {
        this._record = v;
        return this;
    }

    renewDisplay(): void {
        const rec = this._record;
        if (!rec) { this.node.active = false; return; }
        this.node.active = true;

        // ---------- 工具：找节点下 Label ----------
        const lbByPath = (sub: string): cc.Label | null => {
            const n = cc.find(sub, this.node);
            return n ? n.getComponent(cc.Label) : null;
        };
        const num = (x: any): string => (x === undefined || x === null ? '-' : String(x));

        // ---------- TitleArea ----------
        // cardCost（房卡数量，核心显示字段）
        // 注意 prefab 模板节点路径：deposit_item/TitleArea/cardCostLabel（容器）/cardCost（Label）
        //   必须包含中间的 cardCostLabel，否则 cc.find 返回 null → 赋值失败 → 一直显示 "-"
        const lbCardCost = lbByPath('TitleArea/cardCostLabel/cardCost')
            || lbByPath('TitleArea/cardCostLabel')
            || lbByPath('TitleArea/cardCost');
        if (lbCardCost) {
            const v = rec.roomCards ?? rec.room_cards ?? rec.cardCost;
            lbCardCost.string = num(v);
        }

        // status（状态文字+颜色）
        const lbStatus = lbByPath('TitleArea/status') || lbByPath('status/statusLabel') || lbByPath('statusLabel');
        if (lbStatus) {
            const s = Number(rec.status ?? 0);
            lbStatus.string = this.getStatusText(s);
            const C = cc.Color;
            lbStatus.node.color = s === 0 ? new C(255, 165, 0, 255)
                : s === 1 ? new C(0, 160, 60, 255)
                    : s === 2 ? new C(0, 120, 255, 255)
                        : s === 3 ? new C(230, 50, 50, 255)
                            : new C(120, 120, 120, 255);
        }

        // ---------- TranscriptArea/token ----------
        const txHash = (rec.txHash || rec.tx_hash || '').toString();
        const shortHash = txHash.length >= 16
            ? txHash.substring(0, 8) + '...' + txHash.substring(txHash.length - 6)
            : (txHash || '-');
        const lbTxHash = lbByPath('TranscriptArea/token/tx_hash')
            || lbByPath('tx_hashLabel/tx_hash')
            || lbByPath('tx_hash');
        if (lbTxHash) lbTxHash.string = shortHash;

        // 代币符号
        const tokenSymbol = (rec.tokenSymbol || rec.token_symbol || '-').toString();
        const lbSym = lbByPath('token/tokenSymbolLabel')
            || lbByPath('token/tokenSymbol')
            || lbByPath('tokenSymbolLabel/tokenSymbol')
            || lbByPath('tokenSymbol');
        if (lbSym) lbSym.string = tokenSymbol;

        // 优先 amountDisplay (德州 chainDeposit.amountDisplay)，其次 tokenAmountDisplay (t_chain_deposit.token_amount_display)
        const amountDisplay = (rec.amountDisplay || rec.tokenAmountDisplay || rec.token_amount_display || '-').toString();
        const lbAmount = lbByPath('amountDisplay/amountDisplayLabel')
            || lbByPath('amountDisplayLabel');
        if (lbAmount) lbAmount.string = amountDisplay;

        // ---------- TranscriptArea/block ----------
        const lbBlock = lbByPath('TranscriptArea/block/block_number')
            || lbByPath('blockNumberLabel/block_number')
            || lbByPath('block_number');
        if (lbBlock) {
            const block = rec.blockNumber ?? rec.block_number;
            lbBlock.string = num(block);
        }

        // ---------- 时间（如果模板里有 Label） ----------
        const lbTime = lbByPath('CaptionArea/Title')
            || lbByPath('createTime')
            || lbByPath('create_time');
        if (lbTime) {
            const t = rec.createTime ?? rec.create_time;
            if (t) {
                const formatted = this.formatTime(t);
                if (!/^Title$/.test(lbTime.node.name)) {
                    lbTime.string = formatted;
                }
            }
        }
    }

    private getStatusText(s: number): string {
        if (s === 0) return '待确认';
        if (s === 1) return '已确认';
        if (s === 2) return '已处理';
        if (s === 3) return '失败';
        return '状态' + s;
    }

    private formatTime(t: number | string): string {
        try {
            let d: Date | null = null;
            if (typeof t === 'number') {
                d = new Date(t > 1e12 ? t : t * 1000);
            } else if (typeof t === 'string' && /^\d+$/.test(t)) {
                const n = Number(t);
                d = new Date(n > 1e12 ? n : n * 1000);
            } else {
                d = new Date(String(t));
            }
            if (!d || isNaN(d.getTime())) return String(t);
            const pad = (n: number) => (n < 10 ? '0' + n : '' + n);
            return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
                ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
        } catch (_) { return String(t); }
    }
}
