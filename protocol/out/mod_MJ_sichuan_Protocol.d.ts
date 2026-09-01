import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace msg. */
export namespace msg {

    /** MJ_sichuan_MsgCodeDef enum. */
    enum MJ_sichuan_MsgCodeDef {
        _Dummy = 0,
        _JoinRoomBroadcast = 3001,
        _DissolveTheRoomCmd = 3002,
        _DissolveTheRoomResult = 3003,
        _DissolveTheRoomBroadcast = 3004,
        _DissolutionVoteCmd = 3005,
        _DissolutionVoteResult = 3006,
        _DissolutionVoteBroadcast = 3007,
        _DissolveSuccezzBroadcast = 3008,
        _FireAPlayerCmd = 3009,
        _FireAPlayerResult = 3010,
        _FireAPlayerBroadcast = 3011,
        _QuitRoomCmd = 3012,
        _QuitRoomResult = 3013,
        _QuitRoomBroadcast = 3014,
        _SyncRoomDataCmd = 3015,
        _SyncRoomDataResult = 3016,
        _PrepareCmd = 3021,
        _PrepareResult = 3022,
        _PrepareBroadcast = 3023,
        _OfficialStartCmd = 3024,
        _OfficialStartResult = 3025,
        _OfficialStartBroadcast = 3026,
        _RoundStartedBroadcast = 3031,
        _MahjongInHandChangedResult = 3032,
        _MahjongInHandChangedBroadcast = 3033,
        _MahjongMoPaiResult = 3034,
        _MahjongMoPaiBroadcast = 3035,
        _RedirectActUserIdBroadcast = 3036,
        _OpRemainTimeBroadcast = 3037,
        _MahjongChuPaiCmd = 3038,
        _MahjongChuPaiResult = 3039,
        _MahjongChuPaiBroadcast = 3040,
        _MahjongChiPengGangHuOpHintResult = 3041,
        _MahjongPengCmd = 3045,
        _MahjongPengResult = 3046,
        _MahjongPengBroadcast = 3047,
        _MahjongGangCmd = 3048,
        _MahjongMingGangResult = 3049,
        _MahjongAnGangResult = 3050,
        _MahjongBuGangResult = 3051,
        _MahjongMingGangBroadcast = 3052,
        _MahjongAnGangBroadcast = 3053,
        _MahjongBuGangBroadcast = 3054,
        _MahjongHuCmd = 3058,
        _MahjongHuOrZiMoResult = 3059,
        _MahjongHuOrZiMoBroadcast = 3060,
        _MahjongGuoCmd = 3061,
        _MahjongGuoResult = 3062,
        _MahjongHuangZhuangBroadcast = 3063,
        _RoundSettlementBroadcast = 3064,
        _RoomSettlementBroadcast = 3065,
        _HuanSanZhangHintBroadcast = 3100,
        _HuanSanZhangCmd = 3101,
        _HuanSanZhangResult = 3102,
        _HuanSanZhangBroadcast = 3103,
        _QueMenBroadcast = 3104,
        _ChaJiaoResultBroadcast = 3105,
        _HuaZhuResultBroadcast = 3106,
        _GangFengYuResultBroadcast = 3107,
        _MultiHuBroadcast = 3108,
        _PlayerOnlineStatusBroadcast = 3109
    }

    /** Properties of a KeyAndVal. */
    interface IKeyAndVal {

        /** KeyAndVal key */
        key?: (number|null);

        /** KeyAndVal val */
        val?: (number|null);
    }

    /** Represents a KeyAndVal. */
    class KeyAndVal implements IKeyAndVal {

        /**
         * Constructs a new KeyAndVal.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IKeyAndVal);

        /** KeyAndVal key. */
        public key: number;

        /** KeyAndVal val. */
        public val: number;

        /**
         * Creates a new KeyAndVal instance using the specified properties.
         * @param [properties] Properties to set
         * @returns KeyAndVal instance
         */
        public static create(properties?: msg.IKeyAndVal): msg.KeyAndVal;

        /**
         * Encodes the specified KeyAndVal message. Does not implicitly {@link msg.KeyAndVal.verify|verify} messages.
         * @param message KeyAndVal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IKeyAndVal, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified KeyAndVal message, length delimited. Does not implicitly {@link msg.KeyAndVal.verify|verify} messages.
         * @param message KeyAndVal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IKeyAndVal, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a KeyAndVal message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns KeyAndVal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.KeyAndVal;

        /**
         * Decodes a KeyAndVal message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns KeyAndVal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.KeyAndVal;

        /**
         * Verifies a KeyAndVal message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a KeyAndVal message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns KeyAndVal
         */
        public static fromObject(object: { [k: string]: any }): msg.KeyAndVal;

        /**
         * Creates a plain object from a KeyAndVal message. Also converts values to other types if specified.
         * @param message KeyAndVal
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.KeyAndVal, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this KeyAndVal to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for KeyAndVal
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongChiPengGang. */
    interface IMahjongChiPengGang {

        /** MahjongChiPengGang kind */
        kind?: (number|null);

        /** MahjongChiPengGang tX */
        tX?: (number|null);

        /** MahjongChiPengGang t0 */
        t0?: (number|null);

        /** MahjongChiPengGang t1 */
        t1?: (number|null);

        /** MahjongChiPengGang t2 */
        t2?: (number|null);

        /** MahjongChiPengGang fromUserId */
        fromUserId?: (number|null);
    }

    /** Represents a MahjongChiPengGang. */
    class MahjongChiPengGang implements IMahjongChiPengGang {

        /**
         * Constructs a new MahjongChiPengGang.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongChiPengGang);

        /** MahjongChiPengGang kind. */
        public kind: number;

        /** MahjongChiPengGang tX. */
        public tX: number;

        /** MahjongChiPengGang t0. */
        public t0: number;

        /** MahjongChiPengGang t1. */
        public t1: number;

        /** MahjongChiPengGang t2. */
        public t2: number;

        /** MahjongChiPengGang fromUserId. */
        public fromUserId: number;

        /**
         * Creates a new MahjongChiPengGang instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongChiPengGang instance
         */
        public static create(properties?: msg.IMahjongChiPengGang): msg.MahjongChiPengGang;

        /**
         * Encodes the specified MahjongChiPengGang message. Does not implicitly {@link msg.MahjongChiPengGang.verify|verify} messages.
         * @param message MahjongChiPengGang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongChiPengGang, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongChiPengGang message, length delimited. Does not implicitly {@link msg.MahjongChiPengGang.verify|verify} messages.
         * @param message MahjongChiPengGang message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongChiPengGang, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongChiPengGang message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongChiPengGang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongChiPengGang;

        /**
         * Decodes a MahjongChiPengGang message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongChiPengGang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongChiPengGang;

        /**
         * Verifies a MahjongChiPengGang message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongChiPengGang message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongChiPengGang
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongChiPengGang;

        /**
         * Creates a plain object from a MahjongChiPengGang message. Also converts values to other types if specified.
         * @param message MahjongChiPengGang
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongChiPengGang, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongChiPengGang to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongChiPengGang
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Player. */
    interface IPlayer {

        /** Player userId */
        userId?: (number|null);

        /** Player userName */
        userName?: (string|null);

        /** Player headImg */
        headImg?: (string|null);

        /** Player sex */
        sex?: (number|null);

        /** Player clientIpAddr */
        clientIpAddr?: (string|null);

        /** Player currScore */
        currScore?: (number|null);

        /** Player totalScore */
        totalScore?: (number|null);

        /** Player seatIndex */
        seatIndex?: (number|null);

        /** Player piaoX */
        piaoX?: (number|null);

        /** Player queMen */
        queMen?: (number|null);

        /** Player roomOwnerFlag */
        roomOwnerFlag?: (boolean|null);

        /** Player zhuangJiaFlag */
        zhuangJiaFlag?: (boolean|null);

        /** Player readyFlag */
        readyFlag?: (boolean|null);

        /** Player offlineFlag */
        offlineFlag?: (boolean|null);

        /** Player mahjongInHand */
        mahjongInHand?: (number[]|null);

        /** Player mahjongMoPai */
        mahjongMoPai?: (number|null);

        /** Player mahjongOutput */
        mahjongOutput?: (number[]|null);

        /** Player mahjongChiPengGang */
        mahjongChiPengGang?: (msg.IMahjongChiPengGang[]|null);

        /** Player huFlag */
        huFlag?: (boolean|null);
    }

    /** Represents a Player. */
    class Player implements IPlayer {

        /**
         * Constructs a new Player.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IPlayer);

        /** Player userId. */
        public userId: number;

        /** Player userName. */
        public userName: string;

        /** Player headImg. */
        public headImg: string;

        /** Player sex. */
        public sex: number;

        /** Player clientIpAddr. */
        public clientIpAddr: string;

        /** Player currScore. */
        public currScore: number;

        /** Player totalScore. */
        public totalScore: number;

        /** Player seatIndex. */
        public seatIndex: number;

        /** Player piaoX. */
        public piaoX: number;

        /** Player queMen. */
        public queMen: number;

        /** Player roomOwnerFlag. */
        public roomOwnerFlag: boolean;

        /** Player zhuangJiaFlag. */
        public zhuangJiaFlag: boolean;

        /** Player readyFlag. */
        public readyFlag: boolean;

        /** Player offlineFlag. */
        public offlineFlag: boolean;

        /** Player mahjongInHand. */
        public mahjongInHand: number[];

        /** Player mahjongMoPai. */
        public mahjongMoPai: number;

        /** Player mahjongOutput. */
        public mahjongOutput: number[];

        /** Player mahjongChiPengGang. */
        public mahjongChiPengGang: msg.IMahjongChiPengGang[];

        /** Player huFlag. */
        public huFlag: boolean;

        /**
         * Creates a new Player instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Player instance
         */
        public static create(properties?: msg.IPlayer): msg.Player;

        /**
         * Encodes the specified Player message. Does not implicitly {@link msg.Player.verify|verify} messages.
         * @param message Player message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IPlayer, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Player message, length delimited. Does not implicitly {@link msg.Player.verify|verify} messages.
         * @param message Player message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IPlayer, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Player message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns Player
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.Player;

        /**
         * Decodes a Player message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns Player
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.Player;

        /**
         * Verifies a Player message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Player message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Player
         */
        public static fromObject(object: { [k: string]: any }): msg.Player;

        /**
         * Creates a plain object from a Player message. Also converts values to other types if specified.
         * @param message Player
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.Player, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Player to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for Player
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a JoinRoomBroadcast. */
    interface IJoinRoomBroadcast {

        /** JoinRoomBroadcast userId */
        userId?: (number|null);

        /** JoinRoomBroadcast userName */
        userName?: (string|null);

        /** JoinRoomBroadcast headImg */
        headImg?: (string|null);

        /** JoinRoomBroadcast sex */
        sex?: (number|null);

        /** JoinRoomBroadcast clientIpAddr */
        clientIpAddr?: (string|null);

        /** JoinRoomBroadcast seatIndex */
        seatIndex?: (number|null);

        /** JoinRoomBroadcast currScore */
        currScore?: (number|null);

        /** JoinRoomBroadcast totalScore */
        totalScore?: (number|null);
    }

    /** Represents a JoinRoomBroadcast. */
    class JoinRoomBroadcast implements IJoinRoomBroadcast {

        /**
         * Constructs a new JoinRoomBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IJoinRoomBroadcast);

        /** JoinRoomBroadcast userId. */
        public userId: number;

        /** JoinRoomBroadcast userName. */
        public userName: string;

        /** JoinRoomBroadcast headImg. */
        public headImg: string;

        /** JoinRoomBroadcast sex. */
        public sex: number;

        /** JoinRoomBroadcast clientIpAddr. */
        public clientIpAddr: string;

        /** JoinRoomBroadcast seatIndex. */
        public seatIndex: number;

        /** JoinRoomBroadcast currScore. */
        public currScore: number;

        /** JoinRoomBroadcast totalScore. */
        public totalScore: number;

        /**
         * Creates a new JoinRoomBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns JoinRoomBroadcast instance
         */
        public static create(properties?: msg.IJoinRoomBroadcast): msg.JoinRoomBroadcast;

        /**
         * Encodes the specified JoinRoomBroadcast message. Does not implicitly {@link msg.JoinRoomBroadcast.verify|verify} messages.
         * @param message JoinRoomBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IJoinRoomBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified JoinRoomBroadcast message, length delimited. Does not implicitly {@link msg.JoinRoomBroadcast.verify|verify} messages.
         * @param message JoinRoomBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IJoinRoomBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a JoinRoomBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns JoinRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.JoinRoomBroadcast;

        /**
         * Decodes a JoinRoomBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns JoinRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.JoinRoomBroadcast;

        /**
         * Verifies a JoinRoomBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a JoinRoomBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns JoinRoomBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.JoinRoomBroadcast;

        /**
         * Creates a plain object from a JoinRoomBroadcast message. Also converts values to other types if specified.
         * @param message JoinRoomBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.JoinRoomBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this JoinRoomBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for JoinRoomBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DissolveTheRoomCmd. */
    interface IDissolveTheRoomCmd {

        /** DissolveTheRoomCmd reason */
        reason?: (number|null);
    }

    /** Represents a DissolveTheRoomCmd. */
    class DissolveTheRoomCmd implements IDissolveTheRoomCmd {

        /**
         * Constructs a new DissolveTheRoomCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IDissolveTheRoomCmd);

        /** DissolveTheRoomCmd reason. */
        public reason: number;

        /**
         * Creates a new DissolveTheRoomCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DissolveTheRoomCmd instance
         */
        public static create(properties?: msg.IDissolveTheRoomCmd): msg.DissolveTheRoomCmd;

        /**
         * Encodes the specified DissolveTheRoomCmd message. Does not implicitly {@link msg.DissolveTheRoomCmd.verify|verify} messages.
         * @param message DissolveTheRoomCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IDissolveTheRoomCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DissolveTheRoomCmd message, length delimited. Does not implicitly {@link msg.DissolveTheRoomCmd.verify|verify} messages.
         * @param message DissolveTheRoomCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IDissolveTheRoomCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DissolveTheRoomCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DissolveTheRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolveTheRoomCmd;

        /**
         * Decodes a DissolveTheRoomCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DissolveTheRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolveTheRoomCmd;

        /**
         * Verifies a DissolveTheRoomCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DissolveTheRoomCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DissolveTheRoomCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.DissolveTheRoomCmd;

        /**
         * Creates a plain object from a DissolveTheRoomCmd message. Also converts values to other types if specified.
         * @param message DissolveTheRoomCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.DissolveTheRoomCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DissolveTheRoomCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DissolveTheRoomCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DissolveTheRoomResult. */
    interface IDissolveTheRoomResult {

        /** DissolveTheRoomResult reason */
        reason?: (number|null);

        /** DissolveTheRoomResult ok */
        ok?: (boolean|null);
    }

    /** Represents a DissolveTheRoomResult. */
    class DissolveTheRoomResult implements IDissolveTheRoomResult {

        /**
         * Constructs a new DissolveTheRoomResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IDissolveTheRoomResult);

        /** DissolveTheRoomResult reason. */
        public reason: number;

        /** DissolveTheRoomResult ok. */
        public ok: boolean;

        /**
         * Creates a new DissolveTheRoomResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DissolveTheRoomResult instance
         */
        public static create(properties?: msg.IDissolveTheRoomResult): msg.DissolveTheRoomResult;

        /**
         * Encodes the specified DissolveTheRoomResult message. Does not implicitly {@link msg.DissolveTheRoomResult.verify|verify} messages.
         * @param message DissolveTheRoomResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IDissolveTheRoomResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DissolveTheRoomResult message, length delimited. Does not implicitly {@link msg.DissolveTheRoomResult.verify|verify} messages.
         * @param message DissolveTheRoomResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IDissolveTheRoomResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DissolveTheRoomResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DissolveTheRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolveTheRoomResult;

        /**
         * Decodes a DissolveTheRoomResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DissolveTheRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolveTheRoomResult;

        /**
         * Verifies a DissolveTheRoomResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DissolveTheRoomResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DissolveTheRoomResult
         */
        public static fromObject(object: { [k: string]: any }): msg.DissolveTheRoomResult;

        /**
         * Creates a plain object from a DissolveTheRoomResult message. Also converts values to other types if specified.
         * @param message DissolveTheRoomResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.DissolveTheRoomResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DissolveTheRoomResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DissolveTheRoomResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DissolveTheRoomBroadcast. */
    interface IDissolveTheRoomBroadcast {

        /** DissolveTheRoomBroadcast fromUserId */
        fromUserId?: (number|null);

        /** DissolveTheRoomBroadcast fromUserName */
        fromUserName?: (string|null);

        /** DissolveTheRoomBroadcast reason */
        reason?: (number|null);

        /** 当前牌局索引 */
        currRoundIndex?: (number|null);

        /** DissolveTheRoomBroadcast remainTime */
        remainTime?: (number|null);

        /** DissolveTheRoomBroadcast waiting4User */
        waiting4User?: (msg.DissolveTheRoomBroadcast.IWaiting4User[]|null);
    }

    /** Represents a DissolveTheRoomBroadcast. */
    class DissolveTheRoomBroadcast implements IDissolveTheRoomBroadcast {

