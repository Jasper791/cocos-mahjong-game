// @import
import AudioMajordomo from "../../comm/script/AudioMajordomo";
import ErrorHintFactory from "../../comm/script/ErrorHintFactory";
import LoadingWndFactory from "../../comm/script/LoadingWndFactory";
import LocalBrowser from "../../comm/script/LocalBrowser";
import MsgBus from "../../comm/script/MsgBus";
import { setOnErrorHintCallback } from "../../comm/script/MsgBusHelper";
import PhoneNumberLoginDialogComp from "./subview/usr0.PhoneNumberLoginDialogComp";
import ScreenAdapter from "../../comm/script/ScreenAdapter";
import UserLoginScene from "./usr0.UserLoginScene";
import { mod_passportServerProtocol } from "./msg/usr0.AllMsg";
import { Web3WalletManager } from "../../comm/script/Web3WalletManager";

// @const
const BUNDLE_NAME = "hall";
const LOCAL_STORAGE_KEY_CODE = "MJ_weihai__guestLogin_code";
const CODE_STR = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()-+=<>?";

/**
 * 注册场景 UI 事件
 * 
 * @param SELF this 指针
 */
export function __regUIEvent(SELF?: UserLoginScene): void {
    //
    // 游客登录
    // 
    cc.find("Canvas/GuestLoginButton").on(
        cc.Node.EventType.TOUCH_END, async (/*oEvent*/) => {

        cc.log("访客登录");

        // 【关键修复】等待 WebSocket 就绪再发送
        if (!MsgBus.getInstance().isReady()) {
            cc.log("访客登录: 等待服务器连接...");
            try {
                await MsgBus.getInstance().waitForReady(30000);
                cc.log("访客登录: 服务器已连接，继续登录");
            } catch (e) {
                cc.log("访客登录失败: 等待服务器连接超时 -", e.message || e);
                ErrorHintFactory.getCreatedHint()
                    .putErrorCode(-1)
                    .putErrorMsg("服务器连接超时，请检查网络后重试")
                    .renewDisplay();
                return;
            }
        }

        let strPropertyStr = JSON.stringify({ 
            code: __getCode(),
        });

        // 构建并发送登录指令
        MsgBus.getInstance().sendMsg(
            mod_passportServerProtocol.msg.PassportServerMsgCodeDef._UserLoginCmd,
            mod_passportServerProtocol.msg.UserLoginCmd.create({
                loginMethod: 1, 
                propertyStr: strPropertyStr,
            })
        );
    });

    //
    // 手机号登录
    // 
    cc.find("Canvas/PhoneNumberLoginButton").on(
        cc.Node.EventType.TOUCH_END, (/*oEvent*/) => {
            // 创建手机号登录对话框
            let oDialogNode = cc.instantiate(cc.find("Canvas/Template/PhoneNumberLoginDialog"));
            oDialogNode.addComponent(PhoneNumberLoginDialogComp);
            // 显示对话框
            cc.find("Canvas/SubViewPlaceHolder").addChild(oDialogNode);
        }
    );

    if (cc.sys.isBrowser) {
        cc.find("Canvas/TesterLoginButton").active = ("1" == LocalBrowser.getParamValFromURL("DEV"));
    }

    //
    // 测试员登录
    // 
    cc.find("Canvas/TesterLoginButton").on(
        cc.Node.EventType.TOUCH_END, async (/*oEvent*/) => {
        // 获取测试员名称
        let strTesterName = LocalBrowser.getParamValFromURL("testerName");
        
        cc.log(`测试员登录, testerName = ${strTesterName}`);

        // 【关键修复】等待 WebSocket 就绪再发送
        if (!MsgBus.getInstance().isReady()) {
            cc.log("测试员登录: 等待服务器连接...");
            try {
                await MsgBus.getInstance().waitForReady(30000);
                cc.log("测试员登录: 服务器已连接，继续登录");
            } catch (e) {
                cc.log("测试员登录失败: 等待服务器连接超时 -", e.message || e);
                ErrorHintFactory.getCreatedHint()
                    .putErrorCode(-1)
                    .putErrorMsg("服务器连接超时，请检查网络后重试")
                    .renewDisplay();
                return;
            }
        }

        let strPropertyStr = JSON.stringify({ 
            testerName: strTesterName,
        });

        // 构建并发送登录指令
        MsgBus.getInstance().sendMsg(
            mod_passportServerProtocol.msg.PassportServerMsgCodeDef._UserLoginCmd,
            mod_passportServerProtocol.msg.UserLoginCmd.create({ 
                loginMethod: 0, 
                propertyStr: strPropertyStr,
            })
        );
    });

    //
    // 钱包登录 (Web3 Wallet Login)
    // 
    const walletBtn = cc.find("Canvas/AddresstLoginButton");
    if (walletBtn) {
        walletBtn.on(cc.Node.EventType.TOUCH_END, async () => {
            // 播放点击音效
            AudioMajordomo.getInstance().playSound(
                BUNDLE_NAME,
                "res/1/audio/ButtonClicked_0_"
            );

            cc.log("钱包登录开始");

            // 【关键】点击钱包登录后立即停止尺寸检测
            // 避免在钱包连接、签名、场景切换过程中尺寸检测干扰 UI
            ScreenAdapter.stopSizeMonitor();

            // 防重复点击
            if (walletBtn["_bWalletLoggingIn"]) {
                cc.log("钱包登录进行中, 请勿重复点击");
                return;
            }
            walletBtn["_bWalletLoggingIn"] = true;
            const btnComp = walletBtn.getComponent(cc.Button);
            if (btnComp) {
                btnComp.interactable = false;
            }

            // 显示 Loading
            const loadingWnd = LoadingWndFactory.getCreatedWnd();
            if (loadingWnd) {
                loadingWnd.putCurrProgress(10).renewDisplay();
            }

            const __cleanup = () => {
                walletBtn["_bWalletLoggingIn"] = false;
                if (btnComp) {
                    btnComp.interactable = true;
                }
                if (loadingWnd) {
                    loadingWnd.hide();
                }
            };

            // 【关键修复】等待 WebSocket 连接就绪，而不是立即检查
            // 解决竞态条件：tryInit() 是异步的，onopen 触发前 isReady() 返回 false
            try {
                if (!MsgBus.getInstance().isReady()) {
                    cc.log("钱包登录: WebSocket 尚未就绪，等待连接...");
                    if (loadingWnd) {
                        loadingWnd.putCurrProgress(5).renewDisplay();
                    }
                    await MsgBus.getInstance().waitForReady(30000);
                    cc.log("钱包登录: WebSocket 连接就绪，继续登录流程");
                }
            } catch (e) {
                cc.log("钱包登录失败: 等待服务器连接超时 -", e.message || e);
                ErrorHintFactory.getCreatedHint()
                    .putErrorCode(-1)
                    .putErrorMsg("服务器连接超时，请检查网络后重试")
                    .renewDisplay();
                __cleanup();
                return;
            }

            try {
                const walletManager = Web3WalletManager.getInstance();
                
                if (!walletManager.isWalletAvailable()) {
                    cc.log("钱包登录失败: 未检测到钱包提供者");
                    ErrorHintFactory.getCreatedHint()
                        .putErrorCode(-1)
                        .putErrorMsg("未检测到钱包，请先安装 MetaMask 或其他以太坊钱包")
                        .renewDisplay();
                    __cleanup();
                    return;
                }

                // 步骤 1: 连接钱包获取地址 (增加超时，性能差机器可能需要更长时间)
                if (loadingWnd) {
                    loadingWnd.putCurrProgress(20).renewDisplay();
                }
                const walletAddress = await __connectWalletWithTimeout(walletManager, 60000); // 60秒超时 (用户需要手动确认)
                cc.log(`钱包地址获取成功: ${walletAddress}`);

                // 获取当前链 ID
                const chainId = await walletManager.getChainId();
                cc.log(`当前链 ID: ${chainId}`);

                // 步骤 2: 向服务端请求挑战 (增加超时 + 重试机制)
                if (loadingWnd) {
                    loadingWnd.putCurrProgress(45).renewDisplay();
                }
                const challenge = await __getServerChallengeWithRetry(walletAddress, 30000, 3); // 30秒超时，最多3次重试
                cc.log(`服务端挑战获取成功: ${challenge}`);

                // 步骤 3: 用钱包签名挑战 (增加超时，用户需要手动确认)
                if (loadingWnd) {
                    loadingWnd.putCurrProgress(70).renewDisplay();
                }
                const formattedChallenge = `Mahjong Login - ${challenge}`;
                const signature = await __signChallengeWithTimeout(walletManager, formattedChallenge, 90000); // 90秒超时
                cc.log(`签名成功`);

                // 步骤 4: 发送登录请求
                if (loadingWnd) {
                    loadingWnd.putCurrProgress(95).renewDisplay();
                }
                let strPropertyStr = JSON.stringify({
                    walletAddress: walletAddress,
                    nonce: challenge,
                    signature: signature,
                    chainId: chainId,
                });

                // 【关键修复】设置错误回调：服务端返回 ErrorHintResult 时清除钱包缓存
                // 这样用户下次重试时会重新获取当前钱包账号，避免使用过期地址
                setOnErrorHintCallback(() => {
                    cc.log("[钱包登录] 服务端返回错误, 清除钱包连接缓存");
                    Web3WalletManager.getInstance().disconnectWallet();
                    // 清除回调，避免影响后续场景
                    setOnErrorHintCallback(null);
                });

                MsgBus.getInstance().sendMsg(
                    mod_passportServerProtocol.msg.PassportServerMsgCodeDef._UserLoginCmd,
                    mod_passportServerProtocol.msg.UserLoginCmd.create({
                        loginMethod: 3000,
                        propertyStr: strPropertyStr,
                    })
                );

                // 登录指令已发送，关闭Loading，等待服务器返回 UserLoginResult
                if (loadingWnd) {
                    loadingWnd.putCurrProgress(100).renewDisplay();
                    setTimeout(() => {
                        if (loadingWnd) loadingWnd.hide();
                    }, 500);
                }
                walletBtn["_bWalletLoggingIn"] = false;
                if (btnComp) {
                    btnComp.interactable = true;
                }

            } catch (error) {
                cc.log("钱包登录失败:", error.message || error);
                // 【关键修复】登录失败时清除钱包连接缓存，确保下次重新获取账号
                // 避免切换钱包后仍使用旧地址导致反复失败
                Web3WalletManager.getInstance().disconnectWallet();
                ErrorHintFactory.getCreatedHint()
                    .putErrorCode(-1)
                    .putErrorMsg(error.message || "钱包登录失败")
                    .renewDisplay();
                __cleanup();
            }
        });
    }
}

