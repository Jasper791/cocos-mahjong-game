const { ccclass, property } = cc._decorator;

import AlertDialogFactory from "../../comm/script/AlertDialogFactory";
import AudioMajordomo from "../../comm/script/AudioMajordomo";
import GlobalDef from "../../comm/script/GlobalDef";
import { LoadingManager } from "../../comm/script/Loading/LoadingManager";
import MsgBus from "../../comm/script/MsgBus";
import { mod_hallServerProtocol } from "../../hall/script/msg/hall.AllMsg";
import RoomCardRecordListWndFactory from "./roomCardRecordListWndFactory";

const BUNDLE_HALL = "hall";

let ethers: any = null;

const NATIVE_TOKEN_ADDRESS = '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE';

async function ensureEthersLoaded(): Promise<any> {
    if (ethers) return ethers;

    if ((window as any).ethers) {
        ethers = (window as any).ethers;
        return ethers;
    }

    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/ethers@5.7.2/dist/ethers.umd.min.js';
        script.onload = () => {
            ethers = (window as any).ethers;
            resolve(ethers);
        };
        script.onerror = () => reject(new Error('ethers.js 加载失败'));
        document.head.appendChild(script);
    });
}

interface TokenConfig {
    tokenAddress: string;
    symbol: string;
    decimals: number;
    roomcardPerToken: string;
    minRoomCards: string;
    maxRoomCards: string;
    chainId: string;
    chainName: string;
    chainSymbol?: string;
    contractAddress: string;
    isActive: boolean;
    rpcUrl?: string;
}

@ccclass
export class ExchangeRoomCard extends cc.Component {

    @property(cc.EditBox)
    private inputRoomCards: cc.EditBox = null as any;

    @property(cc.Label)
    private symbolValue: cc.Label = null as any;

    @property(cc.Label)
    private chainNameValue: cc.Label = null as any;

    @property(cc.Label)
    private chainIdValue: cc.Label = null as any;

    @property(cc.Label)
    private rateValue: cc.Label = null as any;

    @property(cc.Label)
    private maxValue: cc.Label = null as any;

    @property(cc.Label)
    private minValue: cc.Label = null as any;

    @property(cc.Button)
    private exchangeButton: cc.Button = null as any;

    @property({ type: cc.Node, tooltip: '代币类型 ToggleGroup 容器节点（预制体内置两个 Toggle）' })
    private tokenTypeWrapper: cc.Node = null as any;

    @property({ tooltip: '单选框与文字之间的间距（默认 280，可在编辑器按需调整）' })
    private toggleSpacing: number = 280;

    @property({ type: cc.Node, tooltip: '房卡数量 ToggleGroup 容器节点（预制体内含 toggle1~toggle5）' })
    private cardValueToggleWrapper: cc.Node = null as any;

    @property({ type: cc.Node, tooltip: 'Loading 节点（可选，若不绑定则使用 LoadingManager）' })
    private loadingNode: cc.Node = null as any;

    /** 代币 Toggle 预制体（tokenTypeToggle.prefab，优先从 resources 加载） */
    private tokenTogglePrefab: cc.Prefab = null as any;

    /** 是否已开始加载预制体（避免重复加载） */
    private _loadingTogglePrefab: boolean = false;

    /** 请求代币配置的自动重试剩余次数（MsgBus未就绪/超时/空配置时触发重试） */
    private _tokenCfgRetryLeft: number = 2;

    private tokenConfigs: TokenConfig[] = [];
    private selectedTokenConfig: TokenConfig = null as any;
    private roomCardValue: number = 10;

    start() {
        this.fixEditBoxForWebView();
        this.bindUIEvents();
        this.ensureTokenTypeWrapper();
        this.bindCardValueToggleEvents();
        this.requestTokenConfigs();
        this.hideLoading()
    }

    /**
     * 修复 EditBox 在 Web / WebView 中"点击不弹键盘、无法输入"的问题
     * 根因分析（预制体中观察到的异常）：
     *  1) BACKGROUND_SPRITE._spriteFrame = null → EditBox 没有背景 → Web 端难以生成可点击的原生 input 区域
     *  2) TEXT_LABEL._materials = [] (空) → 即使显示文字也可能被识别为"不可视区域"
     *  3) inputMode / inputFlag 需要明确设置为 数字键盘 + 只允许整数
     *  4) stayOnTop 建议开启，避免 WebView 中 DOM input 被 Canvas 覆盖
     */
    private fixEditBoxForWebView(): void {
        const eb = this.inputRoomCards;
        if (!eb || !eb.node) return;

        try {
            // ① 强制启用可编辑，并设置为"数字 + 整数"模式
            //    cc.EditBox.InputMode:  0=ANY 1=EMAIL_ADDR 2=NUMERIC 3=PHONE 4=URL 5=DECIMAL 6=SINGLE_LINE
            //    cc.EditBox.InputFlag:  0=PASSWORD 1=SENSITIVE 2=INITIAL_CAPS_WORD 3=INITIAL_CAPS_SENTENCE 4=INTIAL_CAPS_ALL_CHARACTERS 5=DEFAULT
            //    我们需要整数数字键盘：InputMode=NUMERIC(2) 是最标准的整数键盘
            if (cc.EditBox && cc.EditBox.InputMode) {
                eb.inputMode = cc.EditBox.InputMode.NUMERIC;
            } else {
                (eb as any)._N$inputMode = 2; // 兜底写死
            }
            if (cc.EditBox && cc.EditBox.InputFlag) {
                eb.inputFlag = cc.EditBox.InputFlag.DEFAULT;
            } else {
                (eb as any)._N$inputFlag = 5;
            }
            // returnType = DONE（完成），避免 iOS 上键盘换行
            const KBRetType: any = cc.EditBox && cc.EditBox.KeyboardReturnType;
            eb.returnType = (KBRetType && KBRetType.DONE) || (eb.returnType as any);
            // Web/WebView 中 stayOnTop=true 保证原生 input 浮在 Canvas 之上（解决被 Canvas 盖住点击无效）
            (eb as any).stayOnTop = true;
            if ((eb as any)._N$stayOnTop !== undefined) {
                (eb as any)._N$stayOnTop = true;
            }
            // maxLength 保底 10 位
            eb.maxLength = Math.max(10, eb.maxLength || 10);
        } catch (e) {
            cc.warn('[ExchangeRoomCard] 设置 EditBox inputMode/inputFlag 失败:', e);
        }

        // ② 修复 BACKGROUND_SPRITE：如果 spriteFrame 为空 → 赋一个默认 Sprite（EditBox 才能生成可点击的 DOM input）
        try {
            const bgNode = cc.find('BACKGROUND_SPRITE', eb.node);
            if (bgNode) {
                const bgSprite = bgNode.getComponent(cc.Sprite);
                if (bgSprite && !bgSprite.spriteFrame) {
                    // 用 node 自身的 size 生成一个 1×1 的单色 spriteFrame 兜底
                    const w = Math.max(bgNode.width || eb.node.width || 400, 1);
                    const h = Math.max(bgNode.height || eb.node.height || 80, 1);
                    const tempTex = new cc.Texture2D();
                    const canvas = document.createElement('canvas');
                    canvas.width = 4; canvas.height = 4;
                    const ctx = canvas.getContext('2d')!;
                    ctx.fillStyle = 'rgba(255,255,255,0.01)';
                    ctx.fillRect(0, 0, 4, 4);
                    tempTex.initWithElement(canvas);
                    tempTex.handleLoadedTexture();
                    const sf = new cc.SpriteFrame(tempTex);
                    bgSprite.type = cc.Sprite.Type.SLICED;
                    bgSprite.sizeMode = cc.Sprite.SizeMode.CUSTOM;
                    bgSprite.spriteFrame = sf;
                    bgNode.setContentSize(w, h);
                    console.info('[ExchangeRoomCard] EditBox BACKGROUND_SPRITE 已兜底填充透明背景，WebView 可正常响应点击');
                }
            }
        } catch (e) {
            cc.warn('[ExchangeRoomCard] 修补 EditBox 背景失败:', e);
        }

        // ③ 修复 TEXT_LABEL 的 material 为空（否则字体不渲染，文本看不见）
        try {
            const textNode = cc.find('TEXT_LABEL', eb.node);
            if (textNode) {
                const textLabel = textNode.getComponent(cc.Label) as any;
                if (textLabel) {
                    const curMats = textLabel.getMaterials ? textLabel.getMaterials() : textLabel._materials;
                    if (!curMats || curMats.length === 0) {
                        // 借用占位符 Label 的 material
                        const phNode = cc.find('PLACEHOLDER_LABEL', eb.node);
                        if (phNode) {
                            const phLabel = phNode.getComponent(cc.Label) as any;
                            const phMats = phLabel && (phLabel.getMaterials ? phLabel.getMaterials() : phLabel._materials);
                            if (phLabel && phMats && phMats.length > 0) {
                                textLabel._materials = phMats.slice();
                                console.info('[ExchangeRoomCard] EditBox TEXT_LABEL material 已从 PLACEHOLDER_LABEL 同步');
                            }
                        }
                    }
                    // 显示 TEXT_LABEL（预制体里它的 active=false → 要显示用户输入）
                    textNode.active = true;
                }
            }
        } catch (e) {
            cc.warn('[ExchangeRoomCard] 修补 EditBox TEXT_LABEL 失败:', e);
        }

        // ④ 【Web 平台兜底】直接监听节点的 touch，手动触发 EditBox.setFocus() 防止 Cocos 某些版本 bug
        if (cc.sys.isBrowser || cc.sys.platform === cc.sys.WECHAT_GAME_SUB || cc.sys.platform === cc.sys.WECHAT_GAME || cc.sys.OS_ANDROID || cc.sys.OS_IOS) {
            eb.node.off(cc.Node.EventType.TOUCH_END);
            eb.node.on(cc.Node.EventType.TOUCH_END, () => {
                try {
                    // 触发原生键盘
                    if (typeof (eb as any).setFocus === 'function') {
                        (eb as any).setFocus();
                    } else if (typeof (eb as any)._editBoxImpl && typeof (eb as any)._editBoxImpl.setFocus === 'function') {
                        (eb as any)._editBoxImpl.setFocus();
                    }
                } catch (e: any) {
                    cc.warn('[ExchangeRoomCard] 手动 setFocus 失败:', e?.message || e);
                }
            });
            console.info('[ExchangeRoomCard] 已为 EditBox 绑定 TOUCH_END → setFocus，WebView 点击可强制弹出键盘');
        }
    }