        /**
         * Constructs a new DissolveTheRoomBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IDissolveTheRoomBroadcast);

        /** DissolveTheRoomBroadcast fromUserId. */
        public fromUserId: number;

        /** DissolveTheRoomBroadcast fromUserName. */
        public fromUserName: string;

        /** DissolveTheRoomBroadcast reason. */
        public reason: number;

        /** 当前牌局索引 */
        public currRoundIndex: number;

        /** DissolveTheRoomBroadcast remainTime. */
        public remainTime: number;

        /** DissolveTheRoomBroadcast waiting4User. */
        public waiting4User: msg.DissolveTheRoomBroadcast.IWaiting4User[];

        /**
         * Creates a new DissolveTheRoomBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DissolveTheRoomBroadcast instance
         */
        public static create(properties?: msg.IDissolveTheRoomBroadcast): msg.DissolveTheRoomBroadcast;

        /**
         * Encodes the specified DissolveTheRoomBroadcast message. Does not implicitly {@link msg.DissolveTheRoomBroadcast.verify|verify} messages.
         * @param message DissolveTheRoomBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IDissolveTheRoomBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DissolveTheRoomBroadcast message, length delimited. Does not implicitly {@link msg.DissolveTheRoomBroadcast.verify|verify} messages.
         * @param message DissolveTheRoomBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IDissolveTheRoomBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DissolveTheRoomBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DissolveTheRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolveTheRoomBroadcast;

        /**
         * Decodes a DissolveTheRoomBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DissolveTheRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolveTheRoomBroadcast;

        /**
         * Verifies a DissolveTheRoomBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DissolveTheRoomBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DissolveTheRoomBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.DissolveTheRoomBroadcast;

        /**
         * Creates a plain object from a DissolveTheRoomBroadcast message. Also converts values to other types if specified.
         * @param message DissolveTheRoomBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.DissolveTheRoomBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DissolveTheRoomBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DissolveTheRoomBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace DissolveTheRoomBroadcast {

        /** Properties of a Waiting4User. */
        interface IWaiting4User {

            /** Waiting4User userId */
            userId?: (number|null);

            /** Waiting4User userName */
            userName?: (string|null);

            /** Waiting4User headImg */
            headImg?: (string|null);

            /** Waiting4User roomOwnerFlag */
            roomOwnerFlag?: (boolean|null);

            /** Waiting4User seatIndex */
            seatIndex?: (number|null);

            /** Waiting4User yes */
            yes?: (number|null);
        }

        /** Represents a Waiting4User. */
        class Waiting4User implements IWaiting4User {

            /**
             * Constructs a new Waiting4User.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.DissolveTheRoomBroadcast.IWaiting4User);

            /** Waiting4User userId. */
            public userId: number;

            /** Waiting4User userName. */
            public userName: string;

            /** Waiting4User headImg. */
            public headImg: string;

            /** Waiting4User roomOwnerFlag. */
            public roomOwnerFlag: boolean;

            /** Waiting4User seatIndex. */
            public seatIndex: number;

            /** Waiting4User yes. */
            public yes: number;

            /**
             * Creates a new Waiting4User instance using the specified properties.
             * @param [properties] Properties to set
             * @returns Waiting4User instance
             */
            public static create(properties?: msg.DissolveTheRoomBroadcast.IWaiting4User): msg.DissolveTheRoomBroadcast.Waiting4User;

            /**
             * Encodes the specified Waiting4User message. Does not implicitly {@link msg.DissolveTheRoomBroadcast.Waiting4User.verify|verify} messages.
             * @param message Waiting4User message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.DissolveTheRoomBroadcast.IWaiting4User, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified Waiting4User message, length delimited. Does not implicitly {@link msg.DissolveTheRoomBroadcast.Waiting4User.verify|verify} messages.
             * @param message Waiting4User message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.DissolveTheRoomBroadcast.IWaiting4User, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a Waiting4User message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns Waiting4User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolveTheRoomBroadcast.Waiting4User;

            /**
             * Decodes a Waiting4User message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns Waiting4User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolveTheRoomBroadcast.Waiting4User;

            /**
             * Verifies a Waiting4User message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a Waiting4User message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns Waiting4User
             */
            public static fromObject(object: { [k: string]: any }): msg.DissolveTheRoomBroadcast.Waiting4User;

            /**
             * Creates a plain object from a Waiting4User message. Also converts values to other types if specified.
             * @param message Waiting4User
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.DissolveTheRoomBroadcast.Waiting4User, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this Waiting4User to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for Waiting4User
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a DissolutionVoteCmd. */
    interface IDissolutionVoteCmd {

        /** DissolutionVoteCmd yes */
        yes?: (number|null);
    }

    /** Represents a DissolutionVoteCmd. */
    class DissolutionVoteCmd implements IDissolutionVoteCmd {

        /**
         * Constructs a new DissolutionVoteCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IDissolutionVoteCmd);

        /** DissolutionVoteCmd yes. */
        public yes: number;

        /**
         * Creates a new DissolutionVoteCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DissolutionVoteCmd instance
         */
        public static create(properties?: msg.IDissolutionVoteCmd): msg.DissolutionVoteCmd;

        /**
         * Encodes the specified DissolutionVoteCmd message. Does not implicitly {@link msg.DissolutionVoteCmd.verify|verify} messages.
         * @param message DissolutionVoteCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IDissolutionVoteCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DissolutionVoteCmd message, length delimited. Does not implicitly {@link msg.DissolutionVoteCmd.verify|verify} messages.
         * @param message DissolutionVoteCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IDissolutionVoteCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DissolutionVoteCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DissolutionVoteCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolutionVoteCmd;

        /**
         * Decodes a DissolutionVoteCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DissolutionVoteCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolutionVoteCmd;

        /**
         * Verifies a DissolutionVoteCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DissolutionVoteCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DissolutionVoteCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.DissolutionVoteCmd;

        /**
         * Creates a plain object from a DissolutionVoteCmd message. Also converts values to other types if specified.
         * @param message DissolutionVoteCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.DissolutionVoteCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DissolutionVoteCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DissolutionVoteCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DissolutionVoteResult. */
    interface IDissolutionVoteResult {

        /** DissolutionVoteResult yes */
        yes?: (number|null);

        /** DissolutionVoteResult ok */
        ok?: (boolean|null);
    }

    /** Represents a DissolutionVoteResult. */
    class DissolutionVoteResult implements IDissolutionVoteResult {

        /**
         * Constructs a new DissolutionVoteResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IDissolutionVoteResult);

        /** DissolutionVoteResult yes. */
        public yes: number;

        /** DissolutionVoteResult ok. */
        public ok: boolean;

        /**
         * Creates a new DissolutionVoteResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DissolutionVoteResult instance
         */
        public static create(properties?: msg.IDissolutionVoteResult): msg.DissolutionVoteResult;

        /**
         * Encodes the specified DissolutionVoteResult message. Does not implicitly {@link msg.DissolutionVoteResult.verify|verify} messages.
         * @param message DissolutionVoteResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IDissolutionVoteResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DissolutionVoteResult message, length delimited. Does not implicitly {@link msg.DissolutionVoteResult.verify|verify} messages.
         * @param message DissolutionVoteResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IDissolutionVoteResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DissolutionVoteResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DissolutionVoteResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolutionVoteResult;

        /**
         * Decodes a DissolutionVoteResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DissolutionVoteResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolutionVoteResult;

        /**
         * Verifies a DissolutionVoteResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DissolutionVoteResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DissolutionVoteResult
         */
        public static fromObject(object: { [k: string]: any }): msg.DissolutionVoteResult;

        /**
         * Creates a plain object from a DissolutionVoteResult message. Also converts values to other types if specified.
         * @param message DissolutionVoteResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.DissolutionVoteResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DissolutionVoteResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DissolutionVoteResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DissolutionVoteBroadcast. */
    interface IDissolutionVoteBroadcast {

        /** DissolutionVoteBroadcast userId */
        userId?: (number|null);

        /** DissolutionVoteBroadcast yes */
        yes?: (number|null);
    }

    /** Represents a DissolutionVoteBroadcast. */
    class DissolutionVoteBroadcast implements IDissolutionVoteBroadcast {

        /**
         * Constructs a new DissolutionVoteBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IDissolutionVoteBroadcast);

        /** DissolutionVoteBroadcast userId. */
        public userId: number;

        /** DissolutionVoteBroadcast yes. */
        public yes: number;

        /**
         * Creates a new DissolutionVoteBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DissolutionVoteBroadcast instance
         */
        public static create(properties?: msg.IDissolutionVoteBroadcast): msg.DissolutionVoteBroadcast;

        /**
         * Encodes the specified DissolutionVoteBroadcast message. Does not implicitly {@link msg.DissolutionVoteBroadcast.verify|verify} messages.
         * @param message DissolutionVoteBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IDissolutionVoteBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DissolutionVoteBroadcast message, length delimited. Does not implicitly {@link msg.DissolutionVoteBroadcast.verify|verify} messages.
         * @param message DissolutionVoteBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IDissolutionVoteBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DissolutionVoteBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DissolutionVoteBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolutionVoteBroadcast;

        /**
         * Decodes a DissolutionVoteBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DissolutionVoteBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolutionVoteBroadcast;

        /**
         * Verifies a DissolutionVoteBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DissolutionVoteBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DissolutionVoteBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.DissolutionVoteBroadcast;

        /**
         * Creates a plain object from a DissolutionVoteBroadcast message. Also converts values to other types if specified.
         * @param message DissolutionVoteBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.DissolutionVoteBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DissolutionVoteBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DissolutionVoteBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DissolveSuccezzBroadcast. */
    interface IDissolveSuccezzBroadcast {
    }

    /** Represents a DissolveSuccezzBroadcast. */
    class DissolveSuccezzBroadcast implements IDissolveSuccezzBroadcast {

        /**
         * Constructs a new DissolveSuccezzBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IDissolveSuccezzBroadcast);

        /**
         * Creates a new DissolveSuccezzBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DissolveSuccezzBroadcast instance
         */
        public static create(properties?: msg.IDissolveSuccezzBroadcast): msg.DissolveSuccezzBroadcast;

        /**
         * Encodes the specified DissolveSuccezzBroadcast message. Does not implicitly {@link msg.DissolveSuccezzBroadcast.verify|verify} messages.
         * @param message DissolveSuccezzBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IDissolveSuccezzBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified DissolveSuccezzBroadcast message, length delimited. Does not implicitly {@link msg.DissolveSuccezzBroadcast.verify|verify} messages.
         * @param message DissolveSuccezzBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IDissolveSuccezzBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DissolveSuccezzBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns DissolveSuccezzBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.DissolveSuccezzBroadcast;

        /**
         * Decodes a DissolveSuccezzBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns DissolveSuccezzBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.DissolveSuccezzBroadcast;

        /**
         * Verifies a DissolveSuccezzBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a DissolveSuccezzBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns DissolveSuccezzBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.DissolveSuccezzBroadcast;

        /**
         * Creates a plain object from a DissolveSuccezzBroadcast message. Also converts values to other types if specified.
         * @param message DissolveSuccezzBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.DissolveSuccezzBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this DissolveSuccezzBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for DissolveSuccezzBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FireAPlayerCmd. */
    interface IFireAPlayerCmd {

        /** FireAPlayerCmd targetUserId */
        targetUserId?: (number|null);
    }

    /** Represents a FireAPlayerCmd. */
    class FireAPlayerCmd implements IFireAPlayerCmd {

        /**
         * Constructs a new FireAPlayerCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IFireAPlayerCmd);

        /** FireAPlayerCmd targetUserId. */
        public targetUserId: number;

        /**
         * Creates a new FireAPlayerCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FireAPlayerCmd instance
         */
        public static create(properties?: msg.IFireAPlayerCmd): msg.FireAPlayerCmd;

        /**
         * Encodes the specified FireAPlayerCmd message. Does not implicitly {@link msg.FireAPlayerCmd.verify|verify} messages.
         * @param message FireAPlayerCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IFireAPlayerCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FireAPlayerCmd message, length delimited. Does not implicitly {@link msg.FireAPlayerCmd.verify|verify} messages.
         * @param message FireAPlayerCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IFireAPlayerCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FireAPlayerCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FireAPlayerCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.FireAPlayerCmd;

        /**
         * Decodes a FireAPlayerCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FireAPlayerCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.FireAPlayerCmd;

        /**
         * Verifies a FireAPlayerCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FireAPlayerCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FireAPlayerCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.FireAPlayerCmd;

        /**
         * Creates a plain object from a FireAPlayerCmd message. Also converts values to other types if specified.
         * @param message FireAPlayerCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.FireAPlayerCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FireAPlayerCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FireAPlayerCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FireAPlayerResult. */
    interface IFireAPlayerResult {

        /** FireAPlayerResult targetUserId */
        targetUserId?: (number|null);

        /** FireAPlayerResult ok */
        ok?: (boolean|null);
    }

    /** Represents a FireAPlayerResult. */
    class FireAPlayerResult implements IFireAPlayerResult {

        /**
         * Constructs a new FireAPlayerResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IFireAPlayerResult);

        /** FireAPlayerResult targetUserId. */
        public targetUserId: number;

        /** FireAPlayerResult ok. */
        public ok: boolean;

        /**
         * Creates a new FireAPlayerResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FireAPlayerResult instance
         */
        public static create(properties?: msg.IFireAPlayerResult): msg.FireAPlayerResult;

        /**
         * Encodes the specified FireAPlayerResult message. Does not implicitly {@link msg.FireAPlayerResult.verify|verify} messages.
         * @param message FireAPlayerResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IFireAPlayerResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FireAPlayerResult message, length delimited. Does not implicitly {@link msg.FireAPlayerResult.verify|verify} messages.
         * @param message FireAPlayerResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IFireAPlayerResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FireAPlayerResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FireAPlayerResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.FireAPlayerResult;

        /**
         * Decodes a FireAPlayerResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FireAPlayerResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.FireAPlayerResult;

        /**
         * Verifies a FireAPlayerResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FireAPlayerResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FireAPlayerResult
         */
        public static fromObject(object: { [k: string]: any }): msg.FireAPlayerResult;

        /**
         * Creates a plain object from a FireAPlayerResult message. Also converts values to other types if specified.
         * @param message FireAPlayerResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.FireAPlayerResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FireAPlayerResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FireAPlayerResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a FireAPlayerBroadcast. */
    interface IFireAPlayerBroadcast {

        /** FireAPlayerBroadcast targetUserId */
        targetUserId?: (number|null);
    }

    /** Represents a FireAPlayerBroadcast. */
    class FireAPlayerBroadcast implements IFireAPlayerBroadcast {

        /**
         * Constructs a new FireAPlayerBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IFireAPlayerBroadcast);

        /** FireAPlayerBroadcast targetUserId. */
        public targetUserId: number;

        /**
         * Creates a new FireAPlayerBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FireAPlayerBroadcast instance
         */
        public static create(properties?: msg.IFireAPlayerBroadcast): msg.FireAPlayerBroadcast;

        /**
         * Encodes the specified FireAPlayerBroadcast message. Does not implicitly {@link msg.FireAPlayerBroadcast.verify|verify} messages.
         * @param message FireAPlayerBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IFireAPlayerBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FireAPlayerBroadcast message, length delimited. Does not implicitly {@link msg.FireAPlayerBroadcast.verify|verify} messages.
         * @param message FireAPlayerBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IFireAPlayerBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FireAPlayerBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns FireAPlayerBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.FireAPlayerBroadcast;

        /**
         * Decodes a FireAPlayerBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns FireAPlayerBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.FireAPlayerBroadcast;

        /**
         * Verifies a FireAPlayerBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FireAPlayerBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FireAPlayerBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.FireAPlayerBroadcast;

        /**
         * Creates a plain object from a FireAPlayerBroadcast message. Also converts values to other types if specified.
         * @param message FireAPlayerBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.FireAPlayerBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FireAPlayerBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for FireAPlayerBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a QuitRoomCmd. */
    interface IQuitRoomCmd {
    }

    /** Represents a QuitRoomCmd. */
    class QuitRoomCmd implements IQuitRoomCmd {

        /**
         * Constructs a new QuitRoomCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IQuitRoomCmd);

        /**
         * Creates a new QuitRoomCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns QuitRoomCmd instance
         */
        public static create(properties?: msg.IQuitRoomCmd): msg.QuitRoomCmd;

        /**
         * Encodes the specified QuitRoomCmd message. Does not implicitly {@link msg.QuitRoomCmd.verify|verify} messages.
         * @param message QuitRoomCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IQuitRoomCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified QuitRoomCmd message, length delimited. Does not implicitly {@link msg.QuitRoomCmd.verify|verify} messages.
         * @param message QuitRoomCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IQuitRoomCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuitRoomCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns QuitRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.QuitRoomCmd;

        /**
         * Decodes a QuitRoomCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns QuitRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.QuitRoomCmd;

        /**
         * Verifies a QuitRoomCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a QuitRoomCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns QuitRoomCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.QuitRoomCmd;

        /**
         * Creates a plain object from a QuitRoomCmd message. Also converts values to other types if specified.
         * @param message QuitRoomCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.QuitRoomCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this QuitRoomCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for QuitRoomCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a QuitRoomResult. */
    interface IQuitRoomResult {

