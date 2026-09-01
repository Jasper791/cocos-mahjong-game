/**
 * 地理坐标
 */
type GeoCoordz = {
    /** 纬度 */
    latitude: number,
    /** 经度 */
    longitude: number,
    /** 海拔 */
    altitude: number,
};

/**
 * 本地浏览器
 */
export default class LocalBrowser {
    /**
     * 私有化类默认构造器
     */
    private constructor() {
    }

    /**
     * 获取查询参数
     * 
     * @param paramName 参数名称
     * @return 参数值
     */
    static getParamValFromURL(paramName: string): string {    
        if (!cc.sys.isBrowser) {
            return null;
        }

        // 截取页面参数
        let oValArray = window.location.search.match(new RegExp("[\?\&]" + paramName + "=([^\&]+)", "i"));

        if (oValArray == null || 
            oValArray.length < 1) {
            return "";
        }

        return oValArray[1];
    }

    /**
     * 获取参数键值字典
     * 
     * @return 参数键值字典
     */
    static getParamKVMap(): { [strKey: string]: string, } {
        if (!cc.sys.isBrowser) {
            return null;
        }

        // 截取 ? 之后的所有字符
        let strParam = decodeURI(window.location.search.substring(1));
        // 根据 & 切割字符串
        let oTempArray0 = strParam.split("&");

        // 参数 KV 字典
        let oParamKVMap = {};

        for (let strTemp of oTempArray0) {
            // 根据 = 切割字符串
            let oTempArray1 = strTemp.split("=");
            // 设置键和值
            oParamKVMap[oTempArray1[0]] = oTempArray1[1];
        }

        return oParamKVMap;
    }

    /**
     * 获取地理位置
     * 
     * @param funCallback 回调函数
     */
    static getGeoLocation(funCallback: (oGeoCoordz: GeoCoordz) => void): void {
        // 确保回调函数不为空
        const funCbFinally = funCallback || function() {
        };

        // 原生 App/WebView 不在浏览器内核下直接跳过, 避免 native 报错
        // 注意: Cocos Creator 桌面端预览 (Windows/Mac) 也跑在浏览器内核下, isBrowser=true
        // 所以这里只检查 !isBrowser, Windows 下仍会走 navigator.geolocation, 由浏览器的权限机制处理
        if (!cc.sys.isBrowser) {
            funCbFinally(null);
            return;
        }

        // 检查是否有 geolocation API
        if (typeof navigator === "undefined" || 
            null == navigator || 
            null == navigator.geolocation ||
            "function" != typeof(navigator.geolocation.getCurrentPosition)) {
            funCbFinally(null);
            return;
        }

        navigator.geolocation.getCurrentPosition((oCurrPos) => {
            if (null == oCurrPos || 
                null == oCurrPos.coords) {
                funCbFinally(null);
                return;
            }

            let oCoordz = oCurrPos.coords;

            funCbFinally({
                latitude:  oCoordz.latitude,
                longitude: oCoordz.longitude,
                altitude:  oCoordz.altitude,
            });
        }, (oError) => {
            // 获取坐标失败: 用户拒绝/超时/不可用, 默认全0降级
            funCbFinally({
                latitude: 0, longitude: 0, altitude: 0,
            });
        });
    }
}