    private ensureTokenTypeWrapper() {
        if (this.tokenTypeWrapper) {
            return;
        }

        const paths = [
            'Content/row-item/value/token-type-ToggleContainer',
            'Content/token-type-ToggleContainer',
            'token-type-ToggleContainer',
        ];

        for (const p of paths) {
            const node = cc.find(p, this.node);
            if (node) {
                this.tokenTypeWrapper = node;
                console.info('[ExchangeRoomCard] tokenTypeWrapper 通过路径 "' + p + '" 自动绑定成功');
                return;
            }
        }

        console.error('[ExchangeRoomCard] 未能自动找到 token-type-ToggleContainer 节点，' +
            '请在 Cocos Creator 编辑器中将该节点拖拽到 tokenTypeWrapper 属性');
    }

    /**
     * 绑定房卡数量 ToggleContainerCardValue 的单选框事件
     * 选择某个 toggle 时，将其对应的 New Label 文本值赋值到 EditBox 输入框
     */
    private bindCardValueToggleEvents(): void {
        if (!this.cardValueToggleWrapper) {
            // 自动查找 ToggleContainerCardValue 节点
            const paths = [
                'Content/row-item/ToggleContainerCardValue',
                'Content/ToggleContainerCardValue',
                'ToggleContainerCardValue',
            ];

            for (const p of paths) {
                const node = cc.find(p, this.node);
                if (node) {
                    this.cardValueToggleWrapper = node;
                    console.info('[ExchangeRoomCard] cardValueToggleWrapper 通过路径 "' + p + '" 自动绑定成功');
                    break;
                }
            }

            if (!this.cardValueToggleWrapper) {
                console.warn('[ExchangeRoomCard] 未能找到 ToggleContainerCardValue 节点');
                return;
            }
        }

        const wrapper = this.cardValueToggleWrapper;
        const self = this;

        // 确保容器有 cc.ToggleContainer 组件
        let toggleGroup = wrapper.getComponent(cc.ToggleContainer) as cc.ToggleContainer;
        if (!toggleGroup) {
            toggleGroup = wrapper.addComponent(cc.ToggleContainer) as cc.ToggleContainer;
        }

        // 遍历容器下的所有 toggle 节点（toggle1~toggle5）
        const toggleCount = 5;
        for (let i = 1; i <= toggleCount; i++) {
            const toggleNode = wrapper.getChildByName('toggle' + i);
            if (!toggleNode) {
                console.warn('[ExchangeRoomCard] 未找到 toggle' + i + ' 节点');
                continue;
            }

            const toggle = toggleNode.getComponent(cc.Toggle) as cc.Toggle;
            if (!toggle) {
                console.warn('[ExchangeRoomCard] toggle' + i + ' 节点缺少 cc.Toggle 组件');
                continue;
            }

            // 设置 ToggleGroup
            toggle.toggleGroup = toggleGroup;

            // 获取对应的 New Label
            const labelNode = toggleNode.getChildByName('New Label');
            if (!labelNode) {
                console.warn('[ExchangeRoomCard] toggle' + i + ' 节点缺少 New Label 子节点');
                continue;
            }

            const label = labelNode.getComponent(cc.Label);
            if (!label) {
                console.warn('[ExchangeRoomCard] toggle' + i + ' 的 New Label 子节点缺少 cc.Label 组件');
                continue;
            }

            const targetValue = label.string || '';

            // 绑定 toggle 事件
            toggleNode.off('toggle');
            toggleNode.on('toggle', function (event: any) {
                const t = (event.target as cc.Node).getComponent(cc.Toggle) as cc.Toggle;
                if (t && t.isChecked) {
                    console.info('[ExchangeRoomCard] 选中 toggle' + i + '，值为:', targetValue);
                    self.roomCardValue = parseInt(targetValue, 10)
                    // if (self.inputRoomCards) {
                    //     self.inputRoomCards.string = targetValue;
                    // }
                }
            });
        }

        console.info('[ExchangeRoomCard] ToggleContainerCardValue 单选框事件绑定完成');
    }

