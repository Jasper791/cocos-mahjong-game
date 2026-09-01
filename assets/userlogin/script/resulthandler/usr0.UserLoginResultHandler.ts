// @import
import MsgBus from "../../../comm/script/MsgBus";
import UserData from "../../../bizdata/script/UserData";
import GlobalDef from "../../../comm/script/GlobalDef";
import { setOnErrorHintCallback } from "../../../comm/script/MsgBusHelper";
import { mod_commProtocol, mod_passportServerProtocol } from "../msg/usr0.AllMsg";

/**
 * 用户登录结果
 */
type UserLoginResult = mod_passportServerProtocol.msg.UserLoginResult;

/**
 * 用户登录结果处理器
 */
export default class UserLoginResultHandler {
    /**
     * 处理结果
     *
     * @param oResult 结果对象
     */
    static handle(oResult: UserLoginResult): void {
        if (null == oResult) {
            return;
        }

        // 登录成功，清除钱包登录设置的错误回调，避免影响后续场景
        setOnErrorHintCallback(null);

        cc.log(`登录成功, userId = ${oResult.userId}, userName = ${oResult.userName}, ukeyStr = ${oResult.ukeyStr}, ukeyExpireAt = ${oResult.ukeyExpireAt}`);

        // 关键修复: 表结构迁移到新库后, WalletAuthProc 可能创建新 userId,
        // 必须立即更新 UserData.getMyData()._nUserId, 否则后续 GetMyDetailz / SyncRoomData
        // 中匹配不到自己的玩家数据, 导致"麻将变白/点击无效"
        const oMyData = UserData.getMyData();
        if (oMyData.getUserId() !== oResult.userId) {
            cc.warn(`UserId 不一致: 旧=${oMyData.getUserId()}, 新=${oResult.userId}, 已强制更新`);
            oMyData.updateByProp({
                userId:   oResult.userId,
                userName: oResult.userName,
            });
        }

        // 保存 Ukey - 直接保存到 localStorage, 避免依赖场景节点查找
        // 因为 UserLoginResult 可能在场景切换过程中到达, cc.find 可能返回 null
        const oUkey = {
            userId: oResult.userId,
            ukeyStr: oResult.ukeyStr,
            ukeyExpireAt: oResult.ukeyExpireAt,
        };
        cc.sys.localStorage.setItem(
            GlobalDef._strLocalStorageUkey, JSON.stringify(oUkey)
        );
        cc.log(`Ukey 保存成功, userId = ${oResult.userId}`);

        MsgBus.getInstance().sendMsg(
            mod_commProtocol.msg.CommMsgCodeDef._CheckInTicketCmd,
            mod_commProtocol.msg.CheckInTicketCmd.create({
                userId: oResult.userId,
                ticket: oResult.ticket,
            })
        );
    }
}