/**
 * 钱包连接超时包装
 * 
 * @param walletManager Web3WalletManager 实例
 * @param timeoutMs 超时时间（毫秒）
 * @returns Promise<string> 钱包地址
 */
function __connectWalletWithTimeout(walletManager: Web3WalletManager, timeoutMs: number): Promise<string> {
    return Promise.race([
        walletManager.connectWallet(),
        new Promise<string>((_, reject) =>
            setTimeout(() => reject(new Error(`连接钱包超时 (${timeoutMs / 1000}秒)，请检查钱包是否已授权`)), timeoutMs)
        )
    ]);
}

/**
 * 签名挑战超时包装
 * 
 * @param walletManager Web3WalletManager 实例
 * @param challenge 挑战字符串
 * @param timeoutMs 超时时间（毫秒）
 * @returns Promise<string> 签名结果
 */
function __signChallengeWithTimeout(walletManager: Web3WalletManager, challenge: string, timeoutMs: number): Promise<string> {
    return Promise.race([
        walletManager.signChallenge(challenge),
        new Promise<string>((_, reject) =>
            setTimeout(() => reject(new Error(`钱包签名超时 (${timeoutMs / 1000}秒)，请在钱包中确认签名`)), timeoutMs)
        )
    ]);
}

/**
 * 向服务端请求钱包登录挑战（带重试机制）
 * 
 * @param walletAddress 钱包地址
 * @param timeoutMs 单次请求超时时间（毫秒）
 * @param maxRetries 最大重试次数
 * @returns Promise<string> 挑战字符串 (nonce)
 */
function __getServerChallengeWithRetry(walletAddress: string, timeoutMs: number, maxRetries: number): Promise<string> {
    return new Promise((resolve, reject) => {
        let nRetryCount = 0;

        const __doRequest = () => {
            nRetryCount++;
            cc.log(`获取服务端挑战, 第 ${nRetryCount}/${maxRetries} 次尝试`);

            __getServerChallenge(walletAddress, timeoutMs)
                .then((challenge) => resolve(challenge))
                .catch((err) => {
                    cc.warn(`获取服务端挑战失败 (第${nRetryCount}次): ${err.message || err}`);
                    if (nRetryCount < maxRetries) {
                        // 指数退避：2s, 4s, 8s
                        const nDelay = 2000 * nRetryCount;
                        cc.log(`${nDelay}ms 后进行下一次重试...`);
                        setTimeout(__doRequest, nDelay);
                    } else {
                        reject(new Error(`获取服务端挑战失败，已重试${maxRetries}次: ${err.message || err}`));
                    }
                });
        };

        __doRequest();
    });
}

/**
 * 向服务端请求钱包登录挑战（单次请求，可配置超时）
 * 
 * @param walletAddress 钱包地址
 * @param timeoutMs 超时时间（毫秒）
 * @returns Promise<string> 挑战字符串 (nonce)
 */
function __getServerChallenge(walletAddress: string, timeoutMs: number): Promise<string> {
    return new Promise((resolve, reject) => {
        if (!walletAddress || !walletAddress.startsWith('0x')) {
            reject(new Error('无效的钱包地址'));
            return;
        }

        const msgBus = MsgBus.getInstance();
        if (!msgBus.isReady()) {
            reject(new Error('消息总线未初始化'));
            return;
        }

        // 可配置超时
        const timeoutId = setTimeout(() => {
            cc.log(`获取服务端挑战超时 (${timeoutMs / 1000}秒)`);
            reject(new Error(`获取服务端挑战超时 (${timeoutMs / 1000}秒)，网络较慢请重试`));
        }, timeoutMs);

        msgBus.sendMsg(
            mod_passportServerProtocol.msg.PassportServerMsgCodeDef._GetWalletChallengeCmd,
            mod_passportServerProtocol.msg.GetWalletChallengeCmd.create({
                walletAddress: walletAddress
            }),
            (result: any) => {
                clearTimeout(timeoutId);
                if (!result || !result.challenge) {
                    cc.log('获取服务端挑战失败');
                    reject(new Error('获取挑战失败'));
                    return;
                }
                cc.log('获取服务端挑战成功:', result.challenge);
                resolve(result.challenge);
            },
            'GetWalletChallengeResult'
        );
    });
}

///////////////////////////////////////////////////////////////////////

/**
 * 获取 Code
 * 
 * @return Code
 */
function __getCode(): string {
    // 获取登录 Code
    let strCode = cc.sys.localStorage.getItem(LOCAL_STORAGE_KEY_CODE);

    if (null == strCode) {
        strCode = __newCode();
        cc.sys.localStorage.setItem(LOCAL_STORAGE_KEY_CODE, strCode);
    }

    return strCode;
}

/**
 * 创建新的 Code
 * 
 * @return 新的 Code
 */
function __newCode(): string {
    let strCode = "";

    // 最大长度
    const nMax = (Math.random() <= 0.5) ? 32 : 48;

    for (let nCounter = 0; nCounter < nMax; nCounter++) {
        strCode += CODE_STR.charAt(Math.floor(Math.random() * CODE_STR.length));
    }

    return strCode;
}