    private bindUIEvents() {
        if (this.exchangeButton && this.exchangeButton.node) {
            this.exchangeButton.node.on('click', this.onExchangeButtonClick, this);
        }

        if (this.inputRoomCards && this.inputRoomCards.node) {
            // ① 输入过程中：只过滤非数字字符，不做 min/max 强制截断（避免用户输入 100 时刚敲 "1" 被改成 10）
            this.inputRoomCards.node.on('text-changed', this.onCardInputChanged, this);
            // ② 编辑结束（失焦/回车）：统一做 min/max 校验并修正
            this.inputRoomCards.node.on('editing-did-ended', this.onCardInputEnded, this);
        }

        const backBtn = cc.find("Header/back-btn", this.node);
        if (backBtn) {
            backBtn.on(cc.Node.EventType.TOUCH_END, () => {
                this.node.destroy();
            });
        }

        const recordBtn = cc.find("Header/record-btn", this.node);
        if (recordBtn) {
            recordBtn.on(cc.Node.EventType.TOUCH_END, () => {
                AudioMajordomo.getInstance().playSound(
                    BUNDLE_HALL,
                    "res/1/audio/ButtonClicked_0_"
                );

                RoomCardRecordListWndFactory.createAsync((oWndNode) => {
                    if (null == oWndNode) {
                        return;
                    }

                    const oSubViewPlaceHolder = cc.find("Canvas/SubViewPlaceHolder");
                    if (oSubViewPlaceHolder) {
                        oSubViewPlaceHolder.addChild(oWndNode);
                    }
                });
            });
        } else {
            cc.warn("[ExchangeRoomCard] 未找到节点: record-btn");
        }
    }

    private requestTokenConfigs() {
        const msgBus = MsgBus.getInstance();
        if (!msgBus.isReady()) {
            cc.warn('[ExchangeRoomCard] WebSocket 未就绪，无法获取代币配置');
            // 自动重试（最多 _tokenCfgRetryLeft 次）；不做本地假数据兜底，避免误导
            this.showTokenConfigsError('网络未连接，请稍后再试');
            this.scheduleRetryOrStop();
            return;
        }

        msgBus.sendMsg(
            mod_hallServerProtocol.msg.HallServerMsgCodeDef._GetTokenConfigCmd,
            mod_hallServerProtocol.msg.GetTokenConfigCmd.create({}),
            (result: any) => this.onTokenConfigResult(result),
            "GetTokenConfigResult"
        );

        this.scheduleOnce(() => {
            // 5秒后若仍无配置 → 视为超时 → 重试/报错；绝不使用本地假数据
            if (this.tokenConfigs.length === 0) {
                cc.warn('[ExchangeRoomCard] 请求代币配置超时 (5s)');
                this.showTokenConfigsError('请求超时，请检查网络');
                this.scheduleRetryOrStop();
            }
        }, 5);
    }

    private onTokenConfigResult(result: any) {
        this.unscheduleAllCallbacks(); // 命中响应 → 取消超时与后续自动重试

        if (!result || !result.tokenConfigList || result.tokenConfigList.length === 0) {
            cc.warn('[ExchangeRoomCard] 服务端返回空代币配置，不做兜底，请联系管理员或检查数据库');
            this.showTokenConfigsError('暂无可用的支付代币，请联系管理员');
            return;
        }

        const configs: TokenConfig[] = result.tokenConfigList
            .filter((item: any) => item.isActive !== false)
            .map((item: any) => ({
                tokenAddress: item.tokenAddress || '',
                symbol: item.symbol || '',
                decimals: item.decimals ?? 18,
                roomcardPerToken: item.roomcardPerToken || '0',
                minRoomCards: item.minRoomCards || '0',
                maxRoomCards: item.maxRoomCards || '0',
                chainId: item.chainId || '1',
                chainName: item.chainName || '',
                chainSymbol: item.chainSymbol || '',
                contractAddress: item.contractAddress || '',
                rpcUrl: item.rpcUrl || '',
                isActive: true
            }));

        // 过滤完若没有激活的配置 → 仍视为空配置（同上报错）
        if (configs.length === 0) {
            cc.warn('[ExchangeRoomCard] 过滤后无激活的代币配置');
            this.showTokenConfigsError('暂无可用的支付代币，请联系管理员');
            return;
        }

        // 成功：清理错误文字，恢复 UI，然后正常渲染
        this.showTokenConfigsError(null);
        this.applyTokenConfigs(configs);
    }

    /**
     * 显示/清除代币配置加载失败的状态
     * @param errorMsg 错误提示文字；传 null = 清除（即加载成功）
     *  - 隐藏 Toggle 容器
     *  - 置灰兑换按钮
     *  - 清空当前 selectedTokenConfig，防止误点继续流程
     *  - 用"代币符号/链网络"下面的 label 显示错误文字（如果找不到可用 label 就只打日志）
     */
    private showTokenConfigsError(errorMsg: string | null) {
        const ok = (errorMsg === null);
        this.selectedTokenConfig = null as any;

        if (this.tokenTypeWrapper) {
            this.tokenTypeWrapper.active = ok;
        }

        if (this.exchangeButton) {
            this.exchangeButton.interactable = ok;
        }

        // 把错误信息写到 token-symbol / chain-network 下方的 label，作为提示；成功时不写，等 onTokenTypeChanged 重新填充
        const tipsMapTarget = this.symbolValue || this.chainNameValue || this.rateValue;
        if (tipsMapTarget && !ok) {
            tipsMapTarget.string = errorMsg || '';
        }
        if (this.maxValue && !ok) this.maxValue.string = '-';
        if (this.minValue && !ok) this.minValue.string = '-';
        if (this.rateValue && !ok) this.rateValue.string = '-';
        if (this.chainIdValue && !ok) this.chainIdValue.string = '-';
        if (this.chainNameValue && !ok) this.chainNameValue.string = errorMsg || '';
        if (this.symbolValue && !ok) this.symbolValue.string = '---';

        if (errorMsg) {
            console.error('[ExchangeRoomCard] 代币配置加载失败:', errorMsg);
        } else {
            console.info('[ExchangeRoomCard] 代币配置加载成功');
        }
    }

    /**
     * 自动重试：MsgBus未就绪 / 超时时触发，间隔 2s 重试，超过上限后停止并提示用户手动重进
     */
    private scheduleRetryOrStop() {
        if (this._tokenCfgRetryLeft > 0) {
            this._tokenCfgRetryLeft--;
            const left = this._tokenCfgRetryLeft;
            console.info('[ExchangeRoomCard] 2s 后自动重试获取代币配置，剩余重试次数：', left + 1);
            this.scheduleOnce(() => {
                this.requestTokenConfigs();
            }, 2);
        } else {
            console.error('[ExchangeRoomCard] 自动重试耗尽，请重新进入兑换页或检查服务器/网络');
            this.showTokenConfigsError('加载失败，请重新进入兑换页重试');
        }
    }

    private applyTokenConfigs(configs: TokenConfig[]) {
        this.tokenConfigs = configs;
        this.unscheduleAllCallbacks();

        // 先尝试加载预制体，加载完成后再渲染 Toggle（避免 Sprite _assembler null）
        if (this.tokenTogglePrefab) {
            this.buildTokenToggles(configs);
        } else {
            this.ensureTogglePrefabLoaded(() => this.buildTokenToggles(configs));
        }
    }

