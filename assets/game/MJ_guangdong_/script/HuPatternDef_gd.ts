// 人类语言字典 - 与服务端 HuPatternDef.java 完全对应
// key = 服务端 intVal, val = 中文名称
const HUMAN_LANGUAGE_DICT = {
    1: "鸡胡",
    2: "平胡",
    1001: "庄家",
    1002: "自摸",
    2222: "碰碰胡",
    1007: "七对",
    1017: "豪七对",
    1027: "双豪七对",
    1037: "三豪七对",
    1111: "清一色",
    1112: "混一色",
    4003: "杠上开花",
    4005: "抢杠胡",
    5001: "四鬼胡牌",
    5002: "混碰",
    5003: "清碰",
    5004: "混幺九",
    5005: "小三元",
    5006: "小四喜",
    5007: "大三元",
    5008: "大四喜",
    5009: "字一色",
    5010: "十八罗汉",
    5011: "清幺九",
    9001: "天胡",
    9002: "地胡",
    9998: "十三幺",
    9999: "海底捞月",
};

/**
 * 胡牌模式定义
 */
export default class HuPatternDef {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
        throw new Error("该类不能实例化");
    }

    /**
     * 获取字符串值
     * 
     * @param nIntVal 整数值
     */
    static getStrVal(nIntVal: number): string {
        return HUMAN_LANGUAGE_DICT[nIntVal] || `未知(${nIntVal})`;
    }

    /**
     * 获取拼接好的字符串值
     * 
     * @param oKeyAndValArray 键值数值
     * @param strJoin 连接字符串
     * @return 连接好的字符串
     */
    static getConcatStrVal(oKeyAndValArray: Array<{ key: number, val: number, }>, strJoin: string = ","): string {
        let oStrValArray: Array<string> = [];

        for (let oKeyAndVal of oKeyAndValArray) {
            if (null == oKeyAndVal || 
                null == oKeyAndVal.key) {
                continue;
            }

            const sName = HUMAN_LANGUAGE_DICT[oKeyAndVal.key] || `未知(${oKeyAndVal.key})`;
            oStrValArray.push(`${sName} (${oKeyAndVal.val}番)`);
        }

        return oStrValArray.join(strJoin);
    }
}
