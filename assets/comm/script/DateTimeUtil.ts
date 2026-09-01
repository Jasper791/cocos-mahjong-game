/**
 * 日期时间实用工具
 */
export default class DateTimeUtil {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 将时间戳归一化为毫秒。
     * 兼容以下场景:
     *   1) 秒级时间戳 (10 位) -> 乘以 1000
     *   2) 毫秒级时间戳 (13 位) -> 直接使用
     *   3) 无效值 (0 / 负数 / null / undefined / 非数字) -> 返回 0
     *
     * @param nVal 原始时间戳 (秒或毫秒)
     * @return 毫秒时间戳, 无效时返回 0
     */
    static normalizeMs(nVal: any): number {
        if (null == nVal ||
            "number" !== typeof nVal ||
            isNaN(nVal)) {
            return 0;
        }

        // Long 对象兼容 (protobuf sint64 可能返回 Long)
        if (nVal &&
            "function" === typeof (nVal as any).toNumber) {
            nVal = (nVal as any).toNumber();
        }

        if ("number" !== typeof nVal ||
            isNaN(nVal)) {
            return 0;
        }

        if (nVal <= 0) {
            return 0;
        }

        // 小于 1e12 视为秒级时间戳 (10 位左右), 否则视为毫秒级 (13 位左右)
        if (nVal < 1e12) {
            return Math.floor(nVal * 1000);
        }

        return Math.floor(nVal);
    }

    /**
     * 获取日期时间字符串, 例如: "2020年10月10日"
     *
     * @param nVal 时间戳 (秒或毫秒均可)
     * @return 日期时间字符串
     */
    static getYYYYMMdd(nVal: any): string {
        const nMS = DateTimeUtil.normalizeMs(nVal);

        if (nMS <= 0) {
            return "";
        }

        const oDate = new Date(nMS);
        return oDate.getFullYear() + "年"
            + __zeroFill(oDate.getMonth() + 1) + "月"
            + __zeroFill(oDate.getDate()) + "日";
    }

    /**
     * 获取日期时间字符串, 例如: "2020年10月10日 10:10:59"
     *
     * @param nVal 时间戳 (秒或毫秒均可)
     * @return 日期时间字符串
     */
    static getYYYYMMddHHmmzzStr(nVal: any): string {
        const nMS = DateTimeUtil.normalizeMs(nVal);

        if (nMS <= 0) {
            return "";
        }

        const oDate = new Date(nMS);
        return oDate.getFullYear() + "年"
            + __zeroFill(oDate.getMonth() + 1) + "月"
            + __zeroFill(oDate.getDate()) + "日"
            + " " + __zeroFill(oDate.getHours())
            + ":" + __zeroFill(oDate.getMinutes())
            + ":" + __zeroFill(oDate.getSeconds());
    }

    /**
     * 获取日期时间字符串, 例如: "10月10日 10:10"
     *
     * @param nVal 时间戳 (秒或毫秒均可)
     * @return 日期时间字符串
     */
    static getMMddHHmmStr(nVal: any): string {
        const nMS = DateTimeUtil.normalizeMs(nVal);

        if (nMS <= 0) {
            return "";
        }

        const oDate = new Date(nMS);
        return __zeroFill(oDate.getMonth() + 1) + "月"
            + __zeroFill(oDate.getDate()) + "日"
            + " " + __zeroFill(oDate.getHours())
            + ":" + __zeroFill(oDate.getMinutes());
    }
}

///////////////////////////////////////////////////////////////////////

/**
 * 补零
 * 
 * @param nNum 数字
 * @return 补零后的字符串
 */
function __zeroFill(nNum: number): string {
    if (nNum < 10) {
        return "0" + nNum;
    } else {
        return nNum.toString();
    }
}