    /**
     * 确保 tokenTypeToggle 预制体已加载（优先从 room AssetBundle 加载，否则从已有模板兜底）
     * 解决手动创建 Toggle 节点导致 Sprite _assembler null 以及 addToggleGroup is not a function 问题
     */
    private ensureTogglePrefabLoaded(onLoaded: () => void): void {
        if (this._loadingTogglePrefab) return;
        this._loadingTogglePrefab = true;

        const done = (prefab: cc.Prefab | null) => {
            this._loadingTogglePrefab = false;
            if (prefab) {
                this.tokenTogglePrefab = prefab;
                console.info('[ExchangeRoomCard] 已加载代币 Toggle 预制体');
            } else {
                console.warn('[ExchangeRoomCard] 未找到代币 Toggle 预制体，将尝试使用容器内模板或兜底逻辑');
            }
            onLoaded && onLoaded();
        };

        const BUNDLE_NAME = "room";
        // room bundle 内预制体相对路径（对应 assets/room/res/0/prefabs/tokenTypeToggle.prefab）
        const prefabPathInBundle = "res/0/prefabs/tokenTypeToggle";

        let bundle: cc.AssetManager.Bundle = null as any;
        try {
            bundle = cc.assetManager.getBundle(BUNDLE_NAME) as cc.AssetManager.Bundle;
        } catch (e) { /* 忽略 */ }

        // 缓存命中
        if (bundle) {
            const cached = bundle.get(prefabPathInBundle) as cc.Prefab;
            if (cached) {
                done(cached);
                return;
            }
            // bundle 存在但缓存中没有 → 直接从 bundle 加载
            bundle.load(prefabPathInBundle, cc.Prefab, (err: any, asset: cc.Prefab) => {
                if (!err && asset) {
                    done(asset);
                } else {
                    cc.warn('[ExchangeRoomCard] 从 room bundle 加载预制体失败:', prefabPathInBundle, err?.message || '');
                    done(null);
                }
            });
            return;
        }

        // bundle 未加载 → 先 loadBundle 再 load 预制体
        console.info('[ExchangeRoomCard] 先加载 room AssetBundle，再加载代币 Toggle 预制体');
        cc.assetManager.loadBundle(BUNDLE_NAME, (errBundle: any, loadedBundle: cc.AssetManager.Bundle) => {
            if (errBundle || !loadedBundle) {
                cc.warn('[ExchangeRoomCard] 加载 room AssetBundle 失败:', errBundle?.message || '');
                done(null);
                return;
            }
            loadedBundle.load(prefabPathInBundle, cc.Prefab, (err: any, asset: cc.Prefab) => {
                if (!err && asset) {
                    done(asset);
                } else {
                    cc.warn('[ExchangeRoomCard] 从新加载的 room bundle 中加载预制体失败:', prefabPathInBundle, err?.message || '');
                    done(null);
                }
            });
        });
    }

    private buildTokenToggles(configs: TokenConfig[]) {
        if (!this.tokenTypeWrapper) {
            console.error('[ExchangeRoomCard] tokenTypeWrapper 容器节点未绑定');
            return;
        }

        if (configs.length === 0) {
            cc.warn('[ExchangeRoomCard] 代币配置为空');
            this.tokenTypeWrapper.active = false;
            return;
        }

        this.tokenTypeWrapper.active = true;

        const container = this.tokenTypeWrapper;

        // 【关键修复 1】确保容器有 cc.ToggleContainer 组件，缺失则自动补（防 addToggleGroup is not a function 错误的前置条件）
        let toggleGroup = container.getComponent(cc.ToggleContainer) as cc.ToggleContainer;
        if (!toggleGroup) {
            console.warn('[ExchangeRoomCard] token-type-ToggleContainer 缺少 ToggleContainer 组件，自动补全');
            toggleGroup = container.addComponent(cc.ToggleContainer) as cc.ToggleContainer;
        }

        // 保留容器内的第一个节点作为"模板源"（如果预制体加载失败时兜底用）
        const templateFromContainer = container.children.length > 0 ? container.children[0] : null;
        container.removeAllChildren();

        const toggleNodes: cc.Node[] = [];
        const toggleWidths: number[] = []; // 每个 Toggle 的实际宽度（含 Radio + Label + 两侧 padding）
        const self = this;
        // 单个 Toggle 前后 padding（保证相邻两个不会贴紧）
        const ITEM_PADDING = 60;
        // 两个 Toggle 之间额外的空隙（用 toggleSpacing 的剩余部分）
        const ITEM_GAP = Math.max(80, this.toggleSpacing - 200);

        // 第 1 步：先实例化所有 Toggle 并写入 symbol，拿到每个节点的实际尺寸
        configs.forEach((config, index) => {
            let toggleNode: cc.Node;

            if (this.tokenTogglePrefab) {
                toggleNode = cc.instantiate(this.tokenTogglePrefab);
                console.info('[ExchangeRoomCard] 使用预制体实例化 Toggle:', config.symbol);
            } else if (templateFromContainer) {
                toggleNode = cc.instantiate(templateFromContainer);
                console.info('[ExchangeRoomCard] 使用容器内模板实例化 Toggle:', config.symbol);
            } else {
                console.error('[ExchangeRoomCard] 既没有预制体也没有容器模板，无法渲染 Toggle:', config.symbol);
                return;
            }

            toggleNode.name = 'tokenTypeToggle_' + index;
            toggleNode.setParent(container);
            toggleNodes.push(toggleNode);

            // 更新 Label：预制体里是 Background/checkmark/Label，Label 子节点查找
            const labelNode = toggleNode.getChildByName('Label');
            if (labelNode) {
                const label = labelNode.getComponent(cc.Label);
                if (label) {
                    label.string = config.symbol;
                    // 触发 Label 重新计算实际渲染宽度
                    label['_forceUpdateRenderData'] && label['_forceUpdateRenderData']();
                }
            }

            // 计算这个 Toggle 需要占用的实际宽度：max(节点 width, Radio(44) + Label 实际 width) + 左右 padding
            let labelWidth = 0;
            if (labelNode) {
                const labelUiTrans = labelNode.getComponent(cc.Label);
                // label.node.width / label.node._contentSize.width 取实际尺寸
                labelWidth = Math.max(
                    labelNode.width || 0,
                    (labelNode as any)._contentSize?.width || 0,
                    // 用 symbol 字符数 × fontSize × 0.6 兜底估算（防 _contentSize 还没刷新）
                    (labelUiTrans?.fontSize || 40) * (config.symbol?.length || 4) * 0.6
                );
            }
            const radioWidth = 44; // Background / checkmark 常规尺寸（预制体内）
            const contentWidth = radioWidth + labelWidth + 40; // +40 是 Label 和 Radio 之间留白
            const nodeWidth = Math.max(toggleNode.width || 0, contentWidth);
            const finalWidth = nodeWidth + ITEM_PADDING; // 两侧 padding
            toggleWidths.push(finalWidth);

            // 同步更新 Toggle 节点的实际 contentSize，保证 Toggle 的 hitBox 覆盖到文字
            const curHeight = toggleNode.height || 44;
            toggleNode.setContentSize(finalWidth - ITEM_PADDING / 2, curHeight);

            const toggle = toggleNode.getComponent(cc.Toggle) as cc.Toggle;
            if (toggle) {
                toggle.isChecked = false;
                try {
                    toggle.toggleGroup = toggleGroup;
                } catch (e: any) {
                    console.warn('[ExchangeRoomCard] 设置 toggleGroup 异常，尝试手动加入 allowSwitchOff:', e?.message || e);
                    if (toggleGroup && (toggleGroup as any).toggleItems && !(toggleGroup as any).toggleItems.contains(toggle)) {
                        (toggleGroup as any).toggleItems.push(toggle);
                    }
                }
            }

            // 绑定 toggle 事件（用 off 先解绑避免重复绑定）
            toggleNode.off('toggle');
            toggleNode.on('toggle', function (event: any) {
                const t = (event.target as cc.Node).getComponent(cc.Toggle) as cc.Toggle;
                if (t && t.isChecked) {
                    self.onTokenTypeChanged(configs[index]);
                }
            });
        });

        // 第 2 步：根据每个 Toggle 的实际宽度 + 间隙，计算总宽度和每个节点的 x 位置
        let totalWidth = 0;
        toggleWidths.forEach(w => totalWidth += w);
        // 加上相邻两个之间的 ITEM_GAP
        totalWidth += (toggleWidths.length - 1) * ITEM_GAP;
        container.setContentSize(totalWidth, container.height);

        let cursorX = -totalWidth / 2; // 从最左边开始
        toggleNodes.forEach((node, index) => {
            const w = toggleWidths[index];
            // 节点的中心 x = cursorX + 1/2 width
            const cx = cursorX + w / 2;
            node.setPosition(cx, 0, 0);
            cursorX += w + ITEM_GAP;
        });

        console.info('[ExchangeRoomCard] 渲染代币 Toggle 完成, 数量 =', toggleNodes.length, '总宽 =', totalWidth, '各宽 =', toggleWidths);

        // 【关键修复 3】先调用 onTokenTypeChanged 初始化 UI，再设置 isChecked=true
        // 避免 Cocos toggle 事件和手动调用导致 onTokenTypeChanged 重复执行两次
        if (configs.length > 0) {
            this.onTokenTypeChanged(configs[0]);
        }

        const firstToggle = toggleNodes[0]?.getComponent(cc.Toggle) as cc.Toggle;
        if (firstToggle) {
            firstToggle.isChecked = true;
        }
    }

