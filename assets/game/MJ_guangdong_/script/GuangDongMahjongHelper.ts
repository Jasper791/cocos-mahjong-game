﻿import RuleSetting from "./RuleSetting_gd";

export default class GuangDongMahjongHelper {
    private static _guiPaiVal: number = -1;
    private static _maiMaArray: Array<number> = [];
    private static _maiMaZhongMaCount: number = 0;
    /** 房间规则设置引用, 由场景初始化时设置 */
    private static _oRuleSetting: RuleSetting = null;

    private constructor() {
        throw new Error("该类不能实例化");
    }

    /**
     * 设置规则设置引用
     * @param oRuleSetting 规则设置实例
     */
    static setRuleSetting(oRuleSetting: RuleSetting): void {
        GuangDongMahjongHelper._oRuleSetting = oRuleSetting;
    }

    static setGuiPaiVal(nVal: number): void {
        GuangDongMahjongHelper._guiPaiVal = nVal;
    }

    static getGuiPaiVal(): number {
        return GuangDongMahjongHelper._guiPaiVal;
    }

    static isGuiPai(nVal: number): boolean {
        // 通过引用调用实例方法
        if (null == GuangDongMahjongHelper._oRuleSetting ||
            !GuangDongMahjongHelper._oRuleSetting.isGuiPai()) {
            return false;
        }
        return nVal === GuangDongMahjongHelper._guiPaiVal;
    }

    static setMaiMaArray(oArray: Array<number>): void {
        GuangDongMahjongHelper._maiMaArray = oArray || [];
    }

    static getMaiMaArray(): Array<number> {
        return GuangDongMahjongHelper._maiMaArray;
    }

    static setMaiMaZhongMaCount(nCount: number): void {
        GuangDongMahjongHelper._maiMaZhongMaCount = nCount;
    }

    static getMaiMaZhongMaCount(): number {
        return GuangDongMahjongHelper._maiMaZhongMaCount;
    }

    static clear(): void {
        GuangDongMahjongHelper._guiPaiVal = -1;
        GuangDongMahjongHelper._maiMaArray = [];
        GuangDongMahjongHelper._maiMaZhongMaCount = 0;
        GuangDongMahjongHelper._oRuleSetting = null;
    }
}