        /** QuitRoomResult ok */
        ok?: (boolean|null);
    }

    /** Represents a QuitRoomResult. */
    class QuitRoomResult implements IQuitRoomResult {

        /**
         * Constructs a new QuitRoomResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IQuitRoomResult);

        /** QuitRoomResult ok. */
        public ok: boolean;

        /**
         * Creates a new QuitRoomResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns QuitRoomResult instance
         */
        public static create(properties?: msg.IQuitRoomResult): msg.QuitRoomResult;

        /**
         * Encodes the specified QuitRoomResult message. Does not implicitly {@link msg.QuitRoomResult.verify|verify} messages.
         * @param message QuitRoomResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IQuitRoomResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified QuitRoomResult message, length delimited. Does not implicitly {@link msg.QuitRoomResult.verify|verify} messages.
         * @param message QuitRoomResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IQuitRoomResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuitRoomResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns QuitRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.QuitRoomResult;

        /**
         * Decodes a QuitRoomResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns QuitRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.QuitRoomResult;

        /**
         * Verifies a QuitRoomResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a QuitRoomResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns QuitRoomResult
         */
        public static fromObject(object: { [k: string]: any }): msg.QuitRoomResult;

        /**
         * Creates a plain object from a QuitRoomResult message. Also converts values to other types if specified.
         * @param message QuitRoomResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.QuitRoomResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this QuitRoomResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for QuitRoomResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a QuitRoomBroadcast. */
    interface IQuitRoomBroadcast {

        /** QuitRoomBroadcast fromUserId */
        fromUserId?: (number|null);
    }

    /** Represents a QuitRoomBroadcast. */
    class QuitRoomBroadcast implements IQuitRoomBroadcast {

        /**
         * Constructs a new QuitRoomBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IQuitRoomBroadcast);

        /** QuitRoomBroadcast fromUserId. */
        public fromUserId: number;

        /**
         * Creates a new QuitRoomBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns QuitRoomBroadcast instance
         */
        public static create(properties?: msg.IQuitRoomBroadcast): msg.QuitRoomBroadcast;

        /**
         * Encodes the specified QuitRoomBroadcast message. Does not implicitly {@link msg.QuitRoomBroadcast.verify|verify} messages.
         * @param message QuitRoomBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IQuitRoomBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified QuitRoomBroadcast message, length delimited. Does not implicitly {@link msg.QuitRoomBroadcast.verify|verify} messages.
         * @param message QuitRoomBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IQuitRoomBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuitRoomBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns QuitRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.QuitRoomBroadcast;

        /**
         * Decodes a QuitRoomBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns QuitRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.QuitRoomBroadcast;

        /**
         * Verifies a QuitRoomBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a QuitRoomBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns QuitRoomBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.QuitRoomBroadcast;

        /**
         * Creates a plain object from a QuitRoomBroadcast message. Also converts values to other types if specified.
         * @param message QuitRoomBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.QuitRoomBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this QuitRoomBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for QuitRoomBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SyncRoomDataCmd. */
    interface ISyncRoomDataCmd {
    }

    /** Represents a SyncRoomDataCmd. */
    class SyncRoomDataCmd implements ISyncRoomDataCmd {

        /**
         * Constructs a new SyncRoomDataCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.ISyncRoomDataCmd);

        /**
         * Creates a new SyncRoomDataCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SyncRoomDataCmd instance
         */
        public static create(properties?: msg.ISyncRoomDataCmd): msg.SyncRoomDataCmd;

        /**
         * Encodes the specified SyncRoomDataCmd message. Does not implicitly {@link msg.SyncRoomDataCmd.verify|verify} messages.
         * @param message SyncRoomDataCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.ISyncRoomDataCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SyncRoomDataCmd message, length delimited. Does not implicitly {@link msg.SyncRoomDataCmd.verify|verify} messages.
         * @param message SyncRoomDataCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.ISyncRoomDataCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SyncRoomDataCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SyncRoomDataCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.SyncRoomDataCmd;

        /**
         * Decodes a SyncRoomDataCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SyncRoomDataCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.SyncRoomDataCmd;

        /**
         * Verifies a SyncRoomDataCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SyncRoomDataCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SyncRoomDataCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.SyncRoomDataCmd;

        /**
         * Creates a plain object from a SyncRoomDataCmd message. Also converts values to other types if specified.
         * @param message SyncRoomDataCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.SyncRoomDataCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SyncRoomDataCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SyncRoomDataCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SyncRoomDataResult. */
    interface ISyncRoomDataResult {

        /** SyncRoomDataResult roomId */
        roomId?: (number|null);

        /** SyncRoomDataResult gameType0 */
        gameType0?: (number|null);

        /** SyncRoomDataResult gameType1 */
        gameType1?: (number|null);

        /** SyncRoomDataResult roomCreateTime */
        roomCreateTime?: (number|Long|null);

        /** SyncRoomDataResult roomOwnerId */
        roomOwnerId?: (number|null);

        /** SyncRoomDataResult ruleItem */
        ruleItem?: (msg.IKeyAndVal[]|null);

        /** SyncRoomDataResult currRoundIndex */
        currRoundIndex?: (number|null);

        /** SyncRoomDataResult currActUserId */
        currActUserId?: (number|null);

        /** SyncRoomDataResult remainCardNum */
        remainCardNum?: (number|null);

        /** SyncRoomDataResult remainTime */
        remainTime?: (number|null);

        /** SyncRoomDataResult player */
        player?: (msg.IPlayer[]|null);
    }

    /** Represents a SyncRoomDataResult. */
    class SyncRoomDataResult implements ISyncRoomDataResult {

        /**
         * Constructs a new SyncRoomDataResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.ISyncRoomDataResult);

        /** SyncRoomDataResult roomId. */
        public roomId: number;

        /** SyncRoomDataResult gameType0. */
        public gameType0: number;

        /** SyncRoomDataResult gameType1. */
        public gameType1: number;

        /** SyncRoomDataResult roomCreateTime. */
        public roomCreateTime: (number|Long);

        /** SyncRoomDataResult roomOwnerId. */
        public roomOwnerId: number;

        /** SyncRoomDataResult ruleItem. */
        public ruleItem: msg.IKeyAndVal[];

        /** SyncRoomDataResult currRoundIndex. */
        public currRoundIndex: number;

        /** SyncRoomDataResult currActUserId. */
        public currActUserId: number;

        /** SyncRoomDataResult remainCardNum. */
        public remainCardNum: number;

        /** SyncRoomDataResult remainTime. */
        public remainTime: number;

        /** SyncRoomDataResult player. */
        public player: msg.IPlayer[];

        /**
         * Creates a new SyncRoomDataResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns SyncRoomDataResult instance
         */
        public static create(properties?: msg.ISyncRoomDataResult): msg.SyncRoomDataResult;

        /**
         * Encodes the specified SyncRoomDataResult message. Does not implicitly {@link msg.SyncRoomDataResult.verify|verify} messages.
         * @param message SyncRoomDataResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.ISyncRoomDataResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified SyncRoomDataResult message, length delimited. Does not implicitly {@link msg.SyncRoomDataResult.verify|verify} messages.
         * @param message SyncRoomDataResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.ISyncRoomDataResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SyncRoomDataResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns SyncRoomDataResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.SyncRoomDataResult;

        /**
         * Decodes a SyncRoomDataResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns SyncRoomDataResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.SyncRoomDataResult;

        /**
         * Verifies a SyncRoomDataResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a SyncRoomDataResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns SyncRoomDataResult
         */
        public static fromObject(object: { [k: string]: any }): msg.SyncRoomDataResult;

        /**
         * Creates a plain object from a SyncRoomDataResult message. Also converts values to other types if specified.
         * @param message SyncRoomDataResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.SyncRoomDataResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this SyncRoomDataResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for SyncRoomDataResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PrepareCmd. */
    interface IPrepareCmd {

        /** PrepareCmd yes */
        yes?: (number|null);
    }

    /** Represents a PrepareCmd. */
    class PrepareCmd implements IPrepareCmd {

        /**
         * Constructs a new PrepareCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IPrepareCmd);

        /** PrepareCmd yes. */
        public yes: number;

        /**
         * Creates a new PrepareCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PrepareCmd instance
         */
        public static create(properties?: msg.IPrepareCmd): msg.PrepareCmd;

        /**
         * Encodes the specified PrepareCmd message. Does not implicitly {@link msg.PrepareCmd.verify|verify} messages.
         * @param message PrepareCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IPrepareCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PrepareCmd message, length delimited. Does not implicitly {@link msg.PrepareCmd.verify|verify} messages.
         * @param message PrepareCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IPrepareCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PrepareCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PrepareCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.PrepareCmd;

        /**
         * Decodes a PrepareCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PrepareCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.PrepareCmd;

        /**
         * Verifies a PrepareCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PrepareCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PrepareCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.PrepareCmd;

        /**
         * Creates a plain object from a PrepareCmd message. Also converts values to other types if specified.
         * @param message PrepareCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.PrepareCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PrepareCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PrepareCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PrepareResult. */
    interface IPrepareResult {

        /** PrepareResult yes */
        yes?: (number|null);

        /** PrepareResult ok */
        ok?: (boolean|null);
    }

    /** Represents a PrepareResult. */
    class PrepareResult implements IPrepareResult {

        /**
         * Constructs a new PrepareResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IPrepareResult);

        /** PrepareResult yes. */
        public yes: number;

        /** PrepareResult ok. */
        public ok: boolean;

        /**
         * Creates a new PrepareResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PrepareResult instance
         */
        public static create(properties?: msg.IPrepareResult): msg.PrepareResult;

        /**
         * Encodes the specified PrepareResult message. Does not implicitly {@link msg.PrepareResult.verify|verify} messages.
         * @param message PrepareResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IPrepareResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PrepareResult message, length delimited. Does not implicitly {@link msg.PrepareResult.verify|verify} messages.
         * @param message PrepareResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IPrepareResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PrepareResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PrepareResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.PrepareResult;

        /**
         * Decodes a PrepareResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PrepareResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.PrepareResult;

        /**
         * Verifies a PrepareResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PrepareResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PrepareResult
         */
        public static fromObject(object: { [k: string]: any }): msg.PrepareResult;

        /**
         * Creates a plain object from a PrepareResult message. Also converts values to other types if specified.
         * @param message PrepareResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.PrepareResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PrepareResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PrepareResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PrepareBroadcast. */
    interface IPrepareBroadcast {

        /** PrepareBroadcast userId */
        userId?: (number|null);

        /** PrepareBroadcast yes */
        yes?: (number|null);

        /** PrepareBroadcast allReady */
        allReady?: (boolean|null);
    }

    /** Represents a PrepareBroadcast. */
    class PrepareBroadcast implements IPrepareBroadcast {

        /**
         * Constructs a new PrepareBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IPrepareBroadcast);

        /** PrepareBroadcast userId. */
        public userId: number;

        /** PrepareBroadcast yes. */
        public yes: number;

        /** PrepareBroadcast allReady. */
        public allReady: boolean;

        /**
         * Creates a new PrepareBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PrepareBroadcast instance
         */
        public static create(properties?: msg.IPrepareBroadcast): msg.PrepareBroadcast;

        /**
         * Encodes the specified PrepareBroadcast message. Does not implicitly {@link msg.PrepareBroadcast.verify|verify} messages.
         * @param message PrepareBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IPrepareBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PrepareBroadcast message, length delimited. Does not implicitly {@link msg.PrepareBroadcast.verify|verify} messages.
         * @param message PrepareBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IPrepareBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PrepareBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PrepareBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.PrepareBroadcast;

        /**
         * Decodes a PrepareBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PrepareBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.PrepareBroadcast;

        /**
         * Verifies a PrepareBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PrepareBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PrepareBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.PrepareBroadcast;

        /**
         * Creates a plain object from a PrepareBroadcast message. Also converts values to other types if specified.
         * @param message PrepareBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.PrepareBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PrepareBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PrepareBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an OfficialStartCmd. */
    interface IOfficialStartCmd {
    }

    /** Represents an OfficialStartCmd. */
    class OfficialStartCmd implements IOfficialStartCmd {

        /**
         * Constructs a new OfficialStartCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IOfficialStartCmd);

        /**
         * Creates a new OfficialStartCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OfficialStartCmd instance
         */
        public static create(properties?: msg.IOfficialStartCmd): msg.OfficialStartCmd;

        /**
         * Encodes the specified OfficialStartCmd message. Does not implicitly {@link msg.OfficialStartCmd.verify|verify} messages.
         * @param message OfficialStartCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IOfficialStartCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OfficialStartCmd message, length delimited. Does not implicitly {@link msg.OfficialStartCmd.verify|verify} messages.
         * @param message OfficialStartCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IOfficialStartCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OfficialStartCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OfficialStartCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.OfficialStartCmd;

        /**
         * Decodes an OfficialStartCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OfficialStartCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.OfficialStartCmd;

        /**
         * Verifies an OfficialStartCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an OfficialStartCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OfficialStartCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.OfficialStartCmd;

        /**
         * Creates a plain object from an OfficialStartCmd message. Also converts values to other types if specified.
         * @param message OfficialStartCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.OfficialStartCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OfficialStartCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for OfficialStartCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an OfficialStartResult. */
    interface IOfficialStartResult {

        /** OfficialStartResult ok */
        ok?: (boolean|null);
    }

    /** Represents an OfficialStartResult. */
    class OfficialStartResult implements IOfficialStartResult {

        /**
         * Constructs a new OfficialStartResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IOfficialStartResult);

        /** OfficialStartResult ok. */
        public ok: boolean;

        /**
         * Creates a new OfficialStartResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OfficialStartResult instance
         */
        public static create(properties?: msg.IOfficialStartResult): msg.OfficialStartResult;

        /**
         * Encodes the specified OfficialStartResult message. Does not implicitly {@link msg.OfficialStartResult.verify|verify} messages.
         * @param message OfficialStartResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IOfficialStartResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OfficialStartResult message, length delimited. Does not implicitly {@link msg.OfficialStartResult.verify|verify} messages.
         * @param message OfficialStartResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IOfficialStartResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OfficialStartResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OfficialStartResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.OfficialStartResult;

        /**
         * Decodes an OfficialStartResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OfficialStartResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.OfficialStartResult;

        /**
         * Verifies an OfficialStartResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an OfficialStartResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OfficialStartResult
         */
        public static fromObject(object: { [k: string]: any }): msg.OfficialStartResult;

        /**
         * Creates a plain object from an OfficialStartResult message. Also converts values to other types if specified.
         * @param message OfficialStartResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.OfficialStartResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OfficialStartResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for OfficialStartResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an OfficialStartBroadcast. */
    interface IOfficialStartBroadcast {
    }

    /** Represents an OfficialStartBroadcast. */
    class OfficialStartBroadcast implements IOfficialStartBroadcast {

        /**
         * Constructs a new OfficialStartBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IOfficialStartBroadcast);

        /**
         * Creates a new OfficialStartBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OfficialStartBroadcast instance
         */
        public static create(properties?: msg.IOfficialStartBroadcast): msg.OfficialStartBroadcast;

        /**
         * Encodes the specified OfficialStartBroadcast message. Does not implicitly {@link msg.OfficialStartBroadcast.verify|verify} messages.
         * @param message OfficialStartBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IOfficialStartBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OfficialStartBroadcast message, length delimited. Does not implicitly {@link msg.OfficialStartBroadcast.verify|verify} messages.
         * @param message OfficialStartBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IOfficialStartBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OfficialStartBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OfficialStartBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.OfficialStartBroadcast;

        /**
         * Decodes an OfficialStartBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OfficialStartBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.OfficialStartBroadcast;

        /**
         * Verifies an OfficialStartBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an OfficialStartBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OfficialStartBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.OfficialStartBroadcast;

        /**
         * Creates a plain object from an OfficialStartBroadcast message. Also converts values to other types if specified.
         * @param message OfficialStartBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.OfficialStartBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OfficialStartBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for OfficialStartBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RoundStartedBroadcast. */
    interface IRoundStartedBroadcast {

        /** RoundStartedBroadcast currRoundIndex */
        currRoundIndex?: (number|null);

        /** RoundStartedBroadcast zhuangJiaUserId */
        zhuangJiaUserId?: (number|null);
    }

    /** Represents a RoundStartedBroadcast. */
    class RoundStartedBroadcast implements IRoundStartedBroadcast {

        /**
         * Constructs a new RoundStartedBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IRoundStartedBroadcast);

        /** RoundStartedBroadcast currRoundIndex. */
        public currRoundIndex: number;

        /** RoundStartedBroadcast zhuangJiaUserId. */
        public zhuangJiaUserId: number;

        /**
         * Creates a new RoundStartedBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RoundStartedBroadcast instance
         */
        public static create(properties?: msg.IRoundStartedBroadcast): msg.RoundStartedBroadcast;

