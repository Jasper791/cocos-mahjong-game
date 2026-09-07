import GlobalDef from './GlobalDef'

export enum WalletProviderType {
    NONE = 'none',
    TOKENPOCKET = 'tokenpocket',
    TRUST_WALLET = 'trust_wallet',
    COINBASE = 'coinbase',
    BINANCE = 'binance',
    OKX = 'okx',
    METAMASK = 'metamask',
    MATH_WALLET = 'math_wallet',
    BITGET = 'bitget',
    APP_INJECTED = 'app_injected',
    UNKNOWN = 'unknown'
}

const supportChain = GlobalDef._supportChain;
export class Web3WalletManager {
    private static _instance: Web3WalletManager = null;
    private _isConnected: boolean = false;
    private _walletAddress: string = '';
    private _currentNonce: string = '';
    private _currentChallenge: string = '';
    private _providerType: WalletProviderType = WalletProviderType.NONE;
    private _bAccountsListenerSetup: boolean = false;

    public static getInstance(): Web3WalletManager {
        if (Web3WalletManager._instance === null) {
            Web3WalletManager._instance = new Web3WalletManager();
        }
        return Web3WalletManager._instance;
    }

    constructor() {
        this._loadWalletFromStorage();
        this._setupAccountsChangedListener();
    }

    /**
     * 监听钱包账号切换事件
     * 当用户在钱包扩展中切换账号时，清除缓存的地址，确保下次 connectWallet() 重新获取
     */
    private _setupAccountsChangedListener(): void {
        if (this._bAccountsListenerSetup) {
            return;
        }
        this._bAccountsListenerSetup = true;

        try {
            if (typeof window === 'undefined') {
                return;
            }
            const ethereum = (window as any).ethereum;
            if (!ethereum || typeof ethereum.on !== 'function') {
                return;
            }

            ethereum.on('accountsChanged', (accounts: string[]) => {
                cc.log('[Web3WalletManager] accountsChanged 事件触发, 新账号列表:', accounts);
                if (!accounts || accounts.length === 0) {
                    // 用户断开了所有账号
                    cc.log('[Web3WalletManager] 用户已断开钱包连接, 清除缓存');
                    this._isConnected = false;
                    this._walletAddress = '';
                    this._removeWalletFromStorage();
                    return;
                }

                const newAddr = accounts[0];
                if (newAddr && newAddr !== this._walletAddress) {
                    cc.log(`[Web3WalletManager] 钱包账号已切换: ${this._walletAddress} -> ${newAddr}, 清除连接缓存`);
                    this._isConnected = false;
                    this._walletAddress = '';
                    this._removeWalletFromStorage();
                }
            });
        } catch (e) {
            cc.log('[Web3WalletManager] 注册 accountsChanged 监听失败:', e);
        }
    }

    /**
     * 检测是否为性能较差的设备
     * 检测指标：低内存、低CPU核心数、低端移动设备
     */
    private _detectSlowDevice(): boolean {
        try {
            let nSlowScore = 0;
            const nav = (typeof navigator !== 'undefined') ? navigator : null;

            // 1. 检测设备内存 (Chrome/Edge 支持)
            if (nav && (nav as any).deviceMemory) {
                const memGB = (nav as any).deviceMemory;
                //cc.log(`Web3WalletManager: 设备内存 = ${memGB}GB`);
                if (memGB <= 2) nSlowScore += 2;
                else if (memGB <= 4) nSlowScore += 1;
            }

            // 2. 检测 CPU 核心数
            if (nav && nav.hardwareConcurrency) {
                const cores = nav.hardwareConcurrency;
                //cc.log(`Web3WalletManager: CPU核心数 = ${cores}`);
                if (cores <= 4) nSlowScore += 2;
                else if (cores <= 6) nSlowScore += 1;
            }

            // 3. 检测平台 (低端移动设备)
            if (nav && nav.userAgent) {
                const ua = nav.userAgent.toLowerCase();
                // Android 设备普遍性能较差 (相对于iPhone)
                if (ua.includes('android')) {
                    nSlowScore += 1;
                }
            }

            // 4. 检测 WebView 环境 (通常比浏览器慢)
            if (this._isWebViewEnv()) {
                //cc.log('Web3WalletManager: 检测到 WebView 环境');
                nSlowScore += 1;
            }

            //cc.log(`Web3WalletManager: 设备性能得分 = ${nSlowScore} (>=3 视为性能较差)`);
            return nSlowScore >= 3;
        } catch (e) {
            cc.warn('Web3WalletManager: 设备性能检测失败, 默认视为普通设备');
            return false;
        }
    }