    /**
     * 输入过程中的实时校验（text-changed）
     *  - 只过滤掉非数字字符，不强制纠正到 min/max
     *  - 允许用户输入像 "1" 然后继续敲 "00" 变成 100
     */
    private onCardInputChanged() {
        if (!this.inputRoomCards) return;

        const raw = this.inputRoomCards.string || '';
        const cleaned = raw.replace(/[^\d]/g, '');

        // 去除前导 0（但保留单个 "0"）
        let normalized = cleaned;
        if (cleaned.length > 1 && cleaned.charAt(0) === '0') {
            normalized = cleaned.replace(/^0+/, '') || '0';
        }

        if (normalized !== raw) {
            this.inputRoomCards.string = normalized;
        }
    }

    /**
     * 编辑结束后的最终校验（editing-did-ended：失焦/回车）
     *  - 空值 → 重置为最小值（保证输入框永远有一个有效默认值）
     *  - 小于 min → 修正为 min
     *  - 大于 max → 修正为 max
     *  - 在范围内 → 保留用户输入
     */
    private onCardInputEnded() {
        if (!this.inputRoomCards || !this.selectedTokenConfig) return;

        const raw = this.inputRoomCards.string || '';
        const cleaned = raw.replace(/[^\d]/g, '');

        const min = parseInt(this.selectedTokenConfig.minRoomCards || '0', 10) || 0;
        const max = parseInt(this.selectedTokenConfig.maxRoomCards || '0', 10) || 0;

        // 空 → 默认填最小值
        if (!cleaned) {
            this.inputRoomCards.string = min > 0 ? String(min) : '';
            return;
        }

        let value = parseInt(cleaned, 10);
        if (isNaN(value)) value = 0;

        if (max > 0 && value > max) {
            this.inputRoomCards.string = String(max);
            console.warn('[ExchangeRoomCard] 输入超过最大值 ' + max + '，已自动修正为 ' + max);
        } else if (value < min) {
            this.inputRoomCards.string = String(min);
            console.warn('[ExchangeRoomCard] 输入低于最小值 ' + min + '，已自动修正为 ' + min);
        } else {
            this.inputRoomCards.string = String(value);
        }
    }

    /**
     * 兼容旧调用点：某些地方仍用 validateCardInput() 名称
     */
    private validateCardInput() {
        this.onCardInputEnded();
    }

    private formatNumber(value: string): string {
        if (!value) {
            return '0';
        }
        const num = parseFloat(value);
        if (isNaN(num)) {
            return value;
        }
        if (Number.isInteger(num)) {
            return num.toString();
        }
        return num.toString();
    }

    private onTokenTypeChanged(config: TokenConfig) {
        this.selectedTokenConfig = config;

        if (this.symbolValue) {
            this.symbolValue.string = config.symbol;
        }

        if (this.rateValue) {
            this.rateValue.string = config.roomcardPerToken;
        }

        if (this.maxValue) {
            this.maxValue.string = this.formatNumber(config.maxRoomCards);
        }

        if (this.minValue) {
            this.minValue.string = this.formatNumber(config.minRoomCards);
        }

        if (this.chainNameValue) {
            this.chainNameValue.string = config.chainName;
        }

        if (this.chainIdValue) {
            this.chainIdValue.string = config.chainId;
        }

        if (this.inputRoomCards && this.inputRoomCards.string) {
            this.validateCardInput();
        }

        console.info('[ExchangeRoomCard] 选择代币:', config.symbol, '链:', config.chainName);
    }

    async onExchangeButtonClick() {
        // 防重复点击：点击后立即隐藏按钮，等提示框弹出后再恢复
        //this.setExchangeButtonVisible(false);

        await ensureEthersLoaded();

        if (!this.selectedTokenConfig) {
            this.showExchangeError('请先选择支付代币', '请在上方列表中选择一种代币后再兑换');
            return;
        }

        const buyCount = parseInt(this.inputRoomCards.string)|| this.roomCardValue || 0;
        if (!buyCount || buyCount <= 0) {
            this.showExchangeError('请输入有效的购买数量', '请输入您想购买的房卡数量');
            return;
        }

        const min = parseFloat(this.selectedTokenConfig.minRoomCards);
        const max = parseFloat(this.selectedTokenConfig.maxRoomCards);

        if (buyCount < min || buyCount > max) {
            this.showExchangeError(
                '购买数量超出允许范围',
                '请输入 ' + this.formatNumber(String(min)) + ' ~ ' + this.formatNumber(String(max)) + ' 之间的数量'
            );
            return;
        }

        const decimals = this.selectedTokenConfig.decimals;
        const roomcardPerToken = parseFloat(this.selectedTokenConfig.roomcardPerToken) || 1;
        const displayAmount = buyCount * roomcardPerToken;

        const tokenAmount = ethers.utils.parseUnits(
            displayAmount.toString(),
            decimals
        );

        try {
            const valid = await this.checkeTokenBalance(tokenAmount);
            if (!valid) {
                this.showExchangeError(
                    '代币余额不足',
                    '您的 ' + (this.selectedTokenConfig.symbol || '') + ' 余额不足以支付本次兑换，请充值后重试'
                );
                return;
            }
        } catch (e: any) {
            // checkeTokenBalance 内部 catch 抛出：查询 RPC 失败、合约不存在等
            const msg = e?.message || String(e) || '查询失败';
            if (msg.includes('[RPC查余额]')) {
                this.showExchangeError('查询余额失败', '无法从区块链节点读取钱包余额，请检查网络后重试。\n\n原始错误：' + msg);
            } else {
                this.showExchangeError('检查余额时出错', msg);
            }
            return;
        }

        this.callBuyRoomCardContract(buyCount);
    }

    private async callBuyRoomCardContract(buyCount: number) {
        console.info('代币配置', this.selectedTokenConfig);
        console.info('购买数量', buyCount);
        if (!this.selectedTokenConfig) {
            this.showExchangeError('未选择代币配置', '请关闭页面重新打开后再试');
            return;
        }

        if (!cc.sys.isBrowser) {
            this.showExchangeError('当前仅支持 Web 平台', '请在浏览器中打开游戏后再进行兑换');
            return;
        }

        if (!(window as any).ethereum) {
            this.showExchangeError('未检测到 MetaMask 钱包', '请先安装 MetaMask 钱包插件并连接钱包，再进行兑换');
            return;
        }

        const contractAddress = this.selectedTokenConfig.contractAddress;
        const tokenAddress = this.selectedTokenConfig.tokenAddress;
        const tokenDecimals = this.selectedTokenConfig.decimals || 18;
        const chainId = this.selectedTokenConfig.chainId;
        const tokenSymbol = this.selectedTokenConfig.symbol || '代币';

        this.showLoading();

        try {
            await ensureEthersLoaded();

            // 先创建 provider 获取钱包地址（切链前获取当前钱包）
            const provider = new ethers.providers.Web3Provider((window as any).ethereum);
            const signer = provider.getSigner();
            const walletAddress = await signer.getAddress();
            console.info('[ExchangeRoomCard] 钱包地址:', walletAddress);

            // 切换到正确的网络
            await this.switchToChain(chainId);

            // ✅ 【关键修复-对齐德州】切换链后必须重新创建 provider 和 signer
            // MetaMask 切换链后，原有的 provider 对象不会自动更新，
            // 必须重新创建 provider 才能在新链上正确调用合约
            const newProvider = new ethers.providers.Web3Provider((window as any).ethereum);
            const newSigner = newProvider.getSigner();
            const newWalletAddress = await newSigner.getAddress();
            console.info('[ExchangeRoomCard] 切换链后重建 provider，钱包地址:', newWalletAddress);

            // 计算代币数量（与德州 card.ts 一致）
            const roomCardPerToken = parseFloat(this.selectedTokenConfig.roomcardPerToken) || 1;
            const tokensPerRoomCard = roomCardPerToken > 0 ? roomCardPerToken : 1;
            const totalTokens = (buyCount * tokensPerRoomCard).toString();
            const tokenAmount = ethers.utils.parseUnits(totalTokens, tokenDecimals);

            const isNativeToken = this.isNativeToken(tokenAddress);
            const adjustedTokenAmount = ethers.BigNumber.from(tokenAmount.toString());

            if (!isNativeToken) {
                // ✅ ERC20 代币：步骤1 - 检查代币授权（使用调整后的数量）
                console.info('card', '🔷 [步骤 1/2] 检查代币授权...');
                const isApproved = await this.checkTokenAllowance(newSigner, newWalletAddress, tokenAddress, contractAddress, adjustedTokenAmount);

                if (!isApproved) {
                    // ✅ ERC20 代币：步骤2 - 发起代币授权（使用调整后的数量）
                    console.info('card', '🔷 [步骤 2/2] 当前授权不足，发起代币授权...');
                    await this.approveToken(newSigner, tokenAddress, contractAddress, adjustedTokenAmount);
                    console.info('card', '✅ 代币授权成功');
                } else {
                    console.info('card', '✅ 当前授权充足，跳过授权步骤');
                }
            } else {
                console.info('[ExchangeRoomCard] 原生代币无需授权');
            }

            // 交易前获取余额快照
            console.info('[ExchangeRoomCard] 获取交易前余额快照...');
            const balanceBefore = await this.getTokenBalance(newSigner, newWalletAddress, tokenAddress, isNativeToken);
            console.info('[ExchangeRoomCard] 交易前 ' + tokenSymbol + ' 余额: ' + ethers.utils.formatUnits(balanceBefore, tokenDecimals));

            console.info('[ExchangeRoomCard] 发起购买房卡交易...');
            const txHash = await this.executePurchaseWithBalanceCheck(newSigner, contractAddress, tokenAddress, isNativeToken ? tokenAmount : adjustedTokenAmount, isNativeToken, balanceBefore);

            console.info('[ExchangeRoomCard] 购买成功，交易哈希:', txHash);
            this.notifyPurchaseSuccess(buyCount, txHash);

        } catch (error: any) {
            const errCode = error?.code;
            const errMsg: string = error?.message || String(error) || '未知错误';
            console.error('[ExchangeRoomCard] 合约调用失败:', errMsg);

            // 根据错误码 + 前缀做用户可读的精准提示
            if (errMsg.includes('[RPC查授权]')) {
                this.showExchangeError(
                    '查询授权失败',
                    '无法从区块链节点读取 ERC20 代币授权额度，请检查网络或切换 RPC 节点后重试。\n\n原始错误：' + errMsg.replace('[RPC查授权] ', '')
                );
            } else if (errMsg.includes('[RPC查余额]')) {
                this.showExchangeError(
                    '查询余额失败',
                    '无法从区块链节点读取钱包余额，请检查网络后重试。\n\n原始错误：' + errMsg.replace('[RPC查余额] ', '')
                );
            } else if (errMsg.includes('授权交易失败')) {
                this.showExchangeError(
                    '代币授权失败',
                    '授权交易在链上被回滚（可能是矿工费不够或代币合约异常），请稍后重试。\n\n原始错误：' + errMsg
                );
            } else if (errMsg.includes('购买交易失败')) {
                this.showExchangeError(
                    '购买交易失败',
                    '房卡购买交易在链上被回滚（可能是矿工费不够、授权额度失效或房卡合约暂时不可用），请稍后重试。\n\n原始错误：' + errMsg
                );
            } else if (errCode === 4001) {
                this.showExchangeError('您取消了操作', '钱包签名或授权被用户拒绝，兑换已取消');
            } else if (errCode === -32002 || errMsg.includes('already pending for user')) {
                this.showExchangeError('钱包请求处理中', '请在 MetaMask 弹窗中确认或关闭之前的请求后重试');
            } else if (errMsg.includes('insufficient funds') || errMsg.includes('gas required exceeds allowance')) {
                this.showExchangeError(
                    '账户余额不足',
                    '您的钱包内代币或原生币（用于支付矿工费）不足，请充值后重试。\n\n原始错误：' + errMsg
                );
            } else if (errMsg.includes('call revert exception') || errMsg.includes('reverted')) {
                this.showExchangeError(
                    '合约调用失败',
                    '购买房卡的合约被回滚（可能房卡合约暂时不可用或代币授权不足），请稍后再试。\n\n原始错误：' + errMsg
                );
            } else {
                this.showExchangeError('兑换失败，请稍后重试', errMsg);
            }
        } finally {
            // LoadingManager.hide();
            this.hideLoading();
        }
    }

    private isNativeToken(tokenAddress: string): boolean {
        return tokenAddress.toLowerCase() === NATIVE_TOKEN_ADDRESS.toLowerCase();
    }

    private async checkTokenAllowance(signer: any, owner: string, tokenAddress: string, spender: string, amount: any): Promise<boolean> {
        try {
            const erc20ABI = ['function allowance(address owner, address spender) view returns (uint256)'];
            const tokenContract = new ethers.Contract(tokenAddress, erc20ABI, signer);

            const allowance = await tokenContract.allowance(owner, spender);
            console.info('[ExchangeRoomCard] 当前授权额度:', ethers.utils.formatUnits(allowance, 18));

            return allowance.gte(amount);
        } catch (error: any) {
            const raw = error?.message || String(error) || '未知错误';
            console.warn('[ExchangeRoomCard] 检查授权失败(RPC异常):', raw);
            // ⚠️ 注意：这里改为抛出异常而不是 return false，
            // 用于区分"RPC 查询失败"与"授权额度真的不足"；
            // 外层 catch 会识别 [RPC查授权] 前缀弹对应提示。
            throw new Error('[RPC查授权] 读取代币授权额度失败：' + raw);
        }
    }

    private async checkeTokenBalance(needAmount: any): Promise<boolean> {
        try {
            if (!this.selectedTokenConfig) {
                throw new Error('未选择代币');
            }

            await ensureEthersLoaded();

            const chainId = this.selectedTokenConfig.chainId;

            // 先创建 provider 获取钱包地址（切链前）
            const provider = new ethers.providers.Web3Provider((window as any).ethereum);
            const signer = provider.getSigner();
            const walletAddress = await signer.getAddress();

            // 切换到正确的网络
            // await this.switchToChain(chainId);

            // ✅ 【关键修复-对齐德州】切换链后必须重新创建 provider 和 signer
            // MetaMask 切换链后，原有的 provider 对象不会自动更新
            const newProvider = new ethers.providers.Web3Provider((window as any).ethereum);
            const newSigner = newProvider.getSigner();
            const newWalletAddress = await newSigner.getAddress();
            console.info('[ExchangeRoomCard] [查余额] 切换链后重建 provider，钱包地址:', newWalletAddress);

            const tokenAddress = this.selectedTokenConfig.tokenAddress;
            const decimals = this.selectedTokenConfig.decimals;

            let balance;

            if (this.isNativeToken(tokenAddress)) {
                balance = await newProvider.getBalance(newWalletAddress);
                console.info('[ExchangeRoomCard] [查余额] 钱包原生币余额:', ethers.utils.formatEther(balance));
            } else {
                const erc20ABI = ['function balanceOf(address owner) view returns (uint256)'];
                const tokenContract = new ethers.Contract(tokenAddress, erc20ABI, newProvider);
                balance = await tokenContract.balanceOf(newWalletAddress);
                console.info('[ExchangeRoomCard] [查余额] 钱包', this.selectedTokenConfig.symbol, '余额:', ethers.utils.formatUnits(balance, decimals));
            }

            if (balance.lt(needAmount)) {
                console.warn('[ExchangeRoomCard] [查余额] 余额不足，需要:', ethers.utils.formatUnits(needAmount, decimals), '当前:', ethers.utils.formatUnits(balance, decimals));
                return false;
            }

            console.info('[ExchangeRoomCard] [查余额] 余额充足 ✓');
            return true;

        } catch (error: any) {
            const raw = error?.message || String(error) || '未知错误';
            console.error('[ExchangeRoomCard] [查余额] 检查余额失败(RPC异常):', raw);
            // ⚠️ 改为抛出异常，避免调用方把"RPC挂了"当成"余额不足"静默忽略
            throw new Error('[RPC查余额] 读取钱包代币余额失败：' + raw);
        }
    }

    private async approveToken(signer: any, tokenAddress: string, spender: string, amount: any): Promise<void> {
        const erc20ABI = ['function approve(address spender, uint256 amount) returns (bool)'];
        const tokenContract = new ethers.Contract(tokenAddress, erc20ABI, signer);

        try {
            const tx = await tokenContract.approve(spender, amount);
            console.info('[ExchangeRoomCard] 授权交易已发送，哈希:', tx.hash);
            const receipt = await tx.wait();

            if (receipt.status === 1) {
                console.info('[ExchangeRoomCard] 授权交易已确认，区块号:', receipt.blockNumber);
            } else {
                throw new Error('授权交易失败');
            }
        } catch (error: any) {
            console.error('[ExchangeRoomCard] 代币授权失败:', error.message || error);
            throw error;
        }
    }

    private async executePurchase(signer: any, contractAddress: string, tokenAddress: string, tokenAmount: any, isNativeToken: boolean = false): Promise<string> {
        const contractABI = [
            'function purchaseRoomCards(address _token, uint256 _tokenAmount) payable'
        ];

        const contract = new ethers.Contract(contractAddress, contractABI, signer);

        const gasLimit = ethers.BigNumber.from('2000000');

        // 【诊断日志】打印交易详情
        const tokenSymbol = this.selectedTokenConfig?.symbol || '代币';
        const formattedAmount = ethers.utils.formatUnits(tokenAmount, this.selectedTokenConfig?.decimals || 18);
        console.info('[ExchangeRoomCard] ======== 交易详情 ========');
        console.info('[ExchangeRoomCard] 合约地址:', contractAddress);
        console.info('[ExchangeRoomCard] 代币地址:', tokenAddress);
        console.info('[ExchangeRoomCard] 代币类型:', isNativeToken ? '原生代币' : 'ERC20代币');
        console.info('[ExchangeRoomCard] 代币符号:', tokenSymbol);
        console.info('[ExchangeRoomCard] 代币数量:', formattedAmount);
        console.info('[ExchangeRoomCard] ============================');

        let txHash: string;

        if (isNativeToken) {
            // 原生代币：通过 msg.value 传递
            console.info('[ExchangeRoomCard] → 原生代币路径：发送 value =', formattedAmount);
            const tx = await contract.purchaseRoomCards(tokenAddress, tokenAmount, {
                value: tokenAmount,
                gasLimit: gasLimit
            });
            txHash = tx.hash;
            console.info('[ExchangeRoomCard] 原生代币交易已发送，哈希:', txHash);
        } else {
            // Step 2: 调用 purchaseRoomCards 完成购买
            console.info('[ExchangeRoomCard] [Step 2/2] 调用 purchaseRoomCards...');
            const purchaseTx = await contract.purchaseRoomCards(tokenAddress, tokenAmount, {
                gasLimit: gasLimit
            });

            console.info('[ExchangeRoomCard] 购买交易已发送，哈希:', purchaseTx.hash);
            const purchaseReceipt = await purchaseTx.wait();

            if (purchaseReceipt.status !== 1) {
                throw new Error('购买交易失败');
            }

            txHash = purchaseTx.hash;
        }

        console.info('[ExchangeRoomCard] 购买成功，交易哈希:', txHash);
        return txHash;
    }

    /**
     * 获取代币余额
     */
    private async getTokenBalance(signer: any, address: string, tokenAddress: string, isNativeToken: boolean): Promise<any> {
        const provider = signer.provider || signer;

        if (isNativeToken) {
            return await provider.getBalance(address);
        } else {
            const erc20ABI = ['function balanceOf(address owner) view returns (uint256)'];
            const tokenContract = new ethers.Contract(tokenAddress, erc20ABI, provider);
            return await tokenContract.balanceOf(address);
        }
    }