        /**
         * Encodes the specified RoundStartedBroadcast message. Does not implicitly {@link msg.RoundStartedBroadcast.verify|verify} messages.
         * @param message RoundStartedBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IRoundStartedBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified RoundStartedBroadcast message, length delimited. Does not implicitly {@link msg.RoundStartedBroadcast.verify|verify} messages.
         * @param message RoundStartedBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IRoundStartedBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RoundStartedBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RoundStartedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.RoundStartedBroadcast;

        /**
         * Decodes a RoundStartedBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RoundStartedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.RoundStartedBroadcast;

        /**
         * Verifies a RoundStartedBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a RoundStartedBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns RoundStartedBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.RoundStartedBroadcast;

        /**
         * Creates a plain object from a RoundStartedBroadcast message. Also converts values to other types if specified.
         * @param message RoundStartedBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.RoundStartedBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this RoundStartedBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for RoundStartedBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongInHandChangedResult. */
    interface IMahjongInHandChangedResult {

        /** MahjongInHandChangedResult mahjongInHand */
        mahjongInHand?: (number[]|null);

        /** MahjongInHandChangedResult moPai */
        moPai?: (number|null);
    }

    /** Represents a MahjongInHandChangedResult. */
    class MahjongInHandChangedResult implements IMahjongInHandChangedResult {

        /**
         * Constructs a new MahjongInHandChangedResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongInHandChangedResult);

        /** MahjongInHandChangedResult mahjongInHand. */
        public mahjongInHand: number[];

        /** MahjongInHandChangedResult moPai. */
        public moPai: number;

        /**
         * Creates a new MahjongInHandChangedResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongInHandChangedResult instance
         */
        public static create(properties?: msg.IMahjongInHandChangedResult): msg.MahjongInHandChangedResult;

        /**
         * Encodes the specified MahjongInHandChangedResult message. Does not implicitly {@link msg.MahjongInHandChangedResult.verify|verify} messages.
         * @param message MahjongInHandChangedResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongInHandChangedResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongInHandChangedResult message, length delimited. Does not implicitly {@link msg.MahjongInHandChangedResult.verify|verify} messages.
         * @param message MahjongInHandChangedResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongInHandChangedResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongInHandChangedResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongInHandChangedResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongInHandChangedResult;

        /**
         * Decodes a MahjongInHandChangedResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongInHandChangedResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongInHandChangedResult;

        /**
         * Verifies a MahjongInHandChangedResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongInHandChangedResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongInHandChangedResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongInHandChangedResult;

        /**
         * Creates a plain object from a MahjongInHandChangedResult message. Also converts values to other types if specified.
         * @param message MahjongInHandChangedResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongInHandChangedResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongInHandChangedResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongInHandChangedResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongInHandChangedBroadcast. */
    interface IMahjongInHandChangedBroadcast {

        /** MahjongInHandChangedBroadcast userId */
        userId?: (number|null);

        /** MahjongInHandChangedBroadcast mahjongInHand */
        mahjongInHand?: (number[]|null);

        /** MahjongInHandChangedBroadcast moPai */
        moPai?: (number|null);
    }

    /** Represents a MahjongInHandChangedBroadcast. */
    class MahjongInHandChangedBroadcast implements IMahjongInHandChangedBroadcast {

        /**
         * Constructs a new MahjongInHandChangedBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongInHandChangedBroadcast);

        /** MahjongInHandChangedBroadcast userId. */
        public userId: number;

        /** MahjongInHandChangedBroadcast mahjongInHand. */
        public mahjongInHand: number[];

        /** MahjongInHandChangedBroadcast moPai. */
        public moPai: number;

        /**
         * Creates a new MahjongInHandChangedBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongInHandChangedBroadcast instance
         */
        public static create(properties?: msg.IMahjongInHandChangedBroadcast): msg.MahjongInHandChangedBroadcast;

        /**
         * Encodes the specified MahjongInHandChangedBroadcast message. Does not implicitly {@link msg.MahjongInHandChangedBroadcast.verify|verify} messages.
         * @param message MahjongInHandChangedBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongInHandChangedBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongInHandChangedBroadcast message, length delimited. Does not implicitly {@link msg.MahjongInHandChangedBroadcast.verify|verify} messages.
         * @param message MahjongInHandChangedBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongInHandChangedBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongInHandChangedBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongInHandChangedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongInHandChangedBroadcast;

        /**
         * Decodes a MahjongInHandChangedBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongInHandChangedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongInHandChangedBroadcast;

        /**
         * Verifies a MahjongInHandChangedBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongInHandChangedBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongInHandChangedBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongInHandChangedBroadcast;

        /**
         * Creates a plain object from a MahjongInHandChangedBroadcast message. Also converts values to other types if specified.
         * @param message MahjongInHandChangedBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongInHandChangedBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongInHandChangedBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongInHandChangedBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongMoPaiResult. */
    interface IMahjongMoPaiResult {

        /** MahjongMoPaiResult t */
        t?: (number|null);
    }

    /** Represents a MahjongMoPaiResult. */
    class MahjongMoPaiResult implements IMahjongMoPaiResult {

        /**
         * Constructs a new MahjongMoPaiResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongMoPaiResult);

        /** MahjongMoPaiResult t. */
        public t: number;

        /**
         * Creates a new MahjongMoPaiResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongMoPaiResult instance
         */
        public static create(properties?: msg.IMahjongMoPaiResult): msg.MahjongMoPaiResult;

        /**
         * Encodes the specified MahjongMoPaiResult message. Does not implicitly {@link msg.MahjongMoPaiResult.verify|verify} messages.
         * @param message MahjongMoPaiResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongMoPaiResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongMoPaiResult message, length delimited. Does not implicitly {@link msg.MahjongMoPaiResult.verify|verify} messages.
         * @param message MahjongMoPaiResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongMoPaiResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongMoPaiResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongMoPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongMoPaiResult;

        /**
         * Decodes a MahjongMoPaiResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongMoPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongMoPaiResult;

        /**
         * Verifies a MahjongMoPaiResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongMoPaiResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongMoPaiResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongMoPaiResult;

        /**
         * Creates a plain object from a MahjongMoPaiResult message. Also converts values to other types if specified.
         * @param message MahjongMoPaiResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongMoPaiResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongMoPaiResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongMoPaiResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongMoPaiBroadcast. */
    interface IMahjongMoPaiBroadcast {

        /** MahjongMoPaiBroadcast userId */
        userId?: (number|null);

        /** MahjongMoPaiBroadcast t */
        t?: (number|null);
    }

    /** Represents a MahjongMoPaiBroadcast. */
    class MahjongMoPaiBroadcast implements IMahjongMoPaiBroadcast {

        /**
         * Constructs a new MahjongMoPaiBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongMoPaiBroadcast);

        /** MahjongMoPaiBroadcast userId. */
        public userId: number;

        /** MahjongMoPaiBroadcast t. */
        public t: number;

        /**
         * Creates a new MahjongMoPaiBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongMoPaiBroadcast instance
         */
        public static create(properties?: msg.IMahjongMoPaiBroadcast): msg.MahjongMoPaiBroadcast;

        /**
         * Encodes the specified MahjongMoPaiBroadcast message. Does not implicitly {@link msg.MahjongMoPaiBroadcast.verify|verify} messages.
         * @param message MahjongMoPaiBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongMoPaiBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongMoPaiBroadcast message, length delimited. Does not implicitly {@link msg.MahjongMoPaiBroadcast.verify|verify} messages.
         * @param message MahjongMoPaiBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongMoPaiBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongMoPaiBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongMoPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongMoPaiBroadcast;

        /**
         * Decodes a MahjongMoPaiBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongMoPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongMoPaiBroadcast;

        /**
         * Verifies a MahjongMoPaiBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongMoPaiBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongMoPaiBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongMoPaiBroadcast;

        /**
         * Creates a plain object from a MahjongMoPaiBroadcast message. Also converts values to other types if specified.
         * @param message MahjongMoPaiBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongMoPaiBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongMoPaiBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongMoPaiBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RedirectActUserIdBroadcast. */
    interface IRedirectActUserIdBroadcast {

        /** RedirectActUserIdBroadcast userId */
        userId?: (number|null);

        /** RedirectActUserIdBroadcast seatIndex */
        seatIndex?: (number|null);

        /** RedirectActUserIdBroadcast currRoundIndex */
        currRoundIndex?: (number|null);

        /** RedirectActUserIdBroadcast remainCardNum */
        remainCardNum?: (number|null);

        /** RedirectActUserIdBroadcast remainTime */
        remainTime?: (number|null);
    }

    /** Represents a RedirectActUserIdBroadcast. */
    class RedirectActUserIdBroadcast implements IRedirectActUserIdBroadcast {

        /**
         * Constructs a new RedirectActUserIdBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IRedirectActUserIdBroadcast);

        /** RedirectActUserIdBroadcast userId. */
        public userId: number;

        /** RedirectActUserIdBroadcast seatIndex. */
        public seatIndex: number;

        /** RedirectActUserIdBroadcast currRoundIndex. */
        public currRoundIndex: number;

        /** RedirectActUserIdBroadcast remainCardNum. */
        public remainCardNum: number;

        /** RedirectActUserIdBroadcast remainTime. */
        public remainTime: number;

        /**
         * Creates a new RedirectActUserIdBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RedirectActUserIdBroadcast instance
         */
        public static create(properties?: msg.IRedirectActUserIdBroadcast): msg.RedirectActUserIdBroadcast;

        /**
         * Encodes the specified RedirectActUserIdBroadcast message. Does not implicitly {@link msg.RedirectActUserIdBroadcast.verify|verify} messages.
         * @param message RedirectActUserIdBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IRedirectActUserIdBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified RedirectActUserIdBroadcast message, length delimited. Does not implicitly {@link msg.RedirectActUserIdBroadcast.verify|verify} messages.
         * @param message RedirectActUserIdBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IRedirectActUserIdBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RedirectActUserIdBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RedirectActUserIdBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.RedirectActUserIdBroadcast;

        /**
         * Decodes a RedirectActUserIdBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RedirectActUserIdBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.RedirectActUserIdBroadcast;

        /**
         * Verifies a RedirectActUserIdBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a RedirectActUserIdBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns RedirectActUserIdBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.RedirectActUserIdBroadcast;

        /**
         * Creates a plain object from a RedirectActUserIdBroadcast message. Also converts values to other types if specified.
         * @param message RedirectActUserIdBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.RedirectActUserIdBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this RedirectActUserIdBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for RedirectActUserIdBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an OpRemainTimeBroadcast. */
    interface IOpRemainTimeBroadcast {

        /** OpRemainTimeBroadcast ms */
        ms?: (number|null);
    }

    /** Represents an OpRemainTimeBroadcast. */
    class OpRemainTimeBroadcast implements IOpRemainTimeBroadcast {

        /**
         * Constructs a new OpRemainTimeBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IOpRemainTimeBroadcast);

        /** OpRemainTimeBroadcast ms. */
        public ms: number;

        /**
         * Creates a new OpRemainTimeBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns OpRemainTimeBroadcast instance
         */
        public static create(properties?: msg.IOpRemainTimeBroadcast): msg.OpRemainTimeBroadcast;

        /**
         * Encodes the specified OpRemainTimeBroadcast message. Does not implicitly {@link msg.OpRemainTimeBroadcast.verify|verify} messages.
         * @param message OpRemainTimeBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IOpRemainTimeBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified OpRemainTimeBroadcast message, length delimited. Does not implicitly {@link msg.OpRemainTimeBroadcast.verify|verify} messages.
         * @param message OpRemainTimeBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IOpRemainTimeBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an OpRemainTimeBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns OpRemainTimeBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.OpRemainTimeBroadcast;

        /**
         * Decodes an OpRemainTimeBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns OpRemainTimeBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.OpRemainTimeBroadcast;

        /**
         * Verifies an OpRemainTimeBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an OpRemainTimeBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns OpRemainTimeBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.OpRemainTimeBroadcast;

        /**
         * Creates a plain object from an OpRemainTimeBroadcast message. Also converts values to other types if specified.
         * @param message OpRemainTimeBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.OpRemainTimeBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this OpRemainTimeBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for OpRemainTimeBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongChuPaiCmd. */
    interface IMahjongChuPaiCmd {

        /** MahjongChuPaiCmd t */
        t?: (number|null);
    }

    /** Represents a MahjongChuPaiCmd. */
    class MahjongChuPaiCmd implements IMahjongChuPaiCmd {

        /**
         * Constructs a new MahjongChuPaiCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongChuPaiCmd);

        /** MahjongChuPaiCmd t. */
        public t: number;

        /**
         * Creates a new MahjongChuPaiCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongChuPaiCmd instance
         */
        public static create(properties?: msg.IMahjongChuPaiCmd): msg.MahjongChuPaiCmd;

        /**
         * Encodes the specified MahjongChuPaiCmd message. Does not implicitly {@link msg.MahjongChuPaiCmd.verify|verify} messages.
         * @param message MahjongChuPaiCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongChuPaiCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongChuPaiCmd message, length delimited. Does not implicitly {@link msg.MahjongChuPaiCmd.verify|verify} messages.
         * @param message MahjongChuPaiCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongChuPaiCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongChuPaiCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongChuPaiCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongChuPaiCmd;

        /**
         * Decodes a MahjongChuPaiCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongChuPaiCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongChuPaiCmd;

        /**
         * Verifies a MahjongChuPaiCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongChuPaiCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongChuPaiCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongChuPaiCmd;

        /**
         * Creates a plain object from a MahjongChuPaiCmd message. Also converts values to other types if specified.
         * @param message MahjongChuPaiCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongChuPaiCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongChuPaiCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongChuPaiCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongChuPaiResult. */
    interface IMahjongChuPaiResult {

        /** MahjongChuPaiResult t */
        t?: (number|null);
    }

    /** Represents a MahjongChuPaiResult. */
    class MahjongChuPaiResult implements IMahjongChuPaiResult {

        /**
         * Constructs a new MahjongChuPaiResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongChuPaiResult);

        /** MahjongChuPaiResult t. */
        public t: number;

        /**
         * Creates a new MahjongChuPaiResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongChuPaiResult instance
         */
        public static create(properties?: msg.IMahjongChuPaiResult): msg.MahjongChuPaiResult;

        /**
         * Encodes the specified MahjongChuPaiResult message. Does not implicitly {@link msg.MahjongChuPaiResult.verify|verify} messages.
         * @param message MahjongChuPaiResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongChuPaiResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongChuPaiResult message, length delimited. Does not implicitly {@link msg.MahjongChuPaiResult.verify|verify} messages.
         * @param message MahjongChuPaiResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongChuPaiResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongChuPaiResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongChuPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongChuPaiResult;

        /**
         * Decodes a MahjongChuPaiResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongChuPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongChuPaiResult;

        /**
         * Verifies a MahjongChuPaiResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongChuPaiResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongChuPaiResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongChuPaiResult;

        /**
         * Creates a plain object from a MahjongChuPaiResult message. Also converts values to other types if specified.
         * @param message MahjongChuPaiResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongChuPaiResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongChuPaiResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongChuPaiResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongChuPaiBroadcast. */
    interface IMahjongChuPaiBroadcast {

        /** MahjongChuPaiBroadcast userId */
        userId?: (number|null);

        /** MahjongChuPaiBroadcast t */
        t?: (number|null);
    }

    /** Represents a MahjongChuPaiBroadcast. */
    class MahjongChuPaiBroadcast implements IMahjongChuPaiBroadcast {

        /**
         * Constructs a new MahjongChuPaiBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongChuPaiBroadcast);

        /** MahjongChuPaiBroadcast userId. */
        public userId: number;

        /** MahjongChuPaiBroadcast t. */
        public t: number;

        /**
         * Creates a new MahjongChuPaiBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongChuPaiBroadcast instance
         */
        public static create(properties?: msg.IMahjongChuPaiBroadcast): msg.MahjongChuPaiBroadcast;

        /**
         * Encodes the specified MahjongChuPaiBroadcast message. Does not implicitly {@link msg.MahjongChuPaiBroadcast.verify|verify} messages.
         * @param message MahjongChuPaiBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongChuPaiBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongChuPaiBroadcast message, length delimited. Does not implicitly {@link msg.MahjongChuPaiBroadcast.verify|verify} messages.
         * @param message MahjongChuPaiBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongChuPaiBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongChuPaiBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongChuPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongChuPaiBroadcast;

        /**
         * Decodes a MahjongChuPaiBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongChuPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongChuPaiBroadcast;

        /**
         * Verifies a MahjongChuPaiBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongChuPaiBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongChuPaiBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongChuPaiBroadcast;

        /**
         * Creates a plain object from a MahjongChuPaiBroadcast message. Also converts values to other types if specified.
         * @param message MahjongChuPaiBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongChuPaiBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongChuPaiBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongChuPaiBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongChiPengGangHuOpHintResult. */
    interface IMahjongChiPengGangHuOpHintResult {

        /** MahjongChiPengGangHuOpHintResult opHintChi */
        opHintChi?: (boolean|null);

        /** MahjongChiPengGangHuOpHintResult opHintPeng */
        opHintPeng?: (boolean|null);

        /** MahjongChiPengGangHuOpHintResult opHintGang */
        opHintGang?: (boolean|null);

        /** MahjongChiPengGangHuOpHintResult opHintHu */
        opHintHu?: (boolean|null);

        /** MahjongChiPengGangHuOpHintResult opHintLiangFeng */
        opHintLiangFeng?: (boolean|null);

        /** MahjongChiPengGangHuOpHintResult opHintBuFeng */
        opHintBuFeng?: (boolean|null);
    }

    /** Represents a MahjongChiPengGangHuOpHintResult. */
    class MahjongChiPengGangHuOpHintResult implements IMahjongChiPengGangHuOpHintResult {

        /**
         * Constructs a new MahjongChiPengGangHuOpHintResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongChiPengGangHuOpHintResult);

        /** MahjongChiPengGangHuOpHintResult opHintChi. */
        public opHintChi: boolean;

        /** MahjongChiPengGangHuOpHintResult opHintPeng. */
        public opHintPeng: boolean;

        /** MahjongChiPengGangHuOpHintResult opHintGang. */
        public opHintGang: boolean;

        /** MahjongChiPengGangHuOpHintResult opHintHu. */
        public opHintHu: boolean;

        /** MahjongChiPengGangHuOpHintResult opHintLiangFeng. */
        public opHintLiangFeng: boolean;

        /** MahjongChiPengGangHuOpHintResult opHintBuFeng. */
        public opHintBuFeng: boolean;

        /**
         * Creates a new MahjongChiPengGangHuOpHintResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongChiPengGangHuOpHintResult instance
         */
        public static create(properties?: msg.IMahjongChiPengGangHuOpHintResult): msg.MahjongChiPengGangHuOpHintResult;

        /**
         * Encodes the specified MahjongChiPengGangHuOpHintResult message. Does not implicitly {@link msg.MahjongChiPengGangHuOpHintResult.verify|verify} messages.
         * @param message MahjongChiPengGangHuOpHintResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongChiPengGangHuOpHintResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongChiPengGangHuOpHintResult message, length delimited. Does not implicitly {@link msg.MahjongChiPengGangHuOpHintResult.verify|verify} messages.
         * @param message MahjongChiPengGangHuOpHintResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongChiPengGangHuOpHintResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongChiPengGangHuOpHintResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongChiPengGangHuOpHintResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongChiPengGangHuOpHintResult;

        /**
         * Decodes a MahjongChiPengGangHuOpHintResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongChiPengGangHuOpHintResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongChiPengGangHuOpHintResult;

        /**
         * Verifies a MahjongChiPengGangHuOpHintResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongChiPengGangHuOpHintResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongChiPengGangHuOpHintResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongChiPengGangHuOpHintResult;

        /**
         * Creates a plain object from a MahjongChiPengGangHuOpHintResult message. Also converts values to other types if specified.
         * @param message MahjongChiPengGangHuOpHintResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongChiPengGangHuOpHintResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongChiPengGangHuOpHintResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongChiPengGangHuOpHintResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongPengCmd. */
    interface IMahjongPengCmd {
    }

    /** Represents a MahjongPengCmd. */
    class MahjongPengCmd implements IMahjongPengCmd {

        /**
         * Constructs a new MahjongPengCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongPengCmd);

        /**
         * Creates a new MahjongPengCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongPengCmd instance
         */
        public static create(properties?: msg.IMahjongPengCmd): msg.MahjongPengCmd;

        /**
         * Encodes the specified MahjongPengCmd message. Does not implicitly {@link msg.MahjongPengCmd.verify|verify} messages.
         * @param message MahjongPengCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongPengCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongPengCmd message, length delimited. Does not implicitly {@link msg.MahjongPengCmd.verify|verify} messages.
         * @param message MahjongPengCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongPengCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongPengCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongPengCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongPengCmd;

        /**
         * Decodes a MahjongPengCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongPengCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongPengCmd;

        /**
         * Verifies a MahjongPengCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongPengCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongPengCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongPengCmd;

        /**
         * Creates a plain object from a MahjongPengCmd message. Also converts values to other types if specified.
         * @param message MahjongPengCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongPengCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongPengCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongPengCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongPengResult. */
    interface IMahjongPengResult {

        /** MahjongPengResult mahjongPeng */
        mahjongPeng?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongPengResult. */
    class MahjongPengResult implements IMahjongPengResult {

        /**
         * Constructs a new MahjongPengResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongPengResult);

        /** MahjongPengResult mahjongPeng. */
        public mahjongPeng?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongPengResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongPengResult instance
         */
        public static create(properties?: msg.IMahjongPengResult): msg.MahjongPengResult;

        /**
         * Encodes the specified MahjongPengResult message. Does not implicitly {@link msg.MahjongPengResult.verify|verify} messages.
         * @param message MahjongPengResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongPengResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongPengResult message, length delimited. Does not implicitly {@link msg.MahjongPengResult.verify|verify} messages.
         * @param message MahjongPengResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongPengResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongPengResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongPengResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongPengResult;

        /**
         * Decodes a MahjongPengResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongPengResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongPengResult;

        /**
         * Verifies a MahjongPengResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongPengResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongPengResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongPengResult;

        /**
         * Creates a plain object from a MahjongPengResult message. Also converts values to other types if specified.
         * @param message MahjongPengResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongPengResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongPengResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongPengResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongPengBroadcast. */
    interface IMahjongPengBroadcast {

        /** MahjongPengBroadcast userId */
        userId?: (number|null);

        /** MahjongPengBroadcast mahjongPeng */
        mahjongPeng?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongPengBroadcast. */
    class MahjongPengBroadcast implements IMahjongPengBroadcast {

        /**
         * Constructs a new MahjongPengBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongPengBroadcast);

        /** MahjongPengBroadcast userId. */
        public userId: number;

        /** MahjongPengBroadcast mahjongPeng. */
        public mahjongPeng?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongPengBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongPengBroadcast instance
         */
        public static create(properties?: msg.IMahjongPengBroadcast): msg.MahjongPengBroadcast;

        /**
         * Encodes the specified MahjongPengBroadcast message. Does not implicitly {@link msg.MahjongPengBroadcast.verify|verify} messages.
         * @param message MahjongPengBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongPengBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongPengBroadcast message, length delimited. Does not implicitly {@link msg.MahjongPengBroadcast.verify|verify} messages.
         * @param message MahjongPengBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongPengBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongPengBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongPengBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongPengBroadcast;

        /**
         * Decodes a MahjongPengBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongPengBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongPengBroadcast;

        /**
         * Verifies a MahjongPengBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongPengBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongPengBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongPengBroadcast;

        /**
         * Creates a plain object from a MahjongPengBroadcast message. Also converts values to other types if specified.
         * @param message MahjongPengBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongPengBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongPengBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongPengBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongGangCmd. */
    interface IMahjongGangCmd {
    }

    /** Represents a MahjongGangCmd. */
    class MahjongGangCmd implements IMahjongGangCmd {

        /**
         * Constructs a new MahjongGangCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongGangCmd);

        /**
         * Creates a new MahjongGangCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongGangCmd instance
         */
        public static create(properties?: msg.IMahjongGangCmd): msg.MahjongGangCmd;

        /**
         * Encodes the specified MahjongGangCmd message. Does not implicitly {@link msg.MahjongGangCmd.verify|verify} messages.
         * @param message MahjongGangCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongGangCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongGangCmd message, length delimited. Does not implicitly {@link msg.MahjongGangCmd.verify|verify} messages.
         * @param message MahjongGangCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongGangCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongGangCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongGangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongGangCmd;

        /**
         * Decodes a MahjongGangCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongGangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongGangCmd;

        /**
         * Verifies a MahjongGangCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongGangCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongGangCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongGangCmd;

        /**
         * Creates a plain object from a MahjongGangCmd message. Also converts values to other types if specified.
         * @param message MahjongGangCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongGangCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongGangCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongGangCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongMingGangResult. */
    interface IMahjongMingGangResult {

        /** MahjongMingGangResult mahjongMingGang */
        mahjongMingGang?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongMingGangResult. */
    class MahjongMingGangResult implements IMahjongMingGangResult {

        /**
         * Constructs a new MahjongMingGangResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongMingGangResult);

        /** MahjongMingGangResult mahjongMingGang. */
        public mahjongMingGang?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongMingGangResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongMingGangResult instance
         */
        public static create(properties?: msg.IMahjongMingGangResult): msg.MahjongMingGangResult;

        /**
         * Encodes the specified MahjongMingGangResult message. Does not implicitly {@link msg.MahjongMingGangResult.verify|verify} messages.
         * @param message MahjongMingGangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongMingGangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongMingGangResult message, length delimited. Does not implicitly {@link msg.MahjongMingGangResult.verify|verify} messages.
         * @param message MahjongMingGangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongMingGangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongMingGangResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongMingGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongMingGangResult;

        /**
         * Decodes a MahjongMingGangResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongMingGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongMingGangResult;

        /**
         * Verifies a MahjongMingGangResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongMingGangResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongMingGangResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongMingGangResult;

        /**
         * Creates a plain object from a MahjongMingGangResult message. Also converts values to other types if specified.
         * @param message MahjongMingGangResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongMingGangResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongMingGangResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongMingGangResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongAnGangResult. */
    interface IMahjongAnGangResult {

        /** MahjongAnGangResult mahjongAnGang */
        mahjongAnGang?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongAnGangResult. */
    class MahjongAnGangResult implements IMahjongAnGangResult {

        /**
         * Constructs a new MahjongAnGangResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongAnGangResult);

        /** MahjongAnGangResult mahjongAnGang. */
        public mahjongAnGang?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongAnGangResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongAnGangResult instance
         */
        public static create(properties?: msg.IMahjongAnGangResult): msg.MahjongAnGangResult;

        /**
         * Encodes the specified MahjongAnGangResult message. Does not implicitly {@link msg.MahjongAnGangResult.verify|verify} messages.
         * @param message MahjongAnGangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongAnGangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongAnGangResult message, length delimited. Does not implicitly {@link msg.MahjongAnGangResult.verify|verify} messages.
         * @param message MahjongAnGangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongAnGangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongAnGangResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongAnGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongAnGangResult;

        /**
         * Decodes a MahjongAnGangResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongAnGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongAnGangResult;

        /**
         * Verifies a MahjongAnGangResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongAnGangResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongAnGangResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongAnGangResult;

        /**
         * Creates a plain object from a MahjongAnGangResult message. Also converts values to other types if specified.
         * @param message MahjongAnGangResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongAnGangResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongAnGangResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongAnGangResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongBuGangResult. */
    interface IMahjongBuGangResult {

        /** MahjongBuGangResult mahjongBuGang */
        mahjongBuGang?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongBuGangResult. */
    class MahjongBuGangResult implements IMahjongBuGangResult {

        /**
         * Constructs a new MahjongBuGangResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongBuGangResult);

        /** MahjongBuGangResult mahjongBuGang. */
        public mahjongBuGang?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongBuGangResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongBuGangResult instance
         */
        public static create(properties?: msg.IMahjongBuGangResult): msg.MahjongBuGangResult;

        /**
         * Encodes the specified MahjongBuGangResult message. Does not implicitly {@link msg.MahjongBuGangResult.verify|verify} messages.
         * @param message MahjongBuGangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongBuGangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongBuGangResult message, length delimited. Does not implicitly {@link msg.MahjongBuGangResult.verify|verify} messages.
         * @param message MahjongBuGangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongBuGangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongBuGangResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongBuGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongBuGangResult;

        /**
         * Decodes a MahjongBuGangResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongBuGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongBuGangResult;

        /**
         * Verifies a MahjongBuGangResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongBuGangResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongBuGangResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongBuGangResult;

        /**
         * Creates a plain object from a MahjongBuGangResult message. Also converts values to other types if specified.
         * @param message MahjongBuGangResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongBuGangResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongBuGangResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongBuGangResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongMingGangBroadcast. */
    interface IMahjongMingGangBroadcast {

        /** MahjongMingGangBroadcast userId */
        userId?: (number|null);

        /** MahjongMingGangBroadcast mahjongMingGang */
        mahjongMingGang?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongMingGangBroadcast. */
    class MahjongMingGangBroadcast implements IMahjongMingGangBroadcast {

        /**
         * Constructs a new MahjongMingGangBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongMingGangBroadcast);

        /** MahjongMingGangBroadcast userId. */
        public userId: number;

        /** MahjongMingGangBroadcast mahjongMingGang. */
        public mahjongMingGang?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongMingGangBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongMingGangBroadcast instance
         */
        public static create(properties?: msg.IMahjongMingGangBroadcast): msg.MahjongMingGangBroadcast;

        /**
         * Encodes the specified MahjongMingGangBroadcast message. Does not implicitly {@link msg.MahjongMingGangBroadcast.verify|verify} messages.
         * @param message MahjongMingGangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongMingGangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongMingGangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongMingGangBroadcast.verify|verify} messages.
         * @param message MahjongMingGangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongMingGangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongMingGangBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongMingGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongMingGangBroadcast;

        /**
         * Decodes a MahjongMingGangBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongMingGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongMingGangBroadcast;

        /**
         * Verifies a MahjongMingGangBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongMingGangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongMingGangBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongMingGangBroadcast;

        /**
         * Creates a plain object from a MahjongMingGangBroadcast message. Also converts values to other types if specified.
         * @param message MahjongMingGangBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongMingGangBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongMingGangBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongMingGangBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongAnGangBroadcast. */
    interface IMahjongAnGangBroadcast {

        /** MahjongAnGangBroadcast userId */
        userId?: (number|null);

        /** MahjongAnGangBroadcast mahjongAnGang */
        mahjongAnGang?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongAnGangBroadcast. */
    class MahjongAnGangBroadcast implements IMahjongAnGangBroadcast {

        /**
         * Constructs a new MahjongAnGangBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongAnGangBroadcast);

        /** MahjongAnGangBroadcast userId. */
        public userId: number;

        /** MahjongAnGangBroadcast mahjongAnGang. */
        public mahjongAnGang?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongAnGangBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongAnGangBroadcast instance
         */
        public static create(properties?: msg.IMahjongAnGangBroadcast): msg.MahjongAnGangBroadcast;

        /**
         * Encodes the specified MahjongAnGangBroadcast message. Does not implicitly {@link msg.MahjongAnGangBroadcast.verify|verify} messages.
         * @param message MahjongAnGangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongAnGangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongAnGangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongAnGangBroadcast.verify|verify} messages.
         * @param message MahjongAnGangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongAnGangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongAnGangBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongAnGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongAnGangBroadcast;

        /**
         * Decodes a MahjongAnGangBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongAnGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongAnGangBroadcast;

        /**
         * Verifies a MahjongAnGangBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongAnGangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongAnGangBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongAnGangBroadcast;

        /**
         * Creates a plain object from a MahjongAnGangBroadcast message. Also converts values to other types if specified.
         * @param message MahjongAnGangBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongAnGangBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongAnGangBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongAnGangBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongBuGangBroadcast. */
    interface IMahjongBuGangBroadcast {

        /** MahjongBuGangBroadcast userId */
        userId?: (number|null);

        /** MahjongBuGangBroadcast mahjongBuGang */
        mahjongBuGang?: (msg.IMahjongChiPengGang|null);
    }

    /** Represents a MahjongBuGangBroadcast. */
    class MahjongBuGangBroadcast implements IMahjongBuGangBroadcast {

        /**
         * Constructs a new MahjongBuGangBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongBuGangBroadcast);

        /** MahjongBuGangBroadcast userId. */
        public userId: number;

        /** MahjongBuGangBroadcast mahjongBuGang. */
        public mahjongBuGang?: (msg.IMahjongChiPengGang|null);

        /**
         * Creates a new MahjongBuGangBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongBuGangBroadcast instance
         */
        public static create(properties?: msg.IMahjongBuGangBroadcast): msg.MahjongBuGangBroadcast;

        /**
         * Encodes the specified MahjongBuGangBroadcast message. Does not implicitly {@link msg.MahjongBuGangBroadcast.verify|verify} messages.
         * @param message MahjongBuGangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongBuGangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongBuGangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongBuGangBroadcast.verify|verify} messages.
         * @param message MahjongBuGangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongBuGangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongBuGangBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongBuGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongBuGangBroadcast;

        /**
         * Decodes a MahjongBuGangBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongBuGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongBuGangBroadcast;

        /**
         * Verifies a MahjongBuGangBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongBuGangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongBuGangBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongBuGangBroadcast;

        /**
         * Creates a plain object from a MahjongBuGangBroadcast message. Also converts values to other types if specified.
         * @param message MahjongBuGangBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongBuGangBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongBuGangBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongBuGangBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongHuCmd. */
    interface IMahjongHuCmd {
    }

    /** Represents a MahjongHuCmd. */
    class MahjongHuCmd implements IMahjongHuCmd {

        /**
         * Constructs a new MahjongHuCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongHuCmd);

        /**
         * Creates a new MahjongHuCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongHuCmd instance
         */
        public static create(properties?: msg.IMahjongHuCmd): msg.MahjongHuCmd;

        /**
         * Encodes the specified MahjongHuCmd message. Does not implicitly {@link msg.MahjongHuCmd.verify|verify} messages.
         * @param message MahjongHuCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongHuCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongHuCmd message, length delimited. Does not implicitly {@link msg.MahjongHuCmd.verify|verify} messages.
         * @param message MahjongHuCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongHuCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongHuCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongHuCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongHuCmd;

        /**
         * Decodes a MahjongHuCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongHuCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongHuCmd;

        /**
         * Verifies a MahjongHuCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongHuCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongHuCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongHuCmd;

        /**
         * Creates a plain object from a MahjongHuCmd message. Also converts values to other types if specified.
         * @param message MahjongHuCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongHuCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongHuCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongHuCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongHuOrZiMoResult. */
    interface IMahjongHuOrZiMoResult {

        /** MahjongHuOrZiMoResult t */
        t?: (number|null);

        /** MahjongHuOrZiMoResult hu */
        hu?: (boolean|null);

        /** MahjongHuOrZiMoResult ziMo */
        ziMo?: (boolean|null);

        /** MahjongHuOrZiMoResult dianPaoUserId */
        dianPaoUserId?: (number|null);

        /** MahjongHuOrZiMoResult huPattern */
        huPattern?: (msg.IKeyAndVal[]|null);
    }

    /** Represents a MahjongHuOrZiMoResult. */
    class MahjongHuOrZiMoResult implements IMahjongHuOrZiMoResult {

        /**
         * Constructs a new MahjongHuOrZiMoResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongHuOrZiMoResult);

        /** MahjongHuOrZiMoResult t. */
        public t: number;

        /** MahjongHuOrZiMoResult hu. */
        public hu: boolean;

        /** MahjongHuOrZiMoResult ziMo. */
        public ziMo: boolean;

        /** MahjongHuOrZiMoResult dianPaoUserId. */
        public dianPaoUserId: number;

        /** MahjongHuOrZiMoResult huPattern. */
        public huPattern: msg.IKeyAndVal[];

        /**
         * Creates a new MahjongHuOrZiMoResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongHuOrZiMoResult instance
         */
        public static create(properties?: msg.IMahjongHuOrZiMoResult): msg.MahjongHuOrZiMoResult;

        /**
         * Encodes the specified MahjongHuOrZiMoResult message. Does not implicitly {@link msg.MahjongHuOrZiMoResult.verify|verify} messages.
         * @param message MahjongHuOrZiMoResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongHuOrZiMoResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongHuOrZiMoResult message, length delimited. Does not implicitly {@link msg.MahjongHuOrZiMoResult.verify|verify} messages.
         * @param message MahjongHuOrZiMoResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongHuOrZiMoResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongHuOrZiMoResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongHuOrZiMoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongHuOrZiMoResult;

        /**
         * Decodes a MahjongHuOrZiMoResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongHuOrZiMoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongHuOrZiMoResult;

        /**
         * Verifies a MahjongHuOrZiMoResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongHuOrZiMoResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongHuOrZiMoResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongHuOrZiMoResult;

        /**
         * Creates a plain object from a MahjongHuOrZiMoResult message. Also converts values to other types if specified.
         * @param message MahjongHuOrZiMoResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongHuOrZiMoResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongHuOrZiMoResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongHuOrZiMoResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongHuOrZiMoBroadcast. */
    interface IMahjongHuOrZiMoBroadcast {

        /** MahjongHuOrZiMoBroadcast userId */
        userId?: (number|null);

        /** MahjongHuOrZiMoBroadcast t */
        t?: (number|null);

        /** MahjongHuOrZiMoBroadcast hu */
        hu?: (boolean|null);

        /** MahjongHuOrZiMoBroadcast ziMo */
        ziMo?: (boolean|null);

        /** MahjongHuOrZiMoBroadcast dianPaoUserId */
        dianPaoUserId?: (number|null);

        /** MahjongHuOrZiMoBroadcast huPattern */
        huPattern?: (msg.IKeyAndVal[]|null);
    }

    /** Represents a MahjongHuOrZiMoBroadcast. */
    class MahjongHuOrZiMoBroadcast implements IMahjongHuOrZiMoBroadcast {

        /**
         * Constructs a new MahjongHuOrZiMoBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongHuOrZiMoBroadcast);

        /** MahjongHuOrZiMoBroadcast userId. */
        public userId: number;

        /** MahjongHuOrZiMoBroadcast t. */
        public t: number;

        /** MahjongHuOrZiMoBroadcast hu. */
        public hu: boolean;

        /** MahjongHuOrZiMoBroadcast ziMo. */
        public ziMo: boolean;

        /** MahjongHuOrZiMoBroadcast dianPaoUserId. */
        public dianPaoUserId: number;

        /** MahjongHuOrZiMoBroadcast huPattern. */
        public huPattern: msg.IKeyAndVal[];

        /**
         * Creates a new MahjongHuOrZiMoBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongHuOrZiMoBroadcast instance
         */
        public static create(properties?: msg.IMahjongHuOrZiMoBroadcast): msg.MahjongHuOrZiMoBroadcast;

        /**
         * Encodes the specified MahjongHuOrZiMoBroadcast message. Does not implicitly {@link msg.MahjongHuOrZiMoBroadcast.verify|verify} messages.
         * @param message MahjongHuOrZiMoBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongHuOrZiMoBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongHuOrZiMoBroadcast message, length delimited. Does not implicitly {@link msg.MahjongHuOrZiMoBroadcast.verify|verify} messages.
         * @param message MahjongHuOrZiMoBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongHuOrZiMoBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongHuOrZiMoBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongHuOrZiMoBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongHuOrZiMoBroadcast;

        /**
         * Decodes a MahjongHuOrZiMoBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongHuOrZiMoBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongHuOrZiMoBroadcast;

        /**
         * Verifies a MahjongHuOrZiMoBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongHuOrZiMoBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongHuOrZiMoBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongHuOrZiMoBroadcast;

        /**
         * Creates a plain object from a MahjongHuOrZiMoBroadcast message. Also converts values to other types if specified.
         * @param message MahjongHuOrZiMoBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongHuOrZiMoBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongHuOrZiMoBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongHuOrZiMoBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongGuoCmd. */
    interface IMahjongGuoCmd {
    }

    /** Represents a MahjongGuoCmd. */
    class MahjongGuoCmd implements IMahjongGuoCmd {

        /**
         * Constructs a new MahjongGuoCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongGuoCmd);

        /**
         * Creates a new MahjongGuoCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongGuoCmd instance
         */
        public static create(properties?: msg.IMahjongGuoCmd): msg.MahjongGuoCmd;

        /**
         * Encodes the specified MahjongGuoCmd message. Does not implicitly {@link msg.MahjongGuoCmd.verify|verify} messages.
         * @param message MahjongGuoCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongGuoCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongGuoCmd message, length delimited. Does not implicitly {@link msg.MahjongGuoCmd.verify|verify} messages.
         * @param message MahjongGuoCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongGuoCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongGuoCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongGuoCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongGuoCmd;

        /**
         * Decodes a MahjongGuoCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongGuoCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongGuoCmd;

        /**
         * Verifies a MahjongGuoCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongGuoCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongGuoCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongGuoCmd;

        /**
         * Creates a plain object from a MahjongGuoCmd message. Also converts values to other types if specified.
         * @param message MahjongGuoCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongGuoCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongGuoCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongGuoCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongGuoResult. */
    interface IMahjongGuoResult {

        /** MahjongGuoResult ok */
        ok?: (boolean|null);
    }

    /** Represents a MahjongGuoResult. */
    class MahjongGuoResult implements IMahjongGuoResult {

        /**
         * Constructs a new MahjongGuoResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongGuoResult);

        /** MahjongGuoResult ok. */
        public ok: boolean;

        /**
         * Creates a new MahjongGuoResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongGuoResult instance
         */
        public static create(properties?: msg.IMahjongGuoResult): msg.MahjongGuoResult;

        /**
         * Encodes the specified MahjongGuoResult message. Does not implicitly {@link msg.MahjongGuoResult.verify|verify} messages.
         * @param message MahjongGuoResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongGuoResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongGuoResult message, length delimited. Does not implicitly {@link msg.MahjongGuoResult.verify|verify} messages.
         * @param message MahjongGuoResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongGuoResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongGuoResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongGuoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongGuoResult;

        /**
         * Decodes a MahjongGuoResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongGuoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongGuoResult;

        /**
         * Verifies a MahjongGuoResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongGuoResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongGuoResult
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongGuoResult;

        /**
         * Creates a plain object from a MahjongGuoResult message. Also converts values to other types if specified.
         * @param message MahjongGuoResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongGuoResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongGuoResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongGuoResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongHuangZhuangBroadcast. */
    interface IMahjongHuangZhuangBroadcast {
    }

    /** Represents a MahjongHuangZhuangBroadcast. */
    class MahjongHuangZhuangBroadcast implements IMahjongHuangZhuangBroadcast {

        /**
         * Constructs a new MahjongHuangZhuangBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMahjongHuangZhuangBroadcast);

        /**
         * Creates a new MahjongHuangZhuangBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MahjongHuangZhuangBroadcast instance
         */
        public static create(properties?: msg.IMahjongHuangZhuangBroadcast): msg.MahjongHuangZhuangBroadcast;

        /**
         * Encodes the specified MahjongHuangZhuangBroadcast message. Does not implicitly {@link msg.MahjongHuangZhuangBroadcast.verify|verify} messages.
         * @param message MahjongHuangZhuangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMahjongHuangZhuangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MahjongHuangZhuangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongHuangZhuangBroadcast.verify|verify} messages.
         * @param message MahjongHuangZhuangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMahjongHuangZhuangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongHuangZhuangBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MahjongHuangZhuangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MahjongHuangZhuangBroadcast;

        /**
         * Decodes a MahjongHuangZhuangBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MahjongHuangZhuangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MahjongHuangZhuangBroadcast;

        /**
         * Verifies a MahjongHuangZhuangBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MahjongHuangZhuangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MahjongHuangZhuangBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MahjongHuangZhuangBroadcast;

        /**
         * Creates a plain object from a MahjongHuangZhuangBroadcast message. Also converts values to other types if specified.
         * @param message MahjongHuangZhuangBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MahjongHuangZhuangBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MahjongHuangZhuangBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MahjongHuangZhuangBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HuanSanZhangHintBroadcast. */
    interface IHuanSanZhangHintBroadcast {

        /** HuanSanZhangHintBroadcast remainTime */
        remainTime?: (number|null);
    }

    /** Represents a HuanSanZhangHintBroadcast. */
    class HuanSanZhangHintBroadcast implements IHuanSanZhangHintBroadcast {

        /**
         * Constructs a new HuanSanZhangHintBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IHuanSanZhangHintBroadcast);

        /** HuanSanZhangHintBroadcast remainTime. */
        public remainTime: number;

        /**
         * Creates a new HuanSanZhangHintBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuanSanZhangHintBroadcast instance
         */
        public static create(properties?: msg.IHuanSanZhangHintBroadcast): msg.HuanSanZhangHintBroadcast;

        /**
         * Encodes the specified HuanSanZhangHintBroadcast message. Does not implicitly {@link msg.HuanSanZhangHintBroadcast.verify|verify} messages.
         * @param message HuanSanZhangHintBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IHuanSanZhangHintBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HuanSanZhangHintBroadcast message, length delimited. Does not implicitly {@link msg.HuanSanZhangHintBroadcast.verify|verify} messages.
         * @param message HuanSanZhangHintBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IHuanSanZhangHintBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HuanSanZhangHintBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuanSanZhangHintBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.HuanSanZhangHintBroadcast;

        /**
         * Decodes a HuanSanZhangHintBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuanSanZhangHintBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.HuanSanZhangHintBroadcast;

        /**
         * Verifies a HuanSanZhangHintBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HuanSanZhangHintBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HuanSanZhangHintBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.HuanSanZhangHintBroadcast;

        /**
         * Creates a plain object from a HuanSanZhangHintBroadcast message. Also converts values to other types if specified.
         * @param message HuanSanZhangHintBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.HuanSanZhangHintBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HuanSanZhangHintBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HuanSanZhangHintBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HuanSanZhangCmd. */
    interface IHuanSanZhangCmd {

        /** HuanSanZhangCmd mahjongList */
        mahjongList?: (number[]|null);
    }

    /** Represents a HuanSanZhangCmd. */
    class HuanSanZhangCmd implements IHuanSanZhangCmd {

        /**
         * Constructs a new HuanSanZhangCmd.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IHuanSanZhangCmd);

        /** HuanSanZhangCmd mahjongList. */
        public mahjongList: number[];

        /**
         * Creates a new HuanSanZhangCmd instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuanSanZhangCmd instance
         */
        public static create(properties?: msg.IHuanSanZhangCmd): msg.HuanSanZhangCmd;

        /**
         * Encodes the specified HuanSanZhangCmd message. Does not implicitly {@link msg.HuanSanZhangCmd.verify|verify} messages.
         * @param message HuanSanZhangCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IHuanSanZhangCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HuanSanZhangCmd message, length delimited. Does not implicitly {@link msg.HuanSanZhangCmd.verify|verify} messages.
         * @param message HuanSanZhangCmd message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IHuanSanZhangCmd, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HuanSanZhangCmd message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuanSanZhangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.HuanSanZhangCmd;

        /**
         * Decodes a HuanSanZhangCmd message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuanSanZhangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.HuanSanZhangCmd;

        /**
         * Verifies a HuanSanZhangCmd message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HuanSanZhangCmd message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HuanSanZhangCmd
         */
        public static fromObject(object: { [k: string]: any }): msg.HuanSanZhangCmd;

        /**
         * Creates a plain object from a HuanSanZhangCmd message. Also converts values to other types if specified.
         * @param message HuanSanZhangCmd
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.HuanSanZhangCmd, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HuanSanZhangCmd to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HuanSanZhangCmd
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HuanSanZhangResult. */
    interface IHuanSanZhangResult {

        /** HuanSanZhangResult ok */
        ok?: (boolean|null);

        /** HuanSanZhangResult outMahjongList */
        outMahjongList?: (number[]|null);

        /** HuanSanZhangResult inMahjongList */
        inMahjongList?: (number[]|null);
    }

    /** Represents a HuanSanZhangResult. */
    class HuanSanZhangResult implements IHuanSanZhangResult {

        /**
         * Constructs a new HuanSanZhangResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IHuanSanZhangResult);

        /** HuanSanZhangResult ok. */
        public ok: boolean;

        /** HuanSanZhangResult outMahjongList. */
        public outMahjongList: number[];

        /** HuanSanZhangResult inMahjongList. */
        public inMahjongList: number[];

        /**
         * Creates a new HuanSanZhangResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuanSanZhangResult instance
         */
        public static create(properties?: msg.IHuanSanZhangResult): msg.HuanSanZhangResult;

        /**
         * Encodes the specified HuanSanZhangResult message. Does not implicitly {@link msg.HuanSanZhangResult.verify|verify} messages.
         * @param message HuanSanZhangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IHuanSanZhangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HuanSanZhangResult message, length delimited. Does not implicitly {@link msg.HuanSanZhangResult.verify|verify} messages.
         * @param message HuanSanZhangResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IHuanSanZhangResult, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HuanSanZhangResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuanSanZhangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.HuanSanZhangResult;

        /**
         * Decodes a HuanSanZhangResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuanSanZhangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.HuanSanZhangResult;

        /**
         * Verifies a HuanSanZhangResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HuanSanZhangResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HuanSanZhangResult
         */
        public static fromObject(object: { [k: string]: any }): msg.HuanSanZhangResult;

        /**
         * Creates a plain object from a HuanSanZhangResult message. Also converts values to other types if specified.
         * @param message HuanSanZhangResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.HuanSanZhangResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HuanSanZhangResult to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HuanSanZhangResult
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a HuanSanZhangBroadcast. */
    interface IHuanSanZhangBroadcast {

        /** HuanSanZhangBroadcast userId */
        userId?: (number|null);

        /** HuanSanZhangBroadcast finished */
        finished?: (boolean|null);
    }

    /** Represents a HuanSanZhangBroadcast. */
    class HuanSanZhangBroadcast implements IHuanSanZhangBroadcast {

        /**
         * Constructs a new HuanSanZhangBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IHuanSanZhangBroadcast);

        /** HuanSanZhangBroadcast userId. */
        public userId: number;

