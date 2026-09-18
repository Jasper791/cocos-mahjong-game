/**
 * 全局配置
 */

const isProd = false; // 这里可以根据实际环境变量判断是否为生产环境

const supportChain = {
    chainId: isProd ? '0x527' : '0x528',
    chainName: isProd ? 'AIA Mainnet' : 'AIA Testnet',
    nativeCurrency: {
        name: 'AIA',
        symbol: 'AIA',
        decimals: 18
    },
    rpcUrls: isProd ? ['https://aia-dataseed1.aiachain.org'] : ['https://testnet-rpc.aiachain.io'],
    blockExplorerUrls: isProd ? ['https://aiascan.com'] : ['https://testnet-scan.aiachain.io']
}

const testServerWSAddr = 'wss://pre-websocket.richmanstudios.com/mj/ws'
const prodServerWSAddr = 'wss://websocket.richmanstudios.com/mj/ws'

export default class GlobalDef {
    /**
     * 服务器 WebSocket 完整地址
     */
    //static readonly _strServerWSAddr: string = "ws://192.168.10.6:20480/mj/ws";
    static readonly _strServerWSAddr: string = isProd ? prodServerWSAddr : testServerWSAddr;

    /**
     * App 分享二维码  URL
     */
    static readonly _strShareAppURL: string = "https://pre-mj-mobile.richmanstudios.com/";

    /**
     * CDN 静态页面地址
     */
    static readonly _strCdnStaticPageURI: string = "";


    /**
     * 亲友圈统计链接
     */
    static readonly _strClubStatURL: string = "";

    /**
     * Ukey
     */
    static readonly _strLocalStorageUkey: string = "MJ_weihai__ukey_qi7CCyA2KfdTKqwWB1xx";

    /**
     * 标准屏幕宽度
     */
    static readonly _nStandardScreenWidth = 1920;

    /**
     * 标准屏幕高度
     */
    static readonly _nStandardScreenHeight = 1080;

    /**
     * 链配置
     */
    static readonly _supportChain = supportChain;

    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }
}