    /**
     * 带余额检查的交易执行：交易后对比余额是否确实减少
     */
    private async executePurchaseWithBalanceCheck(
        signer: any,
        contractAddress: string,
        tokenAddress: string,
        tokenAmount: any,
        isNativeToken: boolean,
        balanceBefore: any
    ): Promise<string> {
        // 先执行交易
        const txHash = await this.executePurchase(signer, contractAddress, tokenAddress, tokenAmount, isNativeToken);

        // 交易后对比余额
        try {
            const address = await signer.getAddress();
            const balanceAfter = await this.getTokenBalance(signer, address, tokenAddress, isNativeToken);
            const decimals = this.selectedTokenConfig?.decimals || 18;
            const tokenSymbol = this.selectedTokenConfig?.symbol || '代币';

            const balanceBeforeFormatted = ethers.utils.formatUnits(balanceBefore, decimals);
            const balanceAfterFormatted = ethers.utils.formatUnits(balanceAfter, decimals);
            const diff = balanceBefore.sub(balanceAfter);
            const diffFormatted = ethers.utils.formatUnits(diff, decimals);
            const expectedFormatted = ethers.utils.formatUnits(tokenAmount, decimals);

            console.info('[ExchangeRoomCard] ======== 余额对比 ========');
            console.info('[ExchangeRoomCard] 交易前余额:', balanceBeforeFormatted, tokenSymbol);
            console.info('[ExchangeRoomCard] 交易后余额:', balanceAfterFormatted, tokenSymbol);
            console.info('[ExchangeRoomCard] 余额变化:   ', diffFormatted, tokenSymbol);
            console.info('[ExchangeRoomCard] 预期扣除:   ', expectedFormatted, tokenSymbol);

            if (isNativeToken) {
                // 原生代币：余额应该减少（包含gas费）
                // 允许误差在 0 ~ tokenAmount+0.01 范围内（考虑gas费）
                const diffNum = parseFloat(diffFormatted);
                const expectedNum = parseFloat(expectedFormatted);
                if (diffNum >= 0 && diffNum <= expectedNum * 1.1) {
                    console.info('[ExchangeRoomCard] ✅ 原生代币扣除验证通过');
                } else {
                    console.warn('[ExchangeRoomCard] ⚠️ 原生代币余额变化异常，请检查');
                }
            } else {
                // ERC20代币：余额应该减少约 tokenAmount
                const diffNum = parseFloat(diffFormatted);
                const expectedNum = parseFloat(expectedFormatted);

                if (diffNum > 0 && Math.abs(diffNum - expectedNum) <= expectedNum * 0.01) {
                    console.info('[ExchangeRoomCard] ✅ ERC20代币扣除验证通过');
                } else if (diffNum === 0) {
                    console.error('[ExchangeRoomCard] ❌ ERC20代币余额完全没有变化！');
                    console.error('[ExchangeRoomCard] ❌ 根因：房卡合约的 purchaseRoomCards 函数没有实现 transferFrom');
                    console.error('[ExchangeRoomCard] ❌ 解决方案：需要在合约中添加 ERC20 代币转移逻辑:');
                    console.error('[ExchangeRoomCard] ❌   IERC20(_token).transferFrom(msg.sender, address(this), _tokenAmount);');
                } else if (diffNum < expectedNum) {
                    console.warn('[ExchangeRoomCard] ⚠️ ERC20代币扣除金额不足！');
                    console.warn('[ExchangeRoomCard] ⚠️ 可能原因：1) 合约未正确实现 transferFrom  2) 代币合约有特殊机制');
                } else {
                    console.warn('[ExchangeRoomCard] ⚠️ ERC20代币余额变化异常，预期扣除 ' + expectedNum + '，实际变化 ' + diffNum);
                }
            }
            console.info('[ExchangeRoomCard] ================================');

        } catch (e) {
            console.warn('[ExchangeRoomCard] 余额对比失败:', e?.message || e);
        }

        return txHash;
    }

    /**
      * 切换到指定链（如果当前已经在目标链，则不处理）
     */
    private async switchToChain(chainId: string): Promise<void> {
        const ethereum = (window as any).ethereum;

        if (!ethereum) {
            throw new Error('MetaMask 未安装');
        }

        const targetChainId = Number(chainId);
        const targetHexChainId = `0x${targetChainId.toString(16)}`;

        try {
            // 1. 获取当前链 ID
            const currentHexChainId = await ethereum.request({
                method: 'eth_chainId',
            });

            console.log(
                '[ExchangeRoomCard] 当前链:',
                currentHexChainId,
                '目标链:',
                targetHexChainId
            );

            // 2. 当前已经是目标链，直接返回
            if (currentHexChainId.toLowerCase() === targetHexChainId.toLowerCase()) {
                console.log('[ExchangeRoomCard] 已在目标链，无需切换');
                return;
            }

            // 3. 切换链
            await ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: targetHexChainId }],
            });

            console.log('[ExchangeRoomCard] 成功切换到链:', chainId);
        } catch (error: any) {
            // 4. 钱包没有该链，添加链
            if (error.code === 4902) {
                console.warn('[ExchangeRoomCard] 链不存在，开始添加');
                const supportChain = GlobalDef._supportChain

                await ethereum.request({
                    method: 'wallet_addEthereumChain',
                    params: [
                        {
                            chainId: targetHexChainId,
                            chainName: this.selectedTokenConfig?.chainName || 'Unknown',
                            nativeCurrency: {
                                name:
                                    this.selectedTokenConfig?.chainSymbol ||
                                    this.selectedTokenConfig?.chainName ||
                                    supportChain.chainName || 'ETH',
                                symbol: this.selectedTokenConfig?.chainSymbol || supportChain.chainSymbol || 'ETH',
                                decimals: 18,
                            },
                            rpcUrls: supportChain.rpcUrls,
                            blockExplorerUrls: supportChain.blockExplorerUrls,
                        },
                    ],
                });

                console.log('[ExchangeRoomCard] 添加链成功');
            } else {
                console.error('[ExchangeRoomCard] 切链失败:', error);
                throw error;
            }
        }
    }

    notifyPurchaseSuccess(buyCount: number, txHash: string) {
        console.info('[ExchangeRoomCard] 兑换成功！房卡数量:', buyCount, '交易哈希:', txHash);

        // 提示框已弹出，恢复按钮显示
        this.setExchangeButtonVisible(true);

        if (this.inputRoomCards) {
            this.inputRoomCards.string = '';
        }

        // 用 AlertDialog 预制体弹出明确提示（HallScene/UserLoginScene 启动时已通过 AlertDialogFactory.initByNode 挂载到全局）
        try {
            const dlg = AlertDialogFactory.getCreatedDialog();
            if (dlg) {
                const symbol = this.selectedTokenConfig?.symbol || '';
                const shortHash = txHash && txHash.length >= 18
                    ? (txHash.substring(0, 10) + '...' + txHash.substring(txHash.length - 8))
                    : (txHash || '-');
                const lines: string[] = [];
                lines.push('恭喜您，房卡兑换成功！');
                if (symbol) lines.push('购买数量：' + buyCount + ' 张   支付代币：' + symbol);
                lines.push('交易哈希：' + shortHash);

                dlg.putContentWordz(lines.join('\n')).renewDisplay();
                dlg.onOK = () => {
                    // 点确定什么都不做（保留当前页），用户可手动点记录按钮查看
                };
            } else {
                cc.warn('[ExchangeRoomCard] AlertDialog 未初始化，无法弹成功提示');
            }
        } catch (e: any) {
            console.error('[ExchangeRoomCard] 弹出兑换成功提示失败:', e?.message || e);
        }
    }

    /**
     * 统一弹出错误提示（供兑换流程中所有失败场景调用）
     */
    private showExchangeError(title: string, detail?: string): void {
        console.error('[ExchangeRoomCard] 兑换失败 -', title, detail || '');

        // 提示框已弹出，恢复按钮显示
        this.setExchangeButtonVisible(true);

        try {
            const dlg = AlertDialogFactory.getCreatedDialog();
            if (dlg) {
                const msg = detail
                    ? (title + '\n\n' + detail)
                    : title;
                dlg.putContentWordz(msg).renewDisplay();
                dlg.onOK = () => { /* 点确定关闭即可 */ };
            }
        } catch (e) {
            // 兜底：至少保证日志输出
            console.warn('[ExchangeRoomCard] 无法弹 AlertDialog，错误原因已记录到日志');
        }
    }

    /**
     * 控制 confirm-btn（兑换按钮）的显示/隐藏，防止交易过程中重复点击
     */
    private setExchangeButtonVisible(visible: boolean): void {
        if (!this.exchangeButton || !this.exchangeButton.node) {
            return;
        }
        this.exchangeButton.node.active = visible;
        this.exchangeButton.interactable = visible;
    }

    showLoading(){
        this.loadingNode.active = true;
    }

    hideLoading(){
        this.loadingNode.active = false;
    }
}