        /** HuanSanZhangBroadcast finished. */
        public finished: boolean;

        /**
         * Creates a new HuanSanZhangBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuanSanZhangBroadcast instance
         */
        public static create(properties?: msg.IHuanSanZhangBroadcast): msg.HuanSanZhangBroadcast;

        /**
         * Encodes the specified HuanSanZhangBroadcast message. Does not implicitly {@link msg.HuanSanZhangBroadcast.verify|verify} messages.
         * @param message HuanSanZhangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IHuanSanZhangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HuanSanZhangBroadcast message, length delimited. Does not implicitly {@link msg.HuanSanZhangBroadcast.verify|verify} messages.
         * @param message HuanSanZhangBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IHuanSanZhangBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HuanSanZhangBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuanSanZhangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.HuanSanZhangBroadcast;

        /**
         * Decodes a HuanSanZhangBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuanSanZhangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.HuanSanZhangBroadcast;

        /**
         * Verifies a HuanSanZhangBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HuanSanZhangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HuanSanZhangBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.HuanSanZhangBroadcast;

        /**
         * Creates a plain object from a HuanSanZhangBroadcast message. Also converts values to other types if specified.
         * @param message HuanSanZhangBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.HuanSanZhangBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HuanSanZhangBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HuanSanZhangBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a QueMenBroadcast. */
    interface IQueMenBroadcast {

        /** QueMenBroadcast queMenItem */
        queMenItem?: (msg.QueMenBroadcast.IQueMenItem[]|null);
    }

    /** Represents a QueMenBroadcast. */
    class QueMenBroadcast implements IQueMenBroadcast {

        /**
         * Constructs a new QueMenBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IQueMenBroadcast);

        /** QueMenBroadcast queMenItem. */
        public queMenItem: msg.QueMenBroadcast.IQueMenItem[];

        /**
         * Creates a new QueMenBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns QueMenBroadcast instance
         */
        public static create(properties?: msg.IQueMenBroadcast): msg.QueMenBroadcast;

        /**
         * Encodes the specified QueMenBroadcast message. Does not implicitly {@link msg.QueMenBroadcast.verify|verify} messages.
         * @param message QueMenBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IQueMenBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified QueMenBroadcast message, length delimited. Does not implicitly {@link msg.QueMenBroadcast.verify|verify} messages.
         * @param message QueMenBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IQueMenBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QueMenBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns QueMenBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.QueMenBroadcast;

        /**
         * Decodes a QueMenBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns QueMenBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.QueMenBroadcast;

        /**
         * Verifies a QueMenBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a QueMenBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns QueMenBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.QueMenBroadcast;

        /**
         * Creates a plain object from a QueMenBroadcast message. Also converts values to other types if specified.
         * @param message QueMenBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.QueMenBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this QueMenBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for QueMenBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace QueMenBroadcast {

        /** Properties of a QueMenItem. */
        interface IQueMenItem {

            /** QueMenItem userId */
            userId?: (number|null);

            /** QueMenItem queMen */
            queMen?: (number|null);
        }

        /** Represents a QueMenItem. */
        class QueMenItem implements IQueMenItem {

            /**
             * Constructs a new QueMenItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.QueMenBroadcast.IQueMenItem);

            /** QueMenItem userId. */
            public userId: number;

            /** QueMenItem queMen. */
            public queMen: number;

            /**
             * Creates a new QueMenItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns QueMenItem instance
             */
            public static create(properties?: msg.QueMenBroadcast.IQueMenItem): msg.QueMenBroadcast.QueMenItem;

            /**
             * Encodes the specified QueMenItem message. Does not implicitly {@link msg.QueMenBroadcast.QueMenItem.verify|verify} messages.
             * @param message QueMenItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.QueMenBroadcast.IQueMenItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified QueMenItem message, length delimited. Does not implicitly {@link msg.QueMenBroadcast.QueMenItem.verify|verify} messages.
             * @param message QueMenItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.QueMenBroadcast.IQueMenItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a QueMenItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns QueMenItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.QueMenBroadcast.QueMenItem;

            /**
             * Decodes a QueMenItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns QueMenItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.QueMenBroadcast.QueMenItem;

            /**
             * Verifies a QueMenItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a QueMenItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns QueMenItem
             */
            public static fromObject(object: { [k: string]: any }): msg.QueMenBroadcast.QueMenItem;

            /**
             * Creates a plain object from a QueMenItem message. Also converts values to other types if specified.
             * @param message QueMenItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.QueMenBroadcast.QueMenItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this QueMenItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for QueMenItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a ChaJiaoResultBroadcast. */
    interface IChaJiaoResultBroadcast {

        /** ChaJiaoResultBroadcast chaJiaoItem */
        chaJiaoItem?: (msg.ChaJiaoResultBroadcast.IChaJiaoItem[]|null);
    }

    /** Represents a ChaJiaoResultBroadcast. */
    class ChaJiaoResultBroadcast implements IChaJiaoResultBroadcast {

        /**
         * Constructs a new ChaJiaoResultBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IChaJiaoResultBroadcast);

        /** ChaJiaoResultBroadcast chaJiaoItem. */
        public chaJiaoItem: msg.ChaJiaoResultBroadcast.IChaJiaoItem[];

        /**
         * Creates a new ChaJiaoResultBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChaJiaoResultBroadcast instance
         */
        public static create(properties?: msg.IChaJiaoResultBroadcast): msg.ChaJiaoResultBroadcast;

        /**
         * Encodes the specified ChaJiaoResultBroadcast message. Does not implicitly {@link msg.ChaJiaoResultBroadcast.verify|verify} messages.
         * @param message ChaJiaoResultBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IChaJiaoResultBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChaJiaoResultBroadcast message, length delimited. Does not implicitly {@link msg.ChaJiaoResultBroadcast.verify|verify} messages.
         * @param message ChaJiaoResultBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IChaJiaoResultBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChaJiaoResultBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns ChaJiaoResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.ChaJiaoResultBroadcast;

        /**
         * Decodes a ChaJiaoResultBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns ChaJiaoResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.ChaJiaoResultBroadcast;

        /**
         * Verifies a ChaJiaoResultBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChaJiaoResultBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChaJiaoResultBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.ChaJiaoResultBroadcast;

        /**
         * Creates a plain object from a ChaJiaoResultBroadcast message. Also converts values to other types if specified.
         * @param message ChaJiaoResultBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.ChaJiaoResultBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChaJiaoResultBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for ChaJiaoResultBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ChaJiaoResultBroadcast {

        /** Properties of a ChaJiaoItem. */
        interface IChaJiaoItem {

            /** ChaJiaoItem userId */
            userId?: (number|null);

            /** ChaJiaoItem tingPai */
            tingPai?: (boolean|null);

            /** ChaJiaoItem scoreChange */
            scoreChange?: (number|null);
        }

        /** Represents a ChaJiaoItem. */
        class ChaJiaoItem implements IChaJiaoItem {

            /**
             * Constructs a new ChaJiaoItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.ChaJiaoResultBroadcast.IChaJiaoItem);

            /** ChaJiaoItem userId. */
            public userId: number;

            /** ChaJiaoItem tingPai. */
            public tingPai: boolean;

            /** ChaJiaoItem scoreChange. */
            public scoreChange: number;

            /**
             * Creates a new ChaJiaoItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ChaJiaoItem instance
             */
            public static create(properties?: msg.ChaJiaoResultBroadcast.IChaJiaoItem): msg.ChaJiaoResultBroadcast.ChaJiaoItem;

            /**
             * Encodes the specified ChaJiaoItem message. Does not implicitly {@link msg.ChaJiaoResultBroadcast.ChaJiaoItem.verify|verify} messages.
             * @param message ChaJiaoItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.ChaJiaoResultBroadcast.IChaJiaoItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ChaJiaoItem message, length delimited. Does not implicitly {@link msg.ChaJiaoResultBroadcast.ChaJiaoItem.verify|verify} messages.
             * @param message ChaJiaoItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.ChaJiaoResultBroadcast.IChaJiaoItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ChaJiaoItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ChaJiaoItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.ChaJiaoResultBroadcast.ChaJiaoItem;

            /**
             * Decodes a ChaJiaoItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ChaJiaoItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.ChaJiaoResultBroadcast.ChaJiaoItem;

            /**
             * Verifies a ChaJiaoItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ChaJiaoItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ChaJiaoItem
             */
            public static fromObject(object: { [k: string]: any }): msg.ChaJiaoResultBroadcast.ChaJiaoItem;

            /**
             * Creates a plain object from a ChaJiaoItem message. Also converts values to other types if specified.
             * @param message ChaJiaoItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.ChaJiaoResultBroadcast.ChaJiaoItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ChaJiaoItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ChaJiaoItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a HuaZhuResultBroadcast. */
    interface IHuaZhuResultBroadcast {

        /** HuaZhuResultBroadcast huaZhuItem */
        huaZhuItem?: (msg.HuaZhuResultBroadcast.IHuaZhuItem[]|null);
    }

    /** Represents a HuaZhuResultBroadcast. */
    class HuaZhuResultBroadcast implements IHuaZhuResultBroadcast {

        /**
         * Constructs a new HuaZhuResultBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IHuaZhuResultBroadcast);

        /** HuaZhuResultBroadcast huaZhuItem. */
        public huaZhuItem: msg.HuaZhuResultBroadcast.IHuaZhuItem[];

        /**
         * Creates a new HuaZhuResultBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HuaZhuResultBroadcast instance
         */
        public static create(properties?: msg.IHuaZhuResultBroadcast): msg.HuaZhuResultBroadcast;

        /**
         * Encodes the specified HuaZhuResultBroadcast message. Does not implicitly {@link msg.HuaZhuResultBroadcast.verify|verify} messages.
         * @param message HuaZhuResultBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IHuaZhuResultBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HuaZhuResultBroadcast message, length delimited. Does not implicitly {@link msg.HuaZhuResultBroadcast.verify|verify} messages.
         * @param message HuaZhuResultBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IHuaZhuResultBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HuaZhuResultBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns HuaZhuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.HuaZhuResultBroadcast;

        /**
         * Decodes a HuaZhuResultBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns HuaZhuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.HuaZhuResultBroadcast;

        /**
         * Verifies a HuaZhuResultBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HuaZhuResultBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HuaZhuResultBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.HuaZhuResultBroadcast;

        /**
         * Creates a plain object from a HuaZhuResultBroadcast message. Also converts values to other types if specified.
         * @param message HuaZhuResultBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.HuaZhuResultBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HuaZhuResultBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for HuaZhuResultBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace HuaZhuResultBroadcast {

        /** Properties of a HuaZhuItem. */
        interface IHuaZhuItem {

            /** HuaZhuItem userId */
            userId?: (number|null);

            /** HuaZhuItem huaZhu */
            huaZhu?: (boolean|null);

            /** HuaZhuItem scoreChange */
            scoreChange?: (number|null);
        }

        /** Represents a HuaZhuItem. */
        class HuaZhuItem implements IHuaZhuItem {

            /**
             * Constructs a new HuaZhuItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.HuaZhuResultBroadcast.IHuaZhuItem);

            /** HuaZhuItem userId. */
            public userId: number;

            /** HuaZhuItem huaZhu. */
            public huaZhu: boolean;

            /** HuaZhuItem scoreChange. */
            public scoreChange: number;

            /**
             * Creates a new HuaZhuItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HuaZhuItem instance
             */
            public static create(properties?: msg.HuaZhuResultBroadcast.IHuaZhuItem): msg.HuaZhuResultBroadcast.HuaZhuItem;

            /**
             * Encodes the specified HuaZhuItem message. Does not implicitly {@link msg.HuaZhuResultBroadcast.HuaZhuItem.verify|verify} messages.
             * @param message HuaZhuItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.HuaZhuResultBroadcast.IHuaZhuItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HuaZhuItem message, length delimited. Does not implicitly {@link msg.HuaZhuResultBroadcast.HuaZhuItem.verify|verify} messages.
             * @param message HuaZhuItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.HuaZhuResultBroadcast.IHuaZhuItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HuaZhuItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HuaZhuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.HuaZhuResultBroadcast.HuaZhuItem;

            /**
             * Decodes a HuaZhuItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HuaZhuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.HuaZhuResultBroadcast.HuaZhuItem;

            /**
             * Verifies a HuaZhuItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HuaZhuItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HuaZhuItem
             */
            public static fromObject(object: { [k: string]: any }): msg.HuaZhuResultBroadcast.HuaZhuItem;

            /**
             * Creates a plain object from a HuaZhuItem message. Also converts values to other types if specified.
             * @param message HuaZhuItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.HuaZhuResultBroadcast.HuaZhuItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HuaZhuItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HuaZhuItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a GangFengYuResultBroadcast. */
    interface IGangFengYuResultBroadcast {

        /** GangFengYuResultBroadcast gangFengYuItem */
        gangFengYuItem?: (msg.GangFengYuResultBroadcast.IGangFengYuItem[]|null);
    }

    /** Represents a GangFengYuResultBroadcast. */
    class GangFengYuResultBroadcast implements IGangFengYuResultBroadcast {

        /**
         * Constructs a new GangFengYuResultBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IGangFengYuResultBroadcast);

        /** GangFengYuResultBroadcast gangFengYuItem. */
        public gangFengYuItem: msg.GangFengYuResultBroadcast.IGangFengYuItem[];

        /**
         * Creates a new GangFengYuResultBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GangFengYuResultBroadcast instance
         */
        public static create(properties?: msg.IGangFengYuResultBroadcast): msg.GangFengYuResultBroadcast;

        /**
         * Encodes the specified GangFengYuResultBroadcast message. Does not implicitly {@link msg.GangFengYuResultBroadcast.verify|verify} messages.
         * @param message GangFengYuResultBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IGangFengYuResultBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified GangFengYuResultBroadcast message, length delimited. Does not implicitly {@link msg.GangFengYuResultBroadcast.verify|verify} messages.
         * @param message GangFengYuResultBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IGangFengYuResultBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GangFengYuResultBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns GangFengYuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.GangFengYuResultBroadcast;

        /**
         * Decodes a GangFengYuResultBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns GangFengYuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.GangFengYuResultBroadcast;

        /**
         * Verifies a GangFengYuResultBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a GangFengYuResultBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns GangFengYuResultBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.GangFengYuResultBroadcast;

        /**
         * Creates a plain object from a GangFengYuResultBroadcast message. Also converts values to other types if specified.
         * @param message GangFengYuResultBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.GangFengYuResultBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this GangFengYuResultBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for GangFengYuResultBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GangFengYuResultBroadcast {

        /** Properties of a GangFengYuItem. */
        interface IGangFengYuItem {

            /** GangFengYuItem userId */
            userId?: (number|null);

            /** GangFengYuItem mingGangNum */
            mingGangNum?: (number|null);

            /** GangFengYuItem anGangNum */
            anGangNum?: (number|null);

            /** GangFengYuItem buGangNum */
            buGangNum?: (number|null);

            /** GangFengYuItem scoreChange */
            scoreChange?: (number|null);
        }

        /** Represents a GangFengYuItem. */
        class GangFengYuItem implements IGangFengYuItem {

            /**
             * Constructs a new GangFengYuItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.GangFengYuResultBroadcast.IGangFengYuItem);

            /** GangFengYuItem userId. */
            public userId: number;

            /** GangFengYuItem mingGangNum. */
            public mingGangNum: number;

            /** GangFengYuItem anGangNum. */
            public anGangNum: number;

            /** GangFengYuItem buGangNum. */
            public buGangNum: number;

            /** GangFengYuItem scoreChange. */
            public scoreChange: number;

            /**
             * Creates a new GangFengYuItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GangFengYuItem instance
             */
            public static create(properties?: msg.GangFengYuResultBroadcast.IGangFengYuItem): msg.GangFengYuResultBroadcast.GangFengYuItem;

            /**
             * Encodes the specified GangFengYuItem message. Does not implicitly {@link msg.GangFengYuResultBroadcast.GangFengYuItem.verify|verify} messages.
             * @param message GangFengYuItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.GangFengYuResultBroadcast.IGangFengYuItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GangFengYuItem message, length delimited. Does not implicitly {@link msg.GangFengYuResultBroadcast.GangFengYuItem.verify|verify} messages.
             * @param message GangFengYuItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.GangFengYuResultBroadcast.IGangFengYuItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GangFengYuItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GangFengYuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.GangFengYuResultBroadcast.GangFengYuItem;

            /**
             * Decodes a GangFengYuItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GangFengYuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.GangFengYuResultBroadcast.GangFengYuItem;

            /**
             * Verifies a GangFengYuItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GangFengYuItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GangFengYuItem
             */
            public static fromObject(object: { [k: string]: any }): msg.GangFengYuResultBroadcast.GangFengYuItem;

            /**
             * Creates a plain object from a GangFengYuItem message. Also converts values to other types if specified.
             * @param message GangFengYuItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.GangFengYuResultBroadcast.GangFengYuItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GangFengYuItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GangFengYuItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a MultiHuBroadcast. */
    interface IMultiHuBroadcast {

        /** MultiHuBroadcast huItem */
        huItem?: (msg.MultiHuBroadcast.IHuItem[]|null);
    }

    /** Represents a MultiHuBroadcast. */
    class MultiHuBroadcast implements IMultiHuBroadcast {

        /**
         * Constructs a new MultiHuBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IMultiHuBroadcast);

        /** MultiHuBroadcast huItem. */
        public huItem: msg.MultiHuBroadcast.IHuItem[];

        /**
         * Creates a new MultiHuBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns MultiHuBroadcast instance
         */
        public static create(properties?: msg.IMultiHuBroadcast): msg.MultiHuBroadcast;

        /**
         * Encodes the specified MultiHuBroadcast message. Does not implicitly {@link msg.MultiHuBroadcast.verify|verify} messages.
         * @param message MultiHuBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IMultiHuBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified MultiHuBroadcast message, length delimited. Does not implicitly {@link msg.MultiHuBroadcast.verify|verify} messages.
         * @param message MultiHuBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IMultiHuBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MultiHuBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns MultiHuBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MultiHuBroadcast;

        /**
         * Decodes a MultiHuBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns MultiHuBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MultiHuBroadcast;

        /**
         * Verifies a MultiHuBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a MultiHuBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns MultiHuBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.MultiHuBroadcast;

        /**
         * Creates a plain object from a MultiHuBroadcast message. Also converts values to other types if specified.
         * @param message MultiHuBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.MultiHuBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this MultiHuBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for MultiHuBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MultiHuBroadcast {

        /** Properties of a HuItem. */
        interface IHuItem {

            /** HuItem userId */
            userId?: (number|null);

            /** HuItem t */
            t?: (number|null);

            /** HuItem ziMo */
            ziMo?: (boolean|null);

            /** HuItem dianPaoUserId */
            dianPaoUserId?: (number|null);

            /** HuItem huPattern */
            huPattern?: (msg.IKeyAndVal[]|null);

            /** HuItem scoreChange */
            scoreChange?: (number|null);
        }

        /** Represents a HuItem. */
        class HuItem implements IHuItem {

            /**
             * Constructs a new HuItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.MultiHuBroadcast.IHuItem);

            /** HuItem userId. */
            public userId: number;

            /** HuItem t. */
            public t: number;

            /** HuItem ziMo. */
            public ziMo: boolean;

            /** HuItem dianPaoUserId. */
            public dianPaoUserId: number;

            /** HuItem huPattern. */
            public huPattern: msg.IKeyAndVal[];

            /** HuItem scoreChange. */
            public scoreChange: number;

            /**
             * Creates a new HuItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HuItem instance
             */
            public static create(properties?: msg.MultiHuBroadcast.IHuItem): msg.MultiHuBroadcast.HuItem;

            /**
             * Encodes the specified HuItem message. Does not implicitly {@link msg.MultiHuBroadcast.HuItem.verify|verify} messages.
             * @param message HuItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.MultiHuBroadcast.IHuItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HuItem message, length delimited. Does not implicitly {@link msg.MultiHuBroadcast.HuItem.verify|verify} messages.
             * @param message HuItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.MultiHuBroadcast.IHuItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HuItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.MultiHuBroadcast.HuItem;

            /**
             * Decodes a HuItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.MultiHuBroadcast.HuItem;

            /**
             * Verifies a HuItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HuItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HuItem
             */
            public static fromObject(object: { [k: string]: any }): msg.MultiHuBroadcast.HuItem;

            /**
             * Creates a plain object from a HuItem message. Also converts values to other types if specified.
             * @param message HuItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.MultiHuBroadcast.HuItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HuItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HuItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a RoundSettlementBroadcast. */
    interface IRoundSettlementBroadcast {

        /** RoundSettlementBroadcast settlementItem */
        settlementItem?: (msg.RoundSettlementBroadcast.ISettlementItem[]|null);
    }

    /** Represents a RoundSettlementBroadcast. */
    class RoundSettlementBroadcast implements IRoundSettlementBroadcast {

        /**
         * Constructs a new RoundSettlementBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IRoundSettlementBroadcast);

        /** RoundSettlementBroadcast settlementItem. */
        public settlementItem: msg.RoundSettlementBroadcast.ISettlementItem[];

        /**
         * Creates a new RoundSettlementBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RoundSettlementBroadcast instance
         */
        public static create(properties?: msg.IRoundSettlementBroadcast): msg.RoundSettlementBroadcast;

        /**
         * Encodes the specified RoundSettlementBroadcast message. Does not implicitly {@link msg.RoundSettlementBroadcast.verify|verify} messages.
         * @param message RoundSettlementBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IRoundSettlementBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified RoundSettlementBroadcast message, length delimited. Does not implicitly {@link msg.RoundSettlementBroadcast.verify|verify} messages.
         * @param message RoundSettlementBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IRoundSettlementBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RoundSettlementBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RoundSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.RoundSettlementBroadcast;

        /**
         * Decodes a RoundSettlementBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RoundSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.RoundSettlementBroadcast;

        /**
         * Verifies a RoundSettlementBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a RoundSettlementBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns RoundSettlementBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.RoundSettlementBroadcast;

        /**
         * Creates a plain object from a RoundSettlementBroadcast message. Also converts values to other types if specified.
         * @param message RoundSettlementBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.RoundSettlementBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this RoundSettlementBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for RoundSettlementBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RoundSettlementBroadcast {

        /** Properties of a SettlementItem. */
        interface ISettlementItem {

            /** SettlementItem userId */
            userId?: (number|null);

            /** SettlementItem currScore */
            currScore?: (number|null);

            /** SettlementItem totalScore */
            totalScore?: (number|null);

            /** SettlementItem seatIndex */
            seatIndex?: (number|null);

            /** SettlementItem piaoX */
            piaoX?: (number|null);

            /** SettlementItem queMen */
            queMen?: (number|null);

            /** SettlementItem roomOwnerFlag */
            roomOwnerFlag?: (boolean|null);

            /** SettlementItem zhuangJiaFlag */
            zhuangJiaFlag?: (boolean|null);

            /** SettlementItem hu */
            hu?: (boolean|null);

            /** SettlementItem dianPao */
            dianPao?: (boolean|null);

            /** SettlementItem ziMo */
            ziMo?: (boolean|null);

            /** SettlementItem huPattern */
            huPattern?: (msg.IKeyAndVal[]|null);

            /** SettlementItem gangPattern */
            gangPattern?: (msg.IKeyAndVal[]|null);

            /** SettlementItem mahjongInHand */
            mahjongInHand?: (number[]|null);

            /** SettlementItem mahjongHuOrZiMo */
            mahjongHuOrZiMo?: (number|null);

            /** SettlementItem mahjongChiPengGang */
            mahjongChiPengGang?: (msg.IMahjongChiPengGang[]|null);

            /** SettlementItem tingPai */
            tingPai?: (boolean|null);

            /** SettlementItem huaZhu */
            huaZhu?: (boolean|null);
        }

        /** Represents a SettlementItem. */
        class SettlementItem implements ISettlementItem {

            /**
             * Constructs a new SettlementItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.RoundSettlementBroadcast.ISettlementItem);

            /** SettlementItem userId. */
            public userId: number;

            /** SettlementItem currScore. */
            public currScore: number;

            /** SettlementItem totalScore. */
            public totalScore: number;

            /** SettlementItem seatIndex. */
            public seatIndex: number;

            /** SettlementItem piaoX. */
            public piaoX: number;

            /** SettlementItem queMen. */
            public queMen: number;

            /** SettlementItem roomOwnerFlag. */
            public roomOwnerFlag: boolean;

            /** SettlementItem zhuangJiaFlag. */
            public zhuangJiaFlag: boolean;

            /** SettlementItem hu. */
            public hu: boolean;

            /** SettlementItem dianPao. */
            public dianPao: boolean;

            /** SettlementItem ziMo. */
            public ziMo: boolean;

            /** SettlementItem huPattern. */
            public huPattern: msg.IKeyAndVal[];

            /** SettlementItem gangPattern. */
            public gangPattern: msg.IKeyAndVal[];

            /** SettlementItem mahjongInHand. */
            public mahjongInHand: number[];

            /** SettlementItem mahjongHuOrZiMo. */
            public mahjongHuOrZiMo: number;

            /** SettlementItem mahjongChiPengGang. */
            public mahjongChiPengGang: msg.IMahjongChiPengGang[];

            /** SettlementItem tingPai. */
            public tingPai: boolean;

            /** SettlementItem huaZhu. */
            public huaZhu: boolean;

            /**
             * Creates a new SettlementItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SettlementItem instance
             */
            public static create(properties?: msg.RoundSettlementBroadcast.ISettlementItem): msg.RoundSettlementBroadcast.SettlementItem;

            /**
             * Encodes the specified SettlementItem message. Does not implicitly {@link msg.RoundSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @param message SettlementItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.RoundSettlementBroadcast.ISettlementItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SettlementItem message, length delimited. Does not implicitly {@link msg.RoundSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @param message SettlementItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.RoundSettlementBroadcast.ISettlementItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SettlementItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.RoundSettlementBroadcast.SettlementItem;

            /**
             * Decodes a SettlementItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.RoundSettlementBroadcast.SettlementItem;

            /**
             * Verifies a SettlementItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SettlementItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SettlementItem
             */
            public static fromObject(object: { [k: string]: any }): msg.RoundSettlementBroadcast.SettlementItem;

            /**
             * Creates a plain object from a SettlementItem message. Also converts values to other types if specified.
             * @param message SettlementItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.RoundSettlementBroadcast.SettlementItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SettlementItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SettlementItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a RoomSettlementBroadcast. */
    interface IRoomSettlementBroadcast {

        /** RoomSettlementBroadcast settlementItem */
        settlementItem?: (msg.RoomSettlementBroadcast.ISettlementItem[]|null);
    }

    /** Represents a RoomSettlementBroadcast. */
    class RoomSettlementBroadcast implements IRoomSettlementBroadcast {

        /**
         * Constructs a new RoomSettlementBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IRoomSettlementBroadcast);

        /** RoomSettlementBroadcast settlementItem. */
        public settlementItem: msg.RoomSettlementBroadcast.ISettlementItem[];

        /**
         * Creates a new RoomSettlementBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns RoomSettlementBroadcast instance
         */
        public static create(properties?: msg.IRoomSettlementBroadcast): msg.RoomSettlementBroadcast;

        /**
         * Encodes the specified RoomSettlementBroadcast message. Does not implicitly {@link msg.RoomSettlementBroadcast.verify|verify} messages.
         * @param message RoomSettlementBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IRoomSettlementBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified RoomSettlementBroadcast message, length delimited. Does not implicitly {@link msg.RoomSettlementBroadcast.verify|verify} messages.
         * @param message RoomSettlementBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IRoomSettlementBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RoomSettlementBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns RoomSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.RoomSettlementBroadcast;

        /**
         * Decodes a RoomSettlementBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns RoomSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.RoomSettlementBroadcast;

        /**
         * Verifies a RoomSettlementBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a RoomSettlementBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns RoomSettlementBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.RoomSettlementBroadcast;

        /**
         * Creates a plain object from a RoomSettlementBroadcast message. Also converts values to other types if specified.
         * @param message RoomSettlementBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.RoomSettlementBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this RoomSettlementBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for RoomSettlementBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RoomSettlementBroadcast {

        /** Properties of a SettlementItem. */
        interface ISettlementItem {

            /** SettlementItem userId */
            userId?: (number|null);

            /** SettlementItem seatIndex */
            seatIndex?: (number|null);

            /** SettlementItem roomOwnerFlag */
            roomOwnerFlag?: (boolean|null);

            /** SettlementItem zuoZhuangTimez */
            zuoZhuangTimez?: (number|null);

            /** SettlementItem ziMoTimez */
            ziMoTimez?: (number|null);

            /** SettlementItem dianPaoTimez */
            dianPaoTimez?: (number|null);

            /** SettlementItem huPaiTimez */
            huPaiTimez?: (number|null);

            /** SettlementItem mingGangTimez */
            mingGangTimez?: (number|null);

            /** SettlementItem anGangTimez */
            anGangTimez?: (number|null);

            /** SettlementItem totalScore */
            totalScore?: (number|null);

            /** SettlementItem bigWinner */
            bigWinner?: (boolean|null);
        }

        /** Represents a SettlementItem. */
        class SettlementItem implements ISettlementItem {

            /**
             * Constructs a new SettlementItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: msg.RoomSettlementBroadcast.ISettlementItem);

            /** SettlementItem userId. */
            public userId: number;

            /** SettlementItem seatIndex. */
            public seatIndex: number;

            /** SettlementItem roomOwnerFlag. */
            public roomOwnerFlag: boolean;

            /** SettlementItem zuoZhuangTimez. */
            public zuoZhuangTimez: number;

            /** SettlementItem ziMoTimez. */
            public ziMoTimez: number;

            /** SettlementItem dianPaoTimez. */
            public dianPaoTimez: number;

            /** SettlementItem huPaiTimez. */
            public huPaiTimez: number;

            /** SettlementItem mingGangTimez. */
            public mingGangTimez: number;

            /** SettlementItem anGangTimez. */
            public anGangTimez: number;

            /** SettlementItem totalScore. */
            public totalScore: number;

            /** SettlementItem bigWinner. */
            public bigWinner: boolean;

            /**
             * Creates a new SettlementItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SettlementItem instance
             */
            public static create(properties?: msg.RoomSettlementBroadcast.ISettlementItem): msg.RoomSettlementBroadcast.SettlementItem;

            /**
             * Encodes the specified SettlementItem message. Does not implicitly {@link msg.RoomSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @param message SettlementItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: msg.RoomSettlementBroadcast.ISettlementItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SettlementItem message, length delimited. Does not implicitly {@link msg.RoomSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @param message SettlementItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: msg.RoomSettlementBroadcast.ISettlementItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SettlementItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.RoomSettlementBroadcast.SettlementItem;

            /**
             * Decodes a SettlementItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.RoomSettlementBroadcast.SettlementItem;

            /**
             * Verifies a SettlementItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SettlementItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SettlementItem
             */
            public static fromObject(object: { [k: string]: any }): msg.RoomSettlementBroadcast.SettlementItem;

            /**
             * Creates a plain object from a SettlementItem message. Also converts values to other types if specified.
             * @param message SettlementItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: msg.RoomSettlementBroadcast.SettlementItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SettlementItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SettlementItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a PlayerOnlineStatusBroadcast. */
    interface IPlayerOnlineStatusBroadcast {

        /** PlayerOnlineStatusBroadcast userId */
        userId?: (number|null);

        /** PlayerOnlineStatusBroadcast offlineFlag */
        offlineFlag?: (boolean|null);
    }

    /** Represents a PlayerOnlineStatusBroadcast. */
    class PlayerOnlineStatusBroadcast implements IPlayerOnlineStatusBroadcast {

        /**
         * Constructs a new PlayerOnlineStatusBroadcast.
         * @param [properties] Properties to set
         */
        constructor(properties?: msg.IPlayerOnlineStatusBroadcast);

        /** PlayerOnlineStatusBroadcast userId. */
        public userId: number;

        /** PlayerOnlineStatusBroadcast offlineFlag. */
        public offlineFlag: boolean;

        /**
         * Creates a new PlayerOnlineStatusBroadcast instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PlayerOnlineStatusBroadcast instance
         */
        public static create(properties?: msg.IPlayerOnlineStatusBroadcast): msg.PlayerOnlineStatusBroadcast;

        /**
         * Encodes the specified PlayerOnlineStatusBroadcast message. Does not implicitly {@link msg.PlayerOnlineStatusBroadcast.verify|verify} messages.
         * @param message PlayerOnlineStatusBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encode(message: msg.IPlayerOnlineStatusBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PlayerOnlineStatusBroadcast message, length delimited. Does not implicitly {@link msg.PlayerOnlineStatusBroadcast.verify|verify} messages.
         * @param message PlayerOnlineStatusBroadcast message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        public static encodeDelimited(message: msg.IPlayerOnlineStatusBroadcast, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlayerOnlineStatusBroadcast message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns PlayerOnlineStatusBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): msg.PlayerOnlineStatusBroadcast;

        /**
         * Decodes a PlayerOnlineStatusBroadcast message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns PlayerOnlineStatusBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): msg.PlayerOnlineStatusBroadcast;

        /**
         * Verifies a PlayerOnlineStatusBroadcast message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        public static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PlayerOnlineStatusBroadcast message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PlayerOnlineStatusBroadcast
         */
        public static fromObject(object: { [k: string]: any }): msg.PlayerOnlineStatusBroadcast;

        /**
         * Creates a plain object from a PlayerOnlineStatusBroadcast message. Also converts values to other types if specified.
         * @param message PlayerOnlineStatusBroadcast
         * @param [options] Conversion options
         * @returns Plain object
         */
        public static toObject(message: msg.PlayerOnlineStatusBroadcast, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PlayerOnlineStatusBroadcast to JSON.
         * @returns JSON object
         */
        public toJSON(): { [k: string]: any };

        /**
         * Gets the default type url for PlayerOnlineStatusBroadcast
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}