    /**
     * 检测是否为 WebView 环境
     */
    private _isWebViewEnv(): boolean {
        try {
            if (typeof navigator === 'undefined') return false;
            const ua = navigator.userAgent.toLowerCase();
            // 常见 WebView 特征
            const webviewRules = [
                /wv\)/,
                /webview/,
                /version\/[\d.]+ mobile.*safari/,
                /android.*applewebkit(?!.*version\/[\d.]+ mobile.*safari)/
            ];
            for (const rule of webviewRules) {
                if (rule.test(ua)) return true;
            }
            // App 注入钱包直接视为 WebView/App 环境
            if (this._hasAppWallet()) return true;
            return false;
        } catch (e) {
            return false;
        }
    }

    public getProviderType(): WalletProviderType {
        return this._providerType;
    }

    private _loadWalletFromStorage(): void {
        const STORAGE_KEY = 'mahjong_wallet_address';
        try {
            if (typeof localStorage !== 'undefined') {
                const savedAddress = localStorage.getItem(STORAGE_KEY);
                if (savedAddress && savedAddress.startsWith('0x')) {
                    this._walletAddress = savedAddress;
                    this._isConnected = false;
                    //cc.log('Web3WalletManager: 从存储加载钱包地址(未连接):', savedAddress);
                }
            }
        } catch (e) {
            cc.log('Web3WalletManager: 读取钱包地址失败:', e);
        }
    }

    private _saveWalletToStorage(address: string): void {
        const STORAGE_KEY = 'mahjong_wallet_address';
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(STORAGE_KEY, address);
                //cc.log('Web3WalletManager: 钱包地址已保存:', address);
            }
        } catch (e) {
            cc.log('Web3WalletManager: 保存钱包地址失败:', e);
        }
    }

    private _removeWalletFromStorage(): void {
        const STORAGE_KEY = 'mahjong_wallet_address';
        try {
            if (typeof localStorage !== 'undefined') {
                localStorage.removeItem(STORAGE_KEY);
            }
        } catch (e) {
            cc.log('Web3WalletManager: 清除钱包地址失败:', e);
        }
    }

    private _hasAppWallet(): boolean {
        return typeof window !== 'undefined' && typeof (window as any).richmanWallet !== 'undefined';
    }

    private _stringToHex(str: string): string {
        let hex = '';
        for (let i = 0; i < str.length; i++) {
            hex += str.charCodeAt(i).toString(16).padStart(2, '0');
        }
        return '0x' + hex;
    }

    private _getAppWallet(): any {
        return (window as any).richmanWallet;
    }

    /**
     * 获取当前可用于发起 RPC 请求(request方法)的钱包 provider
     * 优先使用 App 注入钱包，其次使用标准 window.ethereum
     * 供 getChainId / 切链 / 加链 等逻辑统一调用
     */
    private _getActiveProvider(): any {
        if (typeof window === 'undefined') {
            return null;
        }
        if (this._hasAppWallet()) {
            const appWallet = this._getAppWallet();
            if (appWallet && typeof appWallet.request === 'function') {
                return appWallet;
            }
        }
        const ethereum = (window as any).ethereum;
        if (ethereum && typeof ethereum.request === 'function') {
            return ethereum;
        }
        return null;
    }

    public detectProvider(): WalletProviderType {
        if (typeof window === 'undefined') {
            return WalletProviderType.NONE;
        }

        if (this._hasAppWallet()) {
            return WalletProviderType.APP_INJECTED;
        }

        if (typeof (window as any).ethereum !== 'undefined') {
            const ethereum = (window as any).ethereum;
            
            if (ethereum.isCoinbaseWallet || (window as any).isCoinbaseBrowser) {
                //cc.log('Web3WalletManager: detectProvider - 检测到 Coinbase Wallet');
                return WalletProviderType.COINBASE;
            }
            
            if (ethereum.isBinance || typeof (window as any).BinanceChain !== 'undefined') {
                //cc.log('Web3WalletManager: detectProvider - 检测到 Binance Wallet');
                return WalletProviderType.BINANCE;
            }
            
            if (typeof (window as any).okxwallet !== 'undefined' || ethereum.isOkxWallet) {
                //cc.log('Web3WalletManager: detectProvider - 检测到 OKX Wallet');
                return WalletProviderType.OKX;
            }
            
            if (ethereum.isTokenPocket) {
                //cc.log('Web3WalletManager: detectProvider - 检测到 TokenPocket');
                return WalletProviderType.TOKENPOCKET;
            }
            
            if (ethereum.isMathWallet) {
                //cc.log('Web3WalletManager: detectProvider - 检测到 MathWallet');
                return WalletProviderType.MATH_WALLET;
            }
            
            if (ethereum.isBitKeep) {
                //cc.log('Web3WalletManager: detectProvider - 检测到 Bitget/BitKeep Wallet');
                return WalletProviderType.BITGET;
            }
            
            if (ethereum.isTrustWallet || ethereum.isTrust) {
                //cc.log('Web3WalletManager: detectProvider - 检测到 Trust Wallet');
                return WalletProviderType.TRUST_WALLET;
            }
            
            if (ethereum.isMetaMask) {
                //cc.log('Web3WalletManager: detectProvider - 检测到 MetaMask');
                return WalletProviderType.METAMASK;
            }
            return WalletProviderType.APP_INJECTED;
        }

        if (typeof (window as any).web3 !== 'undefined') {
            //cc.log('Web3WalletManager: detectProvider - 检测到 window.web3 (旧版提供者)');
            return WalletProviderType.APP_INJECTED;
        }

        return WalletProviderType.NONE;
    }

    public isWalletAvailable(): boolean {
        return this.detectProvider() !== WalletProviderType.NONE;
    }

    /**
     * 获取当前活动账号 (不弹出授权窗口)
     * 使用 eth_accounts 而非 eth_requestAccounts，不会触发用户授权弹窗
     * @returns 当前活动账号地址，如果没有授权则返回空字符串
     */
    private async _getCurrentAccount(): Promise<string> {
        try {
            if (typeof window === 'undefined') {
                return '';
            }

            // 优先使用 App 钱包
            if (this._hasAppWallet()) {
                const appWallet = this._getAppWallet();
                if (typeof appWallet.request === 'function') {
                    const accounts = await appWallet.request({ method: 'eth_accounts' });
                    if (accounts && accounts.length > 0) {
                        return accounts[0];
                    }
                }
                return '';
            }

            const ethereum = (window as any).ethereum;
            if (!ethereum || typeof ethereum.request !== 'function') {
                return '';
            }

            const accounts = await ethereum.request({ method: 'eth_accounts' });
            if (accounts && accounts.length > 0) {
                return accounts[0];
            }
        } catch (e) {
            cc.log('[Web3WalletManager] _getCurrentAccount 失败:', e.message || e);
        }
        return '';
    }

    public async connectWallet(): Promise<string> {
        // 【关键修复】不再使用缓存的地址，每次都重新获取当前账号
        // 原因：用户可能在钱包扩展中切换了账号，缓存地址会过期
        // accountsChanged 事件监听已在构造函数中注册，但为保险起见仍重新获取
        if (this._isConnected && this._walletAddress) {
            // 验证缓存地址是否仍为当前活动账号
            const currentAddr = await this._getCurrentAccount();
            if (currentAddr && currentAddr.toLowerCase() === this._walletAddress.toLowerCase()) {
                return this._walletAddress;
            }
            // 地址不匹配，说明用户切换了账号，清除缓存继续重新连接
            cc.log(`[Web3WalletManager] 缓存地址 ${this._walletAddress} 与当前账号 ${currentAddr} 不一致, 重新连接`);
            this._isConnected = false;
            this._walletAddress = '';
        }

        const providerType = this.detectProvider();
        //cc.log('Web3WalletManager: === 开始连接钱包 ===');
        //cc.log('Web3WalletManager: 检测到钱包提供者类型:', providerType);

        const mobileWalletTypes = [
            WalletProviderType.TRUST_WALLET,
            WalletProviderType.COINBASE,
            WalletProviderType.BINANCE,
            WalletProviderType.OKX,
            WalletProviderType.TOKENPOCKET,
            WalletProviderType.MATH_WALLET,
            WalletProviderType.BITGET
        ];
        
        if (mobileWalletTypes.includes(providerType)) {
            //cc.log('Web3WalletManager: 检测到移动端钱包, 添加初始延迟等待适配器初始化...');
            // 性能差的机器需要更长时间等待
            const nInitDelay = this._detectSlowDevice() ? 1500 : 500;
            await new Promise(resolve => setTimeout(resolve, nInitDelay));
        }

        try {
            let address: string;

            if (providerType === WalletProviderType.APP_INJECTED && this._hasAppWallet()) {
                const appWallet = this._getAppWallet();
                //cc.log('Web3WalletManager: 使用 App 注入的钱包 SDK');
                
                if (typeof appWallet.connect === 'function') {
                    //cc.log('Web3WalletManager: 调用: appWallet.connect()');
                    address = await appWallet.connect();
                } else if (typeof appWallet.request === 'function') {
                    //cc.log('Web3WalletManager: 调用: appWallet.request({method: eth_requestAccounts})');
                    const accounts = await appWallet.request({ method: 'eth_requestAccounts' });
                    address = accounts && accounts.length > 0 ? accounts[0] : '';
                } else {
                    throw new Error('App wallet API not supported');
                }
            } else if (providerType === WalletProviderType.METAMASK || 
                       providerType === WalletProviderType.TRUST_WALLET ||
                       providerType === WalletProviderType.COINBASE ||
                       providerType === WalletProviderType.BINANCE ||
                       providerType === WalletProviderType.OKX ||
                       providerType === WalletProviderType.TOKENPOCKET ||
                       providerType === WalletProviderType.MATH_WALLET ||
                       providerType === WalletProviderType.BITGET ||
                       typeof (window as any).ethereum !== 'undefined') {
                const ethereum = (window as any).ethereum;
                cc.log('Web3WalletManager: 使用标准 Ethereum API (window.ethereum)');
                
                // 性能差的设备使用更宽松的重试参数
                const bSlowDevice = this._detectSlowDevice();
                const maxRetries = bSlowDevice ? 5 : 3;
                const baseDelay = bSlowDevice ? 2000 : 1000;
                //cc.log(`Web3WalletManager: 钱包连接重试配置 maxRetries=${maxRetries}, baseDelay=${baseDelay}ms`);
                
                const accounts = await this._retryWithBackoff(async () => {
                    //cc.log('Web3WalletManager: 尝试调用 eth_requestAccounts...');
                    const result = await ethereum.request({ method: 'eth_requestAccounts' });
                    if (!result || result.length === 0) {
                        throw new Error('未获取到账户列表');
                    }
                    return result;
                }, maxRetries, baseDelay);
                
                address = accounts && accounts.length > 0 ? accounts[0] : '';
            } else {
                throw new Error('未检测到可用的钱包提供者');
            }

            if (!address || !address.startsWith('0x')) {
                const error = new Error('未获取到有效的钱包地址');
                //cc.log('Web3WalletManager: 未获取到有效的钱包地址:', address || 'null');
                throw error;
            }

            this._providerType = providerType;
            this._setConnected(address);
            //cc.log('Web3WalletManager: 钱包连接成功!');
            cc.log('Web3WalletManager: 钱包连接成功 钱包地址:', address);
            //cc.log('Web3WalletManager: 提供者类型:', providerType);

            // 【登录链校验】连接成功后校验当前网络是否为支持的目标链
            // 不是则自动发起切换；钱包中若不存在该链，会在 _switchToChain 内部自动尝试添加
            try {
                const isOnSupportedChain = await this.ensureSupportedChain();
                if (!isOnSupportedChain) {
                    const chainError = new Error('当前钱包网络不受支持，且自动切换/添加网络失败，请手动切换到 ' + (supportChain as any).chainName + ' 后重试');
                    cc.warn('Web3WalletManager: 登录时链校验未通过:', chainError.message);
                    throw chainError;
                }
                cc.log('Web3WalletManager: 登录链校验通过，当前已在目标链:', this.getSupportChainId());
            } catch (chainCheckError: any) {
                cc.log('Web3WalletManager: 登录时链校验/自动切换失败:', chainCheckError.message || chainCheckError);
                // 链不匹配视为登录前置条件不满足，阻断本次登录，避免后续签名/合约调用在错误网络上执行
                throw chainCheckError;
            }

            return address;

        } catch (error: any) {
            cc.log('Web3WalletManager: 连接钱包失败:', error.message || error);
            cc.log('Web3WalletManager: 错误代码:', error.code || 'N/A');
            throw error;
        }
    }

    /**
     * 获取当前钱包连接的链 ID（十进制数字字符串）
     * 通过 ethereum.request({ method: 'eth_chainId' }) 获取
     * 钱包返回的格式可能不统一（hex 字符串 "0x1" / 数字 1 / 十进制字符串 "1"），
     * 这里根据实际返回值的类型和格式动态转换为十进制数字字符串
     * @returns 十进制链 ID 字符串（如 "1" = 以太坊主网, "5" = Goerli 测试网, "137" = Polygon），获取失败返回空字符串
     */
    public getSupportChainId(): string {
        const rawChainId = (supportChain as any).chainId || 0;
        // supportChain.chainId 配置的是十六进制字符串(如 '0x527')，
        // 必须归一化成十进制，才能和 getChainId() 返回的十进制值比较/传给 parseInt(_, 10)
        const normalized = this.normalizeChainId(rawChainId);
        return normalized || String(rawChainId);
    }

    public isSupportedChain(chainId?: string): boolean {
        const targetChainId = chainId || this.getSupportChainId();
        const normalized = this.normalizeChainId(targetChainId);
        return normalized === this.getSupportChainId();
    }

    public async ensureSupportedChain(rpcUrl?: string): Promise<boolean> {
        try {
            if (typeof window === 'undefined') {
                return false;
            }

            const provider = this._getActiveProvider();
            if (!provider) {
                cc.log('[Web3WalletManager] ensureSupportedChain: wallet provider 不存在');
                return false;
            }

            const currentChainId = await this.getChainId();
            const targetChainId = this.getSupportChainId();
            if (currentChainId && currentChainId === targetChainId) {
                return true;
            }

            cc.log('[Web3WalletManager] 当前链不在支持列表中，准备切换到支持链:', currentChainId || 'unknown', '->', targetChainId);
            await this._switchToChain(targetChainId, rpcUrl);

            const updatedChainId = await this.getChainId();
            const isSuccess = updatedChainId === targetChainId;
            if (!isSuccess) {
                cc.warn('[Web3WalletManager] ensureSupportedChain: 切链后链 ID 仍不匹配目标链', updatedChainId, targetChainId);
            }
            return isSuccess;
        } catch (error: any) {
            cc.log('[Web3WalletManager] ensureSupportedChain 失败:', error?.message || error);
            return false;
        }
    }

    private async _switchToChain(chainId: string, rpcUrl?: string): Promise<void> {
        if (typeof window === 'undefined') {
            throw new Error('当前环境不支持切换链');
        }

        const provider = this._getActiveProvider();
        if (!provider) {
            throw new Error('未检测到可用的 Ethereum provider');
        }

        const hexChainId = '0x' + parseInt(chainId, 10).toString(16);
        try {
            await provider.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: hexChainId }]
            });
            cc.log('[Web3WalletManager] _switchToChain: 成功切换到链', chainId, hexChainId);
            return;
        } catch (error: any) {
            // 4902 = 钱包中不存在该链，需要先添加
            // 部分钱包(如某些 App 内置钱包)可能不返回标准 code，兜底再判断错误信息
            const isChainNotFound = error?.code === 4902 ||
                (typeof error?.message === 'string' &&
                    (error.message.includes('4902') || error.message.toLowerCase().includes('unrecognized chain')));
            if (!isChainNotFound) {
                throw error;
            }
        }

        const addChainConfig: any = {
            chainId: hexChainId,
            chainName: (supportChain as any).chainName || 'AIA Mainnet',
            nativeCurrency: (supportChain as any).nativeCurrency || {
                name: 'AIA',
                symbol: 'AIA',
                decimals: 18,
            },
            rpcUrls: rpcUrl
                ? [rpcUrl]
                : ((supportChain as any).rpcUrls && (supportChain as any).rpcUrls.length > 0
                    ? (supportChain as any).rpcUrls
                    : []),
            blockExplorerUrls: (supportChain as any).blockExplorerUrls || []
        };

        cc.log('[Web3WalletManager] _switchToChain: 链不存在，尝试添加链配置', addChainConfig);
        await provider.request({
            method: 'wallet_addEthereumChain',
            params: [addChainConfig]
        });

        // 部分钱包在 wallet_addEthereumChain 成功后不会自动切换到新链，需要再显式切换一次
        try {
            await provider.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: hexChainId }]
            });
            cc.log('[Web3WalletManager] _switchToChain: 添加链后成功切换到链', chainId, hexChainId);
        } catch (switchAfterAddError: any) {
            cc.log('[Web3WalletManager] _switchToChain: 添加链后再次切换失败:', switchAfterAddError?.message || switchAfterAddError);
        }
    }

    public async getChainId(): Promise<string> {
        try {
            if (typeof window === 'undefined') {
                return '';
            }

            const provider = this._getActiveProvider();
            if (!provider) {
                cc.log('[Web3WalletManager] getChainId: 未检测到可用的钱包 provider');
                return '';
            }

            const rawChainId = await provider.request({ method: 'eth_chainId' });
            if (rawChainId === null || rawChainId === undefined) {
                return '';
            }

            const decimalChainId = this.normalizeChainId(rawChainId);
            cc.log('[Web3WalletManager] getChainId 成功: 原始值=', rawChainId, '(' + typeof rawChainId + ') → 十进制=', decimalChainId);
            return decimalChainId;
        } catch (e) {
            cc.log('[Web3WalletManager] getChainId 失败:', e.message || e);
            return '';
        }
    }

    /**
     * 将各种格式的 chainId 统一转换为十进制数字字符串
     * 支持的输入格式：
     *  - 十六进制字符串: "0x1", "0x5", "0x89" → "1", "5", "137"
     *  - 数字: 1, 5, 137 → "1", "5", "137"
     *  - 十进制字符串: "1", "5", "137" → "1", "5", "137"
     */
    private normalizeChainId(raw: any): string {
        if (typeof raw === 'number') {
            return String(raw);
        }

        const str = String(raw).trim();
        if (!str) {
            return '';
        }

        // 十六进制格式 "0x..."
        if (/^0x[0-9a-fA-F]+$/.test(str)) {
            return parseInt(str, 16).toString();
        }

        // 纯数字字符串，直接返回
        if (/^\d+$/.test(str)) {
            return str;
        }

        // 其他格式尝试 parseInt 兜底
        const parsed = parseInt(str, 16);
        if (!isNaN(parsed) && parsed > 0) {
            return parsed.toString();
        }

        cc.warn('[Web3WalletManager] normalizeChainId: 无法识别的 chainId 格式:', raw);
        return '';
    }

    public disconnectWallet(): void {
        this._isConnected = false;
        this._walletAddress = '';
        this._currentNonce = '';
        this._currentChallenge = '';
        this._removeWalletFromStorage();

        //cc.log('Web3WalletManager: 钱包已断开连接');
    }

    public getWalletAddress(): string {
        return this._walletAddress;
    }

    public isConnected(): boolean {
        return this._isConnected;
    }

    public async signChallenge(challenge: string): Promise<string> {
        if (!this._walletAddress) {
            const error = new Error('钱包未连接');
            //cc.log('Web3WalletManager: 签名失败：钱包未连接');
            throw error;
        }

        try {
            let signature: string;
            const providerType = this._providerType || this.detectProvider();
            const ethereum = (window as any).ethereum;
            const richmanWallet = (window as any).richmanWallet;
            const hasEthereumProvider = ethereum && typeof ethereum.request === 'function';
            const hasAppWallet = typeof richmanWallet !== 'undefined';

            if (hasAppWallet && (providerType === WalletProviderType.APP_INJECTED || !hasEthereumProvider)) {
                //cc.log('Web3WalletManager: 使用 App 注入的钱包进行签名');
                const bSlowDevice = this._detectSlowDevice();
                const maxRetries = bSlowDevice ? 5 : 3;
                const baseDelay = bSlowDevice ? 2000 : 1000;
                //cc.log(`Web3WalletManager: 钱包签名(App)重试配置 maxRetries=${maxRetries}, baseDelay=${baseDelay}ms`);
                signature = await this._retryWithBackoff(async () => {
                    return await this._trySignWithAppWallet(richmanWallet, challenge);
                }, maxRetries, baseDelay);
            } else if (hasEthereumProvider) {
                //cc.log('Web3WalletManager: 使用标准 Ethereum API 进行签名');
                const bSlowDevice = this._detectSlowDevice();
                const maxRetries = bSlowDevice ? 5 : 3;
                const baseDelay = bSlowDevice ? 2000 : 1000;
                //cc.log(`Web3WalletManager: 钱包签名(Ethereum)重试配置 maxRetries=${maxRetries}, baseDelay=${baseDelay}ms`);
                signature = await this._retryWithBackoff(async () => {
                    return await this._trySignWithEthereumAPI(challenge);
                }, maxRetries, baseDelay);
            } else {
                throw new Error('未检测到可用的钱包提供者');
            }

            if (!signature || signature.length < 66) {
                const error = new Error('签名无效');
                cc.log('Web3WalletManager: 签名无效');
                throw error;
            }

            //cc.log('Web3WalletManager: 签名成功! 签名长度:', signature.length);
            return signature;

        } catch (error) {
            cc.log('Web3WalletManager: 签名失败:', error.message || error);
            throw error;
        }
    }

    private _setConnected(address: string): void {
        this._isConnected = true;
        this._walletAddress = address;
        this._saveWalletToStorage(address);
        //cc.log('Web3WalletManager: 钱包连接成功:', address);
    }

    private async _trySignWithAppWallet(appWallet: any, challenge: string): Promise<string> {
        const hexMessage = this._stringToHex(challenge);

        // App 钱包签名方法优先级：personal_sign > signMessage > sign > eth_sign
        const methods = [
            async () => {
                if (typeof appWallet.request === 'function') {
                    //cc.log('Web3WalletManager(App): 尝试方法 1: personal_sign');
                    const signature = await appWallet.request({
                        method: 'personal_sign',
                        params: [challenge, this._walletAddress]
                    });
                    return signature;
                }
                throw new Error('request personal_sign not available');
            },
            async () => {
                if (typeof appWallet.signMessage === 'function') {
                    //cc.log('Web3WalletManager(App): 尝试方法 2: signMessage');
                    const signature = await appWallet.signMessage(challenge, this._walletAddress);
                    return signature;
                }
                throw new Error('signMessage not available');
            },
            async () => {
                if (typeof appWallet.sign === 'function') {
                    //cc.log('Web3WalletManager(App): 尝试方法 3: sign');
                    const signature = await appWallet.sign(challenge, this._walletAddress);
                    return signature;
                }
                throw new Error('sign not available');
            },
            async () => {
                if (typeof appWallet.request === 'function') {
                    //cc.log('Web3WalletManager(App): 尝试方法 4: eth_sign');
                    const signature = await appWallet.request({
                        method: 'eth_sign',
                        params: [this._walletAddress, hexMessage]
                    });
                    return signature;
                }
                throw new Error('request eth_sign not available');
            }
        ];

        let lastError: any = null;
        for (let i = 0; i < methods.length; i++) {
            try {
                //cc.log('Web3WalletManager(App): 开始尝试方法', i + 1, '/', methods.length);
                const result = await methods[i]();
                if (result && result.length >= 66) {
                    //cc.log('Web3WalletManager(App): 方法', i + 1, '成功!');
                    return result;
                }
               // cc.log('Web3WalletManager(App): 方法', i + 1, '返回无效签名, 长度:', result ? result.length : 0);
            } catch (error) {
                lastError = error;
                cc.log('Web3WalletManager(App): 方法', i + 1, '失败:', error.message || error);
            }
        }

        throw new Error(`所有 App 钱包签名方法均失败: ${lastError?.message || 'Unknown error'}`);
    }

    private async _trySignWithEthereumAPI(challenge: string): Promise<string> {
        const ethereum = (window as any).ethereum;
        if (!ethereum || typeof ethereum.request !== 'function') {
            throw new Error('Ethereum provider not available');
        }

        const hexMessage = this._stringToHex(challenge);
        //cc.log('Web3WalletManager: 原始消息:', challenge);
        //cc.log('Web3WalletManager: 十六进制消息:', hexMessage);

        // 签名方法优先级：personal_sign > eth_signTypedData_v4 > eth_sign
        // 原因：personal_sign 最通用，所有钱包都支持，且与服务端 signedPrefixedMessageToKey 完全匹配
        const methods = [
            // 方法1: personal_sign - MetaMask 标准，传递原始字符串
            // 钱包内部会添加 Ethereum Signed Message 前缀再 keccak256 签名
            // 服务端用 Sign.signedPrefixedMessageToKey 验证，完全匹配
            async () => {
                //cc.log('Web3WalletManager: 尝试方法 1/3: personal_sign (原始字符串)');
                const signature = await ethereum.request({
                    method: 'personal_sign',
                    params: [challenge, this._walletAddress]
                });
                //cc.log('Web3WalletManager: personal_sign 返回:', signature);
                return signature;
            },
            // 方法2: eth_signTypedData_v4 (EIP-712) - 结构化数据签名
            async () => {
                //cc.log('Web3WalletManager: 尝试方法 2/3: eth_signTypedData_v4');
                const typedData = {
                    types: {
                        EIP712Domain: [],
                        Message: [{ name: 'message', type: 'string' }]
                    },
                    domain: {},
                    primaryType: 'Message',
                    message: { message: challenge }
                };
                const signature = await ethereum.request({
                    method: 'eth_signTypedData_v4',
                    params: [this._walletAddress, JSON.stringify(typedData)]
                });
                //cc.log('Web3WalletManager: eth_signTypedData_v4 返回:', signature);
                return signature;
            },
            // 方法3: eth_sign - 传递 keccak256 哈希（32字节）
            // 注意：eth_sign 的 params[1] 必须是 keccak256(message) 的 hex 编码
            // 服务端会用原始消息验证，此方法作为最后兜底
            async () => {
                //cc.log('Web3WalletManager: 尝试方法 3/3: eth_sign (keccak256 哈希)');
                // keccak256(hexMessage) - 但浏览器端没有 keccak256 库，
                // 这里改用 hex 编码的文本，依赖服务端 tryVerifySignature 的 fallback
                const signature = await ethereum.request({
                    method: 'eth_sign',
                    params: [this._walletAddress, hexMessage]
                });
                //cc.log('Web3WalletManager: eth_sign 返回:', signature);
                return signature;
            }
        ];

        let lastError: any = null;
        for (let i = 0; i < methods.length; i++) {
            try {
                //cc.log('Web3WalletManager: 开始尝试方法', i + 1, '/', methods.length);
                const result = await methods[i]();
                if (result && result.length >= 66) {
                    //cc.log('Web3WalletManager: 方法', i + 1, '成功!');
                    return result;
                }
                //cc.log('Web3WalletManager: 方法', i + 1, '返回无效签名, 长度:', result ? result.length : 0);
            } catch (error: any) {
                lastError = error;
                //cc.log('Web3WalletManager: 方法', i + 1, '失败:');
                cc.log('Web3WalletManager:   错误消息:', error.message || error);
                cc.log('Web3WalletManager:   错误代码:', error.code || 'N/A');
            }
        }

        throw new Error(`所有签名方法均失败: ${lastError?.message || 'Unknown error'}`);
    }

    private async _retryWithBackoff<T>(fn: () => Promise<T>, maxRetries: number, baseDelay: number): Promise<T> {
        let lastError: any = null;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                //cc.log('Web3WalletManager: 第', attempt, '次尝试...');
                const result = await fn();
                return result;
            } catch (error: any) {
                lastError = error;

                const errorCode = error.code ||
                    (error.data && error.data.code) ||
                    (error.message && typeof error.message.includes === 'function' && error.message.includes('4100') ? 4100 : null) ||
                    null;

                const shouldRetry = errorCode === 4100 || 
                                   errorCode === -32603 ||
                                   (error.message && typeof error.message.includes === 'function' && 
                                    (error.message.includes('No active wallet') || 
                                     error.message.includes('wallet not found') ||
                                     error.message.includes('not connected')));

                if (!shouldRetry) {
                    throw error;
                }

                cc.log('Web3WalletManager: 检测到可重试错误, 准备重试. 错误码:', errorCode, ', 错误消息:', error.message);

                if (attempt < maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, baseDelay * attempt));
                }
            }
        }

        throw lastError || new Error('重试失败');
    }
}