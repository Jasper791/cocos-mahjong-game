//#region @import
import CachedData from "../../../../bizdata/script/CachedData";
import CachingKeyDef from "../../../../bizdata/script/CachingKeyDef";
import MsgBus from "../../../../comm/script/MsgBus";
import { mod_commProtocol, mod_MJ_weihai_Protocol } from "../msg/AllMsg.ver_MJ_weihai_";
//#endregion

/**
 * 重连结果
 */
type IReconnResult = mod_commProtocol.msg.IReconnResult;

/**
 * 重连结果处理器
 * 
 * 注意：不能静态 import 其他模块的 AllMsg (MJ_guangdong_/MJ_sichuan_)，
 * 因为公网部署时各麻将模块在不同的 bundle 中，跨模块 import 会导致
 * "Cannot find module" 错误。这里用动态 require 按需加载。
 */
export default class ReconnResultHandler {
    /**
     * 动态加载协议模块
     */
    private static __loadProtocol(strModulePath: string, strModuleName: string): any {
        try {
            const mod = require(strModulePath);
            if (mod && mod[strModuleName]) {
                return mod[strModuleName];
            }
            cc.error(`[ReconnResultHandler] 模块 ${strModuleName} 内容异常`);
        } catch (e) {
            cc.warn(`[ReconnResultHandler] 动态加载模块失败: ${strModulePath}, 错误: ${e.message || e}`);
        }
        return null;
    }

    /**
     * 处理结果
     * 
     * @param oResult 结果对象
     */
    static handle(oResult: IReconnResult): void {
        if (null == oResult) {
            return;
        }

        // 获取缓存的游戏类型
        const strGameTypeX = CachedData.getInstance().get(CachingKeyDef.GAME_TYPE_X);
        
        // 根据游戏类型选择正确的协议和消息码
        let oProtocol: any = mod_MJ_weihai_Protocol;
        let strProtocolName: string = "MJ_weihai_";

        switch (strGameTypeX) {
            case "1_1002": // 广东麻将
                // 动态加载，避免跨模块静态 import 导致公网 bundle 加载失败
                oProtocol = ReconnResultHandler.__loadProtocol(
                    "../../../MJ_guangdong_/script/msg/AllMsg.ver_MJ_guangdong_",
                    "mod_MJ_guangdong_Protocol"
                );
                strProtocolName = "MJ_guangdong_";
                break;
            case "1_1003": // 四川麻将
                oProtocol = ReconnResultHandler.__loadProtocol(
                    "../../../MJ_sichuan_/script/msg/AllMsg.ver_MJ_sichuan_",
                    "mod_MJ_sichuan_Protocol"
                );
                strProtocolName = "MJ_sichuan_";
                break;
            case "1_1001": // 威海麻将
            default:
                oProtocol = mod_MJ_weihai_Protocol;
                strProtocolName = "MJ_weihai_";
                break;
        }

        // 如果动态加载失败，回退到当前模块协议
        if (!oProtocol) {
            cc.warn(`[ReconnResultHandler] 协议加载失败，回退到威海麻将协议`);
            oProtocol = mod_MJ_weihai_Protocol;
            strProtocolName = "MJ_weihai_";
        }

        // 获取正确的消息码定义
        const strMsgCodeDefName = `${strProtocolName}MsgCodeDef`;
        const msgCodeDef = oProtocol.msg[strMsgCodeDefName];

        if (!msgCodeDef) {
            cc.error(`[ReconnResultHandler] 找不到消息码定义: ${strMsgCodeDefName}`);
            return;
        }

        cc.log(`[ReconnResultHandler] 重连后同步房间数据, gameType = ${strGameTypeX}, msgCode = ${msgCodeDef._SyncRoomDataCmd}`);

        // 同步房间数据 - 使用正确的协议和消息码
        MsgBus.getInstance().sendMsg(
            msgCodeDef._SyncRoomDataCmd, 
            oProtocol.msg.SyncRoomDataCmd.create({
            })
        );
    }
}