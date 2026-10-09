/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("../../../../comm/script/protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots.MJ_sichuan_ || ($protobuf.roots.MJ_sichuan_ = {});

$root.msg = (function() {

    /**
     * Namespace msg.
     * @exports msg
     * @namespace
     */
    var msg = {};

    /**
     * MJ_sichuan_MsgCodeDef enum.
     * @name msg.MJ_sichuan_MsgCodeDef
     * @enum {string}
     * @property {number} _Dummy=0 _Dummy value
     * @property {number} _JoinRoomBroadcast=3001 _JoinRoomBroadcast value
     * @property {number} _DissolveTheRoomCmd=3002 _DissolveTheRoomCmd value
     * @property {number} _DissolveTheRoomResult=3003 _DissolveTheRoomResult value
     * @property {number} _DissolveTheRoomBroadcast=3004 _DissolveTheRoomBroadcast value
     * @property {number} _DissolutionVoteCmd=3005 _DissolutionVoteCmd value
     * @property {number} _DissolutionVoteResult=3006 _DissolutionVoteResult value
     * @property {number} _DissolutionVoteBroadcast=3007 _DissolutionVoteBroadcast value
     * @property {number} _DissolveSuccezzBroadcast=3008 _DissolveSuccezzBroadcast value
     * @property {number} _FireAPlayerCmd=3009 _FireAPlayerCmd value
     * @property {number} _FireAPlayerResult=3010 _FireAPlayerResult value
     * @property {number} _FireAPlayerBroadcast=3011 _FireAPlayerBroadcast value
     * @property {number} _QuitRoomCmd=3012 _QuitRoomCmd value
     * @property {number} _QuitRoomResult=3013 _QuitRoomResult value
     * @property {number} _QuitRoomBroadcast=3014 _QuitRoomBroadcast value
     * @property {number} _SyncRoomDataCmd=3015 _SyncRoomDataCmd value
     * @property {number} _SyncRoomDataResult=3016 _SyncRoomDataResult value
     * @property {number} _PrepareCmd=3021 _PrepareCmd value
     * @property {number} _PrepareResult=3022 _PrepareResult value
     * @property {number} _PrepareBroadcast=3023 _PrepareBroadcast value
     * @property {number} _OfficialStartCmd=3024 _OfficialStartCmd value
     * @property {number} _OfficialStartResult=3025 _OfficialStartResult value
     * @property {number} _OfficialStartBroadcast=3026 _OfficialStartBroadcast value
     * @property {number} _RoundStartedBroadcast=3031 _RoundStartedBroadcast value
     * @property {number} _MahjongInHandChangedResult=3032 _MahjongInHandChangedResult value
     * @property {number} _MahjongInHandChangedBroadcast=3033 _MahjongInHandChangedBroadcast value
     * @property {number} _MahjongMoPaiResult=3034 _MahjongMoPaiResult value
     * @property {number} _MahjongMoPaiBroadcast=3035 _MahjongMoPaiBroadcast value
     * @property {number} _RedirectActUserIdBroadcast=3036 _RedirectActUserIdBroadcast value
     * @property {number} _OpRemainTimeBroadcast=3037 _OpRemainTimeBroadcast value
     * @property {number} _MahjongChuPaiCmd=3038 _MahjongChuPaiCmd value
     * @property {number} _MahjongChuPaiResult=3039 _MahjongChuPaiResult value
     * @property {number} _MahjongChuPaiBroadcast=3040 _MahjongChuPaiBroadcast value
     * @property {number} _MahjongChiPengGangHuOpHintResult=3041 _MahjongChiPengGangHuOpHintResult value
     * @property {number} _MahjongPengCmd=3045 _MahjongPengCmd value
     * @property {number} _MahjongPengResult=3046 _MahjongPengResult value
     * @property {number} _MahjongPengBroadcast=3047 _MahjongPengBroadcast value
     * @property {number} _MahjongGangCmd=3048 _MahjongGangCmd value
     * @property {number} _MahjongMingGangResult=3049 _MahjongMingGangResult value
     * @property {number} _MahjongAnGangResult=3050 _MahjongAnGangResult value
     * @property {number} _MahjongBuGangResult=3051 _MahjongBuGangResult value
     * @property {number} _MahjongMingGangBroadcast=3052 _MahjongMingGangBroadcast value
     * @property {number} _MahjongAnGangBroadcast=3053 _MahjongAnGangBroadcast value
     * @property {number} _MahjongBuGangBroadcast=3054 _MahjongBuGangBroadcast value
     * @property {number} _MahjongHuCmd=3058 _MahjongHuCmd value
     * @property {number} _MahjongHuOrZiMoResult=3059 _MahjongHuOrZiMoResult value
     * @property {number} _MahjongHuOrZiMoBroadcast=3060 _MahjongHuOrZiMoBroadcast value
     * @property {number} _MahjongGuoCmd=3061 _MahjongGuoCmd value
     * @property {number} _MahjongGuoResult=3062 _MahjongGuoResult value
     * @property {number} _MahjongHuangZhuangBroadcast=3063 _MahjongHuangZhuangBroadcast value
     * @property {number} _RoundSettlementBroadcast=3064 _RoundSettlementBroadcast value
     * @property {number} _RoomSettlementBroadcast=3065 _RoomSettlementBroadcast value
     * @property {number} _HuanSanZhangHintBroadcast=3100 _HuanSanZhangHintBroadcast value
     * @property {number} _HuanSanZhangCmd=3101 _HuanSanZhangCmd value
     * @property {number} _HuanSanZhangResult=3102 _HuanSanZhangResult value
     * @property {number} _HuanSanZhangBroadcast=3103 _HuanSanZhangBroadcast value
     * @property {number} _QueMenBroadcast=3104 _QueMenBroadcast value
     * @property {number} _ChaJiaoResultBroadcast=3105 _ChaJiaoResultBroadcast value
     * @property {number} _HuaZhuResultBroadcast=3106 _HuaZhuResultBroadcast value
     * @property {number} _GangFengYuResultBroadcast=3107 _GangFengYuResultBroadcast value
     * @property {number} _MultiHuBroadcast=3108 _MultiHuBroadcast value
     * @property {number} _PlayerOnlineStatusBroadcast=3109 _PlayerOnlineStatusBroadcast value
     * @property {number} _DingQueCmd=3110 _DingQueCmd value
     * @property {number} _OpeningPhaseBroadcast=3111 _OpeningPhaseBroadcast value
     */
    msg.MJ_sichuan_MsgCodeDef = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "_Dummy"] = 0;
        values[valuesById[3001] = "_JoinRoomBroadcast"] = 3001;
        values[valuesById[3002] = "_DissolveTheRoomCmd"] = 3002;
        values[valuesById[3003] = "_DissolveTheRoomResult"] = 3003;
        values[valuesById[3004] = "_DissolveTheRoomBroadcast"] = 3004;
        values[valuesById[3005] = "_DissolutionVoteCmd"] = 3005;
        values[valuesById[3006] = "_DissolutionVoteResult"] = 3006;
        values[valuesById[3007] = "_DissolutionVoteBroadcast"] = 3007;
        values[valuesById[3008] = "_DissolveSuccezzBroadcast"] = 3008;
        values[valuesById[3009] = "_FireAPlayerCmd"] = 3009;
        values[valuesById[3010] = "_FireAPlayerResult"] = 3010;
        values[valuesById[3011] = "_FireAPlayerBroadcast"] = 3011;
        values[valuesById[3012] = "_QuitRoomCmd"] = 3012;
        values[valuesById[3013] = "_QuitRoomResult"] = 3013;
        values[valuesById[3014] = "_QuitRoomBroadcast"] = 3014;
        values[valuesById[3015] = "_SyncRoomDataCmd"] = 3015;
        values[valuesById[3016] = "_SyncRoomDataResult"] = 3016;
        values[valuesById[3021] = "_PrepareCmd"] = 3021;
        values[valuesById[3022] = "_PrepareResult"] = 3022;
        values[valuesById[3023] = "_PrepareBroadcast"] = 3023;
        values[valuesById[3024] = "_OfficialStartCmd"] = 3024;
        values[valuesById[3025] = "_OfficialStartResult"] = 3025;
        values[valuesById[3026] = "_OfficialStartBroadcast"] = 3026;
        values[valuesById[3031] = "_RoundStartedBroadcast"] = 3031;
        values[valuesById[3032] = "_MahjongInHandChangedResult"] = 3032;
        values[valuesById[3033] = "_MahjongInHandChangedBroadcast"] = 3033;
        values[valuesById[3034] = "_MahjongMoPaiResult"] = 3034;
        values[valuesById[3035] = "_MahjongMoPaiBroadcast"] = 3035;
        values[valuesById[3036] = "_RedirectActUserIdBroadcast"] = 3036;
        values[valuesById[3037] = "_OpRemainTimeBroadcast"] = 3037;
        values[valuesById[3038] = "_MahjongChuPaiCmd"] = 3038;
        values[valuesById[3039] = "_MahjongChuPaiResult"] = 3039;
        values[valuesById[3040] = "_MahjongChuPaiBroadcast"] = 3040;
        values[valuesById[3041] = "_MahjongChiPengGangHuOpHintResult"] = 3041;
        values[valuesById[3045] = "_MahjongPengCmd"] = 3045;
        values[valuesById[3046] = "_MahjongPengResult"] = 3046;
        values[valuesById[3047] = "_MahjongPengBroadcast"] = 3047;
        values[valuesById[3048] = "_MahjongGangCmd"] = 3048;
        values[valuesById[3049] = "_MahjongMingGangResult"] = 3049;
        values[valuesById[3050] = "_MahjongAnGangResult"] = 3050;
        values[valuesById[3051] = "_MahjongBuGangResult"] = 3051;
        values[valuesById[3052] = "_MahjongMingGangBroadcast"] = 3052;
        values[valuesById[3053] = "_MahjongAnGangBroadcast"] = 3053;
        values[valuesById[3054] = "_MahjongBuGangBroadcast"] = 3054;
        values[valuesById[3058] = "_MahjongHuCmd"] = 3058;
        values[valuesById[3059] = "_MahjongHuOrZiMoResult"] = 3059;
        values[valuesById[3060] = "_MahjongHuOrZiMoBroadcast"] = 3060;
        values[valuesById[3061] = "_MahjongGuoCmd"] = 3061;
        values[valuesById[3062] = "_MahjongGuoResult"] = 3062;
        values[valuesById[3063] = "_MahjongHuangZhuangBroadcast"] = 3063;
        values[valuesById[3064] = "_RoundSettlementBroadcast"] = 3064;
        values[valuesById[3065] = "_RoomSettlementBroadcast"] = 3065;
        values[valuesById[3100] = "_HuanSanZhangHintBroadcast"] = 3100;
        values[valuesById[3101] = "_HuanSanZhangCmd"] = 3101;
        values[valuesById[3102] = "_HuanSanZhangResult"] = 3102;
        values[valuesById[3103] = "_HuanSanZhangBroadcast"] = 3103;
        values[valuesById[3104] = "_QueMenBroadcast"] = 3104;
        values[valuesById[3105] = "_ChaJiaoResultBroadcast"] = 3105;
        values[valuesById[3106] = "_HuaZhuResultBroadcast"] = 3106;
        values[valuesById[3107] = "_GangFengYuResultBroadcast"] = 3107;
        values[valuesById[3108] = "_MultiHuBroadcast"] = 3108;
        values[valuesById[3109] = "_PlayerOnlineStatusBroadcast"] = 3109;
        values[valuesById[3110] = "_DingQueCmd"] = 3110;
        values[valuesById[3111] = "_OpeningPhaseBroadcast"] = 3111;
        return values;
    })();

    msg.KeyAndVal = (function() {

        /**
         * Properties of a KeyAndVal.
         * @memberof msg
         * @interface IKeyAndVal
         * @property {number|null} [key] KeyAndVal key
         * @property {number|null} [val] KeyAndVal val
         */

        /**
         * Constructs a new KeyAndVal.
         * @memberof msg
         * @classdesc Represents a KeyAndVal.
         * @implements IKeyAndVal
         * @constructor
         * @param {msg.IKeyAndVal=} [properties] Properties to set
         */
        function KeyAndVal(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * KeyAndVal key.
         * @member {number} key
         * @memberof msg.KeyAndVal
         * @instance
         */
        KeyAndVal.prototype.key = 0;

        /**
         * KeyAndVal val.
         * @member {number} val
         * @memberof msg.KeyAndVal
         * @instance
         */
        KeyAndVal.prototype.val = 0;

        /**
         * Creates a new KeyAndVal instance using the specified properties.
         * @function create
         * @memberof msg.KeyAndVal
         * @static
         * @param {msg.IKeyAndVal=} [properties] Properties to set
         * @returns {msg.KeyAndVal} KeyAndVal instance
         */
        KeyAndVal.create = function create(properties) {
            return new KeyAndVal(properties);
        };

        /**
         * Encodes the specified KeyAndVal message. Does not implicitly {@link msg.KeyAndVal.verify|verify} messages.
         * @function encode
         * @memberof msg.KeyAndVal
         * @static
         * @param {msg.IKeyAndVal} message KeyAndVal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeyAndVal.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.key != null && message.hasOwnProperty("key"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.key);
            if (message.val != null && message.hasOwnProperty("val"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.val);
            return writer;
        };

        /**
         * Encodes the specified KeyAndVal message, length delimited. Does not implicitly {@link msg.KeyAndVal.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.KeyAndVal
         * @static
         * @param {msg.IKeyAndVal} message KeyAndVal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        KeyAndVal.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a KeyAndVal message from the specified reader or buffer.
         * @function decode
         * @memberof msg.KeyAndVal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.KeyAndVal} KeyAndVal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeyAndVal.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.KeyAndVal();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.key = reader.sint32();
                    break;
                case 2:
                    message.val = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a KeyAndVal message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.KeyAndVal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.KeyAndVal} KeyAndVal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        KeyAndVal.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a KeyAndVal message.
         * @function verify
         * @memberof msg.KeyAndVal
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        KeyAndVal.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.key != null && message.hasOwnProperty("key"))
                if (!$util.isInteger(message.key))
                    return "key: integer expected";
            if (message.val != null && message.hasOwnProperty("val"))
                if (!$util.isInteger(message.val))
                    return "val: integer expected";
            return null;
        };

        /**
         * Creates a KeyAndVal message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.KeyAndVal
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.KeyAndVal} KeyAndVal
         */
        KeyAndVal.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.KeyAndVal)
                return object;
            var message = new $root.msg.KeyAndVal();
            if (object.key != null)
                message.key = object.key | 0;
            if (object.val != null)
                message.val = object.val | 0;
            return message;
        };

        /**
         * Creates a plain object from a KeyAndVal message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.KeyAndVal
         * @static
         * @param {msg.KeyAndVal} message KeyAndVal
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        KeyAndVal.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.key = 0;
                object.val = 0;
            }
            if (message.key != null && message.hasOwnProperty("key"))
                object.key = message.key;
            if (message.val != null && message.hasOwnProperty("val"))
                object.val = message.val;
            return object;
        };

        /**
         * Converts this KeyAndVal to JSON.
         * @function toJSON
         * @memberof msg.KeyAndVal
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        KeyAndVal.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return KeyAndVal;
    })();

    msg.MahjongChiPengGang = (function() {

        /**
         * Properties of a MahjongChiPengGang.
         * @memberof msg
         * @interface IMahjongChiPengGang
         * @property {number|null} [kind] MahjongChiPengGang kind
         * @property {number|null} [tX] MahjongChiPengGang tX
         * @property {number|null} [t0] MahjongChiPengGang t0
         * @property {number|null} [t1] MahjongChiPengGang t1
         * @property {number|null} [t2] MahjongChiPengGang t2
         * @property {number|null} [fromUserId] MahjongChiPengGang fromUserId
         */

        /**
         * Constructs a new MahjongChiPengGang.
         * @memberof msg
         * @classdesc Represents a MahjongChiPengGang.
         * @implements IMahjongChiPengGang
         * @constructor
         * @param {msg.IMahjongChiPengGang=} [properties] Properties to set
         */
        function MahjongChiPengGang(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongChiPengGang kind.
         * @member {number} kind
         * @memberof msg.MahjongChiPengGang
         * @instance
         */
        MahjongChiPengGang.prototype.kind = 0;

        /**
         * MahjongChiPengGang tX.
         * @member {number} tX
         * @memberof msg.MahjongChiPengGang
         * @instance
         */
        MahjongChiPengGang.prototype.tX = 0;

        /**
         * MahjongChiPengGang t0.
         * @member {number} t0
         * @memberof msg.MahjongChiPengGang
         * @instance
         */
        MahjongChiPengGang.prototype.t0 = 0;

        /**
         * MahjongChiPengGang t1.
         * @member {number} t1
         * @memberof msg.MahjongChiPengGang
         * @instance
         */
        MahjongChiPengGang.prototype.t1 = 0;

        /**
         * MahjongChiPengGang t2.
         * @member {number} t2
         * @memberof msg.MahjongChiPengGang
         * @instance
         */
        MahjongChiPengGang.prototype.t2 = 0;

        /**
         * MahjongChiPengGang fromUserId.
         * @member {number} fromUserId
         * @memberof msg.MahjongChiPengGang
         * @instance
         */
        MahjongChiPengGang.prototype.fromUserId = 0;

        /**
         * Creates a new MahjongChiPengGang instance using the specified properties.
         * @function create
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {msg.IMahjongChiPengGang=} [properties] Properties to set
         * @returns {msg.MahjongChiPengGang} MahjongChiPengGang instance
         */
        MahjongChiPengGang.create = function create(properties) {
            return new MahjongChiPengGang(properties);
        };

        /**
         * Encodes the specified MahjongChiPengGang message. Does not implicitly {@link msg.MahjongChiPengGang.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {msg.IMahjongChiPengGang} message MahjongChiPengGang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChiPengGang.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.kind != null && message.hasOwnProperty("kind"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.kind);
            if (message.tX != null && message.hasOwnProperty("tX"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.tX);
            if (message.t0 != null && message.hasOwnProperty("t0"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.t0);
            if (message.t1 != null && message.hasOwnProperty("t1"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.t1);
            if (message.t2 != null && message.hasOwnProperty("t2"))
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.t2);
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.fromUserId);
            return writer;
        };

        /**
         * Encodes the specified MahjongChiPengGang message, length delimited. Does not implicitly {@link msg.MahjongChiPengGang.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {msg.IMahjongChiPengGang} message MahjongChiPengGang message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChiPengGang.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongChiPengGang message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongChiPengGang} MahjongChiPengGang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChiPengGang.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongChiPengGang();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.kind = reader.sint32();
                    break;
                case 2:
                    message.tX = reader.sint32();
                    break;
                case 3:
                    message.t0 = reader.sint32();
                    break;
                case 4:
                    message.t1 = reader.sint32();
                    break;
                case 5:
                    message.t2 = reader.sint32();
                    break;
                case 6:
                    message.fromUserId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongChiPengGang message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongChiPengGang} MahjongChiPengGang
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChiPengGang.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongChiPengGang message.
         * @function verify
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongChiPengGang.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.kind != null && message.hasOwnProperty("kind"))
                if (!$util.isInteger(message.kind))
                    return "kind: integer expected";
            if (message.tX != null && message.hasOwnProperty("tX"))
                if (!$util.isInteger(message.tX))
                    return "tX: integer expected";
            if (message.t0 != null && message.hasOwnProperty("t0"))
                if (!$util.isInteger(message.t0))
                    return "t0: integer expected";
            if (message.t1 != null && message.hasOwnProperty("t1"))
                if (!$util.isInteger(message.t1))
                    return "t1: integer expected";
            if (message.t2 != null && message.hasOwnProperty("t2"))
                if (!$util.isInteger(message.t2))
                    return "t2: integer expected";
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                if (!$util.isInteger(message.fromUserId))
                    return "fromUserId: integer expected";
            return null;
        };

        /**
         * Creates a MahjongChiPengGang message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongChiPengGang} MahjongChiPengGang
         */
        MahjongChiPengGang.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongChiPengGang)
                return object;
            var message = new $root.msg.MahjongChiPengGang();
            if (object.kind != null)
                message.kind = object.kind | 0;
            if (object.tX != null)
                message.tX = object.tX | 0;
            if (object.t0 != null)
                message.t0 = object.t0 | 0;
            if (object.t1 != null)
                message.t1 = object.t1 | 0;
            if (object.t2 != null)
                message.t2 = object.t2 | 0;
            if (object.fromUserId != null)
                message.fromUserId = object.fromUserId | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongChiPengGang message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongChiPengGang
         * @static
         * @param {msg.MahjongChiPengGang} message MahjongChiPengGang
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongChiPengGang.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.kind = 0;
                object.tX = 0;
                object.t0 = 0;
                object.t1 = 0;
                object.t2 = 0;
                object.fromUserId = 0;
            }
            if (message.kind != null && message.hasOwnProperty("kind"))
                object.kind = message.kind;
            if (message.tX != null && message.hasOwnProperty("tX"))
                object.tX = message.tX;
            if (message.t0 != null && message.hasOwnProperty("t0"))
                object.t0 = message.t0;
            if (message.t1 != null && message.hasOwnProperty("t1"))
                object.t1 = message.t1;
            if (message.t2 != null && message.hasOwnProperty("t2"))
                object.t2 = message.t2;
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                object.fromUserId = message.fromUserId;
            return object;
        };

        /**
         * Converts this MahjongChiPengGang to JSON.
         * @function toJSON
         * @memberof msg.MahjongChiPengGang
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongChiPengGang.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongChiPengGang;
    })();

    msg.Player = (function() {

        /**
         * Properties of a Player.
         * @memberof msg
         * @interface IPlayer
         * @property {number|null} [userId] Player userId
         * @property {string|null} [userName] Player userName
         * @property {string|null} [headImg] Player headImg
         * @property {number|null} [sex] Player sex
         * @property {string|null} [clientIpAddr] Player clientIpAddr
         * @property {number|null} [currScore] Player currScore
         * @property {number|null} [totalScore] Player totalScore
         * @property {number|null} [seatIndex] Player seatIndex
         * @property {number|null} [piaoX] Player piaoX
         * @property {number|null} [queMen] Player queMen
         * @property {boolean|null} [roomOwnerFlag] Player roomOwnerFlag
         * @property {boolean|null} [zhuangJiaFlag] Player zhuangJiaFlag
         * @property {boolean|null} [readyFlag] Player readyFlag
         * @property {boolean|null} [offlineFlag] Player offlineFlag
         * @property {Array.<number>|null} [mahjongInHand] Player mahjongInHand
         * @property {number|null} [mahjongMoPai] Player mahjongMoPai
         * @property {Array.<number>|null} [mahjongOutput] Player mahjongOutput
         * @property {Array.<msg.IMahjongChiPengGang>|null} [mahjongChiPengGang] Player mahjongChiPengGang
         * @property {boolean|null} [huFlag] Player huFlag
         */

        /**
         * Constructs a new Player.
         * @memberof msg
         * @classdesc Represents a Player.
         * @implements IPlayer
         * @constructor
         * @param {msg.IPlayer=} [properties] Properties to set
         */
        function Player(properties) {
            this.mahjongInHand = [];
            this.mahjongOutput = [];
            this.mahjongChiPengGang = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Player userId.
         * @member {number} userId
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.userId = 0;

        /**
         * Player userName.
         * @member {string} userName
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.userName = "";

        /**
         * Player headImg.
         * @member {string} headImg
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.headImg = "";

        /**
         * Player sex.
         * @member {number} sex
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.sex = 0;

        /**
         * Player clientIpAddr.
         * @member {string} clientIpAddr
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.clientIpAddr = "";

        /**
         * Player currScore.
         * @member {number} currScore
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.currScore = 0;

        /**
         * Player totalScore.
         * @member {number} totalScore
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.totalScore = 0;

        /**
         * Player seatIndex.
         * @member {number} seatIndex
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.seatIndex = 0;

        /**
         * Player piaoX.
         * @member {number} piaoX
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.piaoX = 0;

        /**
         * Player queMen.
         * @member {number} queMen
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.queMen = 0;

        /**
         * Player roomOwnerFlag.
         * @member {boolean} roomOwnerFlag
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.roomOwnerFlag = false;

        /**
         * Player zhuangJiaFlag.
         * @member {boolean} zhuangJiaFlag
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.zhuangJiaFlag = false;

        /**
         * Player readyFlag.
         * @member {boolean} readyFlag
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.readyFlag = false;

        /**
         * Player offlineFlag.
         * @member {boolean} offlineFlag
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.offlineFlag = false;

        /**
         * Player mahjongInHand.
         * @member {Array.<number>} mahjongInHand
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.mahjongInHand = $util.emptyArray;

        /**
         * Player mahjongMoPai.
         * @member {number} mahjongMoPai
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.mahjongMoPai = 0;

        /**
         * Player mahjongOutput.
         * @member {Array.<number>} mahjongOutput
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.mahjongOutput = $util.emptyArray;

        /**
         * Player mahjongChiPengGang.
         * @member {Array.<msg.IMahjongChiPengGang>} mahjongChiPengGang
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.mahjongChiPengGang = $util.emptyArray;

        /**
         * Player huFlag.
         * @member {boolean} huFlag
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.huFlag = false;

        /**
         * Creates a new Player instance using the specified properties.
         * @function create
         * @memberof msg.Player
         * @static
         * @param {msg.IPlayer=} [properties] Properties to set
         * @returns {msg.Player} Player instance
         */
        Player.create = function create(properties) {
            return new Player(properties);
        };

        /**
         * Encodes the specified Player message. Does not implicitly {@link msg.Player.verify|verify} messages.
         * @function encode
         * @memberof msg.Player
         * @static
         * @param {msg.IPlayer} message Player message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Player.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.userName != null && message.hasOwnProperty("userName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.userName);
            if (message.headImg != null && message.hasOwnProperty("headImg"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.headImg);
            if (message.sex != null && message.hasOwnProperty("sex"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.sex);
            if (message.clientIpAddr != null && message.hasOwnProperty("clientIpAddr"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.clientIpAddr);
            if (message.currScore != null && message.hasOwnProperty("currScore"))
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.currScore);
            if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                writer.uint32(/* id 7, wireType 0 =*/56).sint32(message.totalScore);
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                writer.uint32(/* id 8, wireType 0 =*/64).sint32(message.seatIndex);
            if (message.piaoX != null && message.hasOwnProperty("piaoX"))
                writer.uint32(/* id 9, wireType 0 =*/72).sint32(message.piaoX);
            if (message.queMen != null && message.hasOwnProperty("queMen"))
                writer.uint32(/* id 10, wireType 0 =*/80).sint32(message.queMen);
            if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                writer.uint32(/* id 11, wireType 0 =*/88).bool(message.roomOwnerFlag);
            if (message.zhuangJiaFlag != null && message.hasOwnProperty("zhuangJiaFlag"))
                writer.uint32(/* id 12, wireType 0 =*/96).bool(message.zhuangJiaFlag);
            if (message.readyFlag != null && message.hasOwnProperty("readyFlag"))
                writer.uint32(/* id 13, wireType 0 =*/104).bool(message.readyFlag);
            if (message.offlineFlag != null && message.hasOwnProperty("offlineFlag"))
                writer.uint32(/* id 14, wireType 0 =*/112).bool(message.offlineFlag);
            if (message.mahjongInHand != null && message.mahjongInHand.length) {
                writer.uint32(/* id 15, wireType 2 =*/122).fork();
                for (var i = 0; i < message.mahjongInHand.length; ++i)
                    writer.sint32(message.mahjongInHand[i]);
                writer.ldelim();
            }
            if (message.mahjongMoPai != null && message.hasOwnProperty("mahjongMoPai"))
                writer.uint32(/* id 16, wireType 0 =*/128).sint32(message.mahjongMoPai);
            if (message.mahjongOutput != null && message.mahjongOutput.length) {
                writer.uint32(/* id 17, wireType 2 =*/138).fork();
                for (var i = 0; i < message.mahjongOutput.length; ++i)
                    writer.sint32(message.mahjongOutput[i]);
                writer.ldelim();
            }
            if (message.mahjongChiPengGang != null && message.mahjongChiPengGang.length)
                for (var i = 0; i < message.mahjongChiPengGang.length; ++i)
                    $root.msg.MahjongChiPengGang.encode(message.mahjongChiPengGang[i], writer.uint32(/* id 18, wireType 2 =*/146).fork()).ldelim();
            if (message.huFlag != null && message.hasOwnProperty("huFlag"))
                writer.uint32(/* id 19, wireType 0 =*/152).bool(message.huFlag);
            return writer;
        };

        /**
         * Encodes the specified Player message, length delimited. Does not implicitly {@link msg.Player.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.Player
         * @static
         * @param {msg.IPlayer} message Player message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Player.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Player message from the specified reader or buffer.
         * @function decode
         * @memberof msg.Player
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.Player} Player
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Player.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.Player();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.userName = reader.string();
                    break;
                case 3:
                    message.headImg = reader.string();
                    break;
                case 4:
                    message.sex = reader.sint32();
                    break;
                case 5:
                    message.clientIpAddr = reader.string();
                    break;
                case 6:
                    message.currScore = reader.sint32();
                    break;
                case 7:
                    message.totalScore = reader.sint32();
                    break;
                case 8:
                    message.seatIndex = reader.sint32();
                    break;
                case 9:
                    message.piaoX = reader.sint32();
                    break;
                case 10:
                    message.queMen = reader.sint32();
                    break;
                case 11:
                    message.roomOwnerFlag = reader.bool();
                    break;
                case 12:
                    message.zhuangJiaFlag = reader.bool();
                    break;
                case 13:
                    message.readyFlag = reader.bool();
                    break;
                case 14:
                    message.offlineFlag = reader.bool();
                    break;
                case 15:
                    if (!(message.mahjongInHand && message.mahjongInHand.length))
                        message.mahjongInHand = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.mahjongInHand.push(reader.sint32());
                    } else
                        message.mahjongInHand.push(reader.sint32());
                    break;
                case 16:
                    message.mahjongMoPai = reader.sint32();
                    break;
                case 17:
                    if (!(message.mahjongOutput && message.mahjongOutput.length))
                        message.mahjongOutput = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.mahjongOutput.push(reader.sint32());
                    } else
                        message.mahjongOutput.push(reader.sint32());
                    break;
                case 18:
                    if (!(message.mahjongChiPengGang && message.mahjongChiPengGang.length))
                        message.mahjongChiPengGang = [];
                    message.mahjongChiPengGang.push($root.msg.MahjongChiPengGang.decode(reader, reader.uint32()));
                    break;
                case 19:
                    message.huFlag = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Player message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.Player
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.Player} Player
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Player.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Player message.
         * @function verify
         * @memberof msg.Player
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Player.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.userName != null && message.hasOwnProperty("userName"))
                if (!$util.isString(message.userName))
                    return "userName: string expected";
            if (message.headImg != null && message.hasOwnProperty("headImg"))
                if (!$util.isString(message.headImg))
                    return "headImg: string expected";
            if (message.sex != null && message.hasOwnProperty("sex"))
                if (!$util.isInteger(message.sex))
                    return "sex: integer expected";
            if (message.clientIpAddr != null && message.hasOwnProperty("clientIpAddr"))
                if (!$util.isString(message.clientIpAddr))
                    return "clientIpAddr: string expected";
            if (message.currScore != null && message.hasOwnProperty("currScore"))
                if (!$util.isInteger(message.currScore))
                    return "currScore: integer expected";
            if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                if (!$util.isInteger(message.totalScore))
                    return "totalScore: integer expected";
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                if (!$util.isInteger(message.seatIndex))
                    return "seatIndex: integer expected";
            if (message.piaoX != null && message.hasOwnProperty("piaoX"))
                if (!$util.isInteger(message.piaoX))
                    return "piaoX: integer expected";
            if (message.queMen != null && message.hasOwnProperty("queMen"))
                if (!$util.isInteger(message.queMen))
                    return "queMen: integer expected";
            if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                if (typeof message.roomOwnerFlag !== "boolean")
                    return "roomOwnerFlag: boolean expected";
            if (message.zhuangJiaFlag != null && message.hasOwnProperty("zhuangJiaFlag"))
                if (typeof message.zhuangJiaFlag !== "boolean")
                    return "zhuangJiaFlag: boolean expected";
            if (message.readyFlag != null && message.hasOwnProperty("readyFlag"))
                if (typeof message.readyFlag !== "boolean")
                    return "readyFlag: boolean expected";
            if (message.offlineFlag != null && message.hasOwnProperty("offlineFlag"))
                if (typeof message.offlineFlag !== "boolean")
                    return "offlineFlag: boolean expected";
            if (message.mahjongInHand != null && message.hasOwnProperty("mahjongInHand")) {
                if (!Array.isArray(message.mahjongInHand))
                    return "mahjongInHand: array expected";
                for (var i = 0; i < message.mahjongInHand.length; ++i)
                    if (!$util.isInteger(message.mahjongInHand[i]))
                        return "mahjongInHand: integer[] expected";
            }
            if (message.mahjongMoPai != null && message.hasOwnProperty("mahjongMoPai"))
                if (!$util.isInteger(message.mahjongMoPai))
                    return "mahjongMoPai: integer expected";
            if (message.mahjongOutput != null && message.hasOwnProperty("mahjongOutput")) {
                if (!Array.isArray(message.mahjongOutput))
                    return "mahjongOutput: array expected";
                for (var i = 0; i < message.mahjongOutput.length; ++i)
                    if (!$util.isInteger(message.mahjongOutput[i]))
                        return "mahjongOutput: integer[] expected";
            }
            if (message.mahjongChiPengGang != null && message.hasOwnProperty("mahjongChiPengGang")) {
                if (!Array.isArray(message.mahjongChiPengGang))
                    return "mahjongChiPengGang: array expected";
                for (var i = 0; i < message.mahjongChiPengGang.length; ++i) {
                    var error = $root.msg.MahjongChiPengGang.verify(message.mahjongChiPengGang[i]);
                    if (error)
                        return "mahjongChiPengGang." + error;
                }
            }
            if (message.huFlag != null && message.hasOwnProperty("huFlag"))
                if (typeof message.huFlag !== "boolean")
                    return "huFlag: boolean expected";
            return null;
        };

        /**
         * Creates a Player message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.Player
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.Player} Player
         */
        Player.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.Player)
                return object;
            var message = new $root.msg.Player();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.userName != null)
                message.userName = String(object.userName);
            if (object.headImg != null)
                message.headImg = String(object.headImg);
            if (object.sex != null)
                message.sex = object.sex | 0;
            if (object.clientIpAddr != null)
                message.clientIpAddr = String(object.clientIpAddr);
            if (object.currScore != null)
                message.currScore = object.currScore | 0;
            if (object.totalScore != null)
                message.totalScore = object.totalScore | 0;
            if (object.seatIndex != null)
                message.seatIndex = object.seatIndex | 0;
            if (object.piaoX != null)
                message.piaoX = object.piaoX | 0;
            if (object.queMen != null)
                message.queMen = object.queMen | 0;
            if (object.roomOwnerFlag != null)
                message.roomOwnerFlag = Boolean(object.roomOwnerFlag);
            if (object.zhuangJiaFlag != null)
                message.zhuangJiaFlag = Boolean(object.zhuangJiaFlag);
            if (object.readyFlag != null)
                message.readyFlag = Boolean(object.readyFlag);
            if (object.offlineFlag != null)
                message.offlineFlag = Boolean(object.offlineFlag);
            if (object.mahjongInHand) {
                if (!Array.isArray(object.mahjongInHand))
                    throw TypeError(".msg.Player.mahjongInHand: array expected");
                message.mahjongInHand = [];
                for (var i = 0; i < object.mahjongInHand.length; ++i)
                    message.mahjongInHand[i] = object.mahjongInHand[i] | 0;
            }
            if (object.mahjongMoPai != null)
                message.mahjongMoPai = object.mahjongMoPai | 0;
            if (object.mahjongOutput) {
                if (!Array.isArray(object.mahjongOutput))
                    throw TypeError(".msg.Player.mahjongOutput: array expected");
                message.mahjongOutput = [];
                for (var i = 0; i < object.mahjongOutput.length; ++i)
                    message.mahjongOutput[i] = object.mahjongOutput[i] | 0;
            }
            if (object.mahjongChiPengGang) {
                if (!Array.isArray(object.mahjongChiPengGang))
                    throw TypeError(".msg.Player.mahjongChiPengGang: array expected");
                message.mahjongChiPengGang = [];
                for (var i = 0; i < object.mahjongChiPengGang.length; ++i) {
                    if (typeof object.mahjongChiPengGang[i] !== "object")
                        throw TypeError(".msg.Player.mahjongChiPengGang: object expected");
                    message.mahjongChiPengGang[i] = $root.msg.MahjongChiPengGang.fromObject(object.mahjongChiPengGang[i]);
                }
            }
            if (object.huFlag != null)
                message.huFlag = Boolean(object.huFlag);
            return message;
        };

        /**
         * Creates a plain object from a Player message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.Player
         * @static
         * @param {msg.Player} message Player
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Player.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.mahjongInHand = [];
                object.mahjongOutput = [];
                object.mahjongChiPengGang = [];
            }
            if (options.defaults) {
                object.userId = 0;
                object.userName = "";
                object.headImg = "";
                object.sex = 0;
                object.clientIpAddr = "";
                object.currScore = 0;
                object.totalScore = 0;
                object.seatIndex = 0;
                object.piaoX = 0;
                object.queMen = 0;
                object.roomOwnerFlag = false;
                object.zhuangJiaFlag = false;
                object.readyFlag = false;
                object.offlineFlag = false;
                object.mahjongMoPai = 0;
                object.huFlag = false;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.userName != null && message.hasOwnProperty("userName"))
                object.userName = message.userName;
            if (message.headImg != null && message.hasOwnProperty("headImg"))
                object.headImg = message.headImg;
            if (message.sex != null && message.hasOwnProperty("sex"))
                object.sex = message.sex;
            if (message.clientIpAddr != null && message.hasOwnProperty("clientIpAddr"))
                object.clientIpAddr = message.clientIpAddr;
            if (message.currScore != null && message.hasOwnProperty("currScore"))
                object.currScore = message.currScore;
            if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                object.totalScore = message.totalScore;
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                object.seatIndex = message.seatIndex;
            if (message.piaoX != null && message.hasOwnProperty("piaoX"))
                object.piaoX = message.piaoX;
            if (message.queMen != null && message.hasOwnProperty("queMen"))
                object.queMen = message.queMen;
            if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                object.roomOwnerFlag = message.roomOwnerFlag;
            if (message.zhuangJiaFlag != null && message.hasOwnProperty("zhuangJiaFlag"))
                object.zhuangJiaFlag = message.zhuangJiaFlag;
            if (message.readyFlag != null && message.hasOwnProperty("readyFlag"))
                object.readyFlag = message.readyFlag;
            if (message.offlineFlag != null && message.hasOwnProperty("offlineFlag"))
                object.offlineFlag = message.offlineFlag;
            if (message.mahjongInHand && message.mahjongInHand.length) {
                object.mahjongInHand = [];
                for (var j = 0; j < message.mahjongInHand.length; ++j)
                    object.mahjongInHand[j] = message.mahjongInHand[j];
            }
            if (message.mahjongMoPai != null && message.hasOwnProperty("mahjongMoPai"))
                object.mahjongMoPai = message.mahjongMoPai;
            if (message.mahjongOutput && message.mahjongOutput.length) {
                object.mahjongOutput = [];
                for (var j = 0; j < message.mahjongOutput.length; ++j)
                    object.mahjongOutput[j] = message.mahjongOutput[j];
            }
            if (message.mahjongChiPengGang && message.mahjongChiPengGang.length) {
                object.mahjongChiPengGang = [];
                for (var j = 0; j < message.mahjongChiPengGang.length; ++j)
                    object.mahjongChiPengGang[j] = $root.msg.MahjongChiPengGang.toObject(message.mahjongChiPengGang[j], options);
            }
            if (message.huFlag != null && message.hasOwnProperty("huFlag"))
                object.huFlag = message.huFlag;
            return object;
        };

        /**
         * Converts this Player to JSON.
         * @function toJSON
         * @memberof msg.Player
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Player.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return Player;
    })();

    msg.JoinRoomBroadcast = (function() {

        /**
         * Properties of a JoinRoomBroadcast.
         * @memberof msg
         * @interface IJoinRoomBroadcast
         * @property {number|null} [userId] JoinRoomBroadcast userId
         * @property {string|null} [userName] JoinRoomBroadcast userName
         * @property {string|null} [headImg] JoinRoomBroadcast headImg
         * @property {number|null} [sex] JoinRoomBroadcast sex
         * @property {string|null} [clientIpAddr] JoinRoomBroadcast clientIpAddr
         * @property {number|null} [seatIndex] JoinRoomBroadcast seatIndex
         * @property {number|null} [currScore] JoinRoomBroadcast currScore
         * @property {number|null} [totalScore] JoinRoomBroadcast totalScore
         */

        /**
         * Constructs a new JoinRoomBroadcast.
         * @memberof msg
         * @classdesc Represents a JoinRoomBroadcast.
         * @implements IJoinRoomBroadcast
         * @constructor
         * @param {msg.IJoinRoomBroadcast=} [properties] Properties to set
         */
        function JoinRoomBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * JoinRoomBroadcast userId.
         * @member {number} userId
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.userId = 0;

        /**
         * JoinRoomBroadcast userName.
         * @member {string} userName
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.userName = "";

        /**
         * JoinRoomBroadcast headImg.
         * @member {string} headImg
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.headImg = "";

        /**
         * JoinRoomBroadcast sex.
         * @member {number} sex
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.sex = 0;

        /**
         * JoinRoomBroadcast clientIpAddr.
         * @member {string} clientIpAddr
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.clientIpAddr = "";

        /**
         * JoinRoomBroadcast seatIndex.
         * @member {number} seatIndex
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.seatIndex = 0;

        /**
         * JoinRoomBroadcast currScore.
         * @member {number} currScore
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.currScore = 0;

        /**
         * JoinRoomBroadcast totalScore.
         * @member {number} totalScore
         * @memberof msg.JoinRoomBroadcast
         * @instance
         */
        JoinRoomBroadcast.prototype.totalScore = 0;

        /**
         * Creates a new JoinRoomBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {msg.IJoinRoomBroadcast=} [properties] Properties to set
         * @returns {msg.JoinRoomBroadcast} JoinRoomBroadcast instance
         */
        JoinRoomBroadcast.create = function create(properties) {
            return new JoinRoomBroadcast(properties);
        };

        /**
         * Encodes the specified JoinRoomBroadcast message. Does not implicitly {@link msg.JoinRoomBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {msg.IJoinRoomBroadcast} message JoinRoomBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JoinRoomBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.userName != null && message.hasOwnProperty("userName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.userName);
            if (message.headImg != null && message.hasOwnProperty("headImg"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.headImg);
            if (message.sex != null && message.hasOwnProperty("sex"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.sex);
            if (message.clientIpAddr != null && message.hasOwnProperty("clientIpAddr"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.clientIpAddr);
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.seatIndex);
            if (message.currScore != null && message.hasOwnProperty("currScore"))
                writer.uint32(/* id 7, wireType 0 =*/56).sint32(message.currScore);
            if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                writer.uint32(/* id 8, wireType 0 =*/64).sint32(message.totalScore);
            return writer;
        };

        /**
         * Encodes the specified JoinRoomBroadcast message, length delimited. Does not implicitly {@link msg.JoinRoomBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {msg.IJoinRoomBroadcast} message JoinRoomBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JoinRoomBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a JoinRoomBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.JoinRoomBroadcast} JoinRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JoinRoomBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.JoinRoomBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.userName = reader.string();
                    break;
                case 3:
                    message.headImg = reader.string();
                    break;
                case 4:
                    message.sex = reader.sint32();
                    break;
                case 5:
                    message.clientIpAddr = reader.string();
                    break;
                case 6:
                    message.seatIndex = reader.sint32();
                    break;
                case 7:
                    message.currScore = reader.sint32();
                    break;
                case 8:
                    message.totalScore = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a JoinRoomBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.JoinRoomBroadcast} JoinRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JoinRoomBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a JoinRoomBroadcast message.
         * @function verify
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        JoinRoomBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.userName != null && message.hasOwnProperty("userName"))
                if (!$util.isString(message.userName))
                    return "userName: string expected";
            if (message.headImg != null && message.hasOwnProperty("headImg"))
                if (!$util.isString(message.headImg))
                    return "headImg: string expected";
            if (message.sex != null && message.hasOwnProperty("sex"))
                if (!$util.isInteger(message.sex))
                    return "sex: integer expected";
            if (message.clientIpAddr != null && message.hasOwnProperty("clientIpAddr"))
                if (!$util.isString(message.clientIpAddr))
                    return "clientIpAddr: string expected";
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                if (!$util.isInteger(message.seatIndex))
                    return "seatIndex: integer expected";
            if (message.currScore != null && message.hasOwnProperty("currScore"))
                if (!$util.isInteger(message.currScore))
                    return "currScore: integer expected";
            if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                if (!$util.isInteger(message.totalScore))
                    return "totalScore: integer expected";
            return null;
        };

        /**
         * Creates a JoinRoomBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.JoinRoomBroadcast} JoinRoomBroadcast
         */
        JoinRoomBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.JoinRoomBroadcast)
                return object;
            var message = new $root.msg.JoinRoomBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.userName != null)
                message.userName = String(object.userName);
            if (object.headImg != null)
                message.headImg = String(object.headImg);
            if (object.sex != null)
                message.sex = object.sex | 0;
            if (object.clientIpAddr != null)
                message.clientIpAddr = String(object.clientIpAddr);
            if (object.seatIndex != null)
                message.seatIndex = object.seatIndex | 0;
            if (object.currScore != null)
                message.currScore = object.currScore | 0;
            if (object.totalScore != null)
                message.totalScore = object.totalScore | 0;
            return message;
        };

        /**
         * Creates a plain object from a JoinRoomBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.JoinRoomBroadcast
         * @static
         * @param {msg.JoinRoomBroadcast} message JoinRoomBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        JoinRoomBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.userName = "";
                object.headImg = "";
                object.sex = 0;
                object.clientIpAddr = "";
                object.seatIndex = 0;
                object.currScore = 0;
                object.totalScore = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.userName != null && message.hasOwnProperty("userName"))
                object.userName = message.userName;
            if (message.headImg != null && message.hasOwnProperty("headImg"))
                object.headImg = message.headImg;
            if (message.sex != null && message.hasOwnProperty("sex"))
                object.sex = message.sex;
            if (message.clientIpAddr != null && message.hasOwnProperty("clientIpAddr"))
                object.clientIpAddr = message.clientIpAddr;
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                object.seatIndex = message.seatIndex;
            if (message.currScore != null && message.hasOwnProperty("currScore"))
                object.currScore = message.currScore;
            if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                object.totalScore = message.totalScore;
            return object;
        };

        /**
         * Converts this JoinRoomBroadcast to JSON.
         * @function toJSON
         * @memberof msg.JoinRoomBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        JoinRoomBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return JoinRoomBroadcast;
    })();

    msg.DissolveTheRoomCmd = (function() {

        /**
         * Properties of a DissolveTheRoomCmd.
         * @memberof msg
         * @interface IDissolveTheRoomCmd
         * @property {number|null} [reason] DissolveTheRoomCmd reason
         */

        /**
         * Constructs a new DissolveTheRoomCmd.
         * @memberof msg
         * @classdesc Represents a DissolveTheRoomCmd.
         * @implements IDissolveTheRoomCmd
         * @constructor
         * @param {msg.IDissolveTheRoomCmd=} [properties] Properties to set
         */
        function DissolveTheRoomCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DissolveTheRoomCmd reason.
         * @member {number} reason
         * @memberof msg.DissolveTheRoomCmd
         * @instance
         */
        DissolveTheRoomCmd.prototype.reason = 0;

        /**
         * Creates a new DissolveTheRoomCmd instance using the specified properties.
         * @function create
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {msg.IDissolveTheRoomCmd=} [properties] Properties to set
         * @returns {msg.DissolveTheRoomCmd} DissolveTheRoomCmd instance
         */
        DissolveTheRoomCmd.create = function create(properties) {
            return new DissolveTheRoomCmd(properties);
        };

        /**
         * Encodes the specified DissolveTheRoomCmd message. Does not implicitly {@link msg.DissolveTheRoomCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {msg.IDissolveTheRoomCmd} message DissolveTheRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveTheRoomCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.reason != null && message.hasOwnProperty("reason"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.reason);
            return writer;
        };

        /**
         * Encodes the specified DissolveTheRoomCmd message, length delimited. Does not implicitly {@link msg.DissolveTheRoomCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {msg.IDissolveTheRoomCmd} message DissolveTheRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveTheRoomCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DissolveTheRoomCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.DissolveTheRoomCmd} DissolveTheRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveTheRoomCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolveTheRoomCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.reason = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DissolveTheRoomCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.DissolveTheRoomCmd} DissolveTheRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveTheRoomCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DissolveTheRoomCmd message.
         * @function verify
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DissolveTheRoomCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.reason != null && message.hasOwnProperty("reason"))
                if (!$util.isInteger(message.reason))
                    return "reason: integer expected";
            return null;
        };

        /**
         * Creates a DissolveTheRoomCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.DissolveTheRoomCmd} DissolveTheRoomCmd
         */
        DissolveTheRoomCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DissolveTheRoomCmd)
                return object;
            var message = new $root.msg.DissolveTheRoomCmd();
            if (object.reason != null)
                message.reason = object.reason | 0;
            return message;
        };

        /**
         * Creates a plain object from a DissolveTheRoomCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.DissolveTheRoomCmd
         * @static
         * @param {msg.DissolveTheRoomCmd} message DissolveTheRoomCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DissolveTheRoomCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.reason = 0;
            if (message.reason != null && message.hasOwnProperty("reason"))
                object.reason = message.reason;
            return object;
        };

        /**
         * Converts this DissolveTheRoomCmd to JSON.
         * @function toJSON
         * @memberof msg.DissolveTheRoomCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DissolveTheRoomCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return DissolveTheRoomCmd;
    })();

    msg.DissolveTheRoomResult = (function() {

        /**
         * Properties of a DissolveTheRoomResult.
         * @memberof msg
         * @interface IDissolveTheRoomResult
         * @property {number|null} [reason] DissolveTheRoomResult reason
         * @property {boolean|null} [ok] DissolveTheRoomResult ok
         */

        /**
         * Constructs a new DissolveTheRoomResult.
         * @memberof msg
         * @classdesc Represents a DissolveTheRoomResult.
         * @implements IDissolveTheRoomResult
         * @constructor
         * @param {msg.IDissolveTheRoomResult=} [properties] Properties to set
         */
        function DissolveTheRoomResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DissolveTheRoomResult reason.
         * @member {number} reason
         * @memberof msg.DissolveTheRoomResult
         * @instance
         */
        DissolveTheRoomResult.prototype.reason = 0;

        /**
         * DissolveTheRoomResult ok.
         * @member {boolean} ok
         * @memberof msg.DissolveTheRoomResult
         * @instance
         */
        DissolveTheRoomResult.prototype.ok = false;

        /**
         * Creates a new DissolveTheRoomResult instance using the specified properties.
         * @function create
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {msg.IDissolveTheRoomResult=} [properties] Properties to set
         * @returns {msg.DissolveTheRoomResult} DissolveTheRoomResult instance
         */
        DissolveTheRoomResult.create = function create(properties) {
            return new DissolveTheRoomResult(properties);
        };

        /**
         * Encodes the specified DissolveTheRoomResult message. Does not implicitly {@link msg.DissolveTheRoomResult.verify|verify} messages.
         * @function encode
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {msg.IDissolveTheRoomResult} message DissolveTheRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveTheRoomResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.reason != null && message.hasOwnProperty("reason"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.reason);
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.ok);
            return writer;
        };

        /**
         * Encodes the specified DissolveTheRoomResult message, length delimited. Does not implicitly {@link msg.DissolveTheRoomResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {msg.IDissolveTheRoomResult} message DissolveTheRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveTheRoomResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DissolveTheRoomResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.DissolveTheRoomResult} DissolveTheRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveTheRoomResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolveTheRoomResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.reason = reader.sint32();
                    break;
                case 2:
                    message.ok = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DissolveTheRoomResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.DissolveTheRoomResult} DissolveTheRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveTheRoomResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DissolveTheRoomResult message.
         * @function verify
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DissolveTheRoomResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.reason != null && message.hasOwnProperty("reason"))
                if (!$util.isInteger(message.reason))
                    return "reason: integer expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            return null;
        };

        /**
         * Creates a DissolveTheRoomResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.DissolveTheRoomResult} DissolveTheRoomResult
         */
        DissolveTheRoomResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DissolveTheRoomResult)
                return object;
            var message = new $root.msg.DissolveTheRoomResult();
            if (object.reason != null)
                message.reason = object.reason | 0;
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            return message;
        };

        /**
         * Creates a plain object from a DissolveTheRoomResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.DissolveTheRoomResult
         * @static
         * @param {msg.DissolveTheRoomResult} message DissolveTheRoomResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DissolveTheRoomResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.reason = 0;
                object.ok = false;
            }
            if (message.reason != null && message.hasOwnProperty("reason"))
                object.reason = message.reason;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            return object;
        };

        /**
         * Converts this DissolveTheRoomResult to JSON.
         * @function toJSON
         * @memberof msg.DissolveTheRoomResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DissolveTheRoomResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return DissolveTheRoomResult;
    })();

    msg.DissolveTheRoomBroadcast = (function() {

        /**
         * Properties of a DissolveTheRoomBroadcast.
         * @memberof msg
         * @interface IDissolveTheRoomBroadcast
         * @property {number|null} [fromUserId] DissolveTheRoomBroadcast fromUserId
         * @property {string|null} [fromUserName] DissolveTheRoomBroadcast fromUserName
         * @property {number|null} [reason] DissolveTheRoomBroadcast reason
         * @property {number|null} [currRoundIndex] 当前牌局索引
         * @property {number|null} [remainTime] DissolveTheRoomBroadcast remainTime
         * @property {Array.<msg.DissolveTheRoomBroadcast.IWaiting4User>|null} [waiting4User] DissolveTheRoomBroadcast waiting4User
         */

        /**
         * Constructs a new DissolveTheRoomBroadcast.
         * @memberof msg
         * @classdesc Represents a DissolveTheRoomBroadcast.
         * @implements IDissolveTheRoomBroadcast
         * @constructor
         * @param {msg.IDissolveTheRoomBroadcast=} [properties] Properties to set
         */
        function DissolveTheRoomBroadcast(properties) {
            this.waiting4User = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DissolveTheRoomBroadcast fromUserId.
         * @member {number} fromUserId
         * @memberof msg.DissolveTheRoomBroadcast
         * @instance
         */
        DissolveTheRoomBroadcast.prototype.fromUserId = 0;

        /**
         * DissolveTheRoomBroadcast fromUserName.
         * @member {string} fromUserName
         * @memberof msg.DissolveTheRoomBroadcast
         * @instance
         */
        DissolveTheRoomBroadcast.prototype.fromUserName = "";

        /**
         * DissolveTheRoomBroadcast reason.
         * @member {number} reason
         * @memberof msg.DissolveTheRoomBroadcast
         * @instance
         */
        DissolveTheRoomBroadcast.prototype.reason = 0;

        /**
         * 当前牌局索引
         * @member {number} currRoundIndex
         * @memberof msg.DissolveTheRoomBroadcast
         * @instance
         */
        DissolveTheRoomBroadcast.prototype.currRoundIndex = 0;

        /**
         * DissolveTheRoomBroadcast remainTime.
         * @member {number} remainTime
         * @memberof msg.DissolveTheRoomBroadcast
         * @instance
         */
        DissolveTheRoomBroadcast.prototype.remainTime = 0;

        /**
         * DissolveTheRoomBroadcast waiting4User.
         * @member {Array.<msg.DissolveTheRoomBroadcast.IWaiting4User>} waiting4User
         * @memberof msg.DissolveTheRoomBroadcast
         * @instance
         */
        DissolveTheRoomBroadcast.prototype.waiting4User = $util.emptyArray;

        /**
         * Creates a new DissolveTheRoomBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {msg.IDissolveTheRoomBroadcast=} [properties] Properties to set
         * @returns {msg.DissolveTheRoomBroadcast} DissolveTheRoomBroadcast instance
         */
        DissolveTheRoomBroadcast.create = function create(properties) {
            return new DissolveTheRoomBroadcast(properties);
        };

        /**
         * Encodes the specified DissolveTheRoomBroadcast message. Does not implicitly {@link msg.DissolveTheRoomBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {msg.IDissolveTheRoomBroadcast} message DissolveTheRoomBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveTheRoomBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.fromUserId);
            if (message.fromUserName != null && message.hasOwnProperty("fromUserName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.fromUserName);
            if (message.reason != null && message.hasOwnProperty("reason"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.reason);
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.currRoundIndex);
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.remainTime);
            if (message.waiting4User != null && message.waiting4User.length)
                for (var i = 0; i < message.waiting4User.length; ++i)
                    $root.msg.DissolveTheRoomBroadcast.Waiting4User.encode(message.waiting4User[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified DissolveTheRoomBroadcast message, length delimited. Does not implicitly {@link msg.DissolveTheRoomBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {msg.IDissolveTheRoomBroadcast} message DissolveTheRoomBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveTheRoomBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DissolveTheRoomBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.DissolveTheRoomBroadcast} DissolveTheRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveTheRoomBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolveTheRoomBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.fromUserId = reader.sint32();
                    break;
                case 2:
                    message.fromUserName = reader.string();
                    break;
                case 3:
                    message.reason = reader.sint32();
                    break;
                case 4:
                    message.currRoundIndex = reader.sint32();
                    break;
                case 5:
                    message.remainTime = reader.sint32();
                    break;
                case 6:
                    if (!(message.waiting4User && message.waiting4User.length))
                        message.waiting4User = [];
                    message.waiting4User.push($root.msg.DissolveTheRoomBroadcast.Waiting4User.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DissolveTheRoomBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.DissolveTheRoomBroadcast} DissolveTheRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveTheRoomBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DissolveTheRoomBroadcast message.
         * @function verify
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DissolveTheRoomBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                if (!$util.isInteger(message.fromUserId))
                    return "fromUserId: integer expected";
            if (message.fromUserName != null && message.hasOwnProperty("fromUserName"))
                if (!$util.isString(message.fromUserName))
                    return "fromUserName: string expected";
            if (message.reason != null && message.hasOwnProperty("reason"))
                if (!$util.isInteger(message.reason))
                    return "reason: integer expected";
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                if (!$util.isInteger(message.currRoundIndex))
                    return "currRoundIndex: integer expected";
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                if (!$util.isInteger(message.remainTime))
                    return "remainTime: integer expected";
            if (message.waiting4User != null && message.hasOwnProperty("waiting4User")) {
                if (!Array.isArray(message.waiting4User))
                    return "waiting4User: array expected";
                for (var i = 0; i < message.waiting4User.length; ++i) {
                    var error = $root.msg.DissolveTheRoomBroadcast.Waiting4User.verify(message.waiting4User[i]);
                    if (error)
                        return "waiting4User." + error;
                }
            }
            return null;
        };

        /**
         * Creates a DissolveTheRoomBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.DissolveTheRoomBroadcast} DissolveTheRoomBroadcast
         */
        DissolveTheRoomBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DissolveTheRoomBroadcast)
                return object;
            var message = new $root.msg.DissolveTheRoomBroadcast();
            if (object.fromUserId != null)
                message.fromUserId = object.fromUserId | 0;
            if (object.fromUserName != null)
                message.fromUserName = String(object.fromUserName);
            if (object.reason != null)
                message.reason = object.reason | 0;
            if (object.currRoundIndex != null)
                message.currRoundIndex = object.currRoundIndex | 0;
            if (object.remainTime != null)
                message.remainTime = object.remainTime | 0;
            if (object.waiting4User) {
                if (!Array.isArray(object.waiting4User))
                    throw TypeError(".msg.DissolveTheRoomBroadcast.waiting4User: array expected");
                message.waiting4User = [];
                for (var i = 0; i < object.waiting4User.length; ++i) {
                    if (typeof object.waiting4User[i] !== "object")
                        throw TypeError(".msg.DissolveTheRoomBroadcast.waiting4User: object expected");
                    message.waiting4User[i] = $root.msg.DissolveTheRoomBroadcast.Waiting4User.fromObject(object.waiting4User[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a DissolveTheRoomBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.DissolveTheRoomBroadcast
         * @static
         * @param {msg.DissolveTheRoomBroadcast} message DissolveTheRoomBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DissolveTheRoomBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.waiting4User = [];
            if (options.defaults) {
                object.fromUserId = 0;
                object.fromUserName = "";
                object.reason = 0;
                object.currRoundIndex = 0;
                object.remainTime = 0;
            }
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                object.fromUserId = message.fromUserId;
            if (message.fromUserName != null && message.hasOwnProperty("fromUserName"))
                object.fromUserName = message.fromUserName;
            if (message.reason != null && message.hasOwnProperty("reason"))
                object.reason = message.reason;
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                object.currRoundIndex = message.currRoundIndex;
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                object.remainTime = message.remainTime;
            if (message.waiting4User && message.waiting4User.length) {
                object.waiting4User = [];
                for (var j = 0; j < message.waiting4User.length; ++j)
                    object.waiting4User[j] = $root.msg.DissolveTheRoomBroadcast.Waiting4User.toObject(message.waiting4User[j], options);
            }
            return object;
        };

        /**
         * Converts this DissolveTheRoomBroadcast to JSON.
         * @function toJSON
         * @memberof msg.DissolveTheRoomBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DissolveTheRoomBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        DissolveTheRoomBroadcast.Waiting4User = (function() {

            /**
             * Properties of a Waiting4User.
             * @memberof msg.DissolveTheRoomBroadcast
             * @interface IWaiting4User
             * @property {number|null} [userId] Waiting4User userId
             * @property {string|null} [userName] Waiting4User userName
             * @property {string|null} [headImg] Waiting4User headImg
             * @property {boolean|null} [roomOwnerFlag] Waiting4User roomOwnerFlag
             * @property {number|null} [seatIndex] Waiting4User seatIndex
             * @property {number|null} [yes] Waiting4User yes
             */

            /**
             * Constructs a new Waiting4User.
             * @memberof msg.DissolveTheRoomBroadcast
             * @classdesc Represents a Waiting4User.
             * @implements IWaiting4User
             * @constructor
             * @param {msg.DissolveTheRoomBroadcast.IWaiting4User=} [properties] Properties to set
             */
            function Waiting4User(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Waiting4User userId.
             * @member {number} userId
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @instance
             */
            Waiting4User.prototype.userId = 0;

            /**
             * Waiting4User userName.
             * @member {string} userName
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @instance
             */
            Waiting4User.prototype.userName = "";

            /**
             * Waiting4User headImg.
             * @member {string} headImg
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @instance
             */
            Waiting4User.prototype.headImg = "";

            /**
             * Waiting4User roomOwnerFlag.
             * @member {boolean} roomOwnerFlag
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @instance
             */
            Waiting4User.prototype.roomOwnerFlag = false;

            /**
             * Waiting4User seatIndex.
             * @member {number} seatIndex
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @instance
             */
            Waiting4User.prototype.seatIndex = 0;

            /**
             * Waiting4User yes.
             * @member {number} yes
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @instance
             */
            Waiting4User.prototype.yes = 0;

            /**
             * Creates a new Waiting4User instance using the specified properties.
             * @function create
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {msg.DissolveTheRoomBroadcast.IWaiting4User=} [properties] Properties to set
             * @returns {msg.DissolveTheRoomBroadcast.Waiting4User} Waiting4User instance
             */
            Waiting4User.create = function create(properties) {
                return new Waiting4User(properties);
            };

            /**
             * Encodes the specified Waiting4User message. Does not implicitly {@link msg.DissolveTheRoomBroadcast.Waiting4User.verify|verify} messages.
             * @function encode
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {msg.DissolveTheRoomBroadcast.IWaiting4User} message Waiting4User message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Waiting4User.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.userName != null && message.hasOwnProperty("userName"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.userName);
                if (message.headImg != null && message.hasOwnProperty("headImg"))
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.headImg);
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    writer.uint32(/* id 4, wireType 0 =*/32).bool(message.roomOwnerFlag);
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.seatIndex);
                if (message.yes != null && message.hasOwnProperty("yes"))
                    writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.yes);
                return writer;
            };

            /**
             * Encodes the specified Waiting4User message, length delimited. Does not implicitly {@link msg.DissolveTheRoomBroadcast.Waiting4User.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {msg.DissolveTheRoomBroadcast.IWaiting4User} message Waiting4User message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Waiting4User.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Waiting4User message from the specified reader or buffer.
             * @function decode
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.DissolveTheRoomBroadcast.Waiting4User} Waiting4User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Waiting4User.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolveTheRoomBroadcast.Waiting4User();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.userName = reader.string();
                        break;
                    case 3:
                        message.headImg = reader.string();
                        break;
                    case 4:
                        message.roomOwnerFlag = reader.bool();
                        break;
                    case 5:
                        message.seatIndex = reader.sint32();
                        break;
                    case 6:
                        message.yes = reader.sint32();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a Waiting4User message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.DissolveTheRoomBroadcast.Waiting4User} Waiting4User
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Waiting4User.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Waiting4User message.
             * @function verify
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Waiting4User.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.userName != null && message.hasOwnProperty("userName"))
                    if (!$util.isString(message.userName))
                        return "userName: string expected";
                if (message.headImg != null && message.hasOwnProperty("headImg"))
                    if (!$util.isString(message.headImg))
                        return "headImg: string expected";
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    if (typeof message.roomOwnerFlag !== "boolean")
                        return "roomOwnerFlag: boolean expected";
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    if (!$util.isInteger(message.seatIndex))
                        return "seatIndex: integer expected";
                if (message.yes != null && message.hasOwnProperty("yes"))
                    if (!$util.isInteger(message.yes))
                        return "yes: integer expected";
                return null;
            };

            /**
             * Creates a Waiting4User message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.DissolveTheRoomBroadcast.Waiting4User} Waiting4User
             */
            Waiting4User.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.DissolveTheRoomBroadcast.Waiting4User)
                    return object;
                var message = new $root.msg.DissolveTheRoomBroadcast.Waiting4User();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.userName != null)
                    message.userName = String(object.userName);
                if (object.headImg != null)
                    message.headImg = String(object.headImg);
                if (object.roomOwnerFlag != null)
                    message.roomOwnerFlag = Boolean(object.roomOwnerFlag);
                if (object.seatIndex != null)
                    message.seatIndex = object.seatIndex | 0;
                if (object.yes != null)
                    message.yes = object.yes | 0;
                return message;
            };

            /**
             * Creates a plain object from a Waiting4User message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @static
             * @param {msg.DissolveTheRoomBroadcast.Waiting4User} message Waiting4User
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Waiting4User.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.userId = 0;
                    object.userName = "";
                    object.headImg = "";
                    object.roomOwnerFlag = false;
                    object.seatIndex = 0;
                    object.yes = 0;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.userName != null && message.hasOwnProperty("userName"))
                    object.userName = message.userName;
                if (message.headImg != null && message.hasOwnProperty("headImg"))
                    object.headImg = message.headImg;
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    object.roomOwnerFlag = message.roomOwnerFlag;
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    object.seatIndex = message.seatIndex;
                if (message.yes != null && message.hasOwnProperty("yes"))
                    object.yes = message.yes;
                return object;
            };

            /**
             * Converts this Waiting4User to JSON.
             * @function toJSON
             * @memberof msg.DissolveTheRoomBroadcast.Waiting4User
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Waiting4User.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return Waiting4User;
        })();

        return DissolveTheRoomBroadcast;
    })();

    msg.DissolutionVoteCmd = (function() {

        /**
         * Properties of a DissolutionVoteCmd.
         * @memberof msg
         * @interface IDissolutionVoteCmd
         * @property {number|null} [yes] DissolutionVoteCmd yes
         */

        /**
         * Constructs a new DissolutionVoteCmd.
         * @memberof msg
         * @classdesc Represents a DissolutionVoteCmd.
         * @implements IDissolutionVoteCmd
         * @constructor
         * @param {msg.IDissolutionVoteCmd=} [properties] Properties to set
         */
        function DissolutionVoteCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DissolutionVoteCmd yes.
         * @member {number} yes
         * @memberof msg.DissolutionVoteCmd
         * @instance
         */
        DissolutionVoteCmd.prototype.yes = 0;

        /**
         * Creates a new DissolutionVoteCmd instance using the specified properties.
         * @function create
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {msg.IDissolutionVoteCmd=} [properties] Properties to set
         * @returns {msg.DissolutionVoteCmd} DissolutionVoteCmd instance
         */
        DissolutionVoteCmd.create = function create(properties) {
            return new DissolutionVoteCmd(properties);
        };

        /**
         * Encodes the specified DissolutionVoteCmd message. Does not implicitly {@link msg.DissolutionVoteCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {msg.IDissolutionVoteCmd} message DissolutionVoteCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolutionVoteCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.yes != null && message.hasOwnProperty("yes"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.yes);
            return writer;
        };

        /**
         * Encodes the specified DissolutionVoteCmd message, length delimited. Does not implicitly {@link msg.DissolutionVoteCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {msg.IDissolutionVoteCmd} message DissolutionVoteCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolutionVoteCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DissolutionVoteCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.DissolutionVoteCmd} DissolutionVoteCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolutionVoteCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolutionVoteCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.yes = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DissolutionVoteCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.DissolutionVoteCmd} DissolutionVoteCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolutionVoteCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DissolutionVoteCmd message.
         * @function verify
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DissolutionVoteCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.yes != null && message.hasOwnProperty("yes"))
                if (!$util.isInteger(message.yes))
                    return "yes: integer expected";
            return null;
        };

        /**
         * Creates a DissolutionVoteCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.DissolutionVoteCmd} DissolutionVoteCmd
         */
        DissolutionVoteCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DissolutionVoteCmd)
                return object;
            var message = new $root.msg.DissolutionVoteCmd();
            if (object.yes != null)
                message.yes = object.yes | 0;
            return message;
        };

        /**
         * Creates a plain object from a DissolutionVoteCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.DissolutionVoteCmd
         * @static
         * @param {msg.DissolutionVoteCmd} message DissolutionVoteCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DissolutionVoteCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.yes = 0;
            if (message.yes != null && message.hasOwnProperty("yes"))
                object.yes = message.yes;
            return object;
        };

        /**
         * Converts this DissolutionVoteCmd to JSON.
         * @function toJSON
         * @memberof msg.DissolutionVoteCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DissolutionVoteCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return DissolutionVoteCmd;
    })();

    msg.DissolutionVoteResult = (function() {

        /**
         * Properties of a DissolutionVoteResult.
         * @memberof msg
         * @interface IDissolutionVoteResult
         * @property {number|null} [yes] DissolutionVoteResult yes
         * @property {boolean|null} [ok] DissolutionVoteResult ok
         */

        /**
         * Constructs a new DissolutionVoteResult.
         * @memberof msg
         * @classdesc Represents a DissolutionVoteResult.
         * @implements IDissolutionVoteResult
         * @constructor
         * @param {msg.IDissolutionVoteResult=} [properties] Properties to set
         */
        function DissolutionVoteResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DissolutionVoteResult yes.
         * @member {number} yes
         * @memberof msg.DissolutionVoteResult
         * @instance
         */
        DissolutionVoteResult.prototype.yes = 0;

        /**
         * DissolutionVoteResult ok.
         * @member {boolean} ok
         * @memberof msg.DissolutionVoteResult
         * @instance
         */
        DissolutionVoteResult.prototype.ok = false;

        /**
         * Creates a new DissolutionVoteResult instance using the specified properties.
         * @function create
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {msg.IDissolutionVoteResult=} [properties] Properties to set
         * @returns {msg.DissolutionVoteResult} DissolutionVoteResult instance
         */
        DissolutionVoteResult.create = function create(properties) {
            return new DissolutionVoteResult(properties);
        };

        /**
         * Encodes the specified DissolutionVoteResult message. Does not implicitly {@link msg.DissolutionVoteResult.verify|verify} messages.
         * @function encode
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {msg.IDissolutionVoteResult} message DissolutionVoteResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolutionVoteResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.yes != null && message.hasOwnProperty("yes"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.yes);
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.ok);
            return writer;
        };

        /**
         * Encodes the specified DissolutionVoteResult message, length delimited. Does not implicitly {@link msg.DissolutionVoteResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {msg.IDissolutionVoteResult} message DissolutionVoteResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolutionVoteResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DissolutionVoteResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.DissolutionVoteResult} DissolutionVoteResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolutionVoteResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolutionVoteResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.yes = reader.sint32();
                    break;
                case 2:
                    message.ok = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DissolutionVoteResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.DissolutionVoteResult} DissolutionVoteResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolutionVoteResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DissolutionVoteResult message.
         * @function verify
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DissolutionVoteResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.yes != null && message.hasOwnProperty("yes"))
                if (!$util.isInteger(message.yes))
                    return "yes: integer expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            return null;
        };

        /**
         * Creates a DissolutionVoteResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.DissolutionVoteResult} DissolutionVoteResult
         */
        DissolutionVoteResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DissolutionVoteResult)
                return object;
            var message = new $root.msg.DissolutionVoteResult();
            if (object.yes != null)
                message.yes = object.yes | 0;
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            return message;
        };

        /**
         * Creates a plain object from a DissolutionVoteResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.DissolutionVoteResult
         * @static
         * @param {msg.DissolutionVoteResult} message DissolutionVoteResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DissolutionVoteResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.yes = 0;
                object.ok = false;
            }
            if (message.yes != null && message.hasOwnProperty("yes"))
                object.yes = message.yes;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            return object;
        };

        /**
         * Converts this DissolutionVoteResult to JSON.
         * @function toJSON
         * @memberof msg.DissolutionVoteResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DissolutionVoteResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return DissolutionVoteResult;
    })();

    msg.DissolutionVoteBroadcast = (function() {

        /**
         * Properties of a DissolutionVoteBroadcast.
         * @memberof msg
         * @interface IDissolutionVoteBroadcast
         * @property {number|null} [userId] DissolutionVoteBroadcast userId
         * @property {number|null} [yes] DissolutionVoteBroadcast yes
         */

        /**
         * Constructs a new DissolutionVoteBroadcast.
         * @memberof msg
         * @classdesc Represents a DissolutionVoteBroadcast.
         * @implements IDissolutionVoteBroadcast
         * @constructor
         * @param {msg.IDissolutionVoteBroadcast=} [properties] Properties to set
         */
        function DissolutionVoteBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DissolutionVoteBroadcast userId.
         * @member {number} userId
         * @memberof msg.DissolutionVoteBroadcast
         * @instance
         */
        DissolutionVoteBroadcast.prototype.userId = 0;

        /**
         * DissolutionVoteBroadcast yes.
         * @member {number} yes
         * @memberof msg.DissolutionVoteBroadcast
         * @instance
         */
        DissolutionVoteBroadcast.prototype.yes = 0;

        /**
         * Creates a new DissolutionVoteBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {msg.IDissolutionVoteBroadcast=} [properties] Properties to set
         * @returns {msg.DissolutionVoteBroadcast} DissolutionVoteBroadcast instance
         */
        DissolutionVoteBroadcast.create = function create(properties) {
            return new DissolutionVoteBroadcast(properties);
        };

        /**
         * Encodes the specified DissolutionVoteBroadcast message. Does not implicitly {@link msg.DissolutionVoteBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {msg.IDissolutionVoteBroadcast} message DissolutionVoteBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolutionVoteBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.yes != null && message.hasOwnProperty("yes"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.yes);
            return writer;
        };

        /**
         * Encodes the specified DissolutionVoteBroadcast message, length delimited. Does not implicitly {@link msg.DissolutionVoteBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {msg.IDissolutionVoteBroadcast} message DissolutionVoteBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolutionVoteBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DissolutionVoteBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.DissolutionVoteBroadcast} DissolutionVoteBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolutionVoteBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolutionVoteBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.yes = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DissolutionVoteBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.DissolutionVoteBroadcast} DissolutionVoteBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolutionVoteBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DissolutionVoteBroadcast message.
         * @function verify
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DissolutionVoteBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.yes != null && message.hasOwnProperty("yes"))
                if (!$util.isInteger(message.yes))
                    return "yes: integer expected";
            return null;
        };

        /**
         * Creates a DissolutionVoteBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.DissolutionVoteBroadcast} DissolutionVoteBroadcast
         */
        DissolutionVoteBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DissolutionVoteBroadcast)
                return object;
            var message = new $root.msg.DissolutionVoteBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.yes != null)
                message.yes = object.yes | 0;
            return message;
        };

        /**
         * Creates a plain object from a DissolutionVoteBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.DissolutionVoteBroadcast
         * @static
         * @param {msg.DissolutionVoteBroadcast} message DissolutionVoteBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DissolutionVoteBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.yes = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.yes != null && message.hasOwnProperty("yes"))
                object.yes = message.yes;
            return object;
        };

        /**
         * Converts this DissolutionVoteBroadcast to JSON.
         * @function toJSON
         * @memberof msg.DissolutionVoteBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DissolutionVoteBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return DissolutionVoteBroadcast;
    })();

    msg.DissolveSuccezzBroadcast = (function() {

        /**
         * Properties of a DissolveSuccezzBroadcast.
         * @memberof msg
         * @interface IDissolveSuccezzBroadcast
         */

        /**
         * Constructs a new DissolveSuccezzBroadcast.
         * @memberof msg
         * @classdesc Represents a DissolveSuccezzBroadcast.
         * @implements IDissolveSuccezzBroadcast
         * @constructor
         * @param {msg.IDissolveSuccezzBroadcast=} [properties] Properties to set
         */
        function DissolveSuccezzBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new DissolveSuccezzBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {msg.IDissolveSuccezzBroadcast=} [properties] Properties to set
         * @returns {msg.DissolveSuccezzBroadcast} DissolveSuccezzBroadcast instance
         */
        DissolveSuccezzBroadcast.create = function create(properties) {
            return new DissolveSuccezzBroadcast(properties);
        };

        /**
         * Encodes the specified DissolveSuccezzBroadcast message. Does not implicitly {@link msg.DissolveSuccezzBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {msg.IDissolveSuccezzBroadcast} message DissolveSuccezzBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveSuccezzBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified DissolveSuccezzBroadcast message, length delimited. Does not implicitly {@link msg.DissolveSuccezzBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {msg.IDissolveSuccezzBroadcast} message DissolveSuccezzBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DissolveSuccezzBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DissolveSuccezzBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.DissolveSuccezzBroadcast} DissolveSuccezzBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveSuccezzBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DissolveSuccezzBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DissolveSuccezzBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.DissolveSuccezzBroadcast} DissolveSuccezzBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DissolveSuccezzBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DissolveSuccezzBroadcast message.
         * @function verify
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DissolveSuccezzBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a DissolveSuccezzBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.DissolveSuccezzBroadcast} DissolveSuccezzBroadcast
         */
        DissolveSuccezzBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DissolveSuccezzBroadcast)
                return object;
            return new $root.msg.DissolveSuccezzBroadcast();
        };

        /**
         * Creates a plain object from a DissolveSuccezzBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.DissolveSuccezzBroadcast
         * @static
         * @param {msg.DissolveSuccezzBroadcast} message DissolveSuccezzBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DissolveSuccezzBroadcast.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this DissolveSuccezzBroadcast to JSON.
         * @function toJSON
         * @memberof msg.DissolveSuccezzBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DissolveSuccezzBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return DissolveSuccezzBroadcast;
    })();

    msg.FireAPlayerCmd = (function() {

        /**
         * Properties of a FireAPlayerCmd.
         * @memberof msg
         * @interface IFireAPlayerCmd
         * @property {number|null} [targetUserId] FireAPlayerCmd targetUserId
         */

        /**
         * Constructs a new FireAPlayerCmd.
         * @memberof msg
         * @classdesc Represents a FireAPlayerCmd.
         * @implements IFireAPlayerCmd
         * @constructor
         * @param {msg.IFireAPlayerCmd=} [properties] Properties to set
         */
        function FireAPlayerCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FireAPlayerCmd targetUserId.
         * @member {number} targetUserId
         * @memberof msg.FireAPlayerCmd
         * @instance
         */
        FireAPlayerCmd.prototype.targetUserId = 0;

        /**
         * Creates a new FireAPlayerCmd instance using the specified properties.
         * @function create
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {msg.IFireAPlayerCmd=} [properties] Properties to set
         * @returns {msg.FireAPlayerCmd} FireAPlayerCmd instance
         */
        FireAPlayerCmd.create = function create(properties) {
            return new FireAPlayerCmd(properties);
        };

        /**
         * Encodes the specified FireAPlayerCmd message. Does not implicitly {@link msg.FireAPlayerCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {msg.IFireAPlayerCmd} message FireAPlayerCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FireAPlayerCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.targetUserId);
            return writer;
        };

        /**
         * Encodes the specified FireAPlayerCmd message, length delimited. Does not implicitly {@link msg.FireAPlayerCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {msg.IFireAPlayerCmd} message FireAPlayerCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FireAPlayerCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FireAPlayerCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.FireAPlayerCmd} FireAPlayerCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FireAPlayerCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.FireAPlayerCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.targetUserId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FireAPlayerCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.FireAPlayerCmd} FireAPlayerCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FireAPlayerCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FireAPlayerCmd message.
         * @function verify
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FireAPlayerCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                if (!$util.isInteger(message.targetUserId))
                    return "targetUserId: integer expected";
            return null;
        };

        /**
         * Creates a FireAPlayerCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.FireAPlayerCmd} FireAPlayerCmd
         */
        FireAPlayerCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.FireAPlayerCmd)
                return object;
            var message = new $root.msg.FireAPlayerCmd();
            if (object.targetUserId != null)
                message.targetUserId = object.targetUserId | 0;
            return message;
        };

        /**
         * Creates a plain object from a FireAPlayerCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.FireAPlayerCmd
         * @static
         * @param {msg.FireAPlayerCmd} message FireAPlayerCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FireAPlayerCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.targetUserId = 0;
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                object.targetUserId = message.targetUserId;
            return object;
        };

        /**
         * Converts this FireAPlayerCmd to JSON.
         * @function toJSON
         * @memberof msg.FireAPlayerCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FireAPlayerCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return FireAPlayerCmd;
    })();

    msg.FireAPlayerResult = (function() {

        /**
         * Properties of a FireAPlayerResult.
         * @memberof msg
         * @interface IFireAPlayerResult
         * @property {number|null} [targetUserId] FireAPlayerResult targetUserId
         * @property {boolean|null} [ok] FireAPlayerResult ok
         */

        /**
         * Constructs a new FireAPlayerResult.
         * @memberof msg
         * @classdesc Represents a FireAPlayerResult.
         * @implements IFireAPlayerResult
         * @constructor
         * @param {msg.IFireAPlayerResult=} [properties] Properties to set
         */
        function FireAPlayerResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FireAPlayerResult targetUserId.
         * @member {number} targetUserId
         * @memberof msg.FireAPlayerResult
         * @instance
         */
        FireAPlayerResult.prototype.targetUserId = 0;

        /**
         * FireAPlayerResult ok.
         * @member {boolean} ok
         * @memberof msg.FireAPlayerResult
         * @instance
         */
        FireAPlayerResult.prototype.ok = false;

        /**
         * Creates a new FireAPlayerResult instance using the specified properties.
         * @function create
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {msg.IFireAPlayerResult=} [properties] Properties to set
         * @returns {msg.FireAPlayerResult} FireAPlayerResult instance
         */
        FireAPlayerResult.create = function create(properties) {
            return new FireAPlayerResult(properties);
        };

        /**
         * Encodes the specified FireAPlayerResult message. Does not implicitly {@link msg.FireAPlayerResult.verify|verify} messages.
         * @function encode
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {msg.IFireAPlayerResult} message FireAPlayerResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FireAPlayerResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.targetUserId);
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.ok);
            return writer;
        };

        /**
         * Encodes the specified FireAPlayerResult message, length delimited. Does not implicitly {@link msg.FireAPlayerResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {msg.IFireAPlayerResult} message FireAPlayerResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FireAPlayerResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FireAPlayerResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.FireAPlayerResult} FireAPlayerResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FireAPlayerResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.FireAPlayerResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.targetUserId = reader.sint32();
                    break;
                case 2:
                    message.ok = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FireAPlayerResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.FireAPlayerResult} FireAPlayerResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FireAPlayerResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FireAPlayerResult message.
         * @function verify
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FireAPlayerResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                if (!$util.isInteger(message.targetUserId))
                    return "targetUserId: integer expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            return null;
        };

        /**
         * Creates a FireAPlayerResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.FireAPlayerResult} FireAPlayerResult
         */
        FireAPlayerResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.FireAPlayerResult)
                return object;
            var message = new $root.msg.FireAPlayerResult();
            if (object.targetUserId != null)
                message.targetUserId = object.targetUserId | 0;
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            return message;
        };

        /**
         * Creates a plain object from a FireAPlayerResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.FireAPlayerResult
         * @static
         * @param {msg.FireAPlayerResult} message FireAPlayerResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FireAPlayerResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.targetUserId = 0;
                object.ok = false;
            }
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                object.targetUserId = message.targetUserId;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            return object;
        };

        /**
         * Converts this FireAPlayerResult to JSON.
         * @function toJSON
         * @memberof msg.FireAPlayerResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FireAPlayerResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return FireAPlayerResult;
    })();

    msg.FireAPlayerBroadcast = (function() {

        /**
         * Properties of a FireAPlayerBroadcast.
         * @memberof msg
         * @interface IFireAPlayerBroadcast
         * @property {number|null} [targetUserId] FireAPlayerBroadcast targetUserId
         */

        /**
         * Constructs a new FireAPlayerBroadcast.
         * @memberof msg
         * @classdesc Represents a FireAPlayerBroadcast.
         * @implements IFireAPlayerBroadcast
         * @constructor
         * @param {msg.IFireAPlayerBroadcast=} [properties] Properties to set
         */
        function FireAPlayerBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FireAPlayerBroadcast targetUserId.
         * @member {number} targetUserId
         * @memberof msg.FireAPlayerBroadcast
         * @instance
         */
        FireAPlayerBroadcast.prototype.targetUserId = 0;

        /**
         * Creates a new FireAPlayerBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {msg.IFireAPlayerBroadcast=} [properties] Properties to set
         * @returns {msg.FireAPlayerBroadcast} FireAPlayerBroadcast instance
         */
        FireAPlayerBroadcast.create = function create(properties) {
            return new FireAPlayerBroadcast(properties);
        };

        /**
         * Encodes the specified FireAPlayerBroadcast message. Does not implicitly {@link msg.FireAPlayerBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {msg.IFireAPlayerBroadcast} message FireAPlayerBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FireAPlayerBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.targetUserId);
            return writer;
        };

        /**
         * Encodes the specified FireAPlayerBroadcast message, length delimited. Does not implicitly {@link msg.FireAPlayerBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {msg.IFireAPlayerBroadcast} message FireAPlayerBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FireAPlayerBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FireAPlayerBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.FireAPlayerBroadcast} FireAPlayerBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FireAPlayerBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.FireAPlayerBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.targetUserId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FireAPlayerBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.FireAPlayerBroadcast} FireAPlayerBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FireAPlayerBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FireAPlayerBroadcast message.
         * @function verify
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FireAPlayerBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                if (!$util.isInteger(message.targetUserId))
                    return "targetUserId: integer expected";
            return null;
        };

        /**
         * Creates a FireAPlayerBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.FireAPlayerBroadcast} FireAPlayerBroadcast
         */
        FireAPlayerBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.FireAPlayerBroadcast)
                return object;
            var message = new $root.msg.FireAPlayerBroadcast();
            if (object.targetUserId != null)
                message.targetUserId = object.targetUserId | 0;
            return message;
        };

        /**
         * Creates a plain object from a FireAPlayerBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.FireAPlayerBroadcast
         * @static
         * @param {msg.FireAPlayerBroadcast} message FireAPlayerBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FireAPlayerBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.targetUserId = 0;
            if (message.targetUserId != null && message.hasOwnProperty("targetUserId"))
                object.targetUserId = message.targetUserId;
            return object;
        };

        /**
         * Converts this FireAPlayerBroadcast to JSON.
         * @function toJSON
         * @memberof msg.FireAPlayerBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FireAPlayerBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return FireAPlayerBroadcast;
    })();

    msg.QuitRoomCmd = (function() {

        /**
         * Properties of a QuitRoomCmd.
         * @memberof msg
         * @interface IQuitRoomCmd
         */

        /**
         * Constructs a new QuitRoomCmd.
         * @memberof msg
         * @classdesc Represents a QuitRoomCmd.
         * @implements IQuitRoomCmd
         * @constructor
         * @param {msg.IQuitRoomCmd=} [properties] Properties to set
         */
        function QuitRoomCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new QuitRoomCmd instance using the specified properties.
         * @function create
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {msg.IQuitRoomCmd=} [properties] Properties to set
         * @returns {msg.QuitRoomCmd} QuitRoomCmd instance
         */
        QuitRoomCmd.create = function create(properties) {
            return new QuitRoomCmd(properties);
        };

        /**
         * Encodes the specified QuitRoomCmd message. Does not implicitly {@link msg.QuitRoomCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {msg.IQuitRoomCmd} message QuitRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuitRoomCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified QuitRoomCmd message, length delimited. Does not implicitly {@link msg.QuitRoomCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {msg.IQuitRoomCmd} message QuitRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuitRoomCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QuitRoomCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.QuitRoomCmd} QuitRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuitRoomCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.QuitRoomCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a QuitRoomCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.QuitRoomCmd} QuitRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuitRoomCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QuitRoomCmd message.
         * @function verify
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QuitRoomCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a QuitRoomCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.QuitRoomCmd} QuitRoomCmd
         */
        QuitRoomCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.QuitRoomCmd)
                return object;
            return new $root.msg.QuitRoomCmd();
        };

        /**
         * Creates a plain object from a QuitRoomCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.QuitRoomCmd
         * @static
         * @param {msg.QuitRoomCmd} message QuitRoomCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        QuitRoomCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this QuitRoomCmd to JSON.
         * @function toJSON
         * @memberof msg.QuitRoomCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        QuitRoomCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return QuitRoomCmd;
    })();

    msg.QuitRoomResult = (function() {

        /**
         * Properties of a QuitRoomResult.
         * @memberof msg
         * @interface IQuitRoomResult
         * @property {boolean|null} [ok] QuitRoomResult ok
         */

        /**
         * Constructs a new QuitRoomResult.
         * @memberof msg
         * @classdesc Represents a QuitRoomResult.
         * @implements IQuitRoomResult
         * @constructor
         * @param {msg.IQuitRoomResult=} [properties] Properties to set
         */
        function QuitRoomResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * QuitRoomResult ok.
         * @member {boolean} ok
         * @memberof msg.QuitRoomResult
         * @instance
         */
        QuitRoomResult.prototype.ok = false;

        /**
         * Creates a new QuitRoomResult instance using the specified properties.
         * @function create
         * @memberof msg.QuitRoomResult
         * @static
         * @param {msg.IQuitRoomResult=} [properties] Properties to set
         * @returns {msg.QuitRoomResult} QuitRoomResult instance
         */
        QuitRoomResult.create = function create(properties) {
            return new QuitRoomResult(properties);
        };

        /**
         * Encodes the specified QuitRoomResult message. Does not implicitly {@link msg.QuitRoomResult.verify|verify} messages.
         * @function encode
         * @memberof msg.QuitRoomResult
         * @static
         * @param {msg.IQuitRoomResult} message QuitRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuitRoomResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.ok);
            return writer;
        };

        /**
         * Encodes the specified QuitRoomResult message, length delimited. Does not implicitly {@link msg.QuitRoomResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.QuitRoomResult
         * @static
         * @param {msg.IQuitRoomResult} message QuitRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuitRoomResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QuitRoomResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.QuitRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.QuitRoomResult} QuitRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuitRoomResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.QuitRoomResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.ok = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a QuitRoomResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.QuitRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.QuitRoomResult} QuitRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuitRoomResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QuitRoomResult message.
         * @function verify
         * @memberof msg.QuitRoomResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QuitRoomResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            return null;
        };

        /**
         * Creates a QuitRoomResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.QuitRoomResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.QuitRoomResult} QuitRoomResult
         */
        QuitRoomResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.QuitRoomResult)
                return object;
            var message = new $root.msg.QuitRoomResult();
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            return message;
        };

        /**
         * Creates a plain object from a QuitRoomResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.QuitRoomResult
         * @static
         * @param {msg.QuitRoomResult} message QuitRoomResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        QuitRoomResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.ok = false;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            return object;
        };

        /**
         * Converts this QuitRoomResult to JSON.
         * @function toJSON
         * @memberof msg.QuitRoomResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        QuitRoomResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return QuitRoomResult;
    })();

    msg.QuitRoomBroadcast = (function() {

        /**
         * Properties of a QuitRoomBroadcast.
         * @memberof msg
         * @interface IQuitRoomBroadcast
         * @property {number|null} [fromUserId] QuitRoomBroadcast fromUserId
         */

        /**
         * Constructs a new QuitRoomBroadcast.
         * @memberof msg
         * @classdesc Represents a QuitRoomBroadcast.
         * @implements IQuitRoomBroadcast
         * @constructor
         * @param {msg.IQuitRoomBroadcast=} [properties] Properties to set
         */
        function QuitRoomBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * QuitRoomBroadcast fromUserId.
         * @member {number} fromUserId
         * @memberof msg.QuitRoomBroadcast
         * @instance
         */
        QuitRoomBroadcast.prototype.fromUserId = 0;

        /**
         * Creates a new QuitRoomBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {msg.IQuitRoomBroadcast=} [properties] Properties to set
         * @returns {msg.QuitRoomBroadcast} QuitRoomBroadcast instance
         */
        QuitRoomBroadcast.create = function create(properties) {
            return new QuitRoomBroadcast(properties);
        };

        /**
         * Encodes the specified QuitRoomBroadcast message. Does not implicitly {@link msg.QuitRoomBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {msg.IQuitRoomBroadcast} message QuitRoomBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuitRoomBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.fromUserId);
            return writer;
        };

        /**
         * Encodes the specified QuitRoomBroadcast message, length delimited. Does not implicitly {@link msg.QuitRoomBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {msg.IQuitRoomBroadcast} message QuitRoomBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QuitRoomBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QuitRoomBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.QuitRoomBroadcast} QuitRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuitRoomBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.QuitRoomBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.fromUserId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a QuitRoomBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.QuitRoomBroadcast} QuitRoomBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QuitRoomBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QuitRoomBroadcast message.
         * @function verify
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QuitRoomBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                if (!$util.isInteger(message.fromUserId))
                    return "fromUserId: integer expected";
            return null;
        };

        /**
         * Creates a QuitRoomBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.QuitRoomBroadcast} QuitRoomBroadcast
         */
        QuitRoomBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.QuitRoomBroadcast)
                return object;
            var message = new $root.msg.QuitRoomBroadcast();
            if (object.fromUserId != null)
                message.fromUserId = object.fromUserId | 0;
            return message;
        };

        /**
         * Creates a plain object from a QuitRoomBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.QuitRoomBroadcast
         * @static
         * @param {msg.QuitRoomBroadcast} message QuitRoomBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        QuitRoomBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.fromUserId = 0;
            if (message.fromUserId != null && message.hasOwnProperty("fromUserId"))
                object.fromUserId = message.fromUserId;
            return object;
        };

        /**
         * Converts this QuitRoomBroadcast to JSON.
         * @function toJSON
         * @memberof msg.QuitRoomBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        QuitRoomBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return QuitRoomBroadcast;
    })();

    msg.SyncRoomDataCmd = (function() {

        /**
         * Properties of a SyncRoomDataCmd.
         * @memberof msg
         * @interface ISyncRoomDataCmd
         */

        /**
         * Constructs a new SyncRoomDataCmd.
         * @memberof msg
         * @classdesc Represents a SyncRoomDataCmd.
         * @implements ISyncRoomDataCmd
         * @constructor
         * @param {msg.ISyncRoomDataCmd=} [properties] Properties to set
         */
        function SyncRoomDataCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new SyncRoomDataCmd instance using the specified properties.
         * @function create
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {msg.ISyncRoomDataCmd=} [properties] Properties to set
         * @returns {msg.SyncRoomDataCmd} SyncRoomDataCmd instance
         */
        SyncRoomDataCmd.create = function create(properties) {
            return new SyncRoomDataCmd(properties);
        };

        /**
         * Encodes the specified SyncRoomDataCmd message. Does not implicitly {@link msg.SyncRoomDataCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {msg.ISyncRoomDataCmd} message SyncRoomDataCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SyncRoomDataCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified SyncRoomDataCmd message, length delimited. Does not implicitly {@link msg.SyncRoomDataCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {msg.ISyncRoomDataCmd} message SyncRoomDataCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SyncRoomDataCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SyncRoomDataCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.SyncRoomDataCmd} SyncRoomDataCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SyncRoomDataCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.SyncRoomDataCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SyncRoomDataCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.SyncRoomDataCmd} SyncRoomDataCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SyncRoomDataCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SyncRoomDataCmd message.
         * @function verify
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SyncRoomDataCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a SyncRoomDataCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.SyncRoomDataCmd} SyncRoomDataCmd
         */
        SyncRoomDataCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.SyncRoomDataCmd)
                return object;
            return new $root.msg.SyncRoomDataCmd();
        };

        /**
         * Creates a plain object from a SyncRoomDataCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.SyncRoomDataCmd
         * @static
         * @param {msg.SyncRoomDataCmd} message SyncRoomDataCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SyncRoomDataCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this SyncRoomDataCmd to JSON.
         * @function toJSON
         * @memberof msg.SyncRoomDataCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SyncRoomDataCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return SyncRoomDataCmd;
    })();

    msg.SyncRoomDataResult = (function() {

        /**
         * Properties of a SyncRoomDataResult.
         * @memberof msg
         * @interface ISyncRoomDataResult
         * @property {number|null} [roomId] SyncRoomDataResult roomId
         * @property {number|null} [gameType0] SyncRoomDataResult gameType0
         * @property {number|null} [gameType1] SyncRoomDataResult gameType1
         * @property {number|Long|null} [roomCreateTime] SyncRoomDataResult roomCreateTime
         * @property {number|null} [roomOwnerId] SyncRoomDataResult roomOwnerId
         * @property {Array.<msg.IKeyAndVal>|null} [ruleItem] SyncRoomDataResult ruleItem
         * @property {number|null} [currRoundIndex] SyncRoomDataResult currRoundIndex
         * @property {number|null} [currActUserId] SyncRoomDataResult currActUserId
         * @property {number|null} [remainCardNum] SyncRoomDataResult remainCardNum
         * @property {number|null} [remainTime] SyncRoomDataResult remainTime
         * @property {Array.<msg.IPlayer>|null} [player] SyncRoomDataResult player
         */

        /**
         * Constructs a new SyncRoomDataResult.
         * @memberof msg
         * @classdesc Represents a SyncRoomDataResult.
         * @implements ISyncRoomDataResult
         * @constructor
         * @param {msg.ISyncRoomDataResult=} [properties] Properties to set
         */
        function SyncRoomDataResult(properties) {
            this.ruleItem = [];
            this.player = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SyncRoomDataResult roomId.
         * @member {number} roomId
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.roomId = 0;

        /**
         * SyncRoomDataResult gameType0.
         * @member {number} gameType0
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.gameType0 = 0;

        /**
         * SyncRoomDataResult gameType1.
         * @member {number} gameType1
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.gameType1 = 0;

        /**
         * SyncRoomDataResult roomCreateTime.
         * @member {number|Long} roomCreateTime
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.roomCreateTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * SyncRoomDataResult roomOwnerId.
         * @member {number} roomOwnerId
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.roomOwnerId = 0;

        /**
         * SyncRoomDataResult ruleItem.
         * @member {Array.<msg.IKeyAndVal>} ruleItem
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.ruleItem = $util.emptyArray;

        /**
         * SyncRoomDataResult currRoundIndex.
         * @member {number} currRoundIndex
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.currRoundIndex = 0;

        /**
         * SyncRoomDataResult currActUserId.
         * @member {number} currActUserId
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.currActUserId = 0;

        /**
         * SyncRoomDataResult remainCardNum.
         * @member {number} remainCardNum
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.remainCardNum = 0;

        /**
         * SyncRoomDataResult remainTime.
         * @member {number} remainTime
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.remainTime = 0;

        /**
         * SyncRoomDataResult player.
         * @member {Array.<msg.IPlayer>} player
         * @memberof msg.SyncRoomDataResult
         * @instance
         */
        SyncRoomDataResult.prototype.player = $util.emptyArray;

        /**
         * Creates a new SyncRoomDataResult instance using the specified properties.
         * @function create
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {msg.ISyncRoomDataResult=} [properties] Properties to set
         * @returns {msg.SyncRoomDataResult} SyncRoomDataResult instance
         */
        SyncRoomDataResult.create = function create(properties) {
            return new SyncRoomDataResult(properties);
        };

        /**
         * Encodes the specified SyncRoomDataResult message. Does not implicitly {@link msg.SyncRoomDataResult.verify|verify} messages.
         * @function encode
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {msg.ISyncRoomDataResult} message SyncRoomDataResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SyncRoomDataResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.roomId);
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.gameType0);
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.gameType1);
            if (message.roomCreateTime != null && message.hasOwnProperty("roomCreateTime"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint64(message.roomCreateTime);
            if (message.roomOwnerId != null && message.hasOwnProperty("roomOwnerId"))
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.roomOwnerId);
            if (message.ruleItem != null && message.ruleItem.length)
                for (var i = 0; i < message.ruleItem.length; ++i)
                    $root.msg.KeyAndVal.encode(message.ruleItem[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                writer.uint32(/* id 7, wireType 0 =*/56).sint32(message.currRoundIndex);
            if (message.currActUserId != null && message.hasOwnProperty("currActUserId"))
                writer.uint32(/* id 8, wireType 0 =*/64).sint32(message.currActUserId);
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                writer.uint32(/* id 9, wireType 0 =*/72).sint32(message.remainCardNum);
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                writer.uint32(/* id 10, wireType 0 =*/80).sint32(message.remainTime);
            if (message.player != null && message.player.length)
                for (var i = 0; i < message.player.length; ++i)
                    $root.msg.Player.encode(message.player[i], writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified SyncRoomDataResult message, length delimited. Does not implicitly {@link msg.SyncRoomDataResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {msg.ISyncRoomDataResult} message SyncRoomDataResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SyncRoomDataResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SyncRoomDataResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.SyncRoomDataResult} SyncRoomDataResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SyncRoomDataResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.SyncRoomDataResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomId = reader.sint32();
                    break;
                case 2:
                    message.gameType0 = reader.sint32();
                    break;
                case 3:
                    message.gameType1 = reader.sint32();
                    break;
                case 4:
                    message.roomCreateTime = reader.sint64();
                    break;
                case 5:
                    message.roomOwnerId = reader.sint32();
                    break;
                case 6:
                    if (!(message.ruleItem && message.ruleItem.length))
                        message.ruleItem = [];
                    message.ruleItem.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                    break;
                case 7:
                    message.currRoundIndex = reader.sint32();
                    break;
                case 8:
                    message.currActUserId = reader.sint32();
                    break;
                case 9:
                    message.remainCardNum = reader.sint32();
                    break;
                case 10:
                    message.remainTime = reader.sint32();
                    break;
                case 11:
                    if (!(message.player && message.player.length))
                        message.player = [];
                    message.player.push($root.msg.Player.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SyncRoomDataResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.SyncRoomDataResult} SyncRoomDataResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SyncRoomDataResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SyncRoomDataResult message.
         * @function verify
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SyncRoomDataResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                if (!$util.isInteger(message.roomId))
                    return "roomId: integer expected";
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                if (!$util.isInteger(message.gameType0))
                    return "gameType0: integer expected";
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                if (!$util.isInteger(message.gameType1))
                    return "gameType1: integer expected";
            if (message.roomCreateTime != null && message.hasOwnProperty("roomCreateTime"))
                if (!$util.isInteger(message.roomCreateTime) && !(message.roomCreateTime && $util.isInteger(message.roomCreateTime.low) && $util.isInteger(message.roomCreateTime.high)))
                    return "roomCreateTime: integer|Long expected";
            if (message.roomOwnerId != null && message.hasOwnProperty("roomOwnerId"))
                if (!$util.isInteger(message.roomOwnerId))
                    return "roomOwnerId: integer expected";
            if (message.ruleItem != null && message.hasOwnProperty("ruleItem")) {
                if (!Array.isArray(message.ruleItem))
                    return "ruleItem: array expected";
                for (var i = 0; i < message.ruleItem.length; ++i) {
                    var error = $root.msg.KeyAndVal.verify(message.ruleItem[i]);
                    if (error)
                        return "ruleItem." + error;
                }
            }
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                if (!$util.isInteger(message.currRoundIndex))
                    return "currRoundIndex: integer expected";
            if (message.currActUserId != null && message.hasOwnProperty("currActUserId"))
                if (!$util.isInteger(message.currActUserId))
                    return "currActUserId: integer expected";
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                if (!$util.isInteger(message.remainCardNum))
                    return "remainCardNum: integer expected";
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                if (!$util.isInteger(message.remainTime))
                    return "remainTime: integer expected";
            if (message.player != null && message.hasOwnProperty("player")) {
                if (!Array.isArray(message.player))
                    return "player: array expected";
                for (var i = 0; i < message.player.length; ++i) {
                    var error = $root.msg.Player.verify(message.player[i]);
                    if (error)
                        return "player." + error;
                }
            }
            return null;
        };

        /**
         * Creates a SyncRoomDataResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.SyncRoomDataResult} SyncRoomDataResult
         */
        SyncRoomDataResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.SyncRoomDataResult)
                return object;
            var message = new $root.msg.SyncRoomDataResult();
            if (object.roomId != null)
                message.roomId = object.roomId | 0;
            if (object.gameType0 != null)
                message.gameType0 = object.gameType0 | 0;
            if (object.gameType1 != null)
                message.gameType1 = object.gameType1 | 0;
            if (object.roomCreateTime != null)
                if ($util.Long)
                    (message.roomCreateTime = $util.Long.fromValue(object.roomCreateTime)).unsigned = false;
                else if (typeof object.roomCreateTime === "string")
                    message.roomCreateTime = parseInt(object.roomCreateTime, 10);
                else if (typeof object.roomCreateTime === "number")
                    message.roomCreateTime = object.roomCreateTime;
                else if (typeof object.roomCreateTime === "object")
                    message.roomCreateTime = new $util.LongBits(object.roomCreateTime.low >>> 0, object.roomCreateTime.high >>> 0).toNumber();
            if (object.roomOwnerId != null)
                message.roomOwnerId = object.roomOwnerId | 0;
            if (object.ruleItem) {
                if (!Array.isArray(object.ruleItem))
                    throw TypeError(".msg.SyncRoomDataResult.ruleItem: array expected");
                message.ruleItem = [];
                for (var i = 0; i < object.ruleItem.length; ++i) {
                    if (typeof object.ruleItem[i] !== "object")
                        throw TypeError(".msg.SyncRoomDataResult.ruleItem: object expected");
                    message.ruleItem[i] = $root.msg.KeyAndVal.fromObject(object.ruleItem[i]);
                }
            }
            if (object.currRoundIndex != null)
                message.currRoundIndex = object.currRoundIndex | 0;
            if (object.currActUserId != null)
                message.currActUserId = object.currActUserId | 0;
            if (object.remainCardNum != null)
                message.remainCardNum = object.remainCardNum | 0;
            if (object.remainTime != null)
                message.remainTime = object.remainTime | 0;
            if (object.player) {
                if (!Array.isArray(object.player))
                    throw TypeError(".msg.SyncRoomDataResult.player: array expected");
                message.player = [];
                for (var i = 0; i < object.player.length; ++i) {
                    if (typeof object.player[i] !== "object")
                        throw TypeError(".msg.SyncRoomDataResult.player: object expected");
                    message.player[i] = $root.msg.Player.fromObject(object.player[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a SyncRoomDataResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.SyncRoomDataResult
         * @static
         * @param {msg.SyncRoomDataResult} message SyncRoomDataResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SyncRoomDataResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.ruleItem = [];
                object.player = [];
            }
            if (options.defaults) {
                object.roomId = 0;
                object.gameType0 = 0;
                object.gameType1 = 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.roomCreateTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.roomCreateTime = options.longs === String ? "0" : 0;
                object.roomOwnerId = 0;
                object.currRoundIndex = 0;
                object.currActUserId = 0;
                object.remainCardNum = 0;
                object.remainTime = 0;
            }
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                object.roomId = message.roomId;
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                object.gameType0 = message.gameType0;
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                object.gameType1 = message.gameType1;
            if (message.roomCreateTime != null && message.hasOwnProperty("roomCreateTime"))
                if (typeof message.roomCreateTime === "number")
                    object.roomCreateTime = options.longs === String ? String(message.roomCreateTime) : message.roomCreateTime;
                else
                    object.roomCreateTime = options.longs === String ? $util.Long.prototype.toString.call(message.roomCreateTime) : options.longs === Number ? new $util.LongBits(message.roomCreateTime.low >>> 0, message.roomCreateTime.high >>> 0).toNumber() : message.roomCreateTime;
            if (message.roomOwnerId != null && message.hasOwnProperty("roomOwnerId"))
                object.roomOwnerId = message.roomOwnerId;
            if (message.ruleItem && message.ruleItem.length) {
                object.ruleItem = [];
                for (var j = 0; j < message.ruleItem.length; ++j)
                    object.ruleItem[j] = $root.msg.KeyAndVal.toObject(message.ruleItem[j], options);
            }
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                object.currRoundIndex = message.currRoundIndex;
            if (message.currActUserId != null && message.hasOwnProperty("currActUserId"))
                object.currActUserId = message.currActUserId;
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                object.remainCardNum = message.remainCardNum;
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                object.remainTime = message.remainTime;
            if (message.player && message.player.length) {
                object.player = [];
                for (var j = 0; j < message.player.length; ++j)
                    object.player[j] = $root.msg.Player.toObject(message.player[j], options);
            }
            return object;
        };

        /**
         * Converts this SyncRoomDataResult to JSON.
         * @function toJSON
         * @memberof msg.SyncRoomDataResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SyncRoomDataResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return SyncRoomDataResult;
    })();

    msg.PrepareCmd = (function() {

        /**
         * Properties of a PrepareCmd.
         * @memberof msg
         * @interface IPrepareCmd
         * @property {number|null} [yes] PrepareCmd yes
         */

        /**
         * Constructs a new PrepareCmd.
         * @memberof msg
         * @classdesc Represents a PrepareCmd.
         * @implements IPrepareCmd
         * @constructor
         * @param {msg.IPrepareCmd=} [properties] Properties to set
         */
        function PrepareCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PrepareCmd yes.
         * @member {number} yes
         * @memberof msg.PrepareCmd
         * @instance
         */
        PrepareCmd.prototype.yes = 0;

        /**
         * Creates a new PrepareCmd instance using the specified properties.
         * @function create
         * @memberof msg.PrepareCmd
         * @static
         * @param {msg.IPrepareCmd=} [properties] Properties to set
         * @returns {msg.PrepareCmd} PrepareCmd instance
         */
        PrepareCmd.create = function create(properties) {
            return new PrepareCmd(properties);
        };

        /**
         * Encodes the specified PrepareCmd message. Does not implicitly {@link msg.PrepareCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.PrepareCmd
         * @static
         * @param {msg.IPrepareCmd} message PrepareCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrepareCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.yes != null && message.hasOwnProperty("yes"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.yes);
            return writer;
        };

        /**
         * Encodes the specified PrepareCmd message, length delimited. Does not implicitly {@link msg.PrepareCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.PrepareCmd
         * @static
         * @param {msg.IPrepareCmd} message PrepareCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrepareCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PrepareCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.PrepareCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.PrepareCmd} PrepareCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrepareCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.PrepareCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.yes = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PrepareCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.PrepareCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.PrepareCmd} PrepareCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrepareCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PrepareCmd message.
         * @function verify
         * @memberof msg.PrepareCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PrepareCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.yes != null && message.hasOwnProperty("yes"))
                if (!$util.isInteger(message.yes))
                    return "yes: integer expected";
            return null;
        };

        /**
         * Creates a PrepareCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.PrepareCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.PrepareCmd} PrepareCmd
         */
        PrepareCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.PrepareCmd)
                return object;
            var message = new $root.msg.PrepareCmd();
            if (object.yes != null)
                message.yes = object.yes | 0;
            return message;
        };

        /**
         * Creates a plain object from a PrepareCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.PrepareCmd
         * @static
         * @param {msg.PrepareCmd} message PrepareCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PrepareCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.yes = 0;
            if (message.yes != null && message.hasOwnProperty("yes"))
                object.yes = message.yes;
            return object;
        };

        /**
         * Converts this PrepareCmd to JSON.
         * @function toJSON
         * @memberof msg.PrepareCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PrepareCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return PrepareCmd;
    })();

    msg.PrepareResult = (function() {

        /**
         * Properties of a PrepareResult.
         * @memberof msg
         * @interface IPrepareResult
         * @property {number|null} [yes] PrepareResult yes
         * @property {boolean|null} [ok] PrepareResult ok
         */

        /**
         * Constructs a new PrepareResult.
         * @memberof msg
         * @classdesc Represents a PrepareResult.
         * @implements IPrepareResult
         * @constructor
         * @param {msg.IPrepareResult=} [properties] Properties to set
         */
        function PrepareResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PrepareResult yes.
         * @member {number} yes
         * @memberof msg.PrepareResult
         * @instance
         */
        PrepareResult.prototype.yes = 0;

        /**
         * PrepareResult ok.
         * @member {boolean} ok
         * @memberof msg.PrepareResult
         * @instance
         */
        PrepareResult.prototype.ok = false;

        /**
         * Creates a new PrepareResult instance using the specified properties.
         * @function create
         * @memberof msg.PrepareResult
         * @static
         * @param {msg.IPrepareResult=} [properties] Properties to set
         * @returns {msg.PrepareResult} PrepareResult instance
         */
        PrepareResult.create = function create(properties) {
            return new PrepareResult(properties);
        };

        /**
         * Encodes the specified PrepareResult message. Does not implicitly {@link msg.PrepareResult.verify|verify} messages.
         * @function encode
         * @memberof msg.PrepareResult
         * @static
         * @param {msg.IPrepareResult} message PrepareResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrepareResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.yes != null && message.hasOwnProperty("yes"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.yes);
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.ok);
            return writer;
        };

        /**
         * Encodes the specified PrepareResult message, length delimited. Does not implicitly {@link msg.PrepareResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.PrepareResult
         * @static
         * @param {msg.IPrepareResult} message PrepareResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrepareResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PrepareResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.PrepareResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.PrepareResult} PrepareResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrepareResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.PrepareResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.yes = reader.sint32();
                    break;
                case 2:
                    message.ok = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PrepareResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.PrepareResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.PrepareResult} PrepareResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrepareResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PrepareResult message.
         * @function verify
         * @memberof msg.PrepareResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PrepareResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.yes != null && message.hasOwnProperty("yes"))
                if (!$util.isInteger(message.yes))
                    return "yes: integer expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            return null;
        };

        /**
         * Creates a PrepareResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.PrepareResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.PrepareResult} PrepareResult
         */
        PrepareResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.PrepareResult)
                return object;
            var message = new $root.msg.PrepareResult();
            if (object.yes != null)
                message.yes = object.yes | 0;
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            return message;
        };

        /**
         * Creates a plain object from a PrepareResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.PrepareResult
         * @static
         * @param {msg.PrepareResult} message PrepareResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PrepareResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.yes = 0;
                object.ok = false;
            }
            if (message.yes != null && message.hasOwnProperty("yes"))
                object.yes = message.yes;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            return object;
        };

        /**
         * Converts this PrepareResult to JSON.
         * @function toJSON
         * @memberof msg.PrepareResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PrepareResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return PrepareResult;
    })();

    msg.PrepareBroadcast = (function() {

        /**
         * Properties of a PrepareBroadcast.
         * @memberof msg
         * @interface IPrepareBroadcast
         * @property {number|null} [userId] PrepareBroadcast userId
         * @property {number|null} [yes] PrepareBroadcast yes
         * @property {boolean|null} [allReady] PrepareBroadcast allReady
         */

        /**
         * Constructs a new PrepareBroadcast.
         * @memberof msg
         * @classdesc Represents a PrepareBroadcast.
         * @implements IPrepareBroadcast
         * @constructor
         * @param {msg.IPrepareBroadcast=} [properties] Properties to set
         */
        function PrepareBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PrepareBroadcast userId.
         * @member {number} userId
         * @memberof msg.PrepareBroadcast
         * @instance
         */
        PrepareBroadcast.prototype.userId = 0;

        /**
         * PrepareBroadcast yes.
         * @member {number} yes
         * @memberof msg.PrepareBroadcast
         * @instance
         */
        PrepareBroadcast.prototype.yes = 0;

        /**
         * PrepareBroadcast allReady.
         * @member {boolean} allReady
         * @memberof msg.PrepareBroadcast
         * @instance
         */
        PrepareBroadcast.prototype.allReady = false;

        /**
         * Creates a new PrepareBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {msg.IPrepareBroadcast=} [properties] Properties to set
         * @returns {msg.PrepareBroadcast} PrepareBroadcast instance
         */
        PrepareBroadcast.create = function create(properties) {
            return new PrepareBroadcast(properties);
        };

        /**
         * Encodes the specified PrepareBroadcast message. Does not implicitly {@link msg.PrepareBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {msg.IPrepareBroadcast} message PrepareBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrepareBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.yes != null && message.hasOwnProperty("yes"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.yes);
            if (message.allReady != null && message.hasOwnProperty("allReady"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.allReady);
            return writer;
        };

        /**
         * Encodes the specified PrepareBroadcast message, length delimited. Does not implicitly {@link msg.PrepareBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {msg.IPrepareBroadcast} message PrepareBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PrepareBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PrepareBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.PrepareBroadcast} PrepareBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrepareBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.PrepareBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.yes = reader.sint32();
                    break;
                case 3:
                    message.allReady = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PrepareBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.PrepareBroadcast} PrepareBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PrepareBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PrepareBroadcast message.
         * @function verify
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PrepareBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.yes != null && message.hasOwnProperty("yes"))
                if (!$util.isInteger(message.yes))
                    return "yes: integer expected";
            if (message.allReady != null && message.hasOwnProperty("allReady"))
                if (typeof message.allReady !== "boolean")
                    return "allReady: boolean expected";
            return null;
        };

        /**
         * Creates a PrepareBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.PrepareBroadcast} PrepareBroadcast
         */
        PrepareBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.PrepareBroadcast)
                return object;
            var message = new $root.msg.PrepareBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.yes != null)
                message.yes = object.yes | 0;
            if (object.allReady != null)
                message.allReady = Boolean(object.allReady);
            return message;
        };

        /**
         * Creates a plain object from a PrepareBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.PrepareBroadcast
         * @static
         * @param {msg.PrepareBroadcast} message PrepareBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PrepareBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.yes = 0;
                object.allReady = false;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.yes != null && message.hasOwnProperty("yes"))
                object.yes = message.yes;
            if (message.allReady != null && message.hasOwnProperty("allReady"))
                object.allReady = message.allReady;
            return object;
        };

        /**
         * Converts this PrepareBroadcast to JSON.
         * @function toJSON
         * @memberof msg.PrepareBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PrepareBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return PrepareBroadcast;
    })();

    msg.OfficialStartCmd = (function() {

        /**
         * Properties of an OfficialStartCmd.
         * @memberof msg
         * @interface IOfficialStartCmd
         */

        /**
         * Constructs a new OfficialStartCmd.
         * @memberof msg
         * @classdesc Represents an OfficialStartCmd.
         * @implements IOfficialStartCmd
         * @constructor
         * @param {msg.IOfficialStartCmd=} [properties] Properties to set
         */
        function OfficialStartCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new OfficialStartCmd instance using the specified properties.
         * @function create
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {msg.IOfficialStartCmd=} [properties] Properties to set
         * @returns {msg.OfficialStartCmd} OfficialStartCmd instance
         */
        OfficialStartCmd.create = function create(properties) {
            return new OfficialStartCmd(properties);
        };

        /**
         * Encodes the specified OfficialStartCmd message. Does not implicitly {@link msg.OfficialStartCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {msg.IOfficialStartCmd} message OfficialStartCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OfficialStartCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified OfficialStartCmd message, length delimited. Does not implicitly {@link msg.OfficialStartCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {msg.IOfficialStartCmd} message OfficialStartCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OfficialStartCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OfficialStartCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.OfficialStartCmd} OfficialStartCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OfficialStartCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.OfficialStartCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an OfficialStartCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.OfficialStartCmd} OfficialStartCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OfficialStartCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OfficialStartCmd message.
         * @function verify
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OfficialStartCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates an OfficialStartCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.OfficialStartCmd} OfficialStartCmd
         */
        OfficialStartCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.OfficialStartCmd)
                return object;
            return new $root.msg.OfficialStartCmd();
        };

        /**
         * Creates a plain object from an OfficialStartCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.OfficialStartCmd
         * @static
         * @param {msg.OfficialStartCmd} message OfficialStartCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OfficialStartCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this OfficialStartCmd to JSON.
         * @function toJSON
         * @memberof msg.OfficialStartCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OfficialStartCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return OfficialStartCmd;
    })();

    msg.OfficialStartResult = (function() {

        /**
         * Properties of an OfficialStartResult.
         * @memberof msg
         * @interface IOfficialStartResult
         * @property {boolean|null} [ok] OfficialStartResult ok
         */

        /**
         * Constructs a new OfficialStartResult.
         * @memberof msg
         * @classdesc Represents an OfficialStartResult.
         * @implements IOfficialStartResult
         * @constructor
         * @param {msg.IOfficialStartResult=} [properties] Properties to set
         */
        function OfficialStartResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OfficialStartResult ok.
         * @member {boolean} ok
         * @memberof msg.OfficialStartResult
         * @instance
         */
        OfficialStartResult.prototype.ok = false;

        /**
         * Creates a new OfficialStartResult instance using the specified properties.
         * @function create
         * @memberof msg.OfficialStartResult
         * @static
         * @param {msg.IOfficialStartResult=} [properties] Properties to set
         * @returns {msg.OfficialStartResult} OfficialStartResult instance
         */
        OfficialStartResult.create = function create(properties) {
            return new OfficialStartResult(properties);
        };

        /**
         * Encodes the specified OfficialStartResult message. Does not implicitly {@link msg.OfficialStartResult.verify|verify} messages.
         * @function encode
         * @memberof msg.OfficialStartResult
         * @static
         * @param {msg.IOfficialStartResult} message OfficialStartResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OfficialStartResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.ok);
            return writer;
        };

        /**
         * Encodes the specified OfficialStartResult message, length delimited. Does not implicitly {@link msg.OfficialStartResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.OfficialStartResult
         * @static
         * @param {msg.IOfficialStartResult} message OfficialStartResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OfficialStartResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OfficialStartResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.OfficialStartResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.OfficialStartResult} OfficialStartResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OfficialStartResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.OfficialStartResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.ok = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an OfficialStartResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.OfficialStartResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.OfficialStartResult} OfficialStartResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OfficialStartResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OfficialStartResult message.
         * @function verify
         * @memberof msg.OfficialStartResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OfficialStartResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            return null;
        };

        /**
         * Creates an OfficialStartResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.OfficialStartResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.OfficialStartResult} OfficialStartResult
         */
        OfficialStartResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.OfficialStartResult)
                return object;
            var message = new $root.msg.OfficialStartResult();
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            return message;
        };

        /**
         * Creates a plain object from an OfficialStartResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.OfficialStartResult
         * @static
         * @param {msg.OfficialStartResult} message OfficialStartResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OfficialStartResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.ok = false;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            return object;
        };

        /**
         * Converts this OfficialStartResult to JSON.
         * @function toJSON
         * @memberof msg.OfficialStartResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OfficialStartResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return OfficialStartResult;
    })();

    msg.OfficialStartBroadcast = (function() {

        /**
         * Properties of an OfficialStartBroadcast.
         * @memberof msg
         * @interface IOfficialStartBroadcast
         */

        /**
         * Constructs a new OfficialStartBroadcast.
         * @memberof msg
         * @classdesc Represents an OfficialStartBroadcast.
         * @implements IOfficialStartBroadcast
         * @constructor
         * @param {msg.IOfficialStartBroadcast=} [properties] Properties to set
         */
        function OfficialStartBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new OfficialStartBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {msg.IOfficialStartBroadcast=} [properties] Properties to set
         * @returns {msg.OfficialStartBroadcast} OfficialStartBroadcast instance
         */
        OfficialStartBroadcast.create = function create(properties) {
            return new OfficialStartBroadcast(properties);
        };

        /**
         * Encodes the specified OfficialStartBroadcast message. Does not implicitly {@link msg.OfficialStartBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {msg.IOfficialStartBroadcast} message OfficialStartBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OfficialStartBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified OfficialStartBroadcast message, length delimited. Does not implicitly {@link msg.OfficialStartBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {msg.IOfficialStartBroadcast} message OfficialStartBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OfficialStartBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OfficialStartBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.OfficialStartBroadcast} OfficialStartBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OfficialStartBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.OfficialStartBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an OfficialStartBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.OfficialStartBroadcast} OfficialStartBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OfficialStartBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OfficialStartBroadcast message.
         * @function verify
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OfficialStartBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates an OfficialStartBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.OfficialStartBroadcast} OfficialStartBroadcast
         */
        OfficialStartBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.OfficialStartBroadcast)
                return object;
            return new $root.msg.OfficialStartBroadcast();
        };

        /**
         * Creates a plain object from an OfficialStartBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.OfficialStartBroadcast
         * @static
         * @param {msg.OfficialStartBroadcast} message OfficialStartBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OfficialStartBroadcast.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this OfficialStartBroadcast to JSON.
         * @function toJSON
         * @memberof msg.OfficialStartBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OfficialStartBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return OfficialStartBroadcast;
    })();

    msg.RoundStartedBroadcast = (function() {

        /**
         * Properties of a RoundStartedBroadcast.
         * @memberof msg
         * @interface IRoundStartedBroadcast
         * @property {number|null} [currRoundIndex] RoundStartedBroadcast currRoundIndex
         * @property {number|null} [zhuangJiaUserId] RoundStartedBroadcast zhuangJiaUserId
         */

        /**
         * Constructs a new RoundStartedBroadcast.
         * @memberof msg
         * @classdesc Represents a RoundStartedBroadcast.
         * @implements IRoundStartedBroadcast
         * @constructor
         * @param {msg.IRoundStartedBroadcast=} [properties] Properties to set
         */
        function RoundStartedBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RoundStartedBroadcast currRoundIndex.
         * @member {number} currRoundIndex
         * @memberof msg.RoundStartedBroadcast
         * @instance
         */
        RoundStartedBroadcast.prototype.currRoundIndex = 0;

        /**
         * RoundStartedBroadcast zhuangJiaUserId.
         * @member {number} zhuangJiaUserId
         * @memberof msg.RoundStartedBroadcast
         * @instance
         */
        RoundStartedBroadcast.prototype.zhuangJiaUserId = 0;

        /**
         * Creates a new RoundStartedBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {msg.IRoundStartedBroadcast=} [properties] Properties to set
         * @returns {msg.RoundStartedBroadcast} RoundStartedBroadcast instance
         */
        RoundStartedBroadcast.create = function create(properties) {
            return new RoundStartedBroadcast(properties);
        };

        /**
         * Encodes the specified RoundStartedBroadcast message. Does not implicitly {@link msg.RoundStartedBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {msg.IRoundStartedBroadcast} message RoundStartedBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoundStartedBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.currRoundIndex);
            if (message.zhuangJiaUserId != null && message.hasOwnProperty("zhuangJiaUserId"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.zhuangJiaUserId);
            return writer;
        };

        /**
         * Encodes the specified RoundStartedBroadcast message, length delimited. Does not implicitly {@link msg.RoundStartedBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {msg.IRoundStartedBroadcast} message RoundStartedBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoundStartedBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RoundStartedBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.RoundStartedBroadcast} RoundStartedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoundStartedBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.RoundStartedBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.currRoundIndex = reader.sint32();
                    break;
                case 2:
                    message.zhuangJiaUserId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RoundStartedBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.RoundStartedBroadcast} RoundStartedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoundStartedBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RoundStartedBroadcast message.
         * @function verify
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RoundStartedBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                if (!$util.isInteger(message.currRoundIndex))
                    return "currRoundIndex: integer expected";
            if (message.zhuangJiaUserId != null && message.hasOwnProperty("zhuangJiaUserId"))
                if (!$util.isInteger(message.zhuangJiaUserId))
                    return "zhuangJiaUserId: integer expected";
            return null;
        };

        /**
         * Creates a RoundStartedBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.RoundStartedBroadcast} RoundStartedBroadcast
         */
        RoundStartedBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.RoundStartedBroadcast)
                return object;
            var message = new $root.msg.RoundStartedBroadcast();
            if (object.currRoundIndex != null)
                message.currRoundIndex = object.currRoundIndex | 0;
            if (object.zhuangJiaUserId != null)
                message.zhuangJiaUserId = object.zhuangJiaUserId | 0;
            return message;
        };

        /**
         * Creates a plain object from a RoundStartedBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.RoundStartedBroadcast
         * @static
         * @param {msg.RoundStartedBroadcast} message RoundStartedBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RoundStartedBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.currRoundIndex = 0;
                object.zhuangJiaUserId = 0;
            }
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                object.currRoundIndex = message.currRoundIndex;
            if (message.zhuangJiaUserId != null && message.hasOwnProperty("zhuangJiaUserId"))
                object.zhuangJiaUserId = message.zhuangJiaUserId;
            return object;
        };

        /**
         * Converts this RoundStartedBroadcast to JSON.
         * @function toJSON
         * @memberof msg.RoundStartedBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RoundStartedBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return RoundStartedBroadcast;
    })();

    msg.MahjongInHandChangedResult = (function() {

        /**
         * Properties of a MahjongInHandChangedResult.
         * @memberof msg
         * @interface IMahjongInHandChangedResult
         * @property {Array.<number>|null} [mahjongInHand] MahjongInHandChangedResult mahjongInHand
         * @property {number|null} [moPai] MahjongInHandChangedResult moPai
         */

        /**
         * Constructs a new MahjongInHandChangedResult.
         * @memberof msg
         * @classdesc Represents a MahjongInHandChangedResult.
         * @implements IMahjongInHandChangedResult
         * @constructor
         * @param {msg.IMahjongInHandChangedResult=} [properties] Properties to set
         */
        function MahjongInHandChangedResult(properties) {
            this.mahjongInHand = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongInHandChangedResult mahjongInHand.
         * @member {Array.<number>} mahjongInHand
         * @memberof msg.MahjongInHandChangedResult
         * @instance
         */
        MahjongInHandChangedResult.prototype.mahjongInHand = $util.emptyArray;

        /**
         * MahjongInHandChangedResult moPai.
         * @member {number} moPai
         * @memberof msg.MahjongInHandChangedResult
         * @instance
         */
        MahjongInHandChangedResult.prototype.moPai = 0;

        /**
         * Creates a new MahjongInHandChangedResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {msg.IMahjongInHandChangedResult=} [properties] Properties to set
         * @returns {msg.MahjongInHandChangedResult} MahjongInHandChangedResult instance
         */
        MahjongInHandChangedResult.create = function create(properties) {
            return new MahjongInHandChangedResult(properties);
        };

        /**
         * Encodes the specified MahjongInHandChangedResult message. Does not implicitly {@link msg.MahjongInHandChangedResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {msg.IMahjongInHandChangedResult} message MahjongInHandChangedResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongInHandChangedResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mahjongInHand != null && message.mahjongInHand.length) {
                writer.uint32(/* id 1, wireType 2 =*/10).fork();
                for (var i = 0; i < message.mahjongInHand.length; ++i)
                    writer.sint32(message.mahjongInHand[i]);
                writer.ldelim();
            }
            if (message.moPai != null && message.hasOwnProperty("moPai"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.moPai);
            return writer;
        };

        /**
         * Encodes the specified MahjongInHandChangedResult message, length delimited. Does not implicitly {@link msg.MahjongInHandChangedResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {msg.IMahjongInHandChangedResult} message MahjongInHandChangedResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongInHandChangedResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongInHandChangedResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongInHandChangedResult} MahjongInHandChangedResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongInHandChangedResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongInHandChangedResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.mahjongInHand && message.mahjongInHand.length))
                        message.mahjongInHand = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.mahjongInHand.push(reader.sint32());
                    } else
                        message.mahjongInHand.push(reader.sint32());
                    break;
                case 2:
                    message.moPai = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongInHandChangedResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongInHandChangedResult} MahjongInHandChangedResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongInHandChangedResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongInHandChangedResult message.
         * @function verify
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongInHandChangedResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.mahjongInHand != null && message.hasOwnProperty("mahjongInHand")) {
                if (!Array.isArray(message.mahjongInHand))
                    return "mahjongInHand: array expected";
                for (var i = 0; i < message.mahjongInHand.length; ++i)
                    if (!$util.isInteger(message.mahjongInHand[i]))
                        return "mahjongInHand: integer[] expected";
            }
            if (message.moPai != null && message.hasOwnProperty("moPai"))
                if (!$util.isInteger(message.moPai))
                    return "moPai: integer expected";
            return null;
        };

        /**
         * Creates a MahjongInHandChangedResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongInHandChangedResult} MahjongInHandChangedResult
         */
        MahjongInHandChangedResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongInHandChangedResult)
                return object;
            var message = new $root.msg.MahjongInHandChangedResult();
            if (object.mahjongInHand) {
                if (!Array.isArray(object.mahjongInHand))
                    throw TypeError(".msg.MahjongInHandChangedResult.mahjongInHand: array expected");
                message.mahjongInHand = [];
                for (var i = 0; i < object.mahjongInHand.length; ++i)
                    message.mahjongInHand[i] = object.mahjongInHand[i] | 0;
            }
            if (object.moPai != null)
                message.moPai = object.moPai | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongInHandChangedResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongInHandChangedResult
         * @static
         * @param {msg.MahjongInHandChangedResult} message MahjongInHandChangedResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongInHandChangedResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.mahjongInHand = [];
            if (options.defaults)
                object.moPai = 0;
            if (message.mahjongInHand && message.mahjongInHand.length) {
                object.mahjongInHand = [];
                for (var j = 0; j < message.mahjongInHand.length; ++j)
                    object.mahjongInHand[j] = message.mahjongInHand[j];
            }
            if (message.moPai != null && message.hasOwnProperty("moPai"))
                object.moPai = message.moPai;
            return object;
        };

        /**
         * Converts this MahjongInHandChangedResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongInHandChangedResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongInHandChangedResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongInHandChangedResult;
    })();

    msg.MahjongInHandChangedBroadcast = (function() {

        /**
         * Properties of a MahjongInHandChangedBroadcast.
         * @memberof msg
         * @interface IMahjongInHandChangedBroadcast
         * @property {number|null} [userId] MahjongInHandChangedBroadcast userId
         * @property {Array.<number>|null} [mahjongInHand] MahjongInHandChangedBroadcast mahjongInHand
         * @property {number|null} [moPai] MahjongInHandChangedBroadcast moPai
         */

        /**
         * Constructs a new MahjongInHandChangedBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongInHandChangedBroadcast.
         * @implements IMahjongInHandChangedBroadcast
         * @constructor
         * @param {msg.IMahjongInHandChangedBroadcast=} [properties] Properties to set
         */
        function MahjongInHandChangedBroadcast(properties) {
            this.mahjongInHand = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongInHandChangedBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongInHandChangedBroadcast
         * @instance
         */
        MahjongInHandChangedBroadcast.prototype.userId = 0;

        /**
         * MahjongInHandChangedBroadcast mahjongInHand.
         * @member {Array.<number>} mahjongInHand
         * @memberof msg.MahjongInHandChangedBroadcast
         * @instance
         */
        MahjongInHandChangedBroadcast.prototype.mahjongInHand = $util.emptyArray;

        /**
         * MahjongInHandChangedBroadcast moPai.
         * @member {number} moPai
         * @memberof msg.MahjongInHandChangedBroadcast
         * @instance
         */
        MahjongInHandChangedBroadcast.prototype.moPai = 0;

        /**
         * Creates a new MahjongInHandChangedBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {msg.IMahjongInHandChangedBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongInHandChangedBroadcast} MahjongInHandChangedBroadcast instance
         */
        MahjongInHandChangedBroadcast.create = function create(properties) {
            return new MahjongInHandChangedBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongInHandChangedBroadcast message. Does not implicitly {@link msg.MahjongInHandChangedBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {msg.IMahjongInHandChangedBroadcast} message MahjongInHandChangedBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongInHandChangedBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.mahjongInHand != null && message.mahjongInHand.length) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork();
                for (var i = 0; i < message.mahjongInHand.length; ++i)
                    writer.sint32(message.mahjongInHand[i]);
                writer.ldelim();
            }
            if (message.moPai != null && message.hasOwnProperty("moPai"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.moPai);
            return writer;
        };

        /**
         * Encodes the specified MahjongInHandChangedBroadcast message, length delimited. Does not implicitly {@link msg.MahjongInHandChangedBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {msg.IMahjongInHandChangedBroadcast} message MahjongInHandChangedBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongInHandChangedBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongInHandChangedBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongInHandChangedBroadcast} MahjongInHandChangedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongInHandChangedBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongInHandChangedBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    if (!(message.mahjongInHand && message.mahjongInHand.length))
                        message.mahjongInHand = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.mahjongInHand.push(reader.sint32());
                    } else
                        message.mahjongInHand.push(reader.sint32());
                    break;
                case 3:
                    message.moPai = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongInHandChangedBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongInHandChangedBroadcast} MahjongInHandChangedBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongInHandChangedBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongInHandChangedBroadcast message.
         * @function verify
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongInHandChangedBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.mahjongInHand != null && message.hasOwnProperty("mahjongInHand")) {
                if (!Array.isArray(message.mahjongInHand))
                    return "mahjongInHand: array expected";
                for (var i = 0; i < message.mahjongInHand.length; ++i)
                    if (!$util.isInteger(message.mahjongInHand[i]))
                        return "mahjongInHand: integer[] expected";
            }
            if (message.moPai != null && message.hasOwnProperty("moPai"))
                if (!$util.isInteger(message.moPai))
                    return "moPai: integer expected";
            return null;
        };

        /**
         * Creates a MahjongInHandChangedBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongInHandChangedBroadcast} MahjongInHandChangedBroadcast
         */
        MahjongInHandChangedBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongInHandChangedBroadcast)
                return object;
            var message = new $root.msg.MahjongInHandChangedBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.mahjongInHand) {
                if (!Array.isArray(object.mahjongInHand))
                    throw TypeError(".msg.MahjongInHandChangedBroadcast.mahjongInHand: array expected");
                message.mahjongInHand = [];
                for (var i = 0; i < object.mahjongInHand.length; ++i)
                    message.mahjongInHand[i] = object.mahjongInHand[i] | 0;
            }
            if (object.moPai != null)
                message.moPai = object.moPai | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongInHandChangedBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongInHandChangedBroadcast
         * @static
         * @param {msg.MahjongInHandChangedBroadcast} message MahjongInHandChangedBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongInHandChangedBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.mahjongInHand = [];
            if (options.defaults) {
                object.userId = 0;
                object.moPai = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.mahjongInHand && message.mahjongInHand.length) {
                object.mahjongInHand = [];
                for (var j = 0; j < message.mahjongInHand.length; ++j)
                    object.mahjongInHand[j] = message.mahjongInHand[j];
            }
            if (message.moPai != null && message.hasOwnProperty("moPai"))
                object.moPai = message.moPai;
            return object;
        };

        /**
         * Converts this MahjongInHandChangedBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongInHandChangedBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongInHandChangedBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongInHandChangedBroadcast;
    })();

    msg.MahjongMoPaiResult = (function() {

        /**
         * Properties of a MahjongMoPaiResult.
         * @memberof msg
         * @interface IMahjongMoPaiResult
         * @property {number|null} [t] MahjongMoPaiResult t
         */

        /**
         * Constructs a new MahjongMoPaiResult.
         * @memberof msg
         * @classdesc Represents a MahjongMoPaiResult.
         * @implements IMahjongMoPaiResult
         * @constructor
         * @param {msg.IMahjongMoPaiResult=} [properties] Properties to set
         */
        function MahjongMoPaiResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongMoPaiResult t.
         * @member {number} t
         * @memberof msg.MahjongMoPaiResult
         * @instance
         */
        MahjongMoPaiResult.prototype.t = 0;

        /**
         * Creates a new MahjongMoPaiResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {msg.IMahjongMoPaiResult=} [properties] Properties to set
         * @returns {msg.MahjongMoPaiResult} MahjongMoPaiResult instance
         */
        MahjongMoPaiResult.create = function create(properties) {
            return new MahjongMoPaiResult(properties);
        };

        /**
         * Encodes the specified MahjongMoPaiResult message. Does not implicitly {@link msg.MahjongMoPaiResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {msg.IMahjongMoPaiResult} message MahjongMoPaiResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMoPaiResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.t != null && message.hasOwnProperty("t"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.t);
            return writer;
        };

        /**
         * Encodes the specified MahjongMoPaiResult message, length delimited. Does not implicitly {@link msg.MahjongMoPaiResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {msg.IMahjongMoPaiResult} message MahjongMoPaiResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMoPaiResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongMoPaiResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongMoPaiResult} MahjongMoPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMoPaiResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongMoPaiResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.t = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongMoPaiResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongMoPaiResult} MahjongMoPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMoPaiResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongMoPaiResult message.
         * @function verify
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongMoPaiResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.t != null && message.hasOwnProperty("t"))
                if (!$util.isInteger(message.t))
                    return "t: integer expected";
            return null;
        };

        /**
         * Creates a MahjongMoPaiResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongMoPaiResult} MahjongMoPaiResult
         */
        MahjongMoPaiResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongMoPaiResult)
                return object;
            var message = new $root.msg.MahjongMoPaiResult();
            if (object.t != null)
                message.t = object.t | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongMoPaiResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongMoPaiResult
         * @static
         * @param {msg.MahjongMoPaiResult} message MahjongMoPaiResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongMoPaiResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.t = 0;
            if (message.t != null && message.hasOwnProperty("t"))
                object.t = message.t;
            return object;
        };

        /**
         * Converts this MahjongMoPaiResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongMoPaiResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongMoPaiResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongMoPaiResult;
    })();

    msg.MahjongMoPaiBroadcast = (function() {

        /**
         * Properties of a MahjongMoPaiBroadcast.
         * @memberof msg
         * @interface IMahjongMoPaiBroadcast
         * @property {number|null} [userId] MahjongMoPaiBroadcast userId
         * @property {number|null} [t] MahjongMoPaiBroadcast t
         */

        /**
         * Constructs a new MahjongMoPaiBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongMoPaiBroadcast.
         * @implements IMahjongMoPaiBroadcast
         * @constructor
         * @param {msg.IMahjongMoPaiBroadcast=} [properties] Properties to set
         */
        function MahjongMoPaiBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongMoPaiBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongMoPaiBroadcast
         * @instance
         */
        MahjongMoPaiBroadcast.prototype.userId = 0;

        /**
         * MahjongMoPaiBroadcast t.
         * @member {number} t
         * @memberof msg.MahjongMoPaiBroadcast
         * @instance
         */
        MahjongMoPaiBroadcast.prototype.t = 0;

        /**
         * Creates a new MahjongMoPaiBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {msg.IMahjongMoPaiBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongMoPaiBroadcast} MahjongMoPaiBroadcast instance
         */
        MahjongMoPaiBroadcast.create = function create(properties) {
            return new MahjongMoPaiBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongMoPaiBroadcast message. Does not implicitly {@link msg.MahjongMoPaiBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {msg.IMahjongMoPaiBroadcast} message MahjongMoPaiBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMoPaiBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.t != null && message.hasOwnProperty("t"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.t);
            return writer;
        };

        /**
         * Encodes the specified MahjongMoPaiBroadcast message, length delimited. Does not implicitly {@link msg.MahjongMoPaiBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {msg.IMahjongMoPaiBroadcast} message MahjongMoPaiBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMoPaiBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongMoPaiBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongMoPaiBroadcast} MahjongMoPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMoPaiBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongMoPaiBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.t = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongMoPaiBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongMoPaiBroadcast} MahjongMoPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMoPaiBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongMoPaiBroadcast message.
         * @function verify
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongMoPaiBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.t != null && message.hasOwnProperty("t"))
                if (!$util.isInteger(message.t))
                    return "t: integer expected";
            return null;
        };

        /**
         * Creates a MahjongMoPaiBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongMoPaiBroadcast} MahjongMoPaiBroadcast
         */
        MahjongMoPaiBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongMoPaiBroadcast)
                return object;
            var message = new $root.msg.MahjongMoPaiBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.t != null)
                message.t = object.t | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongMoPaiBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongMoPaiBroadcast
         * @static
         * @param {msg.MahjongMoPaiBroadcast} message MahjongMoPaiBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongMoPaiBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.t = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.t != null && message.hasOwnProperty("t"))
                object.t = message.t;
            return object;
        };

        /**
         * Converts this MahjongMoPaiBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongMoPaiBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongMoPaiBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongMoPaiBroadcast;
    })();

    msg.RedirectActUserIdBroadcast = (function() {

        /**
         * Properties of a RedirectActUserIdBroadcast.
         * @memberof msg
         * @interface IRedirectActUserIdBroadcast
         * @property {number|null} [userId] RedirectActUserIdBroadcast userId
         * @property {number|null} [seatIndex] RedirectActUserIdBroadcast seatIndex
         * @property {number|null} [currRoundIndex] RedirectActUserIdBroadcast currRoundIndex
         * @property {number|null} [remainCardNum] RedirectActUserIdBroadcast remainCardNum
         * @property {number|null} [remainTime] RedirectActUserIdBroadcast remainTime
         */

        /**
         * Constructs a new RedirectActUserIdBroadcast.
         * @memberof msg
         * @classdesc Represents a RedirectActUserIdBroadcast.
         * @implements IRedirectActUserIdBroadcast
         * @constructor
         * @param {msg.IRedirectActUserIdBroadcast=} [properties] Properties to set
         */
        function RedirectActUserIdBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RedirectActUserIdBroadcast userId.
         * @member {number} userId
         * @memberof msg.RedirectActUserIdBroadcast
         * @instance
         */
        RedirectActUserIdBroadcast.prototype.userId = 0;

        /**
         * RedirectActUserIdBroadcast seatIndex.
         * @member {number} seatIndex
         * @memberof msg.RedirectActUserIdBroadcast
         * @instance
         */
        RedirectActUserIdBroadcast.prototype.seatIndex = 0;

        /**
         * RedirectActUserIdBroadcast currRoundIndex.
         * @member {number} currRoundIndex
         * @memberof msg.RedirectActUserIdBroadcast
         * @instance
         */
        RedirectActUserIdBroadcast.prototype.currRoundIndex = 0;

        /**
         * RedirectActUserIdBroadcast remainCardNum.
         * @member {number} remainCardNum
         * @memberof msg.RedirectActUserIdBroadcast
         * @instance
         */
        RedirectActUserIdBroadcast.prototype.remainCardNum = 0;

        /**
         * RedirectActUserIdBroadcast remainTime.
         * @member {number} remainTime
         * @memberof msg.RedirectActUserIdBroadcast
         * @instance
         */
        RedirectActUserIdBroadcast.prototype.remainTime = 0;

        /**
         * Creates a new RedirectActUserIdBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {msg.IRedirectActUserIdBroadcast=} [properties] Properties to set
         * @returns {msg.RedirectActUserIdBroadcast} RedirectActUserIdBroadcast instance
         */
        RedirectActUserIdBroadcast.create = function create(properties) {
            return new RedirectActUserIdBroadcast(properties);
        };

        /**
         * Encodes the specified RedirectActUserIdBroadcast message. Does not implicitly {@link msg.RedirectActUserIdBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {msg.IRedirectActUserIdBroadcast} message RedirectActUserIdBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RedirectActUserIdBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.seatIndex);
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.currRoundIndex);
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.remainCardNum);
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.remainTime);
            return writer;
        };

        /**
         * Encodes the specified RedirectActUserIdBroadcast message, length delimited. Does not implicitly {@link msg.RedirectActUserIdBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {msg.IRedirectActUserIdBroadcast} message RedirectActUserIdBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RedirectActUserIdBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RedirectActUserIdBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.RedirectActUserIdBroadcast} RedirectActUserIdBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RedirectActUserIdBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.RedirectActUserIdBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.seatIndex = reader.sint32();
                    break;
                case 3:
                    message.currRoundIndex = reader.sint32();
                    break;
                case 4:
                    message.remainCardNum = reader.sint32();
                    break;
                case 5:
                    message.remainTime = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RedirectActUserIdBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.RedirectActUserIdBroadcast} RedirectActUserIdBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RedirectActUserIdBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RedirectActUserIdBroadcast message.
         * @function verify
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RedirectActUserIdBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                if (!$util.isInteger(message.seatIndex))
                    return "seatIndex: integer expected";
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                if (!$util.isInteger(message.currRoundIndex))
                    return "currRoundIndex: integer expected";
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                if (!$util.isInteger(message.remainCardNum))
                    return "remainCardNum: integer expected";
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                if (!$util.isInteger(message.remainTime))
                    return "remainTime: integer expected";
            return null;
        };

        /**
         * Creates a RedirectActUserIdBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.RedirectActUserIdBroadcast} RedirectActUserIdBroadcast
         */
        RedirectActUserIdBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.RedirectActUserIdBroadcast)
                return object;
            var message = new $root.msg.RedirectActUserIdBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.seatIndex != null)
                message.seatIndex = object.seatIndex | 0;
            if (object.currRoundIndex != null)
                message.currRoundIndex = object.currRoundIndex | 0;
            if (object.remainCardNum != null)
                message.remainCardNum = object.remainCardNum | 0;
            if (object.remainTime != null)
                message.remainTime = object.remainTime | 0;
            return message;
        };

        /**
         * Creates a plain object from a RedirectActUserIdBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.RedirectActUserIdBroadcast
         * @static
         * @param {msg.RedirectActUserIdBroadcast} message RedirectActUserIdBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RedirectActUserIdBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.seatIndex = 0;
                object.currRoundIndex = 0;
                object.remainCardNum = 0;
                object.remainTime = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                object.seatIndex = message.seatIndex;
            if (message.currRoundIndex != null && message.hasOwnProperty("currRoundIndex"))
                object.currRoundIndex = message.currRoundIndex;
            if (message.remainCardNum != null && message.hasOwnProperty("remainCardNum"))
                object.remainCardNum = message.remainCardNum;
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                object.remainTime = message.remainTime;
            return object;
        };

        /**
         * Converts this RedirectActUserIdBroadcast to JSON.
         * @function toJSON
         * @memberof msg.RedirectActUserIdBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RedirectActUserIdBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return RedirectActUserIdBroadcast;
    })();

    msg.OpRemainTimeBroadcast = (function() {

        /**
         * Properties of an OpRemainTimeBroadcast.
         * @memberof msg
         * @interface IOpRemainTimeBroadcast
         * @property {number|null} [ms] OpRemainTimeBroadcast ms
         */

        /**
         * Constructs a new OpRemainTimeBroadcast.
         * @memberof msg
         * @classdesc Represents an OpRemainTimeBroadcast.
         * @implements IOpRemainTimeBroadcast
         * @constructor
         * @param {msg.IOpRemainTimeBroadcast=} [properties] Properties to set
         */
        function OpRemainTimeBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OpRemainTimeBroadcast ms.
         * @member {number} ms
         * @memberof msg.OpRemainTimeBroadcast
         * @instance
         */
        OpRemainTimeBroadcast.prototype.ms = 0;

        /**
         * Creates a new OpRemainTimeBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {msg.IOpRemainTimeBroadcast=} [properties] Properties to set
         * @returns {msg.OpRemainTimeBroadcast} OpRemainTimeBroadcast instance
         */
        OpRemainTimeBroadcast.create = function create(properties) {
            return new OpRemainTimeBroadcast(properties);
        };

        /**
         * Encodes the specified OpRemainTimeBroadcast message. Does not implicitly {@link msg.OpRemainTimeBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {msg.IOpRemainTimeBroadcast} message OpRemainTimeBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OpRemainTimeBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.ms != null && message.hasOwnProperty("ms"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.ms);
            return writer;
        };

        /**
         * Encodes the specified OpRemainTimeBroadcast message, length delimited. Does not implicitly {@link msg.OpRemainTimeBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {msg.IOpRemainTimeBroadcast} message OpRemainTimeBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        OpRemainTimeBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an OpRemainTimeBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.OpRemainTimeBroadcast} OpRemainTimeBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OpRemainTimeBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.OpRemainTimeBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.ms = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an OpRemainTimeBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.OpRemainTimeBroadcast} OpRemainTimeBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        OpRemainTimeBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an OpRemainTimeBroadcast message.
         * @function verify
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        OpRemainTimeBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.ms != null && message.hasOwnProperty("ms"))
                if (!$util.isInteger(message.ms))
                    return "ms: integer expected";
            return null;
        };

        /**
         * Creates an OpRemainTimeBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.OpRemainTimeBroadcast} OpRemainTimeBroadcast
         */
        OpRemainTimeBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.OpRemainTimeBroadcast)
                return object;
            var message = new $root.msg.OpRemainTimeBroadcast();
            if (object.ms != null)
                message.ms = object.ms | 0;
            return message;
        };

        /**
         * Creates a plain object from an OpRemainTimeBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.OpRemainTimeBroadcast
         * @static
         * @param {msg.OpRemainTimeBroadcast} message OpRemainTimeBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        OpRemainTimeBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.ms = 0;
            if (message.ms != null && message.hasOwnProperty("ms"))
                object.ms = message.ms;
            return object;
        };

        /**
         * Converts this OpRemainTimeBroadcast to JSON.
         * @function toJSON
         * @memberof msg.OpRemainTimeBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        OpRemainTimeBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return OpRemainTimeBroadcast;
    })();

    msg.MahjongChuPaiCmd = (function() {

        /**
         * Properties of a MahjongChuPaiCmd.
         * @memberof msg
         * @interface IMahjongChuPaiCmd
         * @property {number|null} [t] MahjongChuPaiCmd t
         */

        /**
         * Constructs a new MahjongChuPaiCmd.
         * @memberof msg
         * @classdesc Represents a MahjongChuPaiCmd.
         * @implements IMahjongChuPaiCmd
         * @constructor
         * @param {msg.IMahjongChuPaiCmd=} [properties] Properties to set
         */
        function MahjongChuPaiCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongChuPaiCmd t.
         * @member {number} t
         * @memberof msg.MahjongChuPaiCmd
         * @instance
         */
        MahjongChuPaiCmd.prototype.t = 0;

        /**
         * Creates a new MahjongChuPaiCmd instance using the specified properties.
         * @function create
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {msg.IMahjongChuPaiCmd=} [properties] Properties to set
         * @returns {msg.MahjongChuPaiCmd} MahjongChuPaiCmd instance
         */
        MahjongChuPaiCmd.create = function create(properties) {
            return new MahjongChuPaiCmd(properties);
        };

        /**
         * Encodes the specified MahjongChuPaiCmd message. Does not implicitly {@link msg.MahjongChuPaiCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {msg.IMahjongChuPaiCmd} message MahjongChuPaiCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChuPaiCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.t != null && message.hasOwnProperty("t"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.t);
            return writer;
        };

        /**
         * Encodes the specified MahjongChuPaiCmd message, length delimited. Does not implicitly {@link msg.MahjongChuPaiCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {msg.IMahjongChuPaiCmd} message MahjongChuPaiCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChuPaiCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongChuPaiCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongChuPaiCmd} MahjongChuPaiCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChuPaiCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongChuPaiCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.t = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongChuPaiCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongChuPaiCmd} MahjongChuPaiCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChuPaiCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongChuPaiCmd message.
         * @function verify
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongChuPaiCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.t != null && message.hasOwnProperty("t"))
                if (!$util.isInteger(message.t))
                    return "t: integer expected";
            return null;
        };

        /**
         * Creates a MahjongChuPaiCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongChuPaiCmd} MahjongChuPaiCmd
         */
        MahjongChuPaiCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongChuPaiCmd)
                return object;
            var message = new $root.msg.MahjongChuPaiCmd();
            if (object.t != null)
                message.t = object.t | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongChuPaiCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongChuPaiCmd
         * @static
         * @param {msg.MahjongChuPaiCmd} message MahjongChuPaiCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongChuPaiCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.t = 0;
            if (message.t != null && message.hasOwnProperty("t"))
                object.t = message.t;
            return object;
        };

        /**
         * Converts this MahjongChuPaiCmd to JSON.
         * @function toJSON
         * @memberof msg.MahjongChuPaiCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongChuPaiCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongChuPaiCmd;
    })();

    msg.MahjongChuPaiResult = (function() {

        /**
         * Properties of a MahjongChuPaiResult.
         * @memberof msg
         * @interface IMahjongChuPaiResult
         * @property {number|null} [t] MahjongChuPaiResult t
         */

        /**
         * Constructs a new MahjongChuPaiResult.
         * @memberof msg
         * @classdesc Represents a MahjongChuPaiResult.
         * @implements IMahjongChuPaiResult
         * @constructor
         * @param {msg.IMahjongChuPaiResult=} [properties] Properties to set
         */
        function MahjongChuPaiResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongChuPaiResult t.
         * @member {number} t
         * @memberof msg.MahjongChuPaiResult
         * @instance
         */
        MahjongChuPaiResult.prototype.t = 0;

        /**
         * Creates a new MahjongChuPaiResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {msg.IMahjongChuPaiResult=} [properties] Properties to set
         * @returns {msg.MahjongChuPaiResult} MahjongChuPaiResult instance
         */
        MahjongChuPaiResult.create = function create(properties) {
            return new MahjongChuPaiResult(properties);
        };

        /**
         * Encodes the specified MahjongChuPaiResult message. Does not implicitly {@link msg.MahjongChuPaiResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {msg.IMahjongChuPaiResult} message MahjongChuPaiResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChuPaiResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.t != null && message.hasOwnProperty("t"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.t);
            return writer;
        };

        /**
         * Encodes the specified MahjongChuPaiResult message, length delimited. Does not implicitly {@link msg.MahjongChuPaiResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {msg.IMahjongChuPaiResult} message MahjongChuPaiResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChuPaiResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongChuPaiResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongChuPaiResult} MahjongChuPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChuPaiResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongChuPaiResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.t = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongChuPaiResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongChuPaiResult} MahjongChuPaiResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChuPaiResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongChuPaiResult message.
         * @function verify
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongChuPaiResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.t != null && message.hasOwnProperty("t"))
                if (!$util.isInteger(message.t))
                    return "t: integer expected";
            return null;
        };

        /**
         * Creates a MahjongChuPaiResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongChuPaiResult} MahjongChuPaiResult
         */
        MahjongChuPaiResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongChuPaiResult)
                return object;
            var message = new $root.msg.MahjongChuPaiResult();
            if (object.t != null)
                message.t = object.t | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongChuPaiResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongChuPaiResult
         * @static
         * @param {msg.MahjongChuPaiResult} message MahjongChuPaiResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongChuPaiResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.t = 0;
            if (message.t != null && message.hasOwnProperty("t"))
                object.t = message.t;
            return object;
        };

        /**
         * Converts this MahjongChuPaiResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongChuPaiResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongChuPaiResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongChuPaiResult;
    })();

    msg.MahjongChuPaiBroadcast = (function() {

        /**
         * Properties of a MahjongChuPaiBroadcast.
         * @memberof msg
         * @interface IMahjongChuPaiBroadcast
         * @property {number|null} [userId] MahjongChuPaiBroadcast userId
         * @property {number|null} [t] MahjongChuPaiBroadcast t
         */

        /**
         * Constructs a new MahjongChuPaiBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongChuPaiBroadcast.
         * @implements IMahjongChuPaiBroadcast
         * @constructor
         * @param {msg.IMahjongChuPaiBroadcast=} [properties] Properties to set
         */
        function MahjongChuPaiBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongChuPaiBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongChuPaiBroadcast
         * @instance
         */
        MahjongChuPaiBroadcast.prototype.userId = 0;

        /**
         * MahjongChuPaiBroadcast t.
         * @member {number} t
         * @memberof msg.MahjongChuPaiBroadcast
         * @instance
         */
        MahjongChuPaiBroadcast.prototype.t = 0;

        /**
         * Creates a new MahjongChuPaiBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {msg.IMahjongChuPaiBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongChuPaiBroadcast} MahjongChuPaiBroadcast instance
         */
        MahjongChuPaiBroadcast.create = function create(properties) {
            return new MahjongChuPaiBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongChuPaiBroadcast message. Does not implicitly {@link msg.MahjongChuPaiBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {msg.IMahjongChuPaiBroadcast} message MahjongChuPaiBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChuPaiBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.t != null && message.hasOwnProperty("t"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.t);
            return writer;
        };

        /**
         * Encodes the specified MahjongChuPaiBroadcast message, length delimited. Does not implicitly {@link msg.MahjongChuPaiBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {msg.IMahjongChuPaiBroadcast} message MahjongChuPaiBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChuPaiBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongChuPaiBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongChuPaiBroadcast} MahjongChuPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChuPaiBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongChuPaiBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.t = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongChuPaiBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongChuPaiBroadcast} MahjongChuPaiBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChuPaiBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongChuPaiBroadcast message.
         * @function verify
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongChuPaiBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.t != null && message.hasOwnProperty("t"))
                if (!$util.isInteger(message.t))
                    return "t: integer expected";
            return null;
        };

        /**
         * Creates a MahjongChuPaiBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongChuPaiBroadcast} MahjongChuPaiBroadcast
         */
        MahjongChuPaiBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongChuPaiBroadcast)
                return object;
            var message = new $root.msg.MahjongChuPaiBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.t != null)
                message.t = object.t | 0;
            return message;
        };

        /**
         * Creates a plain object from a MahjongChuPaiBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongChuPaiBroadcast
         * @static
         * @param {msg.MahjongChuPaiBroadcast} message MahjongChuPaiBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongChuPaiBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.t = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.t != null && message.hasOwnProperty("t"))
                object.t = message.t;
            return object;
        };

        /**
         * Converts this MahjongChuPaiBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongChuPaiBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongChuPaiBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongChuPaiBroadcast;
    })();

    msg.MahjongChiPengGangHuOpHintResult = (function() {

        /**
         * Properties of a MahjongChiPengGangHuOpHintResult.
         * @memberof msg
         * @interface IMahjongChiPengGangHuOpHintResult
         * @property {boolean|null} [opHintChi] MahjongChiPengGangHuOpHintResult opHintChi
         * @property {boolean|null} [opHintPeng] MahjongChiPengGangHuOpHintResult opHintPeng
         * @property {boolean|null} [opHintGang] MahjongChiPengGangHuOpHintResult opHintGang
         * @property {boolean|null} [opHintHu] MahjongChiPengGangHuOpHintResult opHintHu
         * @property {boolean|null} [opHintLiangFeng] MahjongChiPengGangHuOpHintResult opHintLiangFeng
         * @property {boolean|null} [opHintBuFeng] MahjongChiPengGangHuOpHintResult opHintBuFeng
         */

        /**
         * Constructs a new MahjongChiPengGangHuOpHintResult.
         * @memberof msg
         * @classdesc Represents a MahjongChiPengGangHuOpHintResult.
         * @implements IMahjongChiPengGangHuOpHintResult
         * @constructor
         * @param {msg.IMahjongChiPengGangHuOpHintResult=} [properties] Properties to set
         */
        function MahjongChiPengGangHuOpHintResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongChiPengGangHuOpHintResult opHintChi.
         * @member {boolean} opHintChi
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @instance
         */
        MahjongChiPengGangHuOpHintResult.prototype.opHintChi = false;

        /**
         * MahjongChiPengGangHuOpHintResult opHintPeng.
         * @member {boolean} opHintPeng
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @instance
         */
        MahjongChiPengGangHuOpHintResult.prototype.opHintPeng = false;

        /**
         * MahjongChiPengGangHuOpHintResult opHintGang.
         * @member {boolean} opHintGang
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @instance
         */
        MahjongChiPengGangHuOpHintResult.prototype.opHintGang = false;

        /**
         * MahjongChiPengGangHuOpHintResult opHintHu.
         * @member {boolean} opHintHu
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @instance
         */
        MahjongChiPengGangHuOpHintResult.prototype.opHintHu = false;

        /**
         * MahjongChiPengGangHuOpHintResult opHintLiangFeng.
         * @member {boolean} opHintLiangFeng
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @instance
         */
        MahjongChiPengGangHuOpHintResult.prototype.opHintLiangFeng = false;

        /**
         * MahjongChiPengGangHuOpHintResult opHintBuFeng.
         * @member {boolean} opHintBuFeng
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @instance
         */
        MahjongChiPengGangHuOpHintResult.prototype.opHintBuFeng = false;

        /**
         * Creates a new MahjongChiPengGangHuOpHintResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {msg.IMahjongChiPengGangHuOpHintResult=} [properties] Properties to set
         * @returns {msg.MahjongChiPengGangHuOpHintResult} MahjongChiPengGangHuOpHintResult instance
         */
        MahjongChiPengGangHuOpHintResult.create = function create(properties) {
            return new MahjongChiPengGangHuOpHintResult(properties);
        };

        /**
         * Encodes the specified MahjongChiPengGangHuOpHintResult message. Does not implicitly {@link msg.MahjongChiPengGangHuOpHintResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {msg.IMahjongChiPengGangHuOpHintResult} message MahjongChiPengGangHuOpHintResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChiPengGangHuOpHintResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.opHintChi != null && message.hasOwnProperty("opHintChi"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.opHintChi);
            if (message.opHintPeng != null && message.hasOwnProperty("opHintPeng"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.opHintPeng);
            if (message.opHintGang != null && message.hasOwnProperty("opHintGang"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.opHintGang);
            if (message.opHintHu != null && message.hasOwnProperty("opHintHu"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.opHintHu);
            if (message.opHintLiangFeng != null && message.hasOwnProperty("opHintLiangFeng"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.opHintLiangFeng);
            if (message.opHintBuFeng != null && message.hasOwnProperty("opHintBuFeng"))
                writer.uint32(/* id 7, wireType 0 =*/56).bool(message.opHintBuFeng);
            return writer;
        };

        /**
         * Encodes the specified MahjongChiPengGangHuOpHintResult message, length delimited. Does not implicitly {@link msg.MahjongChiPengGangHuOpHintResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {msg.IMahjongChiPengGangHuOpHintResult} message MahjongChiPengGangHuOpHintResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongChiPengGangHuOpHintResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongChiPengGangHuOpHintResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongChiPengGangHuOpHintResult} MahjongChiPengGangHuOpHintResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChiPengGangHuOpHintResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongChiPengGangHuOpHintResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.opHintChi = reader.bool();
                    break;
                case 3:
                    message.opHintPeng = reader.bool();
                    break;
                case 4:
                    message.opHintGang = reader.bool();
                    break;
                case 5:
                    message.opHintHu = reader.bool();
                    break;
                case 6:
                    message.opHintLiangFeng = reader.bool();
                    break;
                case 7:
                    message.opHintBuFeng = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongChiPengGangHuOpHintResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongChiPengGangHuOpHintResult} MahjongChiPengGangHuOpHintResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongChiPengGangHuOpHintResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongChiPengGangHuOpHintResult message.
         * @function verify
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongChiPengGangHuOpHintResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.opHintChi != null && message.hasOwnProperty("opHintChi"))
                if (typeof message.opHintChi !== "boolean")
                    return "opHintChi: boolean expected";
            if (message.opHintPeng != null && message.hasOwnProperty("opHintPeng"))
                if (typeof message.opHintPeng !== "boolean")
                    return "opHintPeng: boolean expected";
            if (message.opHintGang != null && message.hasOwnProperty("opHintGang"))
                if (typeof message.opHintGang !== "boolean")
                    return "opHintGang: boolean expected";
            if (message.opHintHu != null && message.hasOwnProperty("opHintHu"))
                if (typeof message.opHintHu !== "boolean")
                    return "opHintHu: boolean expected";
            if (message.opHintLiangFeng != null && message.hasOwnProperty("opHintLiangFeng"))
                if (typeof message.opHintLiangFeng !== "boolean")
                    return "opHintLiangFeng: boolean expected";
            if (message.opHintBuFeng != null && message.hasOwnProperty("opHintBuFeng"))
                if (typeof message.opHintBuFeng !== "boolean")
                    return "opHintBuFeng: boolean expected";
            return null;
        };

        /**
         * Creates a MahjongChiPengGangHuOpHintResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongChiPengGangHuOpHintResult} MahjongChiPengGangHuOpHintResult
         */
        MahjongChiPengGangHuOpHintResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongChiPengGangHuOpHintResult)
                return object;
            var message = new $root.msg.MahjongChiPengGangHuOpHintResult();
            if (object.opHintChi != null)
                message.opHintChi = Boolean(object.opHintChi);
            if (object.opHintPeng != null)
                message.opHintPeng = Boolean(object.opHintPeng);
            if (object.opHintGang != null)
                message.opHintGang = Boolean(object.opHintGang);
            if (object.opHintHu != null)
                message.opHintHu = Boolean(object.opHintHu);
            if (object.opHintLiangFeng != null)
                message.opHintLiangFeng = Boolean(object.opHintLiangFeng);
            if (object.opHintBuFeng != null)
                message.opHintBuFeng = Boolean(object.opHintBuFeng);
            return message;
        };

        /**
         * Creates a plain object from a MahjongChiPengGangHuOpHintResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @static
         * @param {msg.MahjongChiPengGangHuOpHintResult} message MahjongChiPengGangHuOpHintResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongChiPengGangHuOpHintResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.opHintChi = false;
                object.opHintPeng = false;
                object.opHintGang = false;
                object.opHintHu = false;
                object.opHintLiangFeng = false;
                object.opHintBuFeng = false;
            }
            if (message.opHintChi != null && message.hasOwnProperty("opHintChi"))
                object.opHintChi = message.opHintChi;
            if (message.opHintPeng != null && message.hasOwnProperty("opHintPeng"))
                object.opHintPeng = message.opHintPeng;
            if (message.opHintGang != null && message.hasOwnProperty("opHintGang"))
                object.opHintGang = message.opHintGang;
            if (message.opHintHu != null && message.hasOwnProperty("opHintHu"))
                object.opHintHu = message.opHintHu;
            if (message.opHintLiangFeng != null && message.hasOwnProperty("opHintLiangFeng"))
                object.opHintLiangFeng = message.opHintLiangFeng;
            if (message.opHintBuFeng != null && message.hasOwnProperty("opHintBuFeng"))
                object.opHintBuFeng = message.opHintBuFeng;
            return object;
        };

        /**
         * Converts this MahjongChiPengGangHuOpHintResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongChiPengGangHuOpHintResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongChiPengGangHuOpHintResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongChiPengGangHuOpHintResult;
    })();

    msg.MahjongPengCmd = (function() {

        /**
         * Properties of a MahjongPengCmd.
         * @memberof msg
         * @interface IMahjongPengCmd
         */

        /**
         * Constructs a new MahjongPengCmd.
         * @memberof msg
         * @classdesc Represents a MahjongPengCmd.
         * @implements IMahjongPengCmd
         * @constructor
         * @param {msg.IMahjongPengCmd=} [properties] Properties to set
         */
        function MahjongPengCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new MahjongPengCmd instance using the specified properties.
         * @function create
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {msg.IMahjongPengCmd=} [properties] Properties to set
         * @returns {msg.MahjongPengCmd} MahjongPengCmd instance
         */
        MahjongPengCmd.create = function create(properties) {
            return new MahjongPengCmd(properties);
        };

        /**
         * Encodes the specified MahjongPengCmd message. Does not implicitly {@link msg.MahjongPengCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {msg.IMahjongPengCmd} message MahjongPengCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongPengCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified MahjongPengCmd message, length delimited. Does not implicitly {@link msg.MahjongPengCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {msg.IMahjongPengCmd} message MahjongPengCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongPengCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongPengCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongPengCmd} MahjongPengCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongPengCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongPengCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongPengCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongPengCmd} MahjongPengCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongPengCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongPengCmd message.
         * @function verify
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongPengCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a MahjongPengCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongPengCmd} MahjongPengCmd
         */
        MahjongPengCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongPengCmd)
                return object;
            return new $root.msg.MahjongPengCmd();
        };

        /**
         * Creates a plain object from a MahjongPengCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongPengCmd
         * @static
         * @param {msg.MahjongPengCmd} message MahjongPengCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongPengCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this MahjongPengCmd to JSON.
         * @function toJSON
         * @memberof msg.MahjongPengCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongPengCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongPengCmd;
    })();

    msg.MahjongPengResult = (function() {

        /**
         * Properties of a MahjongPengResult.
         * @memberof msg
         * @interface IMahjongPengResult
         * @property {msg.IMahjongChiPengGang|null} [mahjongPeng] MahjongPengResult mahjongPeng
         */

        /**
         * Constructs a new MahjongPengResult.
         * @memberof msg
         * @classdesc Represents a MahjongPengResult.
         * @implements IMahjongPengResult
         * @constructor
         * @param {msg.IMahjongPengResult=} [properties] Properties to set
         */
        function MahjongPengResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongPengResult mahjongPeng.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongPeng
         * @memberof msg.MahjongPengResult
         * @instance
         */
        MahjongPengResult.prototype.mahjongPeng = null;

        /**
         * Creates a new MahjongPengResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongPengResult
         * @static
         * @param {msg.IMahjongPengResult=} [properties] Properties to set
         * @returns {msg.MahjongPengResult} MahjongPengResult instance
         */
        MahjongPengResult.create = function create(properties) {
            return new MahjongPengResult(properties);
        };

        /**
         * Encodes the specified MahjongPengResult message. Does not implicitly {@link msg.MahjongPengResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongPengResult
         * @static
         * @param {msg.IMahjongPengResult} message MahjongPengResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongPengResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mahjongPeng != null && message.hasOwnProperty("mahjongPeng"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongPeng, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongPengResult message, length delimited. Does not implicitly {@link msg.MahjongPengResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongPengResult
         * @static
         * @param {msg.IMahjongPengResult} message MahjongPengResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongPengResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongPengResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongPengResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongPengResult} MahjongPengResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongPengResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongPengResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.mahjongPeng = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongPengResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongPengResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongPengResult} MahjongPengResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongPengResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongPengResult message.
         * @function verify
         * @memberof msg.MahjongPengResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongPengResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.mahjongPeng != null && message.hasOwnProperty("mahjongPeng")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongPeng);
                if (error)
                    return "mahjongPeng." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongPengResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongPengResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongPengResult} MahjongPengResult
         */
        MahjongPengResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongPengResult)
                return object;
            var message = new $root.msg.MahjongPengResult();
            if (object.mahjongPeng != null) {
                if (typeof object.mahjongPeng !== "object")
                    throw TypeError(".msg.MahjongPengResult.mahjongPeng: object expected");
                message.mahjongPeng = $root.msg.MahjongChiPengGang.fromObject(object.mahjongPeng);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongPengResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongPengResult
         * @static
         * @param {msg.MahjongPengResult} message MahjongPengResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongPengResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.mahjongPeng = null;
            if (message.mahjongPeng != null && message.hasOwnProperty("mahjongPeng"))
                object.mahjongPeng = $root.msg.MahjongChiPengGang.toObject(message.mahjongPeng, options);
            return object;
        };

        /**
         * Converts this MahjongPengResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongPengResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongPengResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongPengResult;
    })();

    msg.MahjongPengBroadcast = (function() {

        /**
         * Properties of a MahjongPengBroadcast.
         * @memberof msg
         * @interface IMahjongPengBroadcast
         * @property {number|null} [userId] MahjongPengBroadcast userId
         * @property {msg.IMahjongChiPengGang|null} [mahjongPeng] MahjongPengBroadcast mahjongPeng
         */

        /**
         * Constructs a new MahjongPengBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongPengBroadcast.
         * @implements IMahjongPengBroadcast
         * @constructor
         * @param {msg.IMahjongPengBroadcast=} [properties] Properties to set
         */
        function MahjongPengBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongPengBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongPengBroadcast
         * @instance
         */
        MahjongPengBroadcast.prototype.userId = 0;

        /**
         * MahjongPengBroadcast mahjongPeng.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongPeng
         * @memberof msg.MahjongPengBroadcast
         * @instance
         */
        MahjongPengBroadcast.prototype.mahjongPeng = null;

        /**
         * Creates a new MahjongPengBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {msg.IMahjongPengBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongPengBroadcast} MahjongPengBroadcast instance
         */
        MahjongPengBroadcast.create = function create(properties) {
            return new MahjongPengBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongPengBroadcast message. Does not implicitly {@link msg.MahjongPengBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {msg.IMahjongPengBroadcast} message MahjongPengBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongPengBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.mahjongPeng != null && message.hasOwnProperty("mahjongPeng"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongPeng, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongPengBroadcast message, length delimited. Does not implicitly {@link msg.MahjongPengBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {msg.IMahjongPengBroadcast} message MahjongPengBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongPengBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongPengBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongPengBroadcast} MahjongPengBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongPengBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongPengBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.mahjongPeng = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongPengBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongPengBroadcast} MahjongPengBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongPengBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongPengBroadcast message.
         * @function verify
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongPengBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.mahjongPeng != null && message.hasOwnProperty("mahjongPeng")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongPeng);
                if (error)
                    return "mahjongPeng." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongPengBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongPengBroadcast} MahjongPengBroadcast
         */
        MahjongPengBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongPengBroadcast)
                return object;
            var message = new $root.msg.MahjongPengBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.mahjongPeng != null) {
                if (typeof object.mahjongPeng !== "object")
                    throw TypeError(".msg.MahjongPengBroadcast.mahjongPeng: object expected");
                message.mahjongPeng = $root.msg.MahjongChiPengGang.fromObject(object.mahjongPeng);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongPengBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongPengBroadcast
         * @static
         * @param {msg.MahjongPengBroadcast} message MahjongPengBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongPengBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.mahjongPeng = null;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.mahjongPeng != null && message.hasOwnProperty("mahjongPeng"))
                object.mahjongPeng = $root.msg.MahjongChiPengGang.toObject(message.mahjongPeng, options);
            return object;
        };

        /**
         * Converts this MahjongPengBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongPengBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongPengBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongPengBroadcast;
    })();

    msg.MahjongGangCmd = (function() {

        /**
         * Properties of a MahjongGangCmd.
         * @memberof msg
         * @interface IMahjongGangCmd
         */

        /**
         * Constructs a new MahjongGangCmd.
         * @memberof msg
         * @classdesc Represents a MahjongGangCmd.
         * @implements IMahjongGangCmd
         * @constructor
         * @param {msg.IMahjongGangCmd=} [properties] Properties to set
         */
        function MahjongGangCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new MahjongGangCmd instance using the specified properties.
         * @function create
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {msg.IMahjongGangCmd=} [properties] Properties to set
         * @returns {msg.MahjongGangCmd} MahjongGangCmd instance
         */
        MahjongGangCmd.create = function create(properties) {
            return new MahjongGangCmd(properties);
        };

        /**
         * Encodes the specified MahjongGangCmd message. Does not implicitly {@link msg.MahjongGangCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {msg.IMahjongGangCmd} message MahjongGangCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongGangCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified MahjongGangCmd message, length delimited. Does not implicitly {@link msg.MahjongGangCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {msg.IMahjongGangCmd} message MahjongGangCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongGangCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongGangCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongGangCmd} MahjongGangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongGangCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongGangCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongGangCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongGangCmd} MahjongGangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongGangCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongGangCmd message.
         * @function verify
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongGangCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a MahjongGangCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongGangCmd} MahjongGangCmd
         */
        MahjongGangCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongGangCmd)
                return object;
            return new $root.msg.MahjongGangCmd();
        };

        /**
         * Creates a plain object from a MahjongGangCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongGangCmd
         * @static
         * @param {msg.MahjongGangCmd} message MahjongGangCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongGangCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this MahjongGangCmd to JSON.
         * @function toJSON
         * @memberof msg.MahjongGangCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongGangCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongGangCmd;
    })();

    msg.MahjongMingGangResult = (function() {

        /**
         * Properties of a MahjongMingGangResult.
         * @memberof msg
         * @interface IMahjongMingGangResult
         * @property {msg.IMahjongChiPengGang|null} [mahjongMingGang] MahjongMingGangResult mahjongMingGang
         */

        /**
         * Constructs a new MahjongMingGangResult.
         * @memberof msg
         * @classdesc Represents a MahjongMingGangResult.
         * @implements IMahjongMingGangResult
         * @constructor
         * @param {msg.IMahjongMingGangResult=} [properties] Properties to set
         */
        function MahjongMingGangResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongMingGangResult mahjongMingGang.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongMingGang
         * @memberof msg.MahjongMingGangResult
         * @instance
         */
        MahjongMingGangResult.prototype.mahjongMingGang = null;

        /**
         * Creates a new MahjongMingGangResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {msg.IMahjongMingGangResult=} [properties] Properties to set
         * @returns {msg.MahjongMingGangResult} MahjongMingGangResult instance
         */
        MahjongMingGangResult.create = function create(properties) {
            return new MahjongMingGangResult(properties);
        };

        /**
         * Encodes the specified MahjongMingGangResult message. Does not implicitly {@link msg.MahjongMingGangResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {msg.IMahjongMingGangResult} message MahjongMingGangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMingGangResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mahjongMingGang != null && message.hasOwnProperty("mahjongMingGang"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongMingGang, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongMingGangResult message, length delimited. Does not implicitly {@link msg.MahjongMingGangResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {msg.IMahjongMingGangResult} message MahjongMingGangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMingGangResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongMingGangResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongMingGangResult} MahjongMingGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMingGangResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongMingGangResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.mahjongMingGang = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongMingGangResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongMingGangResult} MahjongMingGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMingGangResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongMingGangResult message.
         * @function verify
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongMingGangResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.mahjongMingGang != null && message.hasOwnProperty("mahjongMingGang")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongMingGang);
                if (error)
                    return "mahjongMingGang." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongMingGangResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongMingGangResult} MahjongMingGangResult
         */
        MahjongMingGangResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongMingGangResult)
                return object;
            var message = new $root.msg.MahjongMingGangResult();
            if (object.mahjongMingGang != null) {
                if (typeof object.mahjongMingGang !== "object")
                    throw TypeError(".msg.MahjongMingGangResult.mahjongMingGang: object expected");
                message.mahjongMingGang = $root.msg.MahjongChiPengGang.fromObject(object.mahjongMingGang);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongMingGangResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongMingGangResult
         * @static
         * @param {msg.MahjongMingGangResult} message MahjongMingGangResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongMingGangResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.mahjongMingGang = null;
            if (message.mahjongMingGang != null && message.hasOwnProperty("mahjongMingGang"))
                object.mahjongMingGang = $root.msg.MahjongChiPengGang.toObject(message.mahjongMingGang, options);
            return object;
        };

        /**
         * Converts this MahjongMingGangResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongMingGangResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongMingGangResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongMingGangResult;
    })();

    msg.MahjongAnGangResult = (function() {

        /**
         * Properties of a MahjongAnGangResult.
         * @memberof msg
         * @interface IMahjongAnGangResult
         * @property {msg.IMahjongChiPengGang|null} [mahjongAnGang] MahjongAnGangResult mahjongAnGang
         */

        /**
         * Constructs a new MahjongAnGangResult.
         * @memberof msg
         * @classdesc Represents a MahjongAnGangResult.
         * @implements IMahjongAnGangResult
         * @constructor
         * @param {msg.IMahjongAnGangResult=} [properties] Properties to set
         */
        function MahjongAnGangResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongAnGangResult mahjongAnGang.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongAnGang
         * @memberof msg.MahjongAnGangResult
         * @instance
         */
        MahjongAnGangResult.prototype.mahjongAnGang = null;

        /**
         * Creates a new MahjongAnGangResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {msg.IMahjongAnGangResult=} [properties] Properties to set
         * @returns {msg.MahjongAnGangResult} MahjongAnGangResult instance
         */
        MahjongAnGangResult.create = function create(properties) {
            return new MahjongAnGangResult(properties);
        };

        /**
         * Encodes the specified MahjongAnGangResult message. Does not implicitly {@link msg.MahjongAnGangResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {msg.IMahjongAnGangResult} message MahjongAnGangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongAnGangResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mahjongAnGang != null && message.hasOwnProperty("mahjongAnGang"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongAnGang, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongAnGangResult message, length delimited. Does not implicitly {@link msg.MahjongAnGangResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {msg.IMahjongAnGangResult} message MahjongAnGangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongAnGangResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongAnGangResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongAnGangResult} MahjongAnGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongAnGangResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongAnGangResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.mahjongAnGang = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongAnGangResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongAnGangResult} MahjongAnGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongAnGangResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongAnGangResult message.
         * @function verify
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongAnGangResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.mahjongAnGang != null && message.hasOwnProperty("mahjongAnGang")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongAnGang);
                if (error)
                    return "mahjongAnGang." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongAnGangResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongAnGangResult} MahjongAnGangResult
         */
        MahjongAnGangResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongAnGangResult)
                return object;
            var message = new $root.msg.MahjongAnGangResult();
            if (object.mahjongAnGang != null) {
                if (typeof object.mahjongAnGang !== "object")
                    throw TypeError(".msg.MahjongAnGangResult.mahjongAnGang: object expected");
                message.mahjongAnGang = $root.msg.MahjongChiPengGang.fromObject(object.mahjongAnGang);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongAnGangResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongAnGangResult
         * @static
         * @param {msg.MahjongAnGangResult} message MahjongAnGangResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongAnGangResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.mahjongAnGang = null;
            if (message.mahjongAnGang != null && message.hasOwnProperty("mahjongAnGang"))
                object.mahjongAnGang = $root.msg.MahjongChiPengGang.toObject(message.mahjongAnGang, options);
            return object;
        };

        /**
         * Converts this MahjongAnGangResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongAnGangResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongAnGangResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongAnGangResult;
    })();

    msg.MahjongBuGangResult = (function() {

        /**
         * Properties of a MahjongBuGangResult.
         * @memberof msg
         * @interface IMahjongBuGangResult
         * @property {msg.IMahjongChiPengGang|null} [mahjongBuGang] MahjongBuGangResult mahjongBuGang
         */

        /**
         * Constructs a new MahjongBuGangResult.
         * @memberof msg
         * @classdesc Represents a MahjongBuGangResult.
         * @implements IMahjongBuGangResult
         * @constructor
         * @param {msg.IMahjongBuGangResult=} [properties] Properties to set
         */
        function MahjongBuGangResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongBuGangResult mahjongBuGang.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongBuGang
         * @memberof msg.MahjongBuGangResult
         * @instance
         */
        MahjongBuGangResult.prototype.mahjongBuGang = null;

        /**
         * Creates a new MahjongBuGangResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {msg.IMahjongBuGangResult=} [properties] Properties to set
         * @returns {msg.MahjongBuGangResult} MahjongBuGangResult instance
         */
        MahjongBuGangResult.create = function create(properties) {
            return new MahjongBuGangResult(properties);
        };

        /**
         * Encodes the specified MahjongBuGangResult message. Does not implicitly {@link msg.MahjongBuGangResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {msg.IMahjongBuGangResult} message MahjongBuGangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongBuGangResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mahjongBuGang != null && message.hasOwnProperty("mahjongBuGang"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongBuGang, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongBuGangResult message, length delimited. Does not implicitly {@link msg.MahjongBuGangResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {msg.IMahjongBuGangResult} message MahjongBuGangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongBuGangResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongBuGangResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongBuGangResult} MahjongBuGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongBuGangResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongBuGangResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.mahjongBuGang = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongBuGangResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongBuGangResult} MahjongBuGangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongBuGangResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongBuGangResult message.
         * @function verify
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongBuGangResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.mahjongBuGang != null && message.hasOwnProperty("mahjongBuGang")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongBuGang);
                if (error)
                    return "mahjongBuGang." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongBuGangResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongBuGangResult} MahjongBuGangResult
         */
        MahjongBuGangResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongBuGangResult)
                return object;
            var message = new $root.msg.MahjongBuGangResult();
            if (object.mahjongBuGang != null) {
                if (typeof object.mahjongBuGang !== "object")
                    throw TypeError(".msg.MahjongBuGangResult.mahjongBuGang: object expected");
                message.mahjongBuGang = $root.msg.MahjongChiPengGang.fromObject(object.mahjongBuGang);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongBuGangResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongBuGangResult
         * @static
         * @param {msg.MahjongBuGangResult} message MahjongBuGangResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongBuGangResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.mahjongBuGang = null;
            if (message.mahjongBuGang != null && message.hasOwnProperty("mahjongBuGang"))
                object.mahjongBuGang = $root.msg.MahjongChiPengGang.toObject(message.mahjongBuGang, options);
            return object;
        };

        /**
         * Converts this MahjongBuGangResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongBuGangResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongBuGangResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongBuGangResult;
    })();

    msg.MahjongMingGangBroadcast = (function() {

        /**
         * Properties of a MahjongMingGangBroadcast.
         * @memberof msg
         * @interface IMahjongMingGangBroadcast
         * @property {number|null} [userId] MahjongMingGangBroadcast userId
         * @property {msg.IMahjongChiPengGang|null} [mahjongMingGang] MahjongMingGangBroadcast mahjongMingGang
         */

        /**
         * Constructs a new MahjongMingGangBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongMingGangBroadcast.
         * @implements IMahjongMingGangBroadcast
         * @constructor
         * @param {msg.IMahjongMingGangBroadcast=} [properties] Properties to set
         */
        function MahjongMingGangBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongMingGangBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongMingGangBroadcast
         * @instance
         */
        MahjongMingGangBroadcast.prototype.userId = 0;

        /**
         * MahjongMingGangBroadcast mahjongMingGang.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongMingGang
         * @memberof msg.MahjongMingGangBroadcast
         * @instance
         */
        MahjongMingGangBroadcast.prototype.mahjongMingGang = null;

        /**
         * Creates a new MahjongMingGangBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {msg.IMahjongMingGangBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongMingGangBroadcast} MahjongMingGangBroadcast instance
         */
        MahjongMingGangBroadcast.create = function create(properties) {
            return new MahjongMingGangBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongMingGangBroadcast message. Does not implicitly {@link msg.MahjongMingGangBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {msg.IMahjongMingGangBroadcast} message MahjongMingGangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMingGangBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.mahjongMingGang != null && message.hasOwnProperty("mahjongMingGang"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongMingGang, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongMingGangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongMingGangBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {msg.IMahjongMingGangBroadcast} message MahjongMingGangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongMingGangBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongMingGangBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongMingGangBroadcast} MahjongMingGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMingGangBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongMingGangBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.mahjongMingGang = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongMingGangBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongMingGangBroadcast} MahjongMingGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongMingGangBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongMingGangBroadcast message.
         * @function verify
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongMingGangBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.mahjongMingGang != null && message.hasOwnProperty("mahjongMingGang")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongMingGang);
                if (error)
                    return "mahjongMingGang." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongMingGangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongMingGangBroadcast} MahjongMingGangBroadcast
         */
        MahjongMingGangBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongMingGangBroadcast)
                return object;
            var message = new $root.msg.MahjongMingGangBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.mahjongMingGang != null) {
                if (typeof object.mahjongMingGang !== "object")
                    throw TypeError(".msg.MahjongMingGangBroadcast.mahjongMingGang: object expected");
                message.mahjongMingGang = $root.msg.MahjongChiPengGang.fromObject(object.mahjongMingGang);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongMingGangBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongMingGangBroadcast
         * @static
         * @param {msg.MahjongMingGangBroadcast} message MahjongMingGangBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongMingGangBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.mahjongMingGang = null;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.mahjongMingGang != null && message.hasOwnProperty("mahjongMingGang"))
                object.mahjongMingGang = $root.msg.MahjongChiPengGang.toObject(message.mahjongMingGang, options);
            return object;
        };

        /**
         * Converts this MahjongMingGangBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongMingGangBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongMingGangBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongMingGangBroadcast;
    })();

    msg.MahjongAnGangBroadcast = (function() {

        /**
         * Properties of a MahjongAnGangBroadcast.
         * @memberof msg
         * @interface IMahjongAnGangBroadcast
         * @property {number|null} [userId] MahjongAnGangBroadcast userId
         * @property {msg.IMahjongChiPengGang|null} [mahjongAnGang] MahjongAnGangBroadcast mahjongAnGang
         */

        /**
         * Constructs a new MahjongAnGangBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongAnGangBroadcast.
         * @implements IMahjongAnGangBroadcast
         * @constructor
         * @param {msg.IMahjongAnGangBroadcast=} [properties] Properties to set
         */
        function MahjongAnGangBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongAnGangBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongAnGangBroadcast
         * @instance
         */
        MahjongAnGangBroadcast.prototype.userId = 0;

        /**
         * MahjongAnGangBroadcast mahjongAnGang.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongAnGang
         * @memberof msg.MahjongAnGangBroadcast
         * @instance
         */
        MahjongAnGangBroadcast.prototype.mahjongAnGang = null;

        /**
         * Creates a new MahjongAnGangBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {msg.IMahjongAnGangBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongAnGangBroadcast} MahjongAnGangBroadcast instance
         */
        MahjongAnGangBroadcast.create = function create(properties) {
            return new MahjongAnGangBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongAnGangBroadcast message. Does not implicitly {@link msg.MahjongAnGangBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {msg.IMahjongAnGangBroadcast} message MahjongAnGangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongAnGangBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.mahjongAnGang != null && message.hasOwnProperty("mahjongAnGang"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongAnGang, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongAnGangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongAnGangBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {msg.IMahjongAnGangBroadcast} message MahjongAnGangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongAnGangBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongAnGangBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongAnGangBroadcast} MahjongAnGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongAnGangBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongAnGangBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.mahjongAnGang = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongAnGangBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongAnGangBroadcast} MahjongAnGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongAnGangBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongAnGangBroadcast message.
         * @function verify
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongAnGangBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.mahjongAnGang != null && message.hasOwnProperty("mahjongAnGang")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongAnGang);
                if (error)
                    return "mahjongAnGang." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongAnGangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongAnGangBroadcast} MahjongAnGangBroadcast
         */
        MahjongAnGangBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongAnGangBroadcast)
                return object;
            var message = new $root.msg.MahjongAnGangBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.mahjongAnGang != null) {
                if (typeof object.mahjongAnGang !== "object")
                    throw TypeError(".msg.MahjongAnGangBroadcast.mahjongAnGang: object expected");
                message.mahjongAnGang = $root.msg.MahjongChiPengGang.fromObject(object.mahjongAnGang);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongAnGangBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongAnGangBroadcast
         * @static
         * @param {msg.MahjongAnGangBroadcast} message MahjongAnGangBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongAnGangBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.mahjongAnGang = null;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.mahjongAnGang != null && message.hasOwnProperty("mahjongAnGang"))
                object.mahjongAnGang = $root.msg.MahjongChiPengGang.toObject(message.mahjongAnGang, options);
            return object;
        };

        /**
         * Converts this MahjongAnGangBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongAnGangBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongAnGangBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongAnGangBroadcast;
    })();

    msg.MahjongBuGangBroadcast = (function() {

        /**
         * Properties of a MahjongBuGangBroadcast.
         * @memberof msg
         * @interface IMahjongBuGangBroadcast
         * @property {number|null} [userId] MahjongBuGangBroadcast userId
         * @property {msg.IMahjongChiPengGang|null} [mahjongBuGang] MahjongBuGangBroadcast mahjongBuGang
         */

        /**
         * Constructs a new MahjongBuGangBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongBuGangBroadcast.
         * @implements IMahjongBuGangBroadcast
         * @constructor
         * @param {msg.IMahjongBuGangBroadcast=} [properties] Properties to set
         */
        function MahjongBuGangBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongBuGangBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongBuGangBroadcast
         * @instance
         */
        MahjongBuGangBroadcast.prototype.userId = 0;

        /**
         * MahjongBuGangBroadcast mahjongBuGang.
         * @member {msg.IMahjongChiPengGang|null|undefined} mahjongBuGang
         * @memberof msg.MahjongBuGangBroadcast
         * @instance
         */
        MahjongBuGangBroadcast.prototype.mahjongBuGang = null;

        /**
         * Creates a new MahjongBuGangBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {msg.IMahjongBuGangBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongBuGangBroadcast} MahjongBuGangBroadcast instance
         */
        MahjongBuGangBroadcast.create = function create(properties) {
            return new MahjongBuGangBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongBuGangBroadcast message. Does not implicitly {@link msg.MahjongBuGangBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {msg.IMahjongBuGangBroadcast} message MahjongBuGangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongBuGangBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.mahjongBuGang != null && message.hasOwnProperty("mahjongBuGang"))
                $root.msg.MahjongChiPengGang.encode(message.mahjongBuGang, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongBuGangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongBuGangBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {msg.IMahjongBuGangBroadcast} message MahjongBuGangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongBuGangBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongBuGangBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongBuGangBroadcast} MahjongBuGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongBuGangBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongBuGangBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.mahjongBuGang = $root.msg.MahjongChiPengGang.decode(reader, reader.uint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongBuGangBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongBuGangBroadcast} MahjongBuGangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongBuGangBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongBuGangBroadcast message.
         * @function verify
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongBuGangBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.mahjongBuGang != null && message.hasOwnProperty("mahjongBuGang")) {
                var error = $root.msg.MahjongChiPengGang.verify(message.mahjongBuGang);
                if (error)
                    return "mahjongBuGang." + error;
            }
            return null;
        };

        /**
         * Creates a MahjongBuGangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongBuGangBroadcast} MahjongBuGangBroadcast
         */
        MahjongBuGangBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongBuGangBroadcast)
                return object;
            var message = new $root.msg.MahjongBuGangBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.mahjongBuGang != null) {
                if (typeof object.mahjongBuGang !== "object")
                    throw TypeError(".msg.MahjongBuGangBroadcast.mahjongBuGang: object expected");
                message.mahjongBuGang = $root.msg.MahjongChiPengGang.fromObject(object.mahjongBuGang);
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongBuGangBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongBuGangBroadcast
         * @static
         * @param {msg.MahjongBuGangBroadcast} message MahjongBuGangBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongBuGangBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.mahjongBuGang = null;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.mahjongBuGang != null && message.hasOwnProperty("mahjongBuGang"))
                object.mahjongBuGang = $root.msg.MahjongChiPengGang.toObject(message.mahjongBuGang, options);
            return object;
        };

        /**
         * Converts this MahjongBuGangBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongBuGangBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongBuGangBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongBuGangBroadcast;
    })();

    msg.MahjongHuCmd = (function() {

        /**
         * Properties of a MahjongHuCmd.
         * @memberof msg
         * @interface IMahjongHuCmd
         */

        /**
         * Constructs a new MahjongHuCmd.
         * @memberof msg
         * @classdesc Represents a MahjongHuCmd.
         * @implements IMahjongHuCmd
         * @constructor
         * @param {msg.IMahjongHuCmd=} [properties] Properties to set
         */
        function MahjongHuCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new MahjongHuCmd instance using the specified properties.
         * @function create
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {msg.IMahjongHuCmd=} [properties] Properties to set
         * @returns {msg.MahjongHuCmd} MahjongHuCmd instance
         */
        MahjongHuCmd.create = function create(properties) {
            return new MahjongHuCmd(properties);
        };

        /**
         * Encodes the specified MahjongHuCmd message. Does not implicitly {@link msg.MahjongHuCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {msg.IMahjongHuCmd} message MahjongHuCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified MahjongHuCmd message, length delimited. Does not implicitly {@link msg.MahjongHuCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {msg.IMahjongHuCmd} message MahjongHuCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongHuCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongHuCmd} MahjongHuCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongHuCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongHuCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongHuCmd} MahjongHuCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongHuCmd message.
         * @function verify
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongHuCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a MahjongHuCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongHuCmd} MahjongHuCmd
         */
        MahjongHuCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongHuCmd)
                return object;
            return new $root.msg.MahjongHuCmd();
        };

        /**
         * Creates a plain object from a MahjongHuCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongHuCmd
         * @static
         * @param {msg.MahjongHuCmd} message MahjongHuCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongHuCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this MahjongHuCmd to JSON.
         * @function toJSON
         * @memberof msg.MahjongHuCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongHuCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongHuCmd;
    })();

    msg.MahjongHuOrZiMoResult = (function() {

        /**
         * Properties of a MahjongHuOrZiMoResult.
         * @memberof msg
         * @interface IMahjongHuOrZiMoResult
         * @property {number|null} [t] MahjongHuOrZiMoResult t
         * @property {boolean|null} [hu] MahjongHuOrZiMoResult hu
         * @property {boolean|null} [ziMo] MahjongHuOrZiMoResult ziMo
         * @property {number|null} [dianPaoUserId] MahjongHuOrZiMoResult dianPaoUserId
         * @property {Array.<msg.IKeyAndVal>|null} [huPattern] MahjongHuOrZiMoResult huPattern
         */

        /**
         * Constructs a new MahjongHuOrZiMoResult.
         * @memberof msg
         * @classdesc Represents a MahjongHuOrZiMoResult.
         * @implements IMahjongHuOrZiMoResult
         * @constructor
         * @param {msg.IMahjongHuOrZiMoResult=} [properties] Properties to set
         */
        function MahjongHuOrZiMoResult(properties) {
            this.huPattern = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongHuOrZiMoResult t.
         * @member {number} t
         * @memberof msg.MahjongHuOrZiMoResult
         * @instance
         */
        MahjongHuOrZiMoResult.prototype.t = 0;

        /**
         * MahjongHuOrZiMoResult hu.
         * @member {boolean} hu
         * @memberof msg.MahjongHuOrZiMoResult
         * @instance
         */
        MahjongHuOrZiMoResult.prototype.hu = false;

        /**
         * MahjongHuOrZiMoResult ziMo.
         * @member {boolean} ziMo
         * @memberof msg.MahjongHuOrZiMoResult
         * @instance
         */
        MahjongHuOrZiMoResult.prototype.ziMo = false;

        /**
         * MahjongHuOrZiMoResult dianPaoUserId.
         * @member {number} dianPaoUserId
         * @memberof msg.MahjongHuOrZiMoResult
         * @instance
         */
        MahjongHuOrZiMoResult.prototype.dianPaoUserId = 0;

        /**
         * MahjongHuOrZiMoResult huPattern.
         * @member {Array.<msg.IKeyAndVal>} huPattern
         * @memberof msg.MahjongHuOrZiMoResult
         * @instance
         */
        MahjongHuOrZiMoResult.prototype.huPattern = $util.emptyArray;

        /**
         * Creates a new MahjongHuOrZiMoResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {msg.IMahjongHuOrZiMoResult=} [properties] Properties to set
         * @returns {msg.MahjongHuOrZiMoResult} MahjongHuOrZiMoResult instance
         */
        MahjongHuOrZiMoResult.create = function create(properties) {
            return new MahjongHuOrZiMoResult(properties);
        };

        /**
         * Encodes the specified MahjongHuOrZiMoResult message. Does not implicitly {@link msg.MahjongHuOrZiMoResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {msg.IMahjongHuOrZiMoResult} message MahjongHuOrZiMoResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuOrZiMoResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.t != null && message.hasOwnProperty("t"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.t);
            if (message.hu != null && message.hasOwnProperty("hu"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.hu);
            if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.ziMo);
            if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.dianPaoUserId);
            if (message.huPattern != null && message.huPattern.length)
                for (var i = 0; i < message.huPattern.length; ++i)
                    $root.msg.KeyAndVal.encode(message.huPattern[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongHuOrZiMoResult message, length delimited. Does not implicitly {@link msg.MahjongHuOrZiMoResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {msg.IMahjongHuOrZiMoResult} message MahjongHuOrZiMoResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuOrZiMoResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongHuOrZiMoResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongHuOrZiMoResult} MahjongHuOrZiMoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuOrZiMoResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongHuOrZiMoResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.t = reader.sint32();
                    break;
                case 2:
                    message.hu = reader.bool();
                    break;
                case 3:
                    message.ziMo = reader.bool();
                    break;
                case 4:
                    message.dianPaoUserId = reader.sint32();
                    break;
                case 5:
                    if (!(message.huPattern && message.huPattern.length))
                        message.huPattern = [];
                    message.huPattern.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongHuOrZiMoResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongHuOrZiMoResult} MahjongHuOrZiMoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuOrZiMoResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongHuOrZiMoResult message.
         * @function verify
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongHuOrZiMoResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.t != null && message.hasOwnProperty("t"))
                if (!$util.isInteger(message.t))
                    return "t: integer expected";
            if (message.hu != null && message.hasOwnProperty("hu"))
                if (typeof message.hu !== "boolean")
                    return "hu: boolean expected";
            if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                if (typeof message.ziMo !== "boolean")
                    return "ziMo: boolean expected";
            if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                if (!$util.isInteger(message.dianPaoUserId))
                    return "dianPaoUserId: integer expected";
            if (message.huPattern != null && message.hasOwnProperty("huPattern")) {
                if (!Array.isArray(message.huPattern))
                    return "huPattern: array expected";
                for (var i = 0; i < message.huPattern.length; ++i) {
                    var error = $root.msg.KeyAndVal.verify(message.huPattern[i]);
                    if (error)
                        return "huPattern." + error;
                }
            }
            return null;
        };

        /**
         * Creates a MahjongHuOrZiMoResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongHuOrZiMoResult} MahjongHuOrZiMoResult
         */
        MahjongHuOrZiMoResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongHuOrZiMoResult)
                return object;
            var message = new $root.msg.MahjongHuOrZiMoResult();
            if (object.t != null)
                message.t = object.t | 0;
            if (object.hu != null)
                message.hu = Boolean(object.hu);
            if (object.ziMo != null)
                message.ziMo = Boolean(object.ziMo);
            if (object.dianPaoUserId != null)
                message.dianPaoUserId = object.dianPaoUserId | 0;
            if (object.huPattern) {
                if (!Array.isArray(object.huPattern))
                    throw TypeError(".msg.MahjongHuOrZiMoResult.huPattern: array expected");
                message.huPattern = [];
                for (var i = 0; i < object.huPattern.length; ++i) {
                    if (typeof object.huPattern[i] !== "object")
                        throw TypeError(".msg.MahjongHuOrZiMoResult.huPattern: object expected");
                    message.huPattern[i] = $root.msg.KeyAndVal.fromObject(object.huPattern[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongHuOrZiMoResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongHuOrZiMoResult
         * @static
         * @param {msg.MahjongHuOrZiMoResult} message MahjongHuOrZiMoResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongHuOrZiMoResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.huPattern = [];
            if (options.defaults) {
                object.t = 0;
                object.hu = false;
                object.ziMo = false;
                object.dianPaoUserId = 0;
            }
            if (message.t != null && message.hasOwnProperty("t"))
                object.t = message.t;
            if (message.hu != null && message.hasOwnProperty("hu"))
                object.hu = message.hu;
            if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                object.ziMo = message.ziMo;
            if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                object.dianPaoUserId = message.dianPaoUserId;
            if (message.huPattern && message.huPattern.length) {
                object.huPattern = [];
                for (var j = 0; j < message.huPattern.length; ++j)
                    object.huPattern[j] = $root.msg.KeyAndVal.toObject(message.huPattern[j], options);
            }
            return object;
        };

        /**
         * Converts this MahjongHuOrZiMoResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongHuOrZiMoResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongHuOrZiMoResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongHuOrZiMoResult;
    })();

    msg.MahjongHuOrZiMoBroadcast = (function() {

        /**
         * Properties of a MahjongHuOrZiMoBroadcast.
         * @memberof msg
         * @interface IMahjongHuOrZiMoBroadcast
         * @property {number|null} [userId] MahjongHuOrZiMoBroadcast userId
         * @property {number|null} [t] MahjongHuOrZiMoBroadcast t
         * @property {boolean|null} [hu] MahjongHuOrZiMoBroadcast hu
         * @property {boolean|null} [ziMo] MahjongHuOrZiMoBroadcast ziMo
         * @property {number|null} [dianPaoUserId] MahjongHuOrZiMoBroadcast dianPaoUserId
         * @property {Array.<msg.IKeyAndVal>|null} [huPattern] MahjongHuOrZiMoBroadcast huPattern
         */

        /**
         * Constructs a new MahjongHuOrZiMoBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongHuOrZiMoBroadcast.
         * @implements IMahjongHuOrZiMoBroadcast
         * @constructor
         * @param {msg.IMahjongHuOrZiMoBroadcast=} [properties] Properties to set
         */
        function MahjongHuOrZiMoBroadcast(properties) {
            this.huPattern = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongHuOrZiMoBroadcast userId.
         * @member {number} userId
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @instance
         */
        MahjongHuOrZiMoBroadcast.prototype.userId = 0;

        /**
         * MahjongHuOrZiMoBroadcast t.
         * @member {number} t
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @instance
         */
        MahjongHuOrZiMoBroadcast.prototype.t = 0;

        /**
         * MahjongHuOrZiMoBroadcast hu.
         * @member {boolean} hu
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @instance
         */
        MahjongHuOrZiMoBroadcast.prototype.hu = false;

        /**
         * MahjongHuOrZiMoBroadcast ziMo.
         * @member {boolean} ziMo
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @instance
         */
        MahjongHuOrZiMoBroadcast.prototype.ziMo = false;

        /**
         * MahjongHuOrZiMoBroadcast dianPaoUserId.
         * @member {number} dianPaoUserId
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @instance
         */
        MahjongHuOrZiMoBroadcast.prototype.dianPaoUserId = 0;

        /**
         * MahjongHuOrZiMoBroadcast huPattern.
         * @member {Array.<msg.IKeyAndVal>} huPattern
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @instance
         */
        MahjongHuOrZiMoBroadcast.prototype.huPattern = $util.emptyArray;

        /**
         * Creates a new MahjongHuOrZiMoBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {msg.IMahjongHuOrZiMoBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongHuOrZiMoBroadcast} MahjongHuOrZiMoBroadcast instance
         */
        MahjongHuOrZiMoBroadcast.create = function create(properties) {
            return new MahjongHuOrZiMoBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongHuOrZiMoBroadcast message. Does not implicitly {@link msg.MahjongHuOrZiMoBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {msg.IMahjongHuOrZiMoBroadcast} message MahjongHuOrZiMoBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuOrZiMoBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.t != null && message.hasOwnProperty("t"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.t);
            if (message.hu != null && message.hasOwnProperty("hu"))
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.hu);
            if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.ziMo);
            if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.dianPaoUserId);
            if (message.huPattern != null && message.huPattern.length)
                for (var i = 0; i < message.huPattern.length; ++i)
                    $root.msg.KeyAndVal.encode(message.huPattern[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MahjongHuOrZiMoBroadcast message, length delimited. Does not implicitly {@link msg.MahjongHuOrZiMoBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {msg.IMahjongHuOrZiMoBroadcast} message MahjongHuOrZiMoBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuOrZiMoBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongHuOrZiMoBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongHuOrZiMoBroadcast} MahjongHuOrZiMoBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuOrZiMoBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongHuOrZiMoBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.t = reader.sint32();
                    break;
                case 3:
                    message.hu = reader.bool();
                    break;
                case 4:
                    message.ziMo = reader.bool();
                    break;
                case 5:
                    message.dianPaoUserId = reader.sint32();
                    break;
                case 6:
                    if (!(message.huPattern && message.huPattern.length))
                        message.huPattern = [];
                    message.huPattern.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongHuOrZiMoBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongHuOrZiMoBroadcast} MahjongHuOrZiMoBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuOrZiMoBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongHuOrZiMoBroadcast message.
         * @function verify
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongHuOrZiMoBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.t != null && message.hasOwnProperty("t"))
                if (!$util.isInteger(message.t))
                    return "t: integer expected";
            if (message.hu != null && message.hasOwnProperty("hu"))
                if (typeof message.hu !== "boolean")
                    return "hu: boolean expected";
            if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                if (typeof message.ziMo !== "boolean")
                    return "ziMo: boolean expected";
            if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                if (!$util.isInteger(message.dianPaoUserId))
                    return "dianPaoUserId: integer expected";
            if (message.huPattern != null && message.hasOwnProperty("huPattern")) {
                if (!Array.isArray(message.huPattern))
                    return "huPattern: array expected";
                for (var i = 0; i < message.huPattern.length; ++i) {
                    var error = $root.msg.KeyAndVal.verify(message.huPattern[i]);
                    if (error)
                        return "huPattern." + error;
                }
            }
            return null;
        };

        /**
         * Creates a MahjongHuOrZiMoBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongHuOrZiMoBroadcast} MahjongHuOrZiMoBroadcast
         */
        MahjongHuOrZiMoBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongHuOrZiMoBroadcast)
                return object;
            var message = new $root.msg.MahjongHuOrZiMoBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.t != null)
                message.t = object.t | 0;
            if (object.hu != null)
                message.hu = Boolean(object.hu);
            if (object.ziMo != null)
                message.ziMo = Boolean(object.ziMo);
            if (object.dianPaoUserId != null)
                message.dianPaoUserId = object.dianPaoUserId | 0;
            if (object.huPattern) {
                if (!Array.isArray(object.huPattern))
                    throw TypeError(".msg.MahjongHuOrZiMoBroadcast.huPattern: array expected");
                message.huPattern = [];
                for (var i = 0; i < object.huPattern.length; ++i) {
                    if (typeof object.huPattern[i] !== "object")
                        throw TypeError(".msg.MahjongHuOrZiMoBroadcast.huPattern: object expected");
                    message.huPattern[i] = $root.msg.KeyAndVal.fromObject(object.huPattern[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a MahjongHuOrZiMoBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @static
         * @param {msg.MahjongHuOrZiMoBroadcast} message MahjongHuOrZiMoBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongHuOrZiMoBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.huPattern = [];
            if (options.defaults) {
                object.userId = 0;
                object.t = 0;
                object.hu = false;
                object.ziMo = false;
                object.dianPaoUserId = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.t != null && message.hasOwnProperty("t"))
                object.t = message.t;
            if (message.hu != null && message.hasOwnProperty("hu"))
                object.hu = message.hu;
            if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                object.ziMo = message.ziMo;
            if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                object.dianPaoUserId = message.dianPaoUserId;
            if (message.huPattern && message.huPattern.length) {
                object.huPattern = [];
                for (var j = 0; j < message.huPattern.length; ++j)
                    object.huPattern[j] = $root.msg.KeyAndVal.toObject(message.huPattern[j], options);
            }
            return object;
        };

        /**
         * Converts this MahjongHuOrZiMoBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongHuOrZiMoBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongHuOrZiMoBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongHuOrZiMoBroadcast;
    })();

    msg.MahjongGuoCmd = (function() {

        /**
         * Properties of a MahjongGuoCmd.
         * @memberof msg
         * @interface IMahjongGuoCmd
         */

        /**
         * Constructs a new MahjongGuoCmd.
         * @memberof msg
         * @classdesc Represents a MahjongGuoCmd.
         * @implements IMahjongGuoCmd
         * @constructor
         * @param {msg.IMahjongGuoCmd=} [properties] Properties to set
         */
        function MahjongGuoCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new MahjongGuoCmd instance using the specified properties.
         * @function create
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {msg.IMahjongGuoCmd=} [properties] Properties to set
         * @returns {msg.MahjongGuoCmd} MahjongGuoCmd instance
         */
        MahjongGuoCmd.create = function create(properties) {
            return new MahjongGuoCmd(properties);
        };

        /**
         * Encodes the specified MahjongGuoCmd message. Does not implicitly {@link msg.MahjongGuoCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {msg.IMahjongGuoCmd} message MahjongGuoCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongGuoCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified MahjongGuoCmd message, length delimited. Does not implicitly {@link msg.MahjongGuoCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {msg.IMahjongGuoCmd} message MahjongGuoCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongGuoCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongGuoCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongGuoCmd} MahjongGuoCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongGuoCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongGuoCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongGuoCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongGuoCmd} MahjongGuoCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongGuoCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongGuoCmd message.
         * @function verify
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongGuoCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a MahjongGuoCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongGuoCmd} MahjongGuoCmd
         */
        MahjongGuoCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongGuoCmd)
                return object;
            return new $root.msg.MahjongGuoCmd();
        };

        /**
         * Creates a plain object from a MahjongGuoCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongGuoCmd
         * @static
         * @param {msg.MahjongGuoCmd} message MahjongGuoCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongGuoCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this MahjongGuoCmd to JSON.
         * @function toJSON
         * @memberof msg.MahjongGuoCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongGuoCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongGuoCmd;
    })();

    msg.MahjongGuoResult = (function() {

        /**
         * Properties of a MahjongGuoResult.
         * @memberof msg
         * @interface IMahjongGuoResult
         * @property {boolean|null} [ok] MahjongGuoResult ok
         */

        /**
         * Constructs a new MahjongGuoResult.
         * @memberof msg
         * @classdesc Represents a MahjongGuoResult.
         * @implements IMahjongGuoResult
         * @constructor
         * @param {msg.IMahjongGuoResult=} [properties] Properties to set
         */
        function MahjongGuoResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MahjongGuoResult ok.
         * @member {boolean} ok
         * @memberof msg.MahjongGuoResult
         * @instance
         */
        MahjongGuoResult.prototype.ok = false;

        /**
         * Creates a new MahjongGuoResult instance using the specified properties.
         * @function create
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {msg.IMahjongGuoResult=} [properties] Properties to set
         * @returns {msg.MahjongGuoResult} MahjongGuoResult instance
         */
        MahjongGuoResult.create = function create(properties) {
            return new MahjongGuoResult(properties);
        };

        /**
         * Encodes the specified MahjongGuoResult message. Does not implicitly {@link msg.MahjongGuoResult.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {msg.IMahjongGuoResult} message MahjongGuoResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongGuoResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.ok);
            return writer;
        };

        /**
         * Encodes the specified MahjongGuoResult message, length delimited. Does not implicitly {@link msg.MahjongGuoResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {msg.IMahjongGuoResult} message MahjongGuoResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongGuoResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongGuoResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongGuoResult} MahjongGuoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongGuoResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongGuoResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.ok = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongGuoResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongGuoResult} MahjongGuoResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongGuoResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongGuoResult message.
         * @function verify
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongGuoResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            return null;
        };

        /**
         * Creates a MahjongGuoResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongGuoResult} MahjongGuoResult
         */
        MahjongGuoResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongGuoResult)
                return object;
            var message = new $root.msg.MahjongGuoResult();
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            return message;
        };

        /**
         * Creates a plain object from a MahjongGuoResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongGuoResult
         * @static
         * @param {msg.MahjongGuoResult} message MahjongGuoResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongGuoResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.ok = false;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            return object;
        };

        /**
         * Converts this MahjongGuoResult to JSON.
         * @function toJSON
         * @memberof msg.MahjongGuoResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongGuoResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongGuoResult;
    })();

    msg.MahjongHuangZhuangBroadcast = (function() {

        /**
         * Properties of a MahjongHuangZhuangBroadcast.
         * @memberof msg
         * @interface IMahjongHuangZhuangBroadcast
         */

        /**
         * Constructs a new MahjongHuangZhuangBroadcast.
         * @memberof msg
         * @classdesc Represents a MahjongHuangZhuangBroadcast.
         * @implements IMahjongHuangZhuangBroadcast
         * @constructor
         * @param {msg.IMahjongHuangZhuangBroadcast=} [properties] Properties to set
         */
        function MahjongHuangZhuangBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new MahjongHuangZhuangBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {msg.IMahjongHuangZhuangBroadcast=} [properties] Properties to set
         * @returns {msg.MahjongHuangZhuangBroadcast} MahjongHuangZhuangBroadcast instance
         */
        MahjongHuangZhuangBroadcast.create = function create(properties) {
            return new MahjongHuangZhuangBroadcast(properties);
        };

        /**
         * Encodes the specified MahjongHuangZhuangBroadcast message. Does not implicitly {@link msg.MahjongHuangZhuangBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {msg.IMahjongHuangZhuangBroadcast} message MahjongHuangZhuangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuangZhuangBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified MahjongHuangZhuangBroadcast message, length delimited. Does not implicitly {@link msg.MahjongHuangZhuangBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {msg.IMahjongHuangZhuangBroadcast} message MahjongHuangZhuangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MahjongHuangZhuangBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MahjongHuangZhuangBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MahjongHuangZhuangBroadcast} MahjongHuangZhuangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuangZhuangBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MahjongHuangZhuangBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MahjongHuangZhuangBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MahjongHuangZhuangBroadcast} MahjongHuangZhuangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MahjongHuangZhuangBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MahjongHuangZhuangBroadcast message.
         * @function verify
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MahjongHuangZhuangBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a MahjongHuangZhuangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MahjongHuangZhuangBroadcast} MahjongHuangZhuangBroadcast
         */
        MahjongHuangZhuangBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MahjongHuangZhuangBroadcast)
                return object;
            return new $root.msg.MahjongHuangZhuangBroadcast();
        };

        /**
         * Creates a plain object from a MahjongHuangZhuangBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @static
         * @param {msg.MahjongHuangZhuangBroadcast} message MahjongHuangZhuangBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MahjongHuangZhuangBroadcast.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this MahjongHuangZhuangBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MahjongHuangZhuangBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MahjongHuangZhuangBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return MahjongHuangZhuangBroadcast;
    })();

    msg.HuanSanZhangHintBroadcast = (function() {

        /**
         * Properties of a HuanSanZhangHintBroadcast.
         * @memberof msg
         * @interface IHuanSanZhangHintBroadcast
         * @property {number|null} [remainTime] HuanSanZhangHintBroadcast remainTime
         */

        /**
         * Constructs a new HuanSanZhangHintBroadcast.
         * @memberof msg
         * @classdesc Represents a HuanSanZhangHintBroadcast.
         * @implements IHuanSanZhangHintBroadcast
         * @constructor
         * @param {msg.IHuanSanZhangHintBroadcast=} [properties] Properties to set
         */
        function HuanSanZhangHintBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuanSanZhangHintBroadcast remainTime.
         * @member {number} remainTime
         * @memberof msg.HuanSanZhangHintBroadcast
         * @instance
         */
        HuanSanZhangHintBroadcast.prototype.remainTime = 0;

        /**
         * Creates a new HuanSanZhangHintBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {msg.IHuanSanZhangHintBroadcast=} [properties] Properties to set
         * @returns {msg.HuanSanZhangHintBroadcast} HuanSanZhangHintBroadcast instance
         */
        HuanSanZhangHintBroadcast.create = function create(properties) {
            return new HuanSanZhangHintBroadcast(properties);
        };

        /**
         * Encodes the specified HuanSanZhangHintBroadcast message. Does not implicitly {@link msg.HuanSanZhangHintBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {msg.IHuanSanZhangHintBroadcast} message HuanSanZhangHintBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangHintBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.remainTime);
            return writer;
        };

        /**
         * Encodes the specified HuanSanZhangHintBroadcast message, length delimited. Does not implicitly {@link msg.HuanSanZhangHintBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {msg.IHuanSanZhangHintBroadcast} message HuanSanZhangHintBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangHintBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuanSanZhangHintBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.HuanSanZhangHintBroadcast} HuanSanZhangHintBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangHintBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.HuanSanZhangHintBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.remainTime = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuanSanZhangHintBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.HuanSanZhangHintBroadcast} HuanSanZhangHintBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangHintBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuanSanZhangHintBroadcast message.
         * @function verify
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuanSanZhangHintBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                if (!$util.isInteger(message.remainTime))
                    return "remainTime: integer expected";
            return null;
        };

        /**
         * Creates a HuanSanZhangHintBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.HuanSanZhangHintBroadcast} HuanSanZhangHintBroadcast
         */
        HuanSanZhangHintBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.HuanSanZhangHintBroadcast)
                return object;
            var message = new $root.msg.HuanSanZhangHintBroadcast();
            if (object.remainTime != null)
                message.remainTime = object.remainTime | 0;
            return message;
        };

        /**
         * Creates a plain object from a HuanSanZhangHintBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.HuanSanZhangHintBroadcast
         * @static
         * @param {msg.HuanSanZhangHintBroadcast} message HuanSanZhangHintBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HuanSanZhangHintBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.remainTime = 0;
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                object.remainTime = message.remainTime;
            return object;
        };

        /**
         * Converts this HuanSanZhangHintBroadcast to JSON.
         * @function toJSON
         * @memberof msg.HuanSanZhangHintBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HuanSanZhangHintBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return HuanSanZhangHintBroadcast;
    })();

    msg.HuanSanZhangCmd = (function() {

        /**
         * Properties of a HuanSanZhangCmd.
         * @memberof msg
         * @interface IHuanSanZhangCmd
         * @property {Array.<number>|null} [mahjongList] HuanSanZhangCmd mahjongList
         */

        /**
         * Constructs a new HuanSanZhangCmd.
         * @memberof msg
         * @classdesc Represents a HuanSanZhangCmd.
         * @implements IHuanSanZhangCmd
         * @constructor
         * @param {msg.IHuanSanZhangCmd=} [properties] Properties to set
         */
        function HuanSanZhangCmd(properties) {
            this.mahjongList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuanSanZhangCmd mahjongList.
         * @member {Array.<number>} mahjongList
         * @memberof msg.HuanSanZhangCmd
         * @instance
         */
        HuanSanZhangCmd.prototype.mahjongList = $util.emptyArray;

        /**
         * Creates a new HuanSanZhangCmd instance using the specified properties.
         * @function create
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {msg.IHuanSanZhangCmd=} [properties] Properties to set
         * @returns {msg.HuanSanZhangCmd} HuanSanZhangCmd instance
         */
        HuanSanZhangCmd.create = function create(properties) {
            return new HuanSanZhangCmd(properties);
        };

        /**
         * Encodes the specified HuanSanZhangCmd message. Does not implicitly {@link msg.HuanSanZhangCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {msg.IHuanSanZhangCmd} message HuanSanZhangCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mahjongList != null && message.mahjongList.length) {
                writer.uint32(/* id 1, wireType 2 =*/10).fork();
                for (var i = 0; i < message.mahjongList.length; ++i)
                    writer.sint32(message.mahjongList[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Encodes the specified HuanSanZhangCmd message, length delimited. Does not implicitly {@link msg.HuanSanZhangCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {msg.IHuanSanZhangCmd} message HuanSanZhangCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuanSanZhangCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.HuanSanZhangCmd} HuanSanZhangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.HuanSanZhangCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.mahjongList && message.mahjongList.length))
                        message.mahjongList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.mahjongList.push(reader.sint32());
                    } else
                        message.mahjongList.push(reader.sint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuanSanZhangCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.HuanSanZhangCmd} HuanSanZhangCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuanSanZhangCmd message.
         * @function verify
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuanSanZhangCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.mahjongList != null && message.hasOwnProperty("mahjongList")) {
                if (!Array.isArray(message.mahjongList))
                    return "mahjongList: array expected";
                for (var i = 0; i < message.mahjongList.length; ++i)
                    if (!$util.isInteger(message.mahjongList[i]))
                        return "mahjongList: integer[] expected";
            }
            return null;
        };

        /**
         * Creates a HuanSanZhangCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.HuanSanZhangCmd} HuanSanZhangCmd
         */
        HuanSanZhangCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.HuanSanZhangCmd)
                return object;
            var message = new $root.msg.HuanSanZhangCmd();
            if (object.mahjongList) {
                if (!Array.isArray(object.mahjongList))
                    throw TypeError(".msg.HuanSanZhangCmd.mahjongList: array expected");
                message.mahjongList = [];
                for (var i = 0; i < object.mahjongList.length; ++i)
                    message.mahjongList[i] = object.mahjongList[i] | 0;
            }
            return message;
        };

        /**
         * Creates a plain object from a HuanSanZhangCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.HuanSanZhangCmd
         * @static
         * @param {msg.HuanSanZhangCmd} message HuanSanZhangCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HuanSanZhangCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.mahjongList = [];
            if (message.mahjongList && message.mahjongList.length) {
                object.mahjongList = [];
                for (var j = 0; j < message.mahjongList.length; ++j)
                    object.mahjongList[j] = message.mahjongList[j];
            }
            return object;
        };

        /**
         * Converts this HuanSanZhangCmd to JSON.
         * @function toJSON
         * @memberof msg.HuanSanZhangCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HuanSanZhangCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return HuanSanZhangCmd;
    })();

    msg.HuanSanZhangResult = (function() {

        /**
         * Properties of a HuanSanZhangResult.
         * @memberof msg
         * @interface IHuanSanZhangResult
         * @property {boolean|null} [ok] HuanSanZhangResult ok
         * @property {Array.<number>|null} [outMahjongList] HuanSanZhangResult outMahjongList
         * @property {Array.<number>|null} [inMahjongList] HuanSanZhangResult inMahjongList
         */

        /**
         * Constructs a new HuanSanZhangResult.
         * @memberof msg
         * @classdesc Represents a HuanSanZhangResult.
         * @implements IHuanSanZhangResult
         * @constructor
         * @param {msg.IHuanSanZhangResult=} [properties] Properties to set
         */
        function HuanSanZhangResult(properties) {
            this.outMahjongList = [];
            this.inMahjongList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuanSanZhangResult ok.
         * @member {boolean} ok
         * @memberof msg.HuanSanZhangResult
         * @instance
         */
        HuanSanZhangResult.prototype.ok = false;

        /**
         * HuanSanZhangResult outMahjongList.
         * @member {Array.<number>} outMahjongList
         * @memberof msg.HuanSanZhangResult
         * @instance
         */
        HuanSanZhangResult.prototype.outMahjongList = $util.emptyArray;

        /**
         * HuanSanZhangResult inMahjongList.
         * @member {Array.<number>} inMahjongList
         * @memberof msg.HuanSanZhangResult
         * @instance
         */
        HuanSanZhangResult.prototype.inMahjongList = $util.emptyArray;

        /**
         * Creates a new HuanSanZhangResult instance using the specified properties.
         * @function create
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {msg.IHuanSanZhangResult=} [properties] Properties to set
         * @returns {msg.HuanSanZhangResult} HuanSanZhangResult instance
         */
        HuanSanZhangResult.create = function create(properties) {
            return new HuanSanZhangResult(properties);
        };

        /**
         * Encodes the specified HuanSanZhangResult message. Does not implicitly {@link msg.HuanSanZhangResult.verify|verify} messages.
         * @function encode
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {msg.IHuanSanZhangResult} message HuanSanZhangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.ok != null && message.hasOwnProperty("ok"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.ok);
            if (message.outMahjongList != null && message.outMahjongList.length) {
                writer.uint32(/* id 2, wireType 2 =*/18).fork();
                for (var i = 0; i < message.outMahjongList.length; ++i)
                    writer.sint32(message.outMahjongList[i]);
                writer.ldelim();
            }
            if (message.inMahjongList != null && message.inMahjongList.length) {
                writer.uint32(/* id 3, wireType 2 =*/26).fork();
                for (var i = 0; i < message.inMahjongList.length; ++i)
                    writer.sint32(message.inMahjongList[i]);
                writer.ldelim();
            }
            return writer;
        };

        /**
         * Encodes the specified HuanSanZhangResult message, length delimited. Does not implicitly {@link msg.HuanSanZhangResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {msg.IHuanSanZhangResult} message HuanSanZhangResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuanSanZhangResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.HuanSanZhangResult} HuanSanZhangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.HuanSanZhangResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.ok = reader.bool();
                    break;
                case 2:
                    if (!(message.outMahjongList && message.outMahjongList.length))
                        message.outMahjongList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.outMahjongList.push(reader.sint32());
                    } else
                        message.outMahjongList.push(reader.sint32());
                    break;
                case 3:
                    if (!(message.inMahjongList && message.inMahjongList.length))
                        message.inMahjongList = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.inMahjongList.push(reader.sint32());
                    } else
                        message.inMahjongList.push(reader.sint32());
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuanSanZhangResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.HuanSanZhangResult} HuanSanZhangResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuanSanZhangResult message.
         * @function verify
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuanSanZhangResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.ok != null && message.hasOwnProperty("ok"))
                if (typeof message.ok !== "boolean")
                    return "ok: boolean expected";
            if (message.outMahjongList != null && message.hasOwnProperty("outMahjongList")) {
                if (!Array.isArray(message.outMahjongList))
                    return "outMahjongList: array expected";
                for (var i = 0; i < message.outMahjongList.length; ++i)
                    if (!$util.isInteger(message.outMahjongList[i]))
                        return "outMahjongList: integer[] expected";
            }
            if (message.inMahjongList != null && message.hasOwnProperty("inMahjongList")) {
                if (!Array.isArray(message.inMahjongList))
                    return "inMahjongList: array expected";
                for (var i = 0; i < message.inMahjongList.length; ++i)
                    if (!$util.isInteger(message.inMahjongList[i]))
                        return "inMahjongList: integer[] expected";
            }
            return null;
        };

        /**
         * Creates a HuanSanZhangResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.HuanSanZhangResult} HuanSanZhangResult
         */
        HuanSanZhangResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.HuanSanZhangResult)
                return object;
            var message = new $root.msg.HuanSanZhangResult();
            if (object.ok != null)
                message.ok = Boolean(object.ok);
            if (object.outMahjongList) {
                if (!Array.isArray(object.outMahjongList))
                    throw TypeError(".msg.HuanSanZhangResult.outMahjongList: array expected");
                message.outMahjongList = [];
                for (var i = 0; i < object.outMahjongList.length; ++i)
                    message.outMahjongList[i] = object.outMahjongList[i] | 0;
            }
            if (object.inMahjongList) {
                if (!Array.isArray(object.inMahjongList))
                    throw TypeError(".msg.HuanSanZhangResult.inMahjongList: array expected");
                message.inMahjongList = [];
                for (var i = 0; i < object.inMahjongList.length; ++i)
                    message.inMahjongList[i] = object.inMahjongList[i] | 0;
            }
            return message;
        };

        /**
         * Creates a plain object from a HuanSanZhangResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.HuanSanZhangResult
         * @static
         * @param {msg.HuanSanZhangResult} message HuanSanZhangResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HuanSanZhangResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.outMahjongList = [];
                object.inMahjongList = [];
            }
            if (options.defaults)
                object.ok = false;
            if (message.ok != null && message.hasOwnProperty("ok"))
                object.ok = message.ok;
            if (message.outMahjongList && message.outMahjongList.length) {
                object.outMahjongList = [];
                for (var j = 0; j < message.outMahjongList.length; ++j)
                    object.outMahjongList[j] = message.outMahjongList[j];
            }
            if (message.inMahjongList && message.inMahjongList.length) {
                object.inMahjongList = [];
                for (var j = 0; j < message.inMahjongList.length; ++j)
                    object.inMahjongList[j] = message.inMahjongList[j];
            }
            return object;
        };

        /**
         * Converts this HuanSanZhangResult to JSON.
         * @function toJSON
         * @memberof msg.HuanSanZhangResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HuanSanZhangResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return HuanSanZhangResult;
    })();

    msg.HuanSanZhangBroadcast = (function() {

        /**
         * Properties of a HuanSanZhangBroadcast.
         * @memberof msg
         * @interface IHuanSanZhangBroadcast
         * @property {number|null} [userId] HuanSanZhangBroadcast userId
         * @property {boolean|null} [finished] HuanSanZhangBroadcast finished
         */

        /**
         * Constructs a new HuanSanZhangBroadcast.
         * @memberof msg
         * @classdesc Represents a HuanSanZhangBroadcast.
         * @implements IHuanSanZhangBroadcast
         * @constructor
         * @param {msg.IHuanSanZhangBroadcast=} [properties] Properties to set
         */
        function HuanSanZhangBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuanSanZhangBroadcast userId.
         * @member {number} userId
         * @memberof msg.HuanSanZhangBroadcast
         * @instance
         */
        HuanSanZhangBroadcast.prototype.userId = 0;

        /**
         * HuanSanZhangBroadcast finished.
         * @member {boolean} finished
         * @memberof msg.HuanSanZhangBroadcast
         * @instance
         */
        HuanSanZhangBroadcast.prototype.finished = false;

        /**
         * Creates a new HuanSanZhangBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {msg.IHuanSanZhangBroadcast=} [properties] Properties to set
         * @returns {msg.HuanSanZhangBroadcast} HuanSanZhangBroadcast instance
         */
        HuanSanZhangBroadcast.create = function create(properties) {
            return new HuanSanZhangBroadcast(properties);
        };

        /**
         * Encodes the specified HuanSanZhangBroadcast message. Does not implicitly {@link msg.HuanSanZhangBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {msg.IHuanSanZhangBroadcast} message HuanSanZhangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.finished != null && message.hasOwnProperty("finished"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.finished);
            return writer;
        };

        /**
         * Encodes the specified HuanSanZhangBroadcast message, length delimited. Does not implicitly {@link msg.HuanSanZhangBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {msg.IHuanSanZhangBroadcast} message HuanSanZhangBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuanSanZhangBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuanSanZhangBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.HuanSanZhangBroadcast} HuanSanZhangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.HuanSanZhangBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.finished = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuanSanZhangBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.HuanSanZhangBroadcast} HuanSanZhangBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuanSanZhangBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuanSanZhangBroadcast message.
         * @function verify
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuanSanZhangBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.finished != null && message.hasOwnProperty("finished"))
                if (typeof message.finished !== "boolean")
                    return "finished: boolean expected";
            return null;
        };

        /**
         * Creates a HuanSanZhangBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.HuanSanZhangBroadcast} HuanSanZhangBroadcast
         */
        HuanSanZhangBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.HuanSanZhangBroadcast)
                return object;
            var message = new $root.msg.HuanSanZhangBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.finished != null)
                message.finished = Boolean(object.finished);
            return message;
        };

        /**
         * Creates a plain object from a HuanSanZhangBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.HuanSanZhangBroadcast
         * @static
         * @param {msg.HuanSanZhangBroadcast} message HuanSanZhangBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HuanSanZhangBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.finished = false;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.finished != null && message.hasOwnProperty("finished"))
                object.finished = message.finished;
            return object;
        };

        /**
         * Converts this HuanSanZhangBroadcast to JSON.
         * @function toJSON
         * @memberof msg.HuanSanZhangBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HuanSanZhangBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return HuanSanZhangBroadcast;
    })();

    msg.QueMenBroadcast = (function() {

        /**
         * Properties of a QueMenBroadcast.
         * @memberof msg
         * @interface IQueMenBroadcast
         * @property {Array.<msg.QueMenBroadcast.IQueMenItem>|null} [queMenItem] QueMenBroadcast queMenItem
         */

        /**
         * Constructs a new QueMenBroadcast.
         * @memberof msg
         * @classdesc Represents a QueMenBroadcast.
         * @implements IQueMenBroadcast
         * @constructor
         * @param {msg.IQueMenBroadcast=} [properties] Properties to set
         */
        function QueMenBroadcast(properties) {
            this.queMenItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * QueMenBroadcast queMenItem.
         * @member {Array.<msg.QueMenBroadcast.IQueMenItem>} queMenItem
         * @memberof msg.QueMenBroadcast
         * @instance
         */
        QueMenBroadcast.prototype.queMenItem = $util.emptyArray;

        /**
         * Creates a new QueMenBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {msg.IQueMenBroadcast=} [properties] Properties to set
         * @returns {msg.QueMenBroadcast} QueMenBroadcast instance
         */
        QueMenBroadcast.create = function create(properties) {
            return new QueMenBroadcast(properties);
        };

        /**
         * Encodes the specified QueMenBroadcast message. Does not implicitly {@link msg.QueMenBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {msg.IQueMenBroadcast} message QueMenBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QueMenBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.queMenItem != null && message.queMenItem.length)
                for (var i = 0; i < message.queMenItem.length; ++i)
                    $root.msg.QueMenBroadcast.QueMenItem.encode(message.queMenItem[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified QueMenBroadcast message, length delimited. Does not implicitly {@link msg.QueMenBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {msg.IQueMenBroadcast} message QueMenBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        QueMenBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a QueMenBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.QueMenBroadcast} QueMenBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QueMenBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.QueMenBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.queMenItem && message.queMenItem.length))
                        message.queMenItem = [];
                    message.queMenItem.push($root.msg.QueMenBroadcast.QueMenItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a QueMenBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.QueMenBroadcast} QueMenBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        QueMenBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a QueMenBroadcast message.
         * @function verify
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        QueMenBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.queMenItem != null && message.hasOwnProperty("queMenItem")) {
                if (!Array.isArray(message.queMenItem))
                    return "queMenItem: array expected";
                for (var i = 0; i < message.queMenItem.length; ++i) {
                    var error = $root.msg.QueMenBroadcast.QueMenItem.verify(message.queMenItem[i]);
                    if (error)
                        return "queMenItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a QueMenBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.QueMenBroadcast} QueMenBroadcast
         */
        QueMenBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.QueMenBroadcast)
                return object;
            var message = new $root.msg.QueMenBroadcast();
            if (object.queMenItem) {
                if (!Array.isArray(object.queMenItem))
                    throw TypeError(".msg.QueMenBroadcast.queMenItem: array expected");
                message.queMenItem = [];
                for (var i = 0; i < object.queMenItem.length; ++i) {
                    if (typeof object.queMenItem[i] !== "object")
                        throw TypeError(".msg.QueMenBroadcast.queMenItem: object expected");
                    message.queMenItem[i] = $root.msg.QueMenBroadcast.QueMenItem.fromObject(object.queMenItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a QueMenBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.QueMenBroadcast
         * @static
         * @param {msg.QueMenBroadcast} message QueMenBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        QueMenBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.queMenItem = [];
            if (message.queMenItem && message.queMenItem.length) {
                object.queMenItem = [];
                for (var j = 0; j < message.queMenItem.length; ++j)
                    object.queMenItem[j] = $root.msg.QueMenBroadcast.QueMenItem.toObject(message.queMenItem[j], options);
            }
            return object;
        };

        /**
         * Converts this QueMenBroadcast to JSON.
         * @function toJSON
         * @memberof msg.QueMenBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        QueMenBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        QueMenBroadcast.QueMenItem = (function() {

            /**
             * Properties of a QueMenItem.
             * @memberof msg.QueMenBroadcast
             * @interface IQueMenItem
             * @property {number|null} [userId] QueMenItem userId
             * @property {number|null} [queMen] QueMenItem queMen
             */

            /**
             * Constructs a new QueMenItem.
             * @memberof msg.QueMenBroadcast
             * @classdesc Represents a QueMenItem.
             * @implements IQueMenItem
             * @constructor
             * @param {msg.QueMenBroadcast.IQueMenItem=} [properties] Properties to set
             */
            function QueMenItem(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * QueMenItem userId.
             * @member {number} userId
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @instance
             */
            QueMenItem.prototype.userId = 0;

            /**
             * QueMenItem queMen.
             * @member {number} queMen
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @instance
             */
            QueMenItem.prototype.queMen = 0;

            /**
             * Creates a new QueMenItem instance using the specified properties.
             * @function create
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {msg.QueMenBroadcast.IQueMenItem=} [properties] Properties to set
             * @returns {msg.QueMenBroadcast.QueMenItem} QueMenItem instance
             */
            QueMenItem.create = function create(properties) {
                return new QueMenItem(properties);
            };

            /**
             * Encodes the specified QueMenItem message. Does not implicitly {@link msg.QueMenBroadcast.QueMenItem.verify|verify} messages.
             * @function encode
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {msg.QueMenBroadcast.IQueMenItem} message QueMenItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            QueMenItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.queMen != null && message.hasOwnProperty("queMen"))
                    writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.queMen);
                return writer;
            };

            /**
             * Encodes the specified QueMenItem message, length delimited. Does not implicitly {@link msg.QueMenBroadcast.QueMenItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {msg.QueMenBroadcast.IQueMenItem} message QueMenItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            QueMenItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a QueMenItem message from the specified reader or buffer.
             * @function decode
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.QueMenBroadcast.QueMenItem} QueMenItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            QueMenItem.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.QueMenBroadcast.QueMenItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.queMen = reader.sint32();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a QueMenItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.QueMenBroadcast.QueMenItem} QueMenItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            QueMenItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a QueMenItem message.
             * @function verify
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            QueMenItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.queMen != null && message.hasOwnProperty("queMen"))
                    if (!$util.isInteger(message.queMen))
                        return "queMen: integer expected";
                return null;
            };

            /**
             * Creates a QueMenItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.QueMenBroadcast.QueMenItem} QueMenItem
             */
            QueMenItem.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.QueMenBroadcast.QueMenItem)
                    return object;
                var message = new $root.msg.QueMenBroadcast.QueMenItem();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.queMen != null)
                    message.queMen = object.queMen | 0;
                return message;
            };

            /**
             * Creates a plain object from a QueMenItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @static
             * @param {msg.QueMenBroadcast.QueMenItem} message QueMenItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            QueMenItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.userId = 0;
                    object.queMen = 0;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.queMen != null && message.hasOwnProperty("queMen"))
                    object.queMen = message.queMen;
                return object;
            };

            /**
             * Converts this QueMenItem to JSON.
             * @function toJSON
             * @memberof msg.QueMenBroadcast.QueMenItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            QueMenItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return QueMenItem;
        })();

        return QueMenBroadcast;
    })();

    msg.ChaJiaoResultBroadcast = (function() {

        /**
         * Properties of a ChaJiaoResultBroadcast.
         * @memberof msg
         * @interface IChaJiaoResultBroadcast
         * @property {Array.<msg.ChaJiaoResultBroadcast.IChaJiaoItem>|null} [chaJiaoItem] ChaJiaoResultBroadcast chaJiaoItem
         */

        /**
         * Constructs a new ChaJiaoResultBroadcast.
         * @memberof msg
         * @classdesc Represents a ChaJiaoResultBroadcast.
         * @implements IChaJiaoResultBroadcast
         * @constructor
         * @param {msg.IChaJiaoResultBroadcast=} [properties] Properties to set
         */
        function ChaJiaoResultBroadcast(properties) {
            this.chaJiaoItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChaJiaoResultBroadcast chaJiaoItem.
         * @member {Array.<msg.ChaJiaoResultBroadcast.IChaJiaoItem>} chaJiaoItem
         * @memberof msg.ChaJiaoResultBroadcast
         * @instance
         */
        ChaJiaoResultBroadcast.prototype.chaJiaoItem = $util.emptyArray;

        /**
         * Creates a new ChaJiaoResultBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {msg.IChaJiaoResultBroadcast=} [properties] Properties to set
         * @returns {msg.ChaJiaoResultBroadcast} ChaJiaoResultBroadcast instance
         */
        ChaJiaoResultBroadcast.create = function create(properties) {
            return new ChaJiaoResultBroadcast(properties);
        };

        /**
         * Encodes the specified ChaJiaoResultBroadcast message. Does not implicitly {@link msg.ChaJiaoResultBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {msg.IChaJiaoResultBroadcast} message ChaJiaoResultBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChaJiaoResultBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.chaJiaoItem != null && message.chaJiaoItem.length)
                for (var i = 0; i < message.chaJiaoItem.length; ++i)
                    $root.msg.ChaJiaoResultBroadcast.ChaJiaoItem.encode(message.chaJiaoItem[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ChaJiaoResultBroadcast message, length delimited. Does not implicitly {@link msg.ChaJiaoResultBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {msg.IChaJiaoResultBroadcast} message ChaJiaoResultBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChaJiaoResultBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChaJiaoResultBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.ChaJiaoResultBroadcast} ChaJiaoResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChaJiaoResultBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.ChaJiaoResultBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.chaJiaoItem && message.chaJiaoItem.length))
                        message.chaJiaoItem = [];
                    message.chaJiaoItem.push($root.msg.ChaJiaoResultBroadcast.ChaJiaoItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ChaJiaoResultBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.ChaJiaoResultBroadcast} ChaJiaoResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChaJiaoResultBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChaJiaoResultBroadcast message.
         * @function verify
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChaJiaoResultBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.chaJiaoItem != null && message.hasOwnProperty("chaJiaoItem")) {
                if (!Array.isArray(message.chaJiaoItem))
                    return "chaJiaoItem: array expected";
                for (var i = 0; i < message.chaJiaoItem.length; ++i) {
                    var error = $root.msg.ChaJiaoResultBroadcast.ChaJiaoItem.verify(message.chaJiaoItem[i]);
                    if (error)
                        return "chaJiaoItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ChaJiaoResultBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.ChaJiaoResultBroadcast} ChaJiaoResultBroadcast
         */
        ChaJiaoResultBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.ChaJiaoResultBroadcast)
                return object;
            var message = new $root.msg.ChaJiaoResultBroadcast();
            if (object.chaJiaoItem) {
                if (!Array.isArray(object.chaJiaoItem))
                    throw TypeError(".msg.ChaJiaoResultBroadcast.chaJiaoItem: array expected");
                message.chaJiaoItem = [];
                for (var i = 0; i < object.chaJiaoItem.length; ++i) {
                    if (typeof object.chaJiaoItem[i] !== "object")
                        throw TypeError(".msg.ChaJiaoResultBroadcast.chaJiaoItem: object expected");
                    message.chaJiaoItem[i] = $root.msg.ChaJiaoResultBroadcast.ChaJiaoItem.fromObject(object.chaJiaoItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ChaJiaoResultBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.ChaJiaoResultBroadcast
         * @static
         * @param {msg.ChaJiaoResultBroadcast} message ChaJiaoResultBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChaJiaoResultBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.chaJiaoItem = [];
            if (message.chaJiaoItem && message.chaJiaoItem.length) {
                object.chaJiaoItem = [];
                for (var j = 0; j < message.chaJiaoItem.length; ++j)
                    object.chaJiaoItem[j] = $root.msg.ChaJiaoResultBroadcast.ChaJiaoItem.toObject(message.chaJiaoItem[j], options);
            }
            return object;
        };

        /**
         * Converts this ChaJiaoResultBroadcast to JSON.
         * @function toJSON
         * @memberof msg.ChaJiaoResultBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChaJiaoResultBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        ChaJiaoResultBroadcast.ChaJiaoItem = (function() {

            /**
             * Properties of a ChaJiaoItem.
             * @memberof msg.ChaJiaoResultBroadcast
             * @interface IChaJiaoItem
             * @property {number|null} [userId] ChaJiaoItem userId
             * @property {boolean|null} [tingPai] ChaJiaoItem tingPai
             * @property {number|null} [scoreChange] ChaJiaoItem scoreChange
             */

            /**
             * Constructs a new ChaJiaoItem.
             * @memberof msg.ChaJiaoResultBroadcast
             * @classdesc Represents a ChaJiaoItem.
             * @implements IChaJiaoItem
             * @constructor
             * @param {msg.ChaJiaoResultBroadcast.IChaJiaoItem=} [properties] Properties to set
             */
            function ChaJiaoItem(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ChaJiaoItem userId.
             * @member {number} userId
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @instance
             */
            ChaJiaoItem.prototype.userId = 0;

            /**
             * ChaJiaoItem tingPai.
             * @member {boolean} tingPai
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @instance
             */
            ChaJiaoItem.prototype.tingPai = false;

            /**
             * ChaJiaoItem scoreChange.
             * @member {number} scoreChange
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @instance
             */
            ChaJiaoItem.prototype.scoreChange = 0;

            /**
             * Creates a new ChaJiaoItem instance using the specified properties.
             * @function create
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {msg.ChaJiaoResultBroadcast.IChaJiaoItem=} [properties] Properties to set
             * @returns {msg.ChaJiaoResultBroadcast.ChaJiaoItem} ChaJiaoItem instance
             */
            ChaJiaoItem.create = function create(properties) {
                return new ChaJiaoItem(properties);
            };

            /**
             * Encodes the specified ChaJiaoItem message. Does not implicitly {@link msg.ChaJiaoResultBroadcast.ChaJiaoItem.verify|verify} messages.
             * @function encode
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {msg.ChaJiaoResultBroadcast.IChaJiaoItem} message ChaJiaoItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ChaJiaoItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.tingPai != null && message.hasOwnProperty("tingPai"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.tingPai);
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.scoreChange);
                return writer;
            };

            /**
             * Encodes the specified ChaJiaoItem message, length delimited. Does not implicitly {@link msg.ChaJiaoResultBroadcast.ChaJiaoItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {msg.ChaJiaoResultBroadcast.IChaJiaoItem} message ChaJiaoItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ChaJiaoItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a ChaJiaoItem message from the specified reader or buffer.
             * @function decode
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.ChaJiaoResultBroadcast.ChaJiaoItem} ChaJiaoItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ChaJiaoItem.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.ChaJiaoResultBroadcast.ChaJiaoItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.tingPai = reader.bool();
                        break;
                    case 3:
                        message.scoreChange = reader.sint32();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a ChaJiaoItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.ChaJiaoResultBroadcast.ChaJiaoItem} ChaJiaoItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ChaJiaoItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a ChaJiaoItem message.
             * @function verify
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ChaJiaoItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.tingPai != null && message.hasOwnProperty("tingPai"))
                    if (typeof message.tingPai !== "boolean")
                        return "tingPai: boolean expected";
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    if (!$util.isInteger(message.scoreChange))
                        return "scoreChange: integer expected";
                return null;
            };

            /**
             * Creates a ChaJiaoItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.ChaJiaoResultBroadcast.ChaJiaoItem} ChaJiaoItem
             */
            ChaJiaoItem.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.ChaJiaoResultBroadcast.ChaJiaoItem)
                    return object;
                var message = new $root.msg.ChaJiaoResultBroadcast.ChaJiaoItem();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.tingPai != null)
                    message.tingPai = Boolean(object.tingPai);
                if (object.scoreChange != null)
                    message.scoreChange = object.scoreChange | 0;
                return message;
            };

            /**
             * Creates a plain object from a ChaJiaoItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @static
             * @param {msg.ChaJiaoResultBroadcast.ChaJiaoItem} message ChaJiaoItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ChaJiaoItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.userId = 0;
                    object.tingPai = false;
                    object.scoreChange = 0;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.tingPai != null && message.hasOwnProperty("tingPai"))
                    object.tingPai = message.tingPai;
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    object.scoreChange = message.scoreChange;
                return object;
            };

            /**
             * Converts this ChaJiaoItem to JSON.
             * @function toJSON
             * @memberof msg.ChaJiaoResultBroadcast.ChaJiaoItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ChaJiaoItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return ChaJiaoItem;
        })();

        return ChaJiaoResultBroadcast;
    })();

    msg.HuaZhuResultBroadcast = (function() {

        /**
         * Properties of a HuaZhuResultBroadcast.
         * @memberof msg
         * @interface IHuaZhuResultBroadcast
         * @property {Array.<msg.HuaZhuResultBroadcast.IHuaZhuItem>|null} [huaZhuItem] HuaZhuResultBroadcast huaZhuItem
         */

        /**
         * Constructs a new HuaZhuResultBroadcast.
         * @memberof msg
         * @classdesc Represents a HuaZhuResultBroadcast.
         * @implements IHuaZhuResultBroadcast
         * @constructor
         * @param {msg.IHuaZhuResultBroadcast=} [properties] Properties to set
         */
        function HuaZhuResultBroadcast(properties) {
            this.huaZhuItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * HuaZhuResultBroadcast huaZhuItem.
         * @member {Array.<msg.HuaZhuResultBroadcast.IHuaZhuItem>} huaZhuItem
         * @memberof msg.HuaZhuResultBroadcast
         * @instance
         */
        HuaZhuResultBroadcast.prototype.huaZhuItem = $util.emptyArray;

        /**
         * Creates a new HuaZhuResultBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {msg.IHuaZhuResultBroadcast=} [properties] Properties to set
         * @returns {msg.HuaZhuResultBroadcast} HuaZhuResultBroadcast instance
         */
        HuaZhuResultBroadcast.create = function create(properties) {
            return new HuaZhuResultBroadcast(properties);
        };

        /**
         * Encodes the specified HuaZhuResultBroadcast message. Does not implicitly {@link msg.HuaZhuResultBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {msg.IHuaZhuResultBroadcast} message HuaZhuResultBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuaZhuResultBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.huaZhuItem != null && message.huaZhuItem.length)
                for (var i = 0; i < message.huaZhuItem.length; ++i)
                    $root.msg.HuaZhuResultBroadcast.HuaZhuItem.encode(message.huaZhuItem[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified HuaZhuResultBroadcast message, length delimited. Does not implicitly {@link msg.HuaZhuResultBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {msg.IHuaZhuResultBroadcast} message HuaZhuResultBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HuaZhuResultBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a HuaZhuResultBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.HuaZhuResultBroadcast} HuaZhuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuaZhuResultBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.HuaZhuResultBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.huaZhuItem && message.huaZhuItem.length))
                        message.huaZhuItem = [];
                    message.huaZhuItem.push($root.msg.HuaZhuResultBroadcast.HuaZhuItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a HuaZhuResultBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.HuaZhuResultBroadcast} HuaZhuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HuaZhuResultBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HuaZhuResultBroadcast message.
         * @function verify
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HuaZhuResultBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.huaZhuItem != null && message.hasOwnProperty("huaZhuItem")) {
                if (!Array.isArray(message.huaZhuItem))
                    return "huaZhuItem: array expected";
                for (var i = 0; i < message.huaZhuItem.length; ++i) {
                    var error = $root.msg.HuaZhuResultBroadcast.HuaZhuItem.verify(message.huaZhuItem[i]);
                    if (error)
                        return "huaZhuItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a HuaZhuResultBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.HuaZhuResultBroadcast} HuaZhuResultBroadcast
         */
        HuaZhuResultBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.HuaZhuResultBroadcast)
                return object;
            var message = new $root.msg.HuaZhuResultBroadcast();
            if (object.huaZhuItem) {
                if (!Array.isArray(object.huaZhuItem))
                    throw TypeError(".msg.HuaZhuResultBroadcast.huaZhuItem: array expected");
                message.huaZhuItem = [];
                for (var i = 0; i < object.huaZhuItem.length; ++i) {
                    if (typeof object.huaZhuItem[i] !== "object")
                        throw TypeError(".msg.HuaZhuResultBroadcast.huaZhuItem: object expected");
                    message.huaZhuItem[i] = $root.msg.HuaZhuResultBroadcast.HuaZhuItem.fromObject(object.huaZhuItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a HuaZhuResultBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.HuaZhuResultBroadcast
         * @static
         * @param {msg.HuaZhuResultBroadcast} message HuaZhuResultBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HuaZhuResultBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.huaZhuItem = [];
            if (message.huaZhuItem && message.huaZhuItem.length) {
                object.huaZhuItem = [];
                for (var j = 0; j < message.huaZhuItem.length; ++j)
                    object.huaZhuItem[j] = $root.msg.HuaZhuResultBroadcast.HuaZhuItem.toObject(message.huaZhuItem[j], options);
            }
            return object;
        };

        /**
         * Converts this HuaZhuResultBroadcast to JSON.
         * @function toJSON
         * @memberof msg.HuaZhuResultBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HuaZhuResultBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        HuaZhuResultBroadcast.HuaZhuItem = (function() {

            /**
             * Properties of a HuaZhuItem.
             * @memberof msg.HuaZhuResultBroadcast
             * @interface IHuaZhuItem
             * @property {number|null} [userId] HuaZhuItem userId
             * @property {boolean|null} [huaZhu] HuaZhuItem huaZhu
             * @property {number|null} [scoreChange] HuaZhuItem scoreChange
             */

            /**
             * Constructs a new HuaZhuItem.
             * @memberof msg.HuaZhuResultBroadcast
             * @classdesc Represents a HuaZhuItem.
             * @implements IHuaZhuItem
             * @constructor
             * @param {msg.HuaZhuResultBroadcast.IHuaZhuItem=} [properties] Properties to set
             */
            function HuaZhuItem(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * HuaZhuItem userId.
             * @member {number} userId
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @instance
             */
            HuaZhuItem.prototype.userId = 0;

            /**
             * HuaZhuItem huaZhu.
             * @member {boolean} huaZhu
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @instance
             */
            HuaZhuItem.prototype.huaZhu = false;

            /**
             * HuaZhuItem scoreChange.
             * @member {number} scoreChange
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @instance
             */
            HuaZhuItem.prototype.scoreChange = 0;

            /**
             * Creates a new HuaZhuItem instance using the specified properties.
             * @function create
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {msg.HuaZhuResultBroadcast.IHuaZhuItem=} [properties] Properties to set
             * @returns {msg.HuaZhuResultBroadcast.HuaZhuItem} HuaZhuItem instance
             */
            HuaZhuItem.create = function create(properties) {
                return new HuaZhuItem(properties);
            };

            /**
             * Encodes the specified HuaZhuItem message. Does not implicitly {@link msg.HuaZhuResultBroadcast.HuaZhuItem.verify|verify} messages.
             * @function encode
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {msg.HuaZhuResultBroadcast.IHuaZhuItem} message HuaZhuItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HuaZhuItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.huaZhu != null && message.hasOwnProperty("huaZhu"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.huaZhu);
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.scoreChange);
                return writer;
            };

            /**
             * Encodes the specified HuaZhuItem message, length delimited. Does not implicitly {@link msg.HuaZhuResultBroadcast.HuaZhuItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {msg.HuaZhuResultBroadcast.IHuaZhuItem} message HuaZhuItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HuaZhuItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a HuaZhuItem message from the specified reader or buffer.
             * @function decode
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.HuaZhuResultBroadcast.HuaZhuItem} HuaZhuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HuaZhuItem.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.HuaZhuResultBroadcast.HuaZhuItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.huaZhu = reader.bool();
                        break;
                    case 3:
                        message.scoreChange = reader.sint32();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a HuaZhuItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.HuaZhuResultBroadcast.HuaZhuItem} HuaZhuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HuaZhuItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a HuaZhuItem message.
             * @function verify
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            HuaZhuItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.huaZhu != null && message.hasOwnProperty("huaZhu"))
                    if (typeof message.huaZhu !== "boolean")
                        return "huaZhu: boolean expected";
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    if (!$util.isInteger(message.scoreChange))
                        return "scoreChange: integer expected";
                return null;
            };

            /**
             * Creates a HuaZhuItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.HuaZhuResultBroadcast.HuaZhuItem} HuaZhuItem
             */
            HuaZhuItem.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.HuaZhuResultBroadcast.HuaZhuItem)
                    return object;
                var message = new $root.msg.HuaZhuResultBroadcast.HuaZhuItem();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.huaZhu != null)
                    message.huaZhu = Boolean(object.huaZhu);
                if (object.scoreChange != null)
                    message.scoreChange = object.scoreChange | 0;
                return message;
            };

            /**
             * Creates a plain object from a HuaZhuItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @static
             * @param {msg.HuaZhuResultBroadcast.HuaZhuItem} message HuaZhuItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            HuaZhuItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.userId = 0;
                    object.huaZhu = false;
                    object.scoreChange = 0;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.huaZhu != null && message.hasOwnProperty("huaZhu"))
                    object.huaZhu = message.huaZhu;
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    object.scoreChange = message.scoreChange;
                return object;
            };

            /**
             * Converts this HuaZhuItem to JSON.
             * @function toJSON
             * @memberof msg.HuaZhuResultBroadcast.HuaZhuItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            HuaZhuItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return HuaZhuItem;
        })();

        return HuaZhuResultBroadcast;
    })();

    msg.GangFengYuResultBroadcast = (function() {

        /**
         * Properties of a GangFengYuResultBroadcast.
         * @memberof msg
         * @interface IGangFengYuResultBroadcast
         * @property {Array.<msg.GangFengYuResultBroadcast.IGangFengYuItem>|null} [gangFengYuItem] GangFengYuResultBroadcast gangFengYuItem
         */

        /**
         * Constructs a new GangFengYuResultBroadcast.
         * @memberof msg
         * @classdesc Represents a GangFengYuResultBroadcast.
         * @implements IGangFengYuResultBroadcast
         * @constructor
         * @param {msg.IGangFengYuResultBroadcast=} [properties] Properties to set
         */
        function GangFengYuResultBroadcast(properties) {
            this.gangFengYuItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GangFengYuResultBroadcast gangFengYuItem.
         * @member {Array.<msg.GangFengYuResultBroadcast.IGangFengYuItem>} gangFengYuItem
         * @memberof msg.GangFengYuResultBroadcast
         * @instance
         */
        GangFengYuResultBroadcast.prototype.gangFengYuItem = $util.emptyArray;

        /**
         * Creates a new GangFengYuResultBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {msg.IGangFengYuResultBroadcast=} [properties] Properties to set
         * @returns {msg.GangFengYuResultBroadcast} GangFengYuResultBroadcast instance
         */
        GangFengYuResultBroadcast.create = function create(properties) {
            return new GangFengYuResultBroadcast(properties);
        };

        /**
         * Encodes the specified GangFengYuResultBroadcast message. Does not implicitly {@link msg.GangFengYuResultBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {msg.IGangFengYuResultBroadcast} message GangFengYuResultBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GangFengYuResultBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.gangFengYuItem != null && message.gangFengYuItem.length)
                for (var i = 0; i < message.gangFengYuItem.length; ++i)
                    $root.msg.GangFengYuResultBroadcast.GangFengYuItem.encode(message.gangFengYuItem[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GangFengYuResultBroadcast message, length delimited. Does not implicitly {@link msg.GangFengYuResultBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {msg.IGangFengYuResultBroadcast} message GangFengYuResultBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GangFengYuResultBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GangFengYuResultBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GangFengYuResultBroadcast} GangFengYuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GangFengYuResultBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GangFengYuResultBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.gangFengYuItem && message.gangFengYuItem.length))
                        message.gangFengYuItem = [];
                    message.gangFengYuItem.push($root.msg.GangFengYuResultBroadcast.GangFengYuItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GangFengYuResultBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GangFengYuResultBroadcast} GangFengYuResultBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GangFengYuResultBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GangFengYuResultBroadcast message.
         * @function verify
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GangFengYuResultBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.gangFengYuItem != null && message.hasOwnProperty("gangFengYuItem")) {
                if (!Array.isArray(message.gangFengYuItem))
                    return "gangFengYuItem: array expected";
                for (var i = 0; i < message.gangFengYuItem.length; ++i) {
                    var error = $root.msg.GangFengYuResultBroadcast.GangFengYuItem.verify(message.gangFengYuItem[i]);
                    if (error)
                        return "gangFengYuItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GangFengYuResultBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GangFengYuResultBroadcast} GangFengYuResultBroadcast
         */
        GangFengYuResultBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GangFengYuResultBroadcast)
                return object;
            var message = new $root.msg.GangFengYuResultBroadcast();
            if (object.gangFengYuItem) {
                if (!Array.isArray(object.gangFengYuItem))
                    throw TypeError(".msg.GangFengYuResultBroadcast.gangFengYuItem: array expected");
                message.gangFengYuItem = [];
                for (var i = 0; i < object.gangFengYuItem.length; ++i) {
                    if (typeof object.gangFengYuItem[i] !== "object")
                        throw TypeError(".msg.GangFengYuResultBroadcast.gangFengYuItem: object expected");
                    message.gangFengYuItem[i] = $root.msg.GangFengYuResultBroadcast.GangFengYuItem.fromObject(object.gangFengYuItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GangFengYuResultBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GangFengYuResultBroadcast
         * @static
         * @param {msg.GangFengYuResultBroadcast} message GangFengYuResultBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GangFengYuResultBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.gangFengYuItem = [];
            if (message.gangFengYuItem && message.gangFengYuItem.length) {
                object.gangFengYuItem = [];
                for (var j = 0; j < message.gangFengYuItem.length; ++j)
                    object.gangFengYuItem[j] = $root.msg.GangFengYuResultBroadcast.GangFengYuItem.toObject(message.gangFengYuItem[j], options);
            }
            return object;
        };

        /**
         * Converts this GangFengYuResultBroadcast to JSON.
         * @function toJSON
         * @memberof msg.GangFengYuResultBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GangFengYuResultBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        GangFengYuResultBroadcast.GangFengYuItem = (function() {

            /**
             * Properties of a GangFengYuItem.
             * @memberof msg.GangFengYuResultBroadcast
             * @interface IGangFengYuItem
             * @property {number|null} [userId] GangFengYuItem userId
             * @property {number|null} [mingGangNum] GangFengYuItem mingGangNum
             * @property {number|null} [anGangNum] GangFengYuItem anGangNum
             * @property {number|null} [buGangNum] GangFengYuItem buGangNum
             * @property {number|null} [scoreChange] GangFengYuItem scoreChange
             */

            /**
             * Constructs a new GangFengYuItem.
             * @memberof msg.GangFengYuResultBroadcast
             * @classdesc Represents a GangFengYuItem.
             * @implements IGangFengYuItem
             * @constructor
             * @param {msg.GangFengYuResultBroadcast.IGangFengYuItem=} [properties] Properties to set
             */
            function GangFengYuItem(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GangFengYuItem userId.
             * @member {number} userId
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @instance
             */
            GangFengYuItem.prototype.userId = 0;

            /**
             * GangFengYuItem mingGangNum.
             * @member {number} mingGangNum
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @instance
             */
            GangFengYuItem.prototype.mingGangNum = 0;

            /**
             * GangFengYuItem anGangNum.
             * @member {number} anGangNum
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @instance
             */
            GangFengYuItem.prototype.anGangNum = 0;

            /**
             * GangFengYuItem buGangNum.
             * @member {number} buGangNum
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @instance
             */
            GangFengYuItem.prototype.buGangNum = 0;

            /**
             * GangFengYuItem scoreChange.
             * @member {number} scoreChange
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @instance
             */
            GangFengYuItem.prototype.scoreChange = 0;

            /**
             * Creates a new GangFengYuItem instance using the specified properties.
             * @function create
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {msg.GangFengYuResultBroadcast.IGangFengYuItem=} [properties] Properties to set
             * @returns {msg.GangFengYuResultBroadcast.GangFengYuItem} GangFengYuItem instance
             */
            GangFengYuItem.create = function create(properties) {
                return new GangFengYuItem(properties);
            };

            /**
             * Encodes the specified GangFengYuItem message. Does not implicitly {@link msg.GangFengYuResultBroadcast.GangFengYuItem.verify|verify} messages.
             * @function encode
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {msg.GangFengYuResultBroadcast.IGangFengYuItem} message GangFengYuItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GangFengYuItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.mingGangNum != null && message.hasOwnProperty("mingGangNum"))
                    writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.mingGangNum);
                if (message.anGangNum != null && message.hasOwnProperty("anGangNum"))
                    writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.anGangNum);
                if (message.buGangNum != null && message.hasOwnProperty("buGangNum"))
                    writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.buGangNum);
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.scoreChange);
                return writer;
            };

            /**
             * Encodes the specified GangFengYuItem message, length delimited. Does not implicitly {@link msg.GangFengYuResultBroadcast.GangFengYuItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {msg.GangFengYuResultBroadcast.IGangFengYuItem} message GangFengYuItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GangFengYuItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GangFengYuItem message from the specified reader or buffer.
             * @function decode
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.GangFengYuResultBroadcast.GangFengYuItem} GangFengYuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GangFengYuItem.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GangFengYuResultBroadcast.GangFengYuItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.mingGangNum = reader.sint32();
                        break;
                    case 3:
                        message.anGangNum = reader.sint32();
                        break;
                    case 4:
                        message.buGangNum = reader.sint32();
                        break;
                    case 5:
                        message.scoreChange = reader.sint32();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a GangFengYuItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.GangFengYuResultBroadcast.GangFengYuItem} GangFengYuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GangFengYuItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GangFengYuItem message.
             * @function verify
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GangFengYuItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.mingGangNum != null && message.hasOwnProperty("mingGangNum"))
                    if (!$util.isInteger(message.mingGangNum))
                        return "mingGangNum: integer expected";
                if (message.anGangNum != null && message.hasOwnProperty("anGangNum"))
                    if (!$util.isInteger(message.anGangNum))
                        return "anGangNum: integer expected";
                if (message.buGangNum != null && message.hasOwnProperty("buGangNum"))
                    if (!$util.isInteger(message.buGangNum))
                        return "buGangNum: integer expected";
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    if (!$util.isInteger(message.scoreChange))
                        return "scoreChange: integer expected";
                return null;
            };

            /**
             * Creates a GangFengYuItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.GangFengYuResultBroadcast.GangFengYuItem} GangFengYuItem
             */
            GangFengYuItem.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.GangFengYuResultBroadcast.GangFengYuItem)
                    return object;
                var message = new $root.msg.GangFengYuResultBroadcast.GangFengYuItem();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.mingGangNum != null)
                    message.mingGangNum = object.mingGangNum | 0;
                if (object.anGangNum != null)
                    message.anGangNum = object.anGangNum | 0;
                if (object.buGangNum != null)
                    message.buGangNum = object.buGangNum | 0;
                if (object.scoreChange != null)
                    message.scoreChange = object.scoreChange | 0;
                return message;
            };

            /**
             * Creates a plain object from a GangFengYuItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @static
             * @param {msg.GangFengYuResultBroadcast.GangFengYuItem} message GangFengYuItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GangFengYuItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.userId = 0;
                    object.mingGangNum = 0;
                    object.anGangNum = 0;
                    object.buGangNum = 0;
                    object.scoreChange = 0;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.mingGangNum != null && message.hasOwnProperty("mingGangNum"))
                    object.mingGangNum = message.mingGangNum;
                if (message.anGangNum != null && message.hasOwnProperty("anGangNum"))
                    object.anGangNum = message.anGangNum;
                if (message.buGangNum != null && message.hasOwnProperty("buGangNum"))
                    object.buGangNum = message.buGangNum;
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    object.scoreChange = message.scoreChange;
                return object;
            };

            /**
             * Converts this GangFengYuItem to JSON.
             * @function toJSON
             * @memberof msg.GangFengYuResultBroadcast.GangFengYuItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GangFengYuItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return GangFengYuItem;
        })();

        return GangFengYuResultBroadcast;
    })();

    msg.MultiHuBroadcast = (function() {

        /**
         * Properties of a MultiHuBroadcast.
         * @memberof msg
         * @interface IMultiHuBroadcast
         * @property {Array.<msg.MultiHuBroadcast.IHuItem>|null} [huItem] MultiHuBroadcast huItem
         */

        /**
         * Constructs a new MultiHuBroadcast.
         * @memberof msg
         * @classdesc Represents a MultiHuBroadcast.
         * @implements IMultiHuBroadcast
         * @constructor
         * @param {msg.IMultiHuBroadcast=} [properties] Properties to set
         */
        function MultiHuBroadcast(properties) {
            this.huItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MultiHuBroadcast huItem.
         * @member {Array.<msg.MultiHuBroadcast.IHuItem>} huItem
         * @memberof msg.MultiHuBroadcast
         * @instance
         */
        MultiHuBroadcast.prototype.huItem = $util.emptyArray;

        /**
         * Creates a new MultiHuBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {msg.IMultiHuBroadcast=} [properties] Properties to set
         * @returns {msg.MultiHuBroadcast} MultiHuBroadcast instance
         */
        MultiHuBroadcast.create = function create(properties) {
            return new MultiHuBroadcast(properties);
        };

        /**
         * Encodes the specified MultiHuBroadcast message. Does not implicitly {@link msg.MultiHuBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {msg.IMultiHuBroadcast} message MultiHuBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MultiHuBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.huItem != null && message.huItem.length)
                for (var i = 0; i < message.huItem.length; ++i)
                    $root.msg.MultiHuBroadcast.HuItem.encode(message.huItem[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MultiHuBroadcast message, length delimited. Does not implicitly {@link msg.MultiHuBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {msg.IMultiHuBroadcast} message MultiHuBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MultiHuBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MultiHuBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.MultiHuBroadcast} MultiHuBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MultiHuBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MultiHuBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.huItem && message.huItem.length))
                        message.huItem = [];
                    message.huItem.push($root.msg.MultiHuBroadcast.HuItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MultiHuBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.MultiHuBroadcast} MultiHuBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MultiHuBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MultiHuBroadcast message.
         * @function verify
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MultiHuBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.huItem != null && message.hasOwnProperty("huItem")) {
                if (!Array.isArray(message.huItem))
                    return "huItem: array expected";
                for (var i = 0; i < message.huItem.length; ++i) {
                    var error = $root.msg.MultiHuBroadcast.HuItem.verify(message.huItem[i]);
                    if (error)
                        return "huItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a MultiHuBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.MultiHuBroadcast} MultiHuBroadcast
         */
        MultiHuBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.MultiHuBroadcast)
                return object;
            var message = new $root.msg.MultiHuBroadcast();
            if (object.huItem) {
                if (!Array.isArray(object.huItem))
                    throw TypeError(".msg.MultiHuBroadcast.huItem: array expected");
                message.huItem = [];
                for (var i = 0; i < object.huItem.length; ++i) {
                    if (typeof object.huItem[i] !== "object")
                        throw TypeError(".msg.MultiHuBroadcast.huItem: object expected");
                    message.huItem[i] = $root.msg.MultiHuBroadcast.HuItem.fromObject(object.huItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a MultiHuBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.MultiHuBroadcast
         * @static
         * @param {msg.MultiHuBroadcast} message MultiHuBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MultiHuBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.huItem = [];
            if (message.huItem && message.huItem.length) {
                object.huItem = [];
                for (var j = 0; j < message.huItem.length; ++j)
                    object.huItem[j] = $root.msg.MultiHuBroadcast.HuItem.toObject(message.huItem[j], options);
            }
            return object;
        };

        /**
         * Converts this MultiHuBroadcast to JSON.
         * @function toJSON
         * @memberof msg.MultiHuBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MultiHuBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        MultiHuBroadcast.HuItem = (function() {

            /**
             * Properties of a HuItem.
             * @memberof msg.MultiHuBroadcast
             * @interface IHuItem
             * @property {number|null} [userId] HuItem userId
             * @property {number|null} [t] HuItem t
             * @property {boolean|null} [ziMo] HuItem ziMo
             * @property {number|null} [dianPaoUserId] HuItem dianPaoUserId
             * @property {Array.<msg.IKeyAndVal>|null} [huPattern] HuItem huPattern
             * @property {number|null} [scoreChange] HuItem scoreChange
             */

            /**
             * Constructs a new HuItem.
             * @memberof msg.MultiHuBroadcast
             * @classdesc Represents a HuItem.
             * @implements IHuItem
             * @constructor
             * @param {msg.MultiHuBroadcast.IHuItem=} [properties] Properties to set
             */
            function HuItem(properties) {
                this.huPattern = [];
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * HuItem userId.
             * @member {number} userId
             * @memberof msg.MultiHuBroadcast.HuItem
             * @instance
             */
            HuItem.prototype.userId = 0;

            /**
             * HuItem t.
             * @member {number} t
             * @memberof msg.MultiHuBroadcast.HuItem
             * @instance
             */
            HuItem.prototype.t = 0;

            /**
             * HuItem ziMo.
             * @member {boolean} ziMo
             * @memberof msg.MultiHuBroadcast.HuItem
             * @instance
             */
            HuItem.prototype.ziMo = false;

            /**
             * HuItem dianPaoUserId.
             * @member {number} dianPaoUserId
             * @memberof msg.MultiHuBroadcast.HuItem
             * @instance
             */
            HuItem.prototype.dianPaoUserId = 0;

            /**
             * HuItem huPattern.
             * @member {Array.<msg.IKeyAndVal>} huPattern
             * @memberof msg.MultiHuBroadcast.HuItem
             * @instance
             */
            HuItem.prototype.huPattern = $util.emptyArray;

            /**
             * HuItem scoreChange.
             * @member {number} scoreChange
             * @memberof msg.MultiHuBroadcast.HuItem
             * @instance
             */
            HuItem.prototype.scoreChange = 0;

            /**
             * Creates a new HuItem instance using the specified properties.
             * @function create
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {msg.MultiHuBroadcast.IHuItem=} [properties] Properties to set
             * @returns {msg.MultiHuBroadcast.HuItem} HuItem instance
             */
            HuItem.create = function create(properties) {
                return new HuItem(properties);
            };

            /**
             * Encodes the specified HuItem message. Does not implicitly {@link msg.MultiHuBroadcast.HuItem.verify|verify} messages.
             * @function encode
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {msg.MultiHuBroadcast.IHuItem} message HuItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HuItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.t != null && message.hasOwnProperty("t"))
                    writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.t);
                if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                    writer.uint32(/* id 3, wireType 0 =*/24).bool(message.ziMo);
                if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                    writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.dianPaoUserId);
                if (message.huPattern != null && message.huPattern.length)
                    for (var i = 0; i < message.huPattern.length; ++i)
                        $root.msg.KeyAndVal.encode(message.huPattern[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.scoreChange);
                return writer;
            };

            /**
             * Encodes the specified HuItem message, length delimited. Does not implicitly {@link msg.MultiHuBroadcast.HuItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {msg.MultiHuBroadcast.IHuItem} message HuItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HuItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a HuItem message from the specified reader or buffer.
             * @function decode
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.MultiHuBroadcast.HuItem} HuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HuItem.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.MultiHuBroadcast.HuItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.t = reader.sint32();
                        break;
                    case 3:
                        message.ziMo = reader.bool();
                        break;
                    case 4:
                        message.dianPaoUserId = reader.sint32();
                        break;
                    case 5:
                        if (!(message.huPattern && message.huPattern.length))
                            message.huPattern = [];
                        message.huPattern.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                        break;
                    case 6:
                        message.scoreChange = reader.sint32();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a HuItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.MultiHuBroadcast.HuItem} HuItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HuItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a HuItem message.
             * @function verify
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            HuItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.t != null && message.hasOwnProperty("t"))
                    if (!$util.isInteger(message.t))
                        return "t: integer expected";
                if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                    if (typeof message.ziMo !== "boolean")
                        return "ziMo: boolean expected";
                if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                    if (!$util.isInteger(message.dianPaoUserId))
                        return "dianPaoUserId: integer expected";
                if (message.huPattern != null && message.hasOwnProperty("huPattern")) {
                    if (!Array.isArray(message.huPattern))
                        return "huPattern: array expected";
                    for (var i = 0; i < message.huPattern.length; ++i) {
                        var error = $root.msg.KeyAndVal.verify(message.huPattern[i]);
                        if (error)
                            return "huPattern." + error;
                    }
                }
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    if (!$util.isInteger(message.scoreChange))
                        return "scoreChange: integer expected";
                return null;
            };

            /**
             * Creates a HuItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.MultiHuBroadcast.HuItem} HuItem
             */
            HuItem.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.MultiHuBroadcast.HuItem)
                    return object;
                var message = new $root.msg.MultiHuBroadcast.HuItem();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.t != null)
                    message.t = object.t | 0;
                if (object.ziMo != null)
                    message.ziMo = Boolean(object.ziMo);
                if (object.dianPaoUserId != null)
                    message.dianPaoUserId = object.dianPaoUserId | 0;
                if (object.huPattern) {
                    if (!Array.isArray(object.huPattern))
                        throw TypeError(".msg.MultiHuBroadcast.HuItem.huPattern: array expected");
                    message.huPattern = [];
                    for (var i = 0; i < object.huPattern.length; ++i) {
                        if (typeof object.huPattern[i] !== "object")
                            throw TypeError(".msg.MultiHuBroadcast.HuItem.huPattern: object expected");
                        message.huPattern[i] = $root.msg.KeyAndVal.fromObject(object.huPattern[i]);
                    }
                }
                if (object.scoreChange != null)
                    message.scoreChange = object.scoreChange | 0;
                return message;
            };

            /**
             * Creates a plain object from a HuItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.MultiHuBroadcast.HuItem
             * @static
             * @param {msg.MultiHuBroadcast.HuItem} message HuItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            HuItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.arrays || options.defaults)
                    object.huPattern = [];
                if (options.defaults) {
                    object.userId = 0;
                    object.t = 0;
                    object.ziMo = false;
                    object.dianPaoUserId = 0;
                    object.scoreChange = 0;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.t != null && message.hasOwnProperty("t"))
                    object.t = message.t;
                if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                    object.ziMo = message.ziMo;
                if (message.dianPaoUserId != null && message.hasOwnProperty("dianPaoUserId"))
                    object.dianPaoUserId = message.dianPaoUserId;
                if (message.huPattern && message.huPattern.length) {
                    object.huPattern = [];
                    for (var j = 0; j < message.huPattern.length; ++j)
                        object.huPattern[j] = $root.msg.KeyAndVal.toObject(message.huPattern[j], options);
                }
                if (message.scoreChange != null && message.hasOwnProperty("scoreChange"))
                    object.scoreChange = message.scoreChange;
                return object;
            };

            /**
             * Converts this HuItem to JSON.
             * @function toJSON
             * @memberof msg.MultiHuBroadcast.HuItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            HuItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return HuItem;
        })();

        return MultiHuBroadcast;
    })();

    msg.RoundSettlementBroadcast = (function() {

        /**
         * Properties of a RoundSettlementBroadcast.
         * @memberof msg
         * @interface IRoundSettlementBroadcast
         * @property {Array.<msg.RoundSettlementBroadcast.ISettlementItem>|null} [settlementItem] RoundSettlementBroadcast settlementItem
         */

        /**
         * Constructs a new RoundSettlementBroadcast.
         * @memberof msg
         * @classdesc Represents a RoundSettlementBroadcast.
         * @implements IRoundSettlementBroadcast
         * @constructor
         * @param {msg.IRoundSettlementBroadcast=} [properties] Properties to set
         */
        function RoundSettlementBroadcast(properties) {
            this.settlementItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RoundSettlementBroadcast settlementItem.
         * @member {Array.<msg.RoundSettlementBroadcast.ISettlementItem>} settlementItem
         * @memberof msg.RoundSettlementBroadcast
         * @instance
         */
        RoundSettlementBroadcast.prototype.settlementItem = $util.emptyArray;

        /**
         * Creates a new RoundSettlementBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {msg.IRoundSettlementBroadcast=} [properties] Properties to set
         * @returns {msg.RoundSettlementBroadcast} RoundSettlementBroadcast instance
         */
        RoundSettlementBroadcast.create = function create(properties) {
            return new RoundSettlementBroadcast(properties);
        };

        /**
         * Encodes the specified RoundSettlementBroadcast message. Does not implicitly {@link msg.RoundSettlementBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {msg.IRoundSettlementBroadcast} message RoundSettlementBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoundSettlementBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.settlementItem != null && message.settlementItem.length)
                for (var i = 0; i < message.settlementItem.length; ++i)
                    $root.msg.RoundSettlementBroadcast.SettlementItem.encode(message.settlementItem[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified RoundSettlementBroadcast message, length delimited. Does not implicitly {@link msg.RoundSettlementBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {msg.IRoundSettlementBroadcast} message RoundSettlementBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoundSettlementBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RoundSettlementBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.RoundSettlementBroadcast} RoundSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoundSettlementBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.RoundSettlementBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.settlementItem && message.settlementItem.length))
                        message.settlementItem = [];
                    message.settlementItem.push($root.msg.RoundSettlementBroadcast.SettlementItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RoundSettlementBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.RoundSettlementBroadcast} RoundSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoundSettlementBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RoundSettlementBroadcast message.
         * @function verify
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RoundSettlementBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.settlementItem != null && message.hasOwnProperty("settlementItem")) {
                if (!Array.isArray(message.settlementItem))
                    return "settlementItem: array expected";
                for (var i = 0; i < message.settlementItem.length; ++i) {
                    var error = $root.msg.RoundSettlementBroadcast.SettlementItem.verify(message.settlementItem[i]);
                    if (error)
                        return "settlementItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a RoundSettlementBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.RoundSettlementBroadcast} RoundSettlementBroadcast
         */
        RoundSettlementBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.RoundSettlementBroadcast)
                return object;
            var message = new $root.msg.RoundSettlementBroadcast();
            if (object.settlementItem) {
                if (!Array.isArray(object.settlementItem))
                    throw TypeError(".msg.RoundSettlementBroadcast.settlementItem: array expected");
                message.settlementItem = [];
                for (var i = 0; i < object.settlementItem.length; ++i) {
                    if (typeof object.settlementItem[i] !== "object")
                        throw TypeError(".msg.RoundSettlementBroadcast.settlementItem: object expected");
                    message.settlementItem[i] = $root.msg.RoundSettlementBroadcast.SettlementItem.fromObject(object.settlementItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a RoundSettlementBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.RoundSettlementBroadcast
         * @static
         * @param {msg.RoundSettlementBroadcast} message RoundSettlementBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RoundSettlementBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.settlementItem = [];
            if (message.settlementItem && message.settlementItem.length) {
                object.settlementItem = [];
                for (var j = 0; j < message.settlementItem.length; ++j)
                    object.settlementItem[j] = $root.msg.RoundSettlementBroadcast.SettlementItem.toObject(message.settlementItem[j], options);
            }
            return object;
        };

        /**
         * Converts this RoundSettlementBroadcast to JSON.
         * @function toJSON
         * @memberof msg.RoundSettlementBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RoundSettlementBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        RoundSettlementBroadcast.SettlementItem = (function() {

            /**
             * Properties of a SettlementItem.
             * @memberof msg.RoundSettlementBroadcast
             * @interface ISettlementItem
             * @property {number|null} [userId] SettlementItem userId
             * @property {number|null} [currScore] SettlementItem currScore
             * @property {number|null} [totalScore] SettlementItem totalScore
             * @property {number|null} [seatIndex] SettlementItem seatIndex
             * @property {number|null} [piaoX] SettlementItem piaoX
             * @property {number|null} [queMen] SettlementItem queMen
             * @property {boolean|null} [roomOwnerFlag] SettlementItem roomOwnerFlag
             * @property {boolean|null} [zhuangJiaFlag] SettlementItem zhuangJiaFlag
             * @property {boolean|null} [hu] SettlementItem hu
             * @property {boolean|null} [dianPao] SettlementItem dianPao
             * @property {boolean|null} [ziMo] SettlementItem ziMo
             * @property {Array.<msg.IKeyAndVal>|null} [huPattern] SettlementItem huPattern
             * @property {Array.<msg.IKeyAndVal>|null} [gangPattern] SettlementItem gangPattern
             * @property {Array.<number>|null} [mahjongInHand] SettlementItem mahjongInHand
             * @property {number|null} [mahjongHuOrZiMo] SettlementItem mahjongHuOrZiMo
             * @property {Array.<msg.IMahjongChiPengGang>|null} [mahjongChiPengGang] SettlementItem mahjongChiPengGang
             * @property {boolean|null} [tingPai] SettlementItem tingPai
             * @property {boolean|null} [huaZhu] SettlementItem huaZhu
             */

            /**
             * Constructs a new SettlementItem.
             * @memberof msg.RoundSettlementBroadcast
             * @classdesc Represents a SettlementItem.
             * @implements ISettlementItem
             * @constructor
             * @param {msg.RoundSettlementBroadcast.ISettlementItem=} [properties] Properties to set
             */
            function SettlementItem(properties) {
                this.huPattern = [];
                this.gangPattern = [];
                this.mahjongInHand = [];
                this.mahjongChiPengGang = [];
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * SettlementItem userId.
             * @member {number} userId
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.userId = 0;

            /**
             * SettlementItem currScore.
             * @member {number} currScore
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.currScore = 0;

            /**
             * SettlementItem totalScore.
             * @member {number} totalScore
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.totalScore = 0;

            /**
             * SettlementItem seatIndex.
             * @member {number} seatIndex
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.seatIndex = 0;

            /**
             * SettlementItem piaoX.
             * @member {number} piaoX
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.piaoX = 0;

            /**
             * SettlementItem queMen.
             * @member {number} queMen
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.queMen = 0;

            /**
             * SettlementItem roomOwnerFlag.
             * @member {boolean} roomOwnerFlag
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.roomOwnerFlag = false;

            /**
             * SettlementItem zhuangJiaFlag.
             * @member {boolean} zhuangJiaFlag
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.zhuangJiaFlag = false;

            /**
             * SettlementItem hu.
             * @member {boolean} hu
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.hu = false;

            /**
             * SettlementItem dianPao.
             * @member {boolean} dianPao
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.dianPao = false;

            /**
             * SettlementItem ziMo.
             * @member {boolean} ziMo
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.ziMo = false;

            /**
             * SettlementItem huPattern.
             * @member {Array.<msg.IKeyAndVal>} huPattern
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.huPattern = $util.emptyArray;

            /**
             * SettlementItem gangPattern.
             * @member {Array.<msg.IKeyAndVal>} gangPattern
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.gangPattern = $util.emptyArray;

            /**
             * SettlementItem mahjongInHand.
             * @member {Array.<number>} mahjongInHand
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.mahjongInHand = $util.emptyArray;

            /**
             * SettlementItem mahjongHuOrZiMo.
             * @member {number} mahjongHuOrZiMo
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.mahjongHuOrZiMo = 0;

            /**
             * SettlementItem mahjongChiPengGang.
             * @member {Array.<msg.IMahjongChiPengGang>} mahjongChiPengGang
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.mahjongChiPengGang = $util.emptyArray;

            /**
             * SettlementItem tingPai.
             * @member {boolean} tingPai
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.tingPai = false;

            /**
             * SettlementItem huaZhu.
             * @member {boolean} huaZhu
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.huaZhu = false;

            /**
             * Creates a new SettlementItem instance using the specified properties.
             * @function create
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoundSettlementBroadcast.ISettlementItem=} [properties] Properties to set
             * @returns {msg.RoundSettlementBroadcast.SettlementItem} SettlementItem instance
             */
            SettlementItem.create = function create(properties) {
                return new SettlementItem(properties);
            };

            /**
             * Encodes the specified SettlementItem message. Does not implicitly {@link msg.RoundSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @function encode
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoundSettlementBroadcast.ISettlementItem} message SettlementItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SettlementItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.currScore != null && message.hasOwnProperty("currScore"))
                    writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.currScore);
                if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                    writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.totalScore);
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.seatIndex);
                if (message.piaoX != null && message.hasOwnProperty("piaoX"))
                    writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.piaoX);
                if (message.queMen != null && message.hasOwnProperty("queMen"))
                    writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.queMen);
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    writer.uint32(/* id 7, wireType 0 =*/56).bool(message.roomOwnerFlag);
                if (message.zhuangJiaFlag != null && message.hasOwnProperty("zhuangJiaFlag"))
                    writer.uint32(/* id 8, wireType 0 =*/64).bool(message.zhuangJiaFlag);
                if (message.hu != null && message.hasOwnProperty("hu"))
                    writer.uint32(/* id 9, wireType 0 =*/72).bool(message.hu);
                if (message.dianPao != null && message.hasOwnProperty("dianPao"))
                    writer.uint32(/* id 10, wireType 0 =*/80).bool(message.dianPao);
                if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                    writer.uint32(/* id 11, wireType 0 =*/88).bool(message.ziMo);
                if (message.huPattern != null && message.huPattern.length)
                    for (var i = 0; i < message.huPattern.length; ++i)
                        $root.msg.KeyAndVal.encode(message.huPattern[i], writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
                if (message.gangPattern != null && message.gangPattern.length)
                    for (var i = 0; i < message.gangPattern.length; ++i)
                        $root.msg.KeyAndVal.encode(message.gangPattern[i], writer.uint32(/* id 13, wireType 2 =*/106).fork()).ldelim();
                if (message.mahjongInHand != null && message.mahjongInHand.length) {
                    writer.uint32(/* id 14, wireType 2 =*/114).fork();
                    for (var i = 0; i < message.mahjongInHand.length; ++i)
                        writer.sint32(message.mahjongInHand[i]);
                    writer.ldelim();
                }
                if (message.mahjongHuOrZiMo != null && message.hasOwnProperty("mahjongHuOrZiMo"))
                    writer.uint32(/* id 15, wireType 0 =*/120).sint32(message.mahjongHuOrZiMo);
                if (message.mahjongChiPengGang != null && message.mahjongChiPengGang.length)
                    for (var i = 0; i < message.mahjongChiPengGang.length; ++i)
                        $root.msg.MahjongChiPengGang.encode(message.mahjongChiPengGang[i], writer.uint32(/* id 16, wireType 2 =*/130).fork()).ldelim();
                if (message.tingPai != null && message.hasOwnProperty("tingPai"))
                    writer.uint32(/* id 17, wireType 0 =*/136).bool(message.tingPai);
                if (message.huaZhu != null && message.hasOwnProperty("huaZhu"))
                    writer.uint32(/* id 18, wireType 0 =*/144).bool(message.huaZhu);
                return writer;
            };

            /**
             * Encodes the specified SettlementItem message, length delimited. Does not implicitly {@link msg.RoundSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoundSettlementBroadcast.ISettlementItem} message SettlementItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SettlementItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a SettlementItem message from the specified reader or buffer.
             * @function decode
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.RoundSettlementBroadcast.SettlementItem} SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SettlementItem.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.RoundSettlementBroadcast.SettlementItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.currScore = reader.sint32();
                        break;
                    case 3:
                        message.totalScore = reader.sint32();
                        break;
                    case 4:
                        message.seatIndex = reader.sint32();
                        break;
                    case 5:
                        message.piaoX = reader.sint32();
                        break;
                    case 6:
                        message.queMen = reader.sint32();
                        break;
                    case 7:
                        message.roomOwnerFlag = reader.bool();
                        break;
                    case 8:
                        message.zhuangJiaFlag = reader.bool();
                        break;
                    case 9:
                        message.hu = reader.bool();
                        break;
                    case 10:
                        message.dianPao = reader.bool();
                        break;
                    case 11:
                        message.ziMo = reader.bool();
                        break;
                    case 12:
                        if (!(message.huPattern && message.huPattern.length))
                            message.huPattern = [];
                        message.huPattern.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                        break;
                    case 13:
                        if (!(message.gangPattern && message.gangPattern.length))
                            message.gangPattern = [];
                        message.gangPattern.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                        break;
                    case 14:
                        if (!(message.mahjongInHand && message.mahjongInHand.length))
                            message.mahjongInHand = [];
                        if ((tag & 7) === 2) {
                            var end2 = reader.uint32() + reader.pos;
                            while (reader.pos < end2)
                                message.mahjongInHand.push(reader.sint32());
                        } else
                            message.mahjongInHand.push(reader.sint32());
                        break;
                    case 15:
                        message.mahjongHuOrZiMo = reader.sint32();
                        break;
                    case 16:
                        if (!(message.mahjongChiPengGang && message.mahjongChiPengGang.length))
                            message.mahjongChiPengGang = [];
                        message.mahjongChiPengGang.push($root.msg.MahjongChiPengGang.decode(reader, reader.uint32()));
                        break;
                    case 17:
                        message.tingPai = reader.bool();
                        break;
                    case 18:
                        message.huaZhu = reader.bool();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a SettlementItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.RoundSettlementBroadcast.SettlementItem} SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SettlementItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a SettlementItem message.
             * @function verify
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            SettlementItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.currScore != null && message.hasOwnProperty("currScore"))
                    if (!$util.isInteger(message.currScore))
                        return "currScore: integer expected";
                if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                    if (!$util.isInteger(message.totalScore))
                        return "totalScore: integer expected";
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    if (!$util.isInteger(message.seatIndex))
                        return "seatIndex: integer expected";
                if (message.piaoX != null && message.hasOwnProperty("piaoX"))
                    if (!$util.isInteger(message.piaoX))
                        return "piaoX: integer expected";
                if (message.queMen != null && message.hasOwnProperty("queMen"))
                    if (!$util.isInteger(message.queMen))
                        return "queMen: integer expected";
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    if (typeof message.roomOwnerFlag !== "boolean")
                        return "roomOwnerFlag: boolean expected";
                if (message.zhuangJiaFlag != null && message.hasOwnProperty("zhuangJiaFlag"))
                    if (typeof message.zhuangJiaFlag !== "boolean")
                        return "zhuangJiaFlag: boolean expected";
                if (message.hu != null && message.hasOwnProperty("hu"))
                    if (typeof message.hu !== "boolean")
                        return "hu: boolean expected";
                if (message.dianPao != null && message.hasOwnProperty("dianPao"))
                    if (typeof message.dianPao !== "boolean")
                        return "dianPao: boolean expected";
                if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                    if (typeof message.ziMo !== "boolean")
                        return "ziMo: boolean expected";
                if (message.huPattern != null && message.hasOwnProperty("huPattern")) {
                    if (!Array.isArray(message.huPattern))
                        return "huPattern: array expected";
                    for (var i = 0; i < message.huPattern.length; ++i) {
                        var error = $root.msg.KeyAndVal.verify(message.huPattern[i]);
                        if (error)
                            return "huPattern." + error;
                    }
                }
                if (message.gangPattern != null && message.hasOwnProperty("gangPattern")) {
                    if (!Array.isArray(message.gangPattern))
                        return "gangPattern: array expected";
                    for (var i = 0; i < message.gangPattern.length; ++i) {
                        var error = $root.msg.KeyAndVal.verify(message.gangPattern[i]);
                        if (error)
                            return "gangPattern." + error;
                    }
                }
                if (message.mahjongInHand != null && message.hasOwnProperty("mahjongInHand")) {
                    if (!Array.isArray(message.mahjongInHand))
                        return "mahjongInHand: array expected";
                    for (var i = 0; i < message.mahjongInHand.length; ++i)
                        if (!$util.isInteger(message.mahjongInHand[i]))
                            return "mahjongInHand: integer[] expected";
                }
                if (message.mahjongHuOrZiMo != null && message.hasOwnProperty("mahjongHuOrZiMo"))
                    if (!$util.isInteger(message.mahjongHuOrZiMo))
                        return "mahjongHuOrZiMo: integer expected";
                if (message.mahjongChiPengGang != null && message.hasOwnProperty("mahjongChiPengGang")) {
                    if (!Array.isArray(message.mahjongChiPengGang))
                        return "mahjongChiPengGang: array expected";
                    for (var i = 0; i < message.mahjongChiPengGang.length; ++i) {
                        var error = $root.msg.MahjongChiPengGang.verify(message.mahjongChiPengGang[i]);
                        if (error)
                            return "mahjongChiPengGang." + error;
                    }
                }
                if (message.tingPai != null && message.hasOwnProperty("tingPai"))
                    if (typeof message.tingPai !== "boolean")
                        return "tingPai: boolean expected";
                if (message.huaZhu != null && message.hasOwnProperty("huaZhu"))
                    if (typeof message.huaZhu !== "boolean")
                        return "huaZhu: boolean expected";
                return null;
            };

            /**
             * Creates a SettlementItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.RoundSettlementBroadcast.SettlementItem} SettlementItem
             */
            SettlementItem.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.RoundSettlementBroadcast.SettlementItem)
                    return object;
                var message = new $root.msg.RoundSettlementBroadcast.SettlementItem();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.currScore != null)
                    message.currScore = object.currScore | 0;
                if (object.totalScore != null)
                    message.totalScore = object.totalScore | 0;
                if (object.seatIndex != null)
                    message.seatIndex = object.seatIndex | 0;
                if (object.piaoX != null)
                    message.piaoX = object.piaoX | 0;
                if (object.queMen != null)
                    message.queMen = object.queMen | 0;
                if (object.roomOwnerFlag != null)
                    message.roomOwnerFlag = Boolean(object.roomOwnerFlag);
                if (object.zhuangJiaFlag != null)
                    message.zhuangJiaFlag = Boolean(object.zhuangJiaFlag);
                if (object.hu != null)
                    message.hu = Boolean(object.hu);
                if (object.dianPao != null)
                    message.dianPao = Boolean(object.dianPao);
                if (object.ziMo != null)
                    message.ziMo = Boolean(object.ziMo);
                if (object.huPattern) {
                    if (!Array.isArray(object.huPattern))
                        throw TypeError(".msg.RoundSettlementBroadcast.SettlementItem.huPattern: array expected");
                    message.huPattern = [];
                    for (var i = 0; i < object.huPattern.length; ++i) {
                        if (typeof object.huPattern[i] !== "object")
                            throw TypeError(".msg.RoundSettlementBroadcast.SettlementItem.huPattern: object expected");
                        message.huPattern[i] = $root.msg.KeyAndVal.fromObject(object.huPattern[i]);
                    }
                }
                if (object.gangPattern) {
                    if (!Array.isArray(object.gangPattern))
                        throw TypeError(".msg.RoundSettlementBroadcast.SettlementItem.gangPattern: array expected");
                    message.gangPattern = [];
                    for (var i = 0; i < object.gangPattern.length; ++i) {
                        if (typeof object.gangPattern[i] !== "object")
                            throw TypeError(".msg.RoundSettlementBroadcast.SettlementItem.gangPattern: object expected");
                        message.gangPattern[i] = $root.msg.KeyAndVal.fromObject(object.gangPattern[i]);
                    }
                }
                if (object.mahjongInHand) {
                    if (!Array.isArray(object.mahjongInHand))
                        throw TypeError(".msg.RoundSettlementBroadcast.SettlementItem.mahjongInHand: array expected");
                    message.mahjongInHand = [];
                    for (var i = 0; i < object.mahjongInHand.length; ++i)
                        message.mahjongInHand[i] = object.mahjongInHand[i] | 0;
                }
                if (object.mahjongHuOrZiMo != null)
                    message.mahjongHuOrZiMo = object.mahjongHuOrZiMo | 0;
                if (object.mahjongChiPengGang) {
                    if (!Array.isArray(object.mahjongChiPengGang))
                        throw TypeError(".msg.RoundSettlementBroadcast.SettlementItem.mahjongChiPengGang: array expected");
                    message.mahjongChiPengGang = [];
                    for (var i = 0; i < object.mahjongChiPengGang.length; ++i) {
                        if (typeof object.mahjongChiPengGang[i] !== "object")
                            throw TypeError(".msg.RoundSettlementBroadcast.SettlementItem.mahjongChiPengGang: object expected");
                        message.mahjongChiPengGang[i] = $root.msg.MahjongChiPengGang.fromObject(object.mahjongChiPengGang[i]);
                    }
                }
                if (object.tingPai != null)
                    message.tingPai = Boolean(object.tingPai);
                if (object.huaZhu != null)
                    message.huaZhu = Boolean(object.huaZhu);
                return message;
            };

            /**
             * Creates a plain object from a SettlementItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoundSettlementBroadcast.SettlementItem} message SettlementItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            SettlementItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.arrays || options.defaults) {
                    object.huPattern = [];
                    object.gangPattern = [];
                    object.mahjongInHand = [];
                    object.mahjongChiPengGang = [];
                }
                if (options.defaults) {
                    object.userId = 0;
                    object.currScore = 0;
                    object.totalScore = 0;
                    object.seatIndex = 0;
                    object.piaoX = 0;
                    object.queMen = 0;
                    object.roomOwnerFlag = false;
                    object.zhuangJiaFlag = false;
                    object.hu = false;
                    object.dianPao = false;
                    object.ziMo = false;
                    object.mahjongHuOrZiMo = 0;
                    object.tingPai = false;
                    object.huaZhu = false;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.currScore != null && message.hasOwnProperty("currScore"))
                    object.currScore = message.currScore;
                if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                    object.totalScore = message.totalScore;
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    object.seatIndex = message.seatIndex;
                if (message.piaoX != null && message.hasOwnProperty("piaoX"))
                    object.piaoX = message.piaoX;
                if (message.queMen != null && message.hasOwnProperty("queMen"))
                    object.queMen = message.queMen;
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    object.roomOwnerFlag = message.roomOwnerFlag;
                if (message.zhuangJiaFlag != null && message.hasOwnProperty("zhuangJiaFlag"))
                    object.zhuangJiaFlag = message.zhuangJiaFlag;
                if (message.hu != null && message.hasOwnProperty("hu"))
                    object.hu = message.hu;
                if (message.dianPao != null && message.hasOwnProperty("dianPao"))
                    object.dianPao = message.dianPao;
                if (message.ziMo != null && message.hasOwnProperty("ziMo"))
                    object.ziMo = message.ziMo;
                if (message.huPattern && message.huPattern.length) {
                    object.huPattern = [];
                    for (var j = 0; j < message.huPattern.length; ++j)
                        object.huPattern[j] = $root.msg.KeyAndVal.toObject(message.huPattern[j], options);
                }
                if (message.gangPattern && message.gangPattern.length) {
                    object.gangPattern = [];
                    for (var j = 0; j < message.gangPattern.length; ++j)
                        object.gangPattern[j] = $root.msg.KeyAndVal.toObject(message.gangPattern[j], options);
                }
                if (message.mahjongInHand && message.mahjongInHand.length) {
                    object.mahjongInHand = [];
                    for (var j = 0; j < message.mahjongInHand.length; ++j)
                        object.mahjongInHand[j] = message.mahjongInHand[j];
                }
                if (message.mahjongHuOrZiMo != null && message.hasOwnProperty("mahjongHuOrZiMo"))
                    object.mahjongHuOrZiMo = message.mahjongHuOrZiMo;
                if (message.mahjongChiPengGang && message.mahjongChiPengGang.length) {
                    object.mahjongChiPengGang = [];
                    for (var j = 0; j < message.mahjongChiPengGang.length; ++j)
                        object.mahjongChiPengGang[j] = $root.msg.MahjongChiPengGang.toObject(message.mahjongChiPengGang[j], options);
                }
                if (message.tingPai != null && message.hasOwnProperty("tingPai"))
                    object.tingPai = message.tingPai;
                if (message.huaZhu != null && message.hasOwnProperty("huaZhu"))
                    object.huaZhu = message.huaZhu;
                return object;
            };

            /**
             * Converts this SettlementItem to JSON.
             * @function toJSON
             * @memberof msg.RoundSettlementBroadcast.SettlementItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            SettlementItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return SettlementItem;
        })();

        return RoundSettlementBroadcast;
    })();

    msg.RoomSettlementBroadcast = (function() {

        /**
         * Properties of a RoomSettlementBroadcast.
         * @memberof msg
         * @interface IRoomSettlementBroadcast
         * @property {Array.<msg.RoomSettlementBroadcast.ISettlementItem>|null} [settlementItem] RoomSettlementBroadcast settlementItem
         */

        /**
         * Constructs a new RoomSettlementBroadcast.
         * @memberof msg
         * @classdesc Represents a RoomSettlementBroadcast.
         * @implements IRoomSettlementBroadcast
         * @constructor
         * @param {msg.IRoomSettlementBroadcast=} [properties] Properties to set
         */
        function RoomSettlementBroadcast(properties) {
            this.settlementItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RoomSettlementBroadcast settlementItem.
         * @member {Array.<msg.RoomSettlementBroadcast.ISettlementItem>} settlementItem
         * @memberof msg.RoomSettlementBroadcast
         * @instance
         */
        RoomSettlementBroadcast.prototype.settlementItem = $util.emptyArray;

        /**
         * Creates a new RoomSettlementBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {msg.IRoomSettlementBroadcast=} [properties] Properties to set
         * @returns {msg.RoomSettlementBroadcast} RoomSettlementBroadcast instance
         */
        RoomSettlementBroadcast.create = function create(properties) {
            return new RoomSettlementBroadcast(properties);
        };

        /**
         * Encodes the specified RoomSettlementBroadcast message. Does not implicitly {@link msg.RoomSettlementBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {msg.IRoomSettlementBroadcast} message RoomSettlementBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomSettlementBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.settlementItem != null && message.settlementItem.length)
                for (var i = 0; i < message.settlementItem.length; ++i)
                    $root.msg.RoomSettlementBroadcast.SettlementItem.encode(message.settlementItem[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified RoomSettlementBroadcast message, length delimited. Does not implicitly {@link msg.RoomSettlementBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {msg.IRoomSettlementBroadcast} message RoomSettlementBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RoomSettlementBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RoomSettlementBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.RoomSettlementBroadcast} RoomSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoomSettlementBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.RoomSettlementBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.settlementItem && message.settlementItem.length))
                        message.settlementItem = [];
                    message.settlementItem.push($root.msg.RoomSettlementBroadcast.SettlementItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RoomSettlementBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.RoomSettlementBroadcast} RoomSettlementBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RoomSettlementBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RoomSettlementBroadcast message.
         * @function verify
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RoomSettlementBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.settlementItem != null && message.hasOwnProperty("settlementItem")) {
                if (!Array.isArray(message.settlementItem))
                    return "settlementItem: array expected";
                for (var i = 0; i < message.settlementItem.length; ++i) {
                    var error = $root.msg.RoomSettlementBroadcast.SettlementItem.verify(message.settlementItem[i]);
                    if (error)
                        return "settlementItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a RoomSettlementBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.RoomSettlementBroadcast} RoomSettlementBroadcast
         */
        RoomSettlementBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.RoomSettlementBroadcast)
                return object;
            var message = new $root.msg.RoomSettlementBroadcast();
            if (object.settlementItem) {
                if (!Array.isArray(object.settlementItem))
                    throw TypeError(".msg.RoomSettlementBroadcast.settlementItem: array expected");
                message.settlementItem = [];
                for (var i = 0; i < object.settlementItem.length; ++i) {
                    if (typeof object.settlementItem[i] !== "object")
                        throw TypeError(".msg.RoomSettlementBroadcast.settlementItem: object expected");
                    message.settlementItem[i] = $root.msg.RoomSettlementBroadcast.SettlementItem.fromObject(object.settlementItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a RoomSettlementBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.RoomSettlementBroadcast
         * @static
         * @param {msg.RoomSettlementBroadcast} message RoomSettlementBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RoomSettlementBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.settlementItem = [];
            if (message.settlementItem && message.settlementItem.length) {
                object.settlementItem = [];
                for (var j = 0; j < message.settlementItem.length; ++j)
                    object.settlementItem[j] = $root.msg.RoomSettlementBroadcast.SettlementItem.toObject(message.settlementItem[j], options);
            }
            return object;
        };

        /**
         * Converts this RoomSettlementBroadcast to JSON.
         * @function toJSON
         * @memberof msg.RoomSettlementBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RoomSettlementBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        RoomSettlementBroadcast.SettlementItem = (function() {

            /**
             * Properties of a SettlementItem.
             * @memberof msg.RoomSettlementBroadcast
             * @interface ISettlementItem
             * @property {number|null} [userId] SettlementItem userId
             * @property {number|null} [seatIndex] SettlementItem seatIndex
             * @property {boolean|null} [roomOwnerFlag] SettlementItem roomOwnerFlag
             * @property {number|null} [zuoZhuangTimez] SettlementItem zuoZhuangTimez
             * @property {number|null} [ziMoTimez] SettlementItem ziMoTimez
             * @property {number|null} [dianPaoTimez] SettlementItem dianPaoTimez
             * @property {number|null} [huPaiTimez] SettlementItem huPaiTimez
             * @property {number|null} [mingGangTimez] SettlementItem mingGangTimez
             * @property {number|null} [anGangTimez] SettlementItem anGangTimez
             * @property {number|null} [totalScore] SettlementItem totalScore
             * @property {boolean|null} [bigWinner] SettlementItem bigWinner
             */

            /**
             * Constructs a new SettlementItem.
             * @memberof msg.RoomSettlementBroadcast
             * @classdesc Represents a SettlementItem.
             * @implements ISettlementItem
             * @constructor
             * @param {msg.RoomSettlementBroadcast.ISettlementItem=} [properties] Properties to set
             */
            function SettlementItem(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null)
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * SettlementItem userId.
             * @member {number} userId
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.userId = 0;

            /**
             * SettlementItem seatIndex.
             * @member {number} seatIndex
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.seatIndex = 0;

            /**
             * SettlementItem roomOwnerFlag.
             * @member {boolean} roomOwnerFlag
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.roomOwnerFlag = false;

            /**
             * SettlementItem zuoZhuangTimez.
             * @member {number} zuoZhuangTimez
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.zuoZhuangTimez = 0;

            /**
             * SettlementItem ziMoTimez.
             * @member {number} ziMoTimez
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.ziMoTimez = 0;

            /**
             * SettlementItem dianPaoTimez.
             * @member {number} dianPaoTimez
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.dianPaoTimez = 0;

            /**
             * SettlementItem huPaiTimez.
             * @member {number} huPaiTimez
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.huPaiTimez = 0;

            /**
             * SettlementItem mingGangTimez.
             * @member {number} mingGangTimez
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.mingGangTimez = 0;

            /**
             * SettlementItem anGangTimez.
             * @member {number} anGangTimez
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.anGangTimez = 0;

            /**
             * SettlementItem totalScore.
             * @member {number} totalScore
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.totalScore = 0;

            /**
             * SettlementItem bigWinner.
             * @member {boolean} bigWinner
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             */
            SettlementItem.prototype.bigWinner = false;

            /**
             * Creates a new SettlementItem instance using the specified properties.
             * @function create
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoomSettlementBroadcast.ISettlementItem=} [properties] Properties to set
             * @returns {msg.RoomSettlementBroadcast.SettlementItem} SettlementItem instance
             */
            SettlementItem.create = function create(properties) {
                return new SettlementItem(properties);
            };

            /**
             * Encodes the specified SettlementItem message. Does not implicitly {@link msg.RoomSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @function encode
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoomSettlementBroadcast.ISettlementItem} message SettlementItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SettlementItem.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.userId != null && message.hasOwnProperty("userId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.seatIndex);
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    writer.uint32(/* id 3, wireType 0 =*/24).bool(message.roomOwnerFlag);
                if (message.zuoZhuangTimez != null && message.hasOwnProperty("zuoZhuangTimez"))
                    writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.zuoZhuangTimez);
                if (message.ziMoTimez != null && message.hasOwnProperty("ziMoTimez"))
                    writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.ziMoTimez);
                if (message.dianPaoTimez != null && message.hasOwnProperty("dianPaoTimez"))
                    writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.dianPaoTimez);
                if (message.huPaiTimez != null && message.hasOwnProperty("huPaiTimez"))
                    writer.uint32(/* id 7, wireType 0 =*/56).sint32(message.huPaiTimez);
                if (message.mingGangTimez != null && message.hasOwnProperty("mingGangTimez"))
                    writer.uint32(/* id 8, wireType 0 =*/64).sint32(message.mingGangTimez);
                if (message.anGangTimez != null && message.hasOwnProperty("anGangTimez"))
                    writer.uint32(/* id 9, wireType 0 =*/72).sint32(message.anGangTimez);
                if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                    writer.uint32(/* id 10, wireType 0 =*/80).sint32(message.totalScore);
                if (message.bigWinner != null && message.hasOwnProperty("bigWinner"))
                    writer.uint32(/* id 11, wireType 0 =*/88).bool(message.bigWinner);
                return writer;
            };

            /**
             * Encodes the specified SettlementItem message, length delimited. Does not implicitly {@link msg.RoomSettlementBroadcast.SettlementItem.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoomSettlementBroadcast.ISettlementItem} message SettlementItem message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SettlementItem.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a SettlementItem message from the specified reader or buffer.
             * @function decode
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.RoomSettlementBroadcast.SettlementItem} SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SettlementItem.decode = function decode(reader, length) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.RoomSettlementBroadcast.SettlementItem();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    switch (tag >>> 3) {
                    case 1:
                        message.userId = reader.sint32();
                        break;
                    case 2:
                        message.seatIndex = reader.sint32();
                        break;
                    case 3:
                        message.roomOwnerFlag = reader.bool();
                        break;
                    case 4:
                        message.zuoZhuangTimez = reader.sint32();
                        break;
                    case 5:
                        message.ziMoTimez = reader.sint32();
                        break;
                    case 6:
                        message.dianPaoTimez = reader.sint32();
                        break;
                    case 7:
                        message.huPaiTimez = reader.sint32();
                        break;
                    case 8:
                        message.mingGangTimez = reader.sint32();
                        break;
                    case 9:
                        message.anGangTimez = reader.sint32();
                        break;
                    case 10:
                        message.totalScore = reader.sint32();
                        break;
                    case 11:
                        message.bigWinner = reader.bool();
                        break;
                    default:
                        reader.skipType(tag & 7);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a SettlementItem message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.RoomSettlementBroadcast.SettlementItem} SettlementItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SettlementItem.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a SettlementItem message.
             * @function verify
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            SettlementItem.verify = function verify(message) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (message.userId != null && message.hasOwnProperty("userId"))
                    if (!$util.isInteger(message.userId))
                        return "userId: integer expected";
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    if (!$util.isInteger(message.seatIndex))
                        return "seatIndex: integer expected";
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    if (typeof message.roomOwnerFlag !== "boolean")
                        return "roomOwnerFlag: boolean expected";
                if (message.zuoZhuangTimez != null && message.hasOwnProperty("zuoZhuangTimez"))
                    if (!$util.isInteger(message.zuoZhuangTimez))
                        return "zuoZhuangTimez: integer expected";
                if (message.ziMoTimez != null && message.hasOwnProperty("ziMoTimez"))
                    if (!$util.isInteger(message.ziMoTimez))
                        return "ziMoTimez: integer expected";
                if (message.dianPaoTimez != null && message.hasOwnProperty("dianPaoTimez"))
                    if (!$util.isInteger(message.dianPaoTimez))
                        return "dianPaoTimez: integer expected";
                if (message.huPaiTimez != null && message.hasOwnProperty("huPaiTimez"))
                    if (!$util.isInteger(message.huPaiTimez))
                        return "huPaiTimez: integer expected";
                if (message.mingGangTimez != null && message.hasOwnProperty("mingGangTimez"))
                    if (!$util.isInteger(message.mingGangTimez))
                        return "mingGangTimez: integer expected";
                if (message.anGangTimez != null && message.hasOwnProperty("anGangTimez"))
                    if (!$util.isInteger(message.anGangTimez))
                        return "anGangTimez: integer expected";
                if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                    if (!$util.isInteger(message.totalScore))
                        return "totalScore: integer expected";
                if (message.bigWinner != null && message.hasOwnProperty("bigWinner"))
                    if (typeof message.bigWinner !== "boolean")
                        return "bigWinner: boolean expected";
                return null;
            };

            /**
             * Creates a SettlementItem message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.RoomSettlementBroadcast.SettlementItem} SettlementItem
             */
            SettlementItem.fromObject = function fromObject(object) {
                if (object instanceof $root.msg.RoomSettlementBroadcast.SettlementItem)
                    return object;
                var message = new $root.msg.RoomSettlementBroadcast.SettlementItem();
                if (object.userId != null)
                    message.userId = object.userId | 0;
                if (object.seatIndex != null)
                    message.seatIndex = object.seatIndex | 0;
                if (object.roomOwnerFlag != null)
                    message.roomOwnerFlag = Boolean(object.roomOwnerFlag);
                if (object.zuoZhuangTimez != null)
                    message.zuoZhuangTimez = object.zuoZhuangTimez | 0;
                if (object.ziMoTimez != null)
                    message.ziMoTimez = object.ziMoTimez | 0;
                if (object.dianPaoTimez != null)
                    message.dianPaoTimez = object.dianPaoTimez | 0;
                if (object.huPaiTimez != null)
                    message.huPaiTimez = object.huPaiTimez | 0;
                if (object.mingGangTimez != null)
                    message.mingGangTimez = object.mingGangTimez | 0;
                if (object.anGangTimez != null)
                    message.anGangTimez = object.anGangTimez | 0;
                if (object.totalScore != null)
                    message.totalScore = object.totalScore | 0;
                if (object.bigWinner != null)
                    message.bigWinner = Boolean(object.bigWinner);
                return message;
            };

            /**
             * Creates a plain object from a SettlementItem message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @static
             * @param {msg.RoomSettlementBroadcast.SettlementItem} message SettlementItem
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            SettlementItem.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    object.userId = 0;
                    object.seatIndex = 0;
                    object.roomOwnerFlag = false;
                    object.zuoZhuangTimez = 0;
                    object.ziMoTimez = 0;
                    object.dianPaoTimez = 0;
                    object.huPaiTimez = 0;
                    object.mingGangTimez = 0;
                    object.anGangTimez = 0;
                    object.totalScore = 0;
                    object.bigWinner = false;
                }
                if (message.userId != null && message.hasOwnProperty("userId"))
                    object.userId = message.userId;
                if (message.seatIndex != null && message.hasOwnProperty("seatIndex"))
                    object.seatIndex = message.seatIndex;
                if (message.roomOwnerFlag != null && message.hasOwnProperty("roomOwnerFlag"))
                    object.roomOwnerFlag = message.roomOwnerFlag;
                if (message.zuoZhuangTimez != null && message.hasOwnProperty("zuoZhuangTimez"))
                    object.zuoZhuangTimez = message.zuoZhuangTimez;
                if (message.ziMoTimez != null && message.hasOwnProperty("ziMoTimez"))
                    object.ziMoTimez = message.ziMoTimez;
                if (message.dianPaoTimez != null && message.hasOwnProperty("dianPaoTimez"))
                    object.dianPaoTimez = message.dianPaoTimez;
                if (message.huPaiTimez != null && message.hasOwnProperty("huPaiTimez"))
                    object.huPaiTimez = message.huPaiTimez;
                if (message.mingGangTimez != null && message.hasOwnProperty("mingGangTimez"))
                    object.mingGangTimez = message.mingGangTimez;
                if (message.anGangTimez != null && message.hasOwnProperty("anGangTimez"))
                    object.anGangTimez = message.anGangTimez;
                if (message.totalScore != null && message.hasOwnProperty("totalScore"))
                    object.totalScore = message.totalScore;
                if (message.bigWinner != null && message.hasOwnProperty("bigWinner"))
                    object.bigWinner = message.bigWinner;
                return object;
            };

            /**
             * Converts this SettlementItem to JSON.
             * @function toJSON
             * @memberof msg.RoomSettlementBroadcast.SettlementItem
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            SettlementItem.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            return SettlementItem;
        })();

        return RoomSettlementBroadcast;
    })();

    msg.PlayerOnlineStatusBroadcast = (function() {

        /**
         * Properties of a PlayerOnlineStatusBroadcast.
         * @memberof msg
         * @interface IPlayerOnlineStatusBroadcast
         * @property {number|null} [userId] PlayerOnlineStatusBroadcast userId
         * @property {boolean|null} [offlineFlag] PlayerOnlineStatusBroadcast offlineFlag
         */

        /**
         * Constructs a new PlayerOnlineStatusBroadcast.
         * @memberof msg
         * @classdesc Represents a PlayerOnlineStatusBroadcast.
         * @implements IPlayerOnlineStatusBroadcast
         * @constructor
         * @param {msg.IPlayerOnlineStatusBroadcast=} [properties] Properties to set
         */
        function PlayerOnlineStatusBroadcast(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlayerOnlineStatusBroadcast userId.
         * @member {number} userId
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @instance
         */
        PlayerOnlineStatusBroadcast.prototype.userId = 0;

        /**
         * PlayerOnlineStatusBroadcast offlineFlag.
         * @member {boolean} offlineFlag
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @instance
         */
        PlayerOnlineStatusBroadcast.prototype.offlineFlag = false;

        /**
         * Creates a new PlayerOnlineStatusBroadcast instance using the specified properties.
         * @function create
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {msg.IPlayerOnlineStatusBroadcast=} [properties] Properties to set
         * @returns {msg.PlayerOnlineStatusBroadcast} PlayerOnlineStatusBroadcast instance
         */
        PlayerOnlineStatusBroadcast.create = function create(properties) {
            return new PlayerOnlineStatusBroadcast(properties);
        };

        /**
         * Encodes the specified PlayerOnlineStatusBroadcast message. Does not implicitly {@link msg.PlayerOnlineStatusBroadcast.verify|verify} messages.
         * @function encode
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {msg.IPlayerOnlineStatusBroadcast} message PlayerOnlineStatusBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerOnlineStatusBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.offlineFlag != null && message.hasOwnProperty("offlineFlag"))
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.offlineFlag);
            return writer;
        };

        /**
         * Encodes the specified PlayerOnlineStatusBroadcast message, length delimited. Does not implicitly {@link msg.PlayerOnlineStatusBroadcast.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {msg.IPlayerOnlineStatusBroadcast} message PlayerOnlineStatusBroadcast message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlayerOnlineStatusBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlayerOnlineStatusBroadcast message from the specified reader or buffer.
         * @function decode
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.PlayerOnlineStatusBroadcast} PlayerOnlineStatusBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerOnlineStatusBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.PlayerOnlineStatusBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.sint32();
                    break;
                case 2:
                    message.offlineFlag = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PlayerOnlineStatusBroadcast message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.PlayerOnlineStatusBroadcast} PlayerOnlineStatusBroadcast
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlayerOnlineStatusBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlayerOnlineStatusBroadcast message.
         * @function verify
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlayerOnlineStatusBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.offlineFlag != null && message.hasOwnProperty("offlineFlag"))
                if (typeof message.offlineFlag !== "boolean")
                    return "offlineFlag: boolean expected";
            return null;
        };

        /**
         * Creates a PlayerOnlineStatusBroadcast message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.PlayerOnlineStatusBroadcast} PlayerOnlineStatusBroadcast
         */
        PlayerOnlineStatusBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.PlayerOnlineStatusBroadcast)
                return object;
            var message = new $root.msg.PlayerOnlineStatusBroadcast();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.offlineFlag != null)
                message.offlineFlag = Boolean(object.offlineFlag);
            return message;
        };

        /**
         * Creates a plain object from a PlayerOnlineStatusBroadcast message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @static
         * @param {msg.PlayerOnlineStatusBroadcast} message PlayerOnlineStatusBroadcast
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlayerOnlineStatusBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.offlineFlag = false;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.offlineFlag != null && message.hasOwnProperty("offlineFlag"))
                object.offlineFlag = message.offlineFlag;
            return object;
        };

        /**
         * Converts this PlayerOnlineStatusBroadcast to JSON.
         * @function toJSON
         * @memberof msg.PlayerOnlineStatusBroadcast
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlayerOnlineStatusBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return PlayerOnlineStatusBroadcast;
    })();

    msg.DingQueCmd = (function() {

        /**
         * Properties of a DingQueCmd.
         * @memberof msg
         * @interface IDingQueCmd
         * @property {number|null} [suit] DingQueCmd suit
         * @property {number|null} [roundIndex] DingQueCmd roundIndex
         */

        /**
         * Constructs a new DingQueCmd.
         * @memberof msg
         * @classdesc Represents a DingQueCmd.
         * @implements IDingQueCmd
         * @constructor
         * @param {msg.IDingQueCmd=} [properties] Properties to set
         */
        function DingQueCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DingQueCmd suit.
         * @member {number} suit
         * @memberof msg.DingQueCmd
         * @instance
         */
        DingQueCmd.prototype.suit = 0;

        /**
         * DingQueCmd roundIndex.
         * @member {number} roundIndex
         * @memberof msg.DingQueCmd
         * @instance
         */
        DingQueCmd.prototype.roundIndex = 0;

        DingQueCmd.create = function create(properties) {
            return new DingQueCmd(properties);
        };

        DingQueCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.suit != null && message.hasOwnProperty("suit"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.suit);
            if (message.roundIndex != null && message.hasOwnProperty("roundIndex"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.roundIndex);
            return writer;
        };

        DingQueCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        DingQueCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.DingQueCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.suit = reader.sint32();
                    break;
                case 2:
                    message.roundIndex = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        DingQueCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        DingQueCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.suit != null && message.hasOwnProperty("suit"))
                if (!$util.isInteger(message.suit))
                    return "suit: integer expected";
            if (message.roundIndex != null && message.hasOwnProperty("roundIndex"))
                if (!$util.isInteger(message.roundIndex))
                    return "roundIndex: integer expected";
            return null;
        };

        DingQueCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.DingQueCmd)
                return object;
            var message = new $root.msg.DingQueCmd();
            if (object.suit != null)
                message.suit = object.suit | 0;
            if (object.roundIndex != null)
                message.roundIndex = object.roundIndex | 0;
            return message;
        };

        DingQueCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.suit = 0;
                object.roundIndex = 0;
            }
            if (message.suit != null && message.hasOwnProperty("suit"))
                object.suit = message.suit;
            if (message.roundIndex != null && message.hasOwnProperty("roundIndex"))
                object.roundIndex = message.roundIndex;
            return object;
        };

        DingQueCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return DingQueCmd;
    })();

    msg.OpeningPhaseBroadcast = (function() {

        /**
         * Properties of a OpeningPhaseBroadcast.
         * @memberof msg
         * @interface IOpeningPhaseBroadcast
         * @property {number|null} [phase] OpeningPhaseBroadcast phase
         * @property {number|null} [remainTime] OpeningPhaseBroadcast remainTime
         * @property {number|null} [dice] OpeningPhaseBroadcast dice
         * @property {number|null} [direction] OpeningPhaseBroadcast direction
         * @property {Array.<number>|null} [selectedUserId] OpeningPhaseBroadcast selectedUserId
         * @property {number|null} [roundIndex] OpeningPhaseBroadcast roundIndex
         */

        /**
         * Constructs a new OpeningPhaseBroadcast.
         * @memberof msg
         * @classdesc Represents a OpeningPhaseBroadcast.
         * @implements IOpeningPhaseBroadcast
         * @constructor
         * @param {msg.IOpeningPhaseBroadcast=} [properties] Properties to set
         */
        function OpeningPhaseBroadcast(properties) {
            this.selectedUserId = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * OpeningPhaseBroadcast phase.
         * @member {number} phase
         * @memberof msg.OpeningPhaseBroadcast
         * @instance
         */
        OpeningPhaseBroadcast.prototype.phase = 0;

        /**
         * OpeningPhaseBroadcast remainTime.
         * @member {number} remainTime
         * @memberof msg.OpeningPhaseBroadcast
         * @instance
         */
        OpeningPhaseBroadcast.prototype.remainTime = 0;

        /**
         * OpeningPhaseBroadcast dice.
         * @member {number} dice
         * @memberof msg.OpeningPhaseBroadcast
         * @instance
         */
        OpeningPhaseBroadcast.prototype.dice = 0;

        /**
         * OpeningPhaseBroadcast direction.
         * @member {number} direction
         * @memberof msg.OpeningPhaseBroadcast
         * @instance
         */
        OpeningPhaseBroadcast.prototype.direction = 0;

        /**
         * OpeningPhaseBroadcast selectedUserId.
         * @member {Array.<number>} selectedUserId
         * @memberof msg.OpeningPhaseBroadcast
         * @instance
         */
        OpeningPhaseBroadcast.prototype.selectedUserId = $util.emptyArray;

        /**
         * OpeningPhaseBroadcast roundIndex.
         * @member {number} roundIndex
         * @memberof msg.OpeningPhaseBroadcast
         * @instance
         */
        OpeningPhaseBroadcast.prototype.roundIndex = 0;

        OpeningPhaseBroadcast.create = function create(properties) {
            return new OpeningPhaseBroadcast(properties);
        };

        OpeningPhaseBroadcast.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.phase != null && message.hasOwnProperty("phase"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.phase);
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.remainTime);
            if (message.dice != null && message.hasOwnProperty("dice"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.dice);
            if (message.direction != null && message.hasOwnProperty("direction"))
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.direction);
            if (message.selectedUserId != null && message.selectedUserId.length) {
                writer.uint32(/* id 5, wireType 2 =*/42).fork();
                for (var i = 0; i < message.selectedUserId.length; ++i)
                    writer.sint32(message.selectedUserId[i]);
                writer.ldelim();
            }
            if (message.roundIndex != null && message.hasOwnProperty("roundIndex"))
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.roundIndex);
            return writer;
        };

        OpeningPhaseBroadcast.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        OpeningPhaseBroadcast.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.OpeningPhaseBroadcast();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.phase = reader.sint32();
                    break;
                case 2:
                    message.remainTime = reader.sint32();
                    break;
                case 3:
                    message.dice = reader.sint32();
                    break;
                case 4:
                    message.direction = reader.sint32();
                    break;
                case 5:
                    if (!(message.selectedUserId && message.selectedUserId.length))
                        message.selectedUserId = [];
                    if ((tag & 7) === 2) {
                        var end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2)
                            message.selectedUserId.push(reader.sint32());
                    } else
                        message.selectedUserId.push(reader.sint32());
                    break;
                case 6:
                    message.roundIndex = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        OpeningPhaseBroadcast.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        OpeningPhaseBroadcast.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.phase != null && message.hasOwnProperty("phase"))
                if (!$util.isInteger(message.phase))
                    return "phase: integer expected";
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                if (!$util.isInteger(message.remainTime))
                    return "remainTime: integer expected";
            if (message.dice != null && message.hasOwnProperty("dice"))
                if (!$util.isInteger(message.dice))
                    return "dice: integer expected";
            if (message.direction != null && message.hasOwnProperty("direction"))
                if (!$util.isInteger(message.direction))
                    return "direction: integer expected";
            if (message.selectedUserId != null && message.hasOwnProperty("selectedUserId")) {
                if (!Array.isArray(message.selectedUserId))
                    return "selectedUserId: array expected";
                for (var i = 0; i < message.selectedUserId.length; ++i)
                    if (!$util.isInteger(message.selectedUserId[i]))
                        return "selectedUserId: integer[] expected";
            }
            if (message.roundIndex != null && message.hasOwnProperty("roundIndex"))
                if (!$util.isInteger(message.roundIndex))
                    return "roundIndex: integer expected";
            return null;
        };

        OpeningPhaseBroadcast.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.OpeningPhaseBroadcast)
                return object;
            var message = new $root.msg.OpeningPhaseBroadcast();
            if (object.phase != null)
                message.phase = object.phase | 0;
            if (object.remainTime != null)
                message.remainTime = object.remainTime | 0;
            if (object.dice != null)
                message.dice = object.dice | 0;
            if (object.direction != null)
                message.direction = object.direction | 0;
            if (object.selectedUserId) {
                if (!Array.isArray(object.selectedUserId))
                    throw TypeError(".msg.OpeningPhaseBroadcast.selectedUserId: array expected");
                message.selectedUserId = [];
                for (var i = 0; i < object.selectedUserId.length; ++i)
                    message.selectedUserId[i] = object.selectedUserId[i] | 0;
            }
            if (object.roundIndex != null)
                message.roundIndex = object.roundIndex | 0;
            return message;
        };

        OpeningPhaseBroadcast.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.selectedUserId = [];
            if (options.defaults) {
                object.phase = 0;
                object.remainTime = 0;
                object.dice = 0;
                object.direction = 0;
                object.roundIndex = 0;
            }
            if (message.phase != null && message.hasOwnProperty("phase"))
                object.phase = message.phase;
            if (message.remainTime != null && message.hasOwnProperty("remainTime"))
                object.remainTime = message.remainTime;
            if (message.dice != null && message.hasOwnProperty("dice"))
                object.dice = message.dice;
            if (message.direction != null && message.hasOwnProperty("direction"))
                object.direction = message.direction;
            if (message.selectedUserId && message.selectedUserId.length) {
                object.selectedUserId = [];
                for (var j = 0; j < message.selectedUserId.length; ++j)
                    object.selectedUserId[j] = message.selectedUserId[j];
            }
            if (message.roundIndex != null && message.hasOwnProperty("roundIndex"))
                object.roundIndex = message.roundIndex;
            return object;
        };

        OpeningPhaseBroadcast.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return OpeningPhaseBroadcast;
    })();

    return msg;
})();

module.exports = $root;
