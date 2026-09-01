/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("../../../comm/script/protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots.hallServer || ($protobuf.roots.hallServer = {});

$root.msg = (function() {

    /**
     * Namespace msg.
     * @exports msg
     * @namespace
     */
    var msg = {};

    /**
     * HallServerMsgCodeDef enum.
     * @name msg.HallServerMsgCodeDef
     * @enum {string}
     * @property {number} _Dummy=0 _Dummy value
     * @property {number} _GetMyDetailzCmd=201 _GetMyDetailzCmd value
     * @property {number} _GetMyDetailzResult=202 _GetMyDetailzResult value
     * @property {number} _GetJoinedRoomIdCmd=203 _GetJoinedRoomIdCmd value
     * @property {number} _GetJoinedRoomIdResult=204 _GetJoinedRoomIdResult value
     * @property {number} _CreateRoomCmd=205 _CreateRoomCmd value
     * @property {number} _CreateRoomResult=206 _CreateRoomResult value
     * @property {number} _JoinRoomCmd=207 _JoinRoomCmd value
     * @property {number} _JoinRoomResult=208 _JoinRoomResult value
     * @property {number} _GetTokenConfigCmd=209 _GetTokenConfigCmd value
     * @property {number} _GetTokenConfigResult=210 _GetTokenConfigResult value
     * @property {number} _GetRoomCardExchangeRecordCmd=211 _GetRoomCardExchangeRecordCmd value
     * @property {number} _GetRoomCardExchangeRecordResult=212 _GetRoomCardExchangeRecordResult value
     */
    msg.HallServerMsgCodeDef = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "_Dummy"] = 0;
        values[valuesById[201] = "_GetMyDetailzCmd"] = 201;
        values[valuesById[202] = "_GetMyDetailzResult"] = 202;
        values[valuesById[203] = "_GetJoinedRoomIdCmd"] = 203;
        values[valuesById[204] = "_GetJoinedRoomIdResult"] = 204;
        values[valuesById[205] = "_CreateRoomCmd"] = 205;
        values[valuesById[206] = "_CreateRoomResult"] = 206;
        values[valuesById[207] = "_JoinRoomCmd"] = 207;
        values[valuesById[208] = "_JoinRoomResult"] = 208;
        values[valuesById[209] = "_GetTokenConfigCmd"] = 209;
        values[valuesById[210] = "_GetTokenConfigResult"] = 210;
        values[valuesById[211] = "_GetRoomCardExchangeRecordCmd"] = 211;
        values[valuesById[212] = "_GetRoomCardExchangeRecordResult"] = 212;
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

    msg.GetMyDetailzCmd = (function() {

        /**
         * Properties of a GetMyDetailzCmd.
         * @memberof msg
         * @interface IGetMyDetailzCmd
         * @property {string|null} [walletAddress] GetMyDetailzCmd walletAddress
         */

        /**
         * Constructs a new GetMyDetailzCmd.
         * @memberof msg
         * @classdesc Represents a GetMyDetailzCmd.
         * @implements IGetMyDetailzCmd
         * @constructor
         * @param {msg.IGetMyDetailzCmd=} [properties] Properties to set
         */
        function GetMyDetailzCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetMyDetailzCmd walletAddress.
         * @member {string} walletAddress
         * @memberof msg.GetMyDetailzCmd
         * @instance
         */
        GetMyDetailzCmd.prototype.walletAddress = "";

        /**
         * Creates a new GetMyDetailzCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {msg.IGetMyDetailzCmd=} [properties] Properties to set
         * @returns {msg.GetMyDetailzCmd} GetMyDetailzCmd instance
         */
        GetMyDetailzCmd.create = function create(properties) {
            return new GetMyDetailzCmd(properties);
        };

        /**
         * Encodes the specified GetMyDetailzCmd message. Does not implicitly {@link msg.GetMyDetailzCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {msg.IGetMyDetailzCmd} message GetMyDetailzCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetMyDetailzCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.walletAddress != null && message.hasOwnProperty("walletAddress"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.walletAddress);
            return writer;
        };

        /**
         * Encodes the specified GetMyDetailzCmd message, length delimited. Does not implicitly {@link msg.GetMyDetailzCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {msg.IGetMyDetailzCmd} message GetMyDetailzCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetMyDetailzCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetMyDetailzCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetMyDetailzCmd} GetMyDetailzCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetMyDetailzCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetMyDetailzCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.walletAddress = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetMyDetailzCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetMyDetailzCmd} GetMyDetailzCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetMyDetailzCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetMyDetailzCmd message.
         * @function verify
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetMyDetailzCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.walletAddress != null && message.hasOwnProperty("walletAddress"))
                if (!$util.isString(message.walletAddress))
                    return "walletAddress: string expected";
            return null;
        };

        /**
         * Creates a GetMyDetailzCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetMyDetailzCmd} GetMyDetailzCmd
         */
        GetMyDetailzCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetMyDetailzCmd)
                return object;
            var message = new $root.msg.GetMyDetailzCmd();
            if (object.walletAddress != null)
                message.walletAddress = String(object.walletAddress);
            return message;
        };

        /**
         * Creates a plain object from a GetMyDetailzCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetMyDetailzCmd
         * @static
         * @param {msg.GetMyDetailzCmd} message GetMyDetailzCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetMyDetailzCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.walletAddress = "";
            if (message.walletAddress != null && message.hasOwnProperty("walletAddress"))
                object.walletAddress = message.walletAddress;
            return object;
        };

        /**
         * Converts this GetMyDetailzCmd to JSON.
         * @function toJSON
         * @memberof msg.GetMyDetailzCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetMyDetailzCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetMyDetailzCmd;
    })();

    msg.GetMyDetailzResult = (function() {

        /**
         * Properties of a GetMyDetailzResult.
         * @memberof msg
         * @interface IGetMyDetailzResult
         * @property {number|null} [userId] GetMyDetailzResult userId
         * @property {string|null} [userName] GetMyDetailzResult userName
         * @property {string|null} [headImg] GetMyDetailzResult headImg
         * @property {number|null} [sex] GetMyDetailzResult sex
         * @property {number|null} [roomCard] GetMyDetailzResult roomCard
         * @property {string|null} [lastLoginIp] GetMyDetailzResult lastLoginIp
         */

        /**
         * Constructs a new GetMyDetailzResult.
         * @memberof msg
         * @classdesc Represents a GetMyDetailzResult.
         * @implements IGetMyDetailzResult
         * @constructor
         * @param {msg.IGetMyDetailzResult=} [properties] Properties to set
         */
        function GetMyDetailzResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetMyDetailzResult userId.
         * @member {number} userId
         * @memberof msg.GetMyDetailzResult
         * @instance
         */
        GetMyDetailzResult.prototype.userId = 0;

        /**
         * GetMyDetailzResult userName.
         * @member {string} userName
         * @memberof msg.GetMyDetailzResult
         * @instance
         */
        GetMyDetailzResult.prototype.userName = "";

        /**
         * GetMyDetailzResult headImg.
         * @member {string} headImg
         * @memberof msg.GetMyDetailzResult
         * @instance
         */
        GetMyDetailzResult.prototype.headImg = "";

        /**
         * GetMyDetailzResult sex.
         * @member {number} sex
         * @memberof msg.GetMyDetailzResult
         * @instance
         */
        GetMyDetailzResult.prototype.sex = 0;

        /**
         * GetMyDetailzResult roomCard.
         * @member {number} roomCard
         * @memberof msg.GetMyDetailzResult
         * @instance
         */
        GetMyDetailzResult.prototype.roomCard = 0;

        /**
         * GetMyDetailzResult lastLoginIp.
         * @member {string} lastLoginIp
         * @memberof msg.GetMyDetailzResult
         * @instance
         */
        GetMyDetailzResult.prototype.lastLoginIp = "";

        /**
         * Creates a new GetMyDetailzResult instance using the specified properties.
         * @function create
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {msg.IGetMyDetailzResult=} [properties] Properties to set
         * @returns {msg.GetMyDetailzResult} GetMyDetailzResult instance
         */
        GetMyDetailzResult.create = function create(properties) {
            return new GetMyDetailzResult(properties);
        };

        /**
         * Encodes the specified GetMyDetailzResult message. Does not implicitly {@link msg.GetMyDetailzResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {msg.IGetMyDetailzResult} message GetMyDetailzResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetMyDetailzResult.encode = function encode(message, writer) {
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
            if (message.roomCard != null && message.hasOwnProperty("roomCard"))
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.roomCard);
            if (message.lastLoginIp != null && message.hasOwnProperty("lastLoginIp"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.lastLoginIp);
            return writer;
        };

        /**
         * Encodes the specified GetMyDetailzResult message, length delimited. Does not implicitly {@link msg.GetMyDetailzResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {msg.IGetMyDetailzResult} message GetMyDetailzResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetMyDetailzResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetMyDetailzResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetMyDetailzResult} GetMyDetailzResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetMyDetailzResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetMyDetailzResult();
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
                    message.roomCard = reader.sint32();
                    break;
                case 6:
                    message.lastLoginIp = reader.string();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetMyDetailzResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetMyDetailzResult} GetMyDetailzResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetMyDetailzResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetMyDetailzResult message.
         * @function verify
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetMyDetailzResult.verify = function verify(message) {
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
            if (message.roomCard != null && message.hasOwnProperty("roomCard"))
                if (!$util.isInteger(message.roomCard))
                    return "roomCard: integer expected";
            if (message.lastLoginIp != null && message.hasOwnProperty("lastLoginIp"))
                if (!$util.isString(message.lastLoginIp))
                    return "lastLoginIp: string expected";
            return null;
        };

        /**
         * Creates a GetMyDetailzResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetMyDetailzResult} GetMyDetailzResult
         */
        GetMyDetailzResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetMyDetailzResult)
                return object;
            var message = new $root.msg.GetMyDetailzResult();
            if (object.userId != null)
                message.userId = object.userId | 0;
            if (object.userName != null)
                message.userName = String(object.userName);
            if (object.headImg != null)
                message.headImg = String(object.headImg);
            if (object.sex != null)
                message.sex = object.sex | 0;
            if (object.roomCard != null)
                message.roomCard = object.roomCard | 0;
            if (object.lastLoginIp != null)
                message.lastLoginIp = String(object.lastLoginIp);
            return message;
        };

        /**
         * Creates a plain object from a GetMyDetailzResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetMyDetailzResult
         * @static
         * @param {msg.GetMyDetailzResult} message GetMyDetailzResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetMyDetailzResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.userId = 0;
                object.userName = "";
                object.headImg = "";
                object.sex = 0;
                object.roomCard = 0;
                object.lastLoginIp = "";
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.userName != null && message.hasOwnProperty("userName"))
                object.userName = message.userName;
            if (message.headImg != null && message.hasOwnProperty("headImg"))
                object.headImg = message.headImg;
            if (message.sex != null && message.hasOwnProperty("sex"))
                object.sex = message.sex;
            if (message.roomCard != null && message.hasOwnProperty("roomCard"))
                object.roomCard = message.roomCard;
            if (message.lastLoginIp != null && message.hasOwnProperty("lastLoginIp"))
                object.lastLoginIp = message.lastLoginIp;
            return object;
        };

        /**
         * Converts this GetMyDetailzResult to JSON.
         * @function toJSON
         * @memberof msg.GetMyDetailzResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetMyDetailzResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetMyDetailzResult;
    })();

    msg.GetJoinedRoomIdCmd = (function() {

        /**
         * Properties of a GetJoinedRoomIdCmd.
         * @memberof msg
         * @interface IGetJoinedRoomIdCmd
         */

        /**
         * Constructs a new GetJoinedRoomIdCmd.
         * @memberof msg
         * @classdesc Represents a GetJoinedRoomIdCmd.
         * @implements IGetJoinedRoomIdCmd
         * @constructor
         * @param {msg.IGetJoinedRoomIdCmd=} [properties] Properties to set
         */
        function GetJoinedRoomIdCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new GetJoinedRoomIdCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {msg.IGetJoinedRoomIdCmd=} [properties] Properties to set
         * @returns {msg.GetJoinedRoomIdCmd} GetJoinedRoomIdCmd instance
         */
        GetJoinedRoomIdCmd.create = function create(properties) {
            return new GetJoinedRoomIdCmd(properties);
        };

        /**
         * Encodes the specified GetJoinedRoomIdCmd message. Does not implicitly {@link msg.GetJoinedRoomIdCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {msg.IGetJoinedRoomIdCmd} message GetJoinedRoomIdCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetJoinedRoomIdCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified GetJoinedRoomIdCmd message, length delimited. Does not implicitly {@link msg.GetJoinedRoomIdCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {msg.IGetJoinedRoomIdCmd} message GetJoinedRoomIdCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetJoinedRoomIdCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetJoinedRoomIdCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetJoinedRoomIdCmd} GetJoinedRoomIdCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetJoinedRoomIdCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetJoinedRoomIdCmd();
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
         * Decodes a GetJoinedRoomIdCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetJoinedRoomIdCmd} GetJoinedRoomIdCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetJoinedRoomIdCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetJoinedRoomIdCmd message.
         * @function verify
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetJoinedRoomIdCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a GetJoinedRoomIdCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetJoinedRoomIdCmd} GetJoinedRoomIdCmd
         */
        GetJoinedRoomIdCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetJoinedRoomIdCmd)
                return object;
            return new $root.msg.GetJoinedRoomIdCmd();
        };

        /**
         * Creates a plain object from a GetJoinedRoomIdCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetJoinedRoomIdCmd
         * @static
         * @param {msg.GetJoinedRoomIdCmd} message GetJoinedRoomIdCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetJoinedRoomIdCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this GetJoinedRoomIdCmd to JSON.
         * @function toJSON
         * @memberof msg.GetJoinedRoomIdCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetJoinedRoomIdCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetJoinedRoomIdCmd;
    })();

    msg.GetJoinedRoomIdResult = (function() {

        /**
         * Properties of a GetJoinedRoomIdResult.
         * @memberof msg
         * @interface IGetJoinedRoomIdResult
         * @property {number|null} [roomId] GetJoinedRoomIdResult roomId
         */

        /**
         * Constructs a new GetJoinedRoomIdResult.
         * @memberof msg
         * @classdesc Represents a GetJoinedRoomIdResult.
         * @implements IGetJoinedRoomIdResult
         * @constructor
         * @param {msg.IGetJoinedRoomIdResult=} [properties] Properties to set
         */
        function GetJoinedRoomIdResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetJoinedRoomIdResult roomId.
         * @member {number} roomId
         * @memberof msg.GetJoinedRoomIdResult
         * @instance
         */
        GetJoinedRoomIdResult.prototype.roomId = 0;

        /**
         * Creates a new GetJoinedRoomIdResult instance using the specified properties.
         * @function create
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {msg.IGetJoinedRoomIdResult=} [properties] Properties to set
         * @returns {msg.GetJoinedRoomIdResult} GetJoinedRoomIdResult instance
         */
        GetJoinedRoomIdResult.create = function create(properties) {
            return new GetJoinedRoomIdResult(properties);
        };

        /**
         * Encodes the specified GetJoinedRoomIdResult message. Does not implicitly {@link msg.GetJoinedRoomIdResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {msg.IGetJoinedRoomIdResult} message GetJoinedRoomIdResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetJoinedRoomIdResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.roomId);
            return writer;
        };

        /**
         * Encodes the specified GetJoinedRoomIdResult message, length delimited. Does not implicitly {@link msg.GetJoinedRoomIdResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {msg.IGetJoinedRoomIdResult} message GetJoinedRoomIdResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetJoinedRoomIdResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetJoinedRoomIdResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetJoinedRoomIdResult} GetJoinedRoomIdResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetJoinedRoomIdResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetJoinedRoomIdResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetJoinedRoomIdResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetJoinedRoomIdResult} GetJoinedRoomIdResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetJoinedRoomIdResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetJoinedRoomIdResult message.
         * @function verify
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetJoinedRoomIdResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                if (!$util.isInteger(message.roomId))
                    return "roomId: integer expected";
            return null;
        };

        /**
         * Creates a GetJoinedRoomIdResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetJoinedRoomIdResult} GetJoinedRoomIdResult
         */
        GetJoinedRoomIdResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetJoinedRoomIdResult)
                return object;
            var message = new $root.msg.GetJoinedRoomIdResult();
            if (object.roomId != null)
                message.roomId = object.roomId | 0;
            return message;
        };

        /**
         * Creates a plain object from a GetJoinedRoomIdResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetJoinedRoomIdResult
         * @static
         * @param {msg.GetJoinedRoomIdResult} message GetJoinedRoomIdResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetJoinedRoomIdResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.roomId = 0;
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                object.roomId = message.roomId;
            return object;
        };

        /**
         * Converts this GetJoinedRoomIdResult to JSON.
         * @function toJSON
         * @memberof msg.GetJoinedRoomIdResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetJoinedRoomIdResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetJoinedRoomIdResult;
    })();

    msg.CreateRoomCmd = (function() {

        /**
         * Properties of a CreateRoomCmd.
         * @memberof msg
         * @interface ICreateRoomCmd
         * @property {number|null} [gameType0] CreateRoomCmd gameType0
         * @property {number|null} [gameType1] CreateRoomCmd gameType1
         * @property {Array.<msg.IKeyAndVal>|null} [ruleItem] CreateRoomCmd ruleItem
         */

        /**
         * Constructs a new CreateRoomCmd.
         * @memberof msg
         * @classdesc Represents a CreateRoomCmd.
         * @implements ICreateRoomCmd
         * @constructor
         * @param {msg.ICreateRoomCmd=} [properties] Properties to set
         */
        function CreateRoomCmd(properties) {
            this.ruleItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CreateRoomCmd gameType0.
         * @member {number} gameType0
         * @memberof msg.CreateRoomCmd
         * @instance
         */
        CreateRoomCmd.prototype.gameType0 = 0;

        /**
         * CreateRoomCmd gameType1.
         * @member {number} gameType1
         * @memberof msg.CreateRoomCmd
         * @instance
         */
        CreateRoomCmd.prototype.gameType1 = 0;

        /**
         * CreateRoomCmd ruleItem.
         * @member {Array.<msg.IKeyAndVal>} ruleItem
         * @memberof msg.CreateRoomCmd
         * @instance
         */
        CreateRoomCmd.prototype.ruleItem = $util.emptyArray;

        /**
         * Creates a new CreateRoomCmd instance using the specified properties.
         * @function create
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {msg.ICreateRoomCmd=} [properties] Properties to set
         * @returns {msg.CreateRoomCmd} CreateRoomCmd instance
         */
        CreateRoomCmd.create = function create(properties) {
            return new CreateRoomCmd(properties);
        };

        /**
         * Encodes the specified CreateRoomCmd message. Does not implicitly {@link msg.CreateRoomCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {msg.ICreateRoomCmd} message CreateRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateRoomCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.gameType0);
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.gameType1);
            if (message.ruleItem != null && message.ruleItem.length)
                for (var i = 0; i < message.ruleItem.length; ++i)
                    $root.msg.KeyAndVal.encode(message.ruleItem[i], writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified CreateRoomCmd message, length delimited. Does not implicitly {@link msg.CreateRoomCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {msg.ICreateRoomCmd} message CreateRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateRoomCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CreateRoomCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.CreateRoomCmd} CreateRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateRoomCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.CreateRoomCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.gameType0 = reader.sint32();
                    break;
                case 2:
                    message.gameType1 = reader.sint32();
                    break;
                case 3:
                    if (!(message.ruleItem && message.ruleItem.length))
                        message.ruleItem = [];
                    message.ruleItem.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CreateRoomCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.CreateRoomCmd} CreateRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateRoomCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CreateRoomCmd message.
         * @function verify
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CreateRoomCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                if (!$util.isInteger(message.gameType0))
                    return "gameType0: integer expected";
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                if (!$util.isInteger(message.gameType1))
                    return "gameType1: integer expected";
            if (message.ruleItem != null && message.hasOwnProperty("ruleItem")) {
                if (!Array.isArray(message.ruleItem))
                    return "ruleItem: array expected";
                for (var i = 0; i < message.ruleItem.length; ++i) {
                    var error = $root.msg.KeyAndVal.verify(message.ruleItem[i]);
                    if (error)
                        return "ruleItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a CreateRoomCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.CreateRoomCmd} CreateRoomCmd
         */
        CreateRoomCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.CreateRoomCmd)
                return object;
            var message = new $root.msg.CreateRoomCmd();
            if (object.gameType0 != null)
                message.gameType0 = object.gameType0 | 0;
            if (object.gameType1 != null)
                message.gameType1 = object.gameType1 | 0;
            if (object.ruleItem) {
                if (!Array.isArray(object.ruleItem))
                    throw TypeError(".msg.CreateRoomCmd.ruleItem: array expected");
                message.ruleItem = [];
                for (var i = 0; i < object.ruleItem.length; ++i) {
                    if (typeof object.ruleItem[i] !== "object")
                        throw TypeError(".msg.CreateRoomCmd.ruleItem: object expected");
                    message.ruleItem[i] = $root.msg.KeyAndVal.fromObject(object.ruleItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a CreateRoomCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.CreateRoomCmd
         * @static
         * @param {msg.CreateRoomCmd} message CreateRoomCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CreateRoomCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.ruleItem = [];
            if (options.defaults) {
                object.gameType0 = 0;
                object.gameType1 = 0;
            }
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                object.gameType0 = message.gameType0;
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                object.gameType1 = message.gameType1;
            if (message.ruleItem && message.ruleItem.length) {
                object.ruleItem = [];
                for (var j = 0; j < message.ruleItem.length; ++j)
                    object.ruleItem[j] = $root.msg.KeyAndVal.toObject(message.ruleItem[j], options);
            }
            return object;
        };

        /**
         * Converts this CreateRoomCmd to JSON.
         * @function toJSON
         * @memberof msg.CreateRoomCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CreateRoomCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return CreateRoomCmd;
    })();

    msg.CreateRoomResult = (function() {

        /**
         * Properties of a CreateRoomResult.
         * @memberof msg
         * @interface ICreateRoomResult
         * @property {number|null} [roomId] CreateRoomResult roomId
         */

        /**
         * Constructs a new CreateRoomResult.
         * @memberof msg
         * @classdesc Represents a CreateRoomResult.
         * @implements ICreateRoomResult
         * @constructor
         * @param {msg.ICreateRoomResult=} [properties] Properties to set
         */
        function CreateRoomResult(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CreateRoomResult roomId.
         * @member {number} roomId
         * @memberof msg.CreateRoomResult
         * @instance
         */
        CreateRoomResult.prototype.roomId = 0;

        /**
         * Creates a new CreateRoomResult instance using the specified properties.
         * @function create
         * @memberof msg.CreateRoomResult
         * @static
         * @param {msg.ICreateRoomResult=} [properties] Properties to set
         * @returns {msg.CreateRoomResult} CreateRoomResult instance
         */
        CreateRoomResult.create = function create(properties) {
            return new CreateRoomResult(properties);
        };

        /**
         * Encodes the specified CreateRoomResult message. Does not implicitly {@link msg.CreateRoomResult.verify|verify} messages.
         * @function encode
         * @memberof msg.CreateRoomResult
         * @static
         * @param {msg.ICreateRoomResult} message CreateRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateRoomResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.roomId);
            return writer;
        };

        /**
         * Encodes the specified CreateRoomResult message, length delimited. Does not implicitly {@link msg.CreateRoomResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.CreateRoomResult
         * @static
         * @param {msg.ICreateRoomResult} message CreateRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CreateRoomResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CreateRoomResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.CreateRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.CreateRoomResult} CreateRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateRoomResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.CreateRoomResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CreateRoomResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.CreateRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.CreateRoomResult} CreateRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CreateRoomResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CreateRoomResult message.
         * @function verify
         * @memberof msg.CreateRoomResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CreateRoomResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                if (!$util.isInteger(message.roomId))
                    return "roomId: integer expected";
            return null;
        };

        /**
         * Creates a CreateRoomResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.CreateRoomResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.CreateRoomResult} CreateRoomResult
         */
        CreateRoomResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.CreateRoomResult)
                return object;
            var message = new $root.msg.CreateRoomResult();
            if (object.roomId != null)
                message.roomId = object.roomId | 0;
            return message;
        };

        /**
         * Creates a plain object from a CreateRoomResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.CreateRoomResult
         * @static
         * @param {msg.CreateRoomResult} message CreateRoomResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CreateRoomResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.roomId = 0;
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                object.roomId = message.roomId;
            return object;
        };

        /**
         * Converts this CreateRoomResult to JSON.
         * @function toJSON
         * @memberof msg.CreateRoomResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CreateRoomResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return CreateRoomResult;
    })();

    msg.JoinRoomCmd = (function() {

        /**
         * Properties of a JoinRoomCmd.
         * @memberof msg
         * @interface IJoinRoomCmd
         * @property {number|null} [roomId] JoinRoomCmd roomId
         */

        /**
         * Constructs a new JoinRoomCmd.
         * @memberof msg
         * @classdesc Represents a JoinRoomCmd.
         * @implements IJoinRoomCmd
         * @constructor
         * @param {msg.IJoinRoomCmd=} [properties] Properties to set
         */
        function JoinRoomCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * JoinRoomCmd roomId.
         * @member {number} roomId
         * @memberof msg.JoinRoomCmd
         * @instance
         */
        JoinRoomCmd.prototype.roomId = 0;

        /**
         * Creates a new JoinRoomCmd instance using the specified properties.
         * @function create
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {msg.IJoinRoomCmd=} [properties] Properties to set
         * @returns {msg.JoinRoomCmd} JoinRoomCmd instance
         */
        JoinRoomCmd.create = function create(properties) {
            return new JoinRoomCmd(properties);
        };

        /**
         * Encodes the specified JoinRoomCmd message. Does not implicitly {@link msg.JoinRoomCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {msg.IJoinRoomCmd} message JoinRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JoinRoomCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.roomId);
            return writer;
        };

        /**
         * Encodes the specified JoinRoomCmd message, length delimited. Does not implicitly {@link msg.JoinRoomCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {msg.IJoinRoomCmd} message JoinRoomCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JoinRoomCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a JoinRoomCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.JoinRoomCmd} JoinRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JoinRoomCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.JoinRoomCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.roomId = reader.sint32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a JoinRoomCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.JoinRoomCmd} JoinRoomCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JoinRoomCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a JoinRoomCmd message.
         * @function verify
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        JoinRoomCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                if (!$util.isInteger(message.roomId))
                    return "roomId: integer expected";
            return null;
        };

        /**
         * Creates a JoinRoomCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.JoinRoomCmd} JoinRoomCmd
         */
        JoinRoomCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.JoinRoomCmd)
                return object;
            var message = new $root.msg.JoinRoomCmd();
            if (object.roomId != null)
                message.roomId = object.roomId | 0;
            return message;
        };

        /**
         * Creates a plain object from a JoinRoomCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.JoinRoomCmd
         * @static
         * @param {msg.JoinRoomCmd} message JoinRoomCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        JoinRoomCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.roomId = 0;
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                object.roomId = message.roomId;
            return object;
        };

        /**
         * Converts this JoinRoomCmd to JSON.
         * @function toJSON
         * @memberof msg.JoinRoomCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        JoinRoomCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return JoinRoomCmd;
    })();

    msg.JoinRoomResult = (function() {

        /**
         * Properties of a JoinRoomResult.
         * @memberof msg
         * @interface IJoinRoomResult
         * @property {number|null} [roomId] JoinRoomResult roomId
         * @property {number|null} [gameType0] JoinRoomResult gameType0
         * @property {number|null} [gameType1] JoinRoomResult gameType1
         * @property {Array.<msg.IKeyAndVal>|null} [ruleItem] JoinRoomResult ruleItem
         */

        /**
         * Constructs a new JoinRoomResult.
         * @memberof msg
         * @classdesc Represents a JoinRoomResult.
         * @implements IJoinRoomResult
         * @constructor
         * @param {msg.IJoinRoomResult=} [properties] Properties to set
         */
        function JoinRoomResult(properties) {
            this.ruleItem = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * JoinRoomResult roomId.
         * @member {number} roomId
         * @memberof msg.JoinRoomResult
         * @instance
         */
        JoinRoomResult.prototype.roomId = 0;

        /**
         * JoinRoomResult gameType0.
         * @member {number} gameType0
         * @memberof msg.JoinRoomResult
         * @instance
         */
        JoinRoomResult.prototype.gameType0 = 0;

        /**
         * JoinRoomResult gameType1.
         * @member {number} gameType1
         * @memberof msg.JoinRoomResult
         * @instance
         */
        JoinRoomResult.prototype.gameType1 = 0;

        /**
         * JoinRoomResult ruleItem.
         * @member {Array.<msg.IKeyAndVal>} ruleItem
         * @memberof msg.JoinRoomResult
         * @instance
         */
        JoinRoomResult.prototype.ruleItem = $util.emptyArray;

        /**
         * Creates a new JoinRoomResult instance using the specified properties.
         * @function create
         * @memberof msg.JoinRoomResult
         * @static
         * @param {msg.IJoinRoomResult=} [properties] Properties to set
         * @returns {msg.JoinRoomResult} JoinRoomResult instance
         */
        JoinRoomResult.create = function create(properties) {
            return new JoinRoomResult(properties);
        };

        /**
         * Encodes the specified JoinRoomResult message. Does not implicitly {@link msg.JoinRoomResult.verify|verify} messages.
         * @function encode
         * @memberof msg.JoinRoomResult
         * @static
         * @param {msg.IJoinRoomResult} message JoinRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JoinRoomResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.roomId);
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.gameType0);
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.gameType1);
            if (message.ruleItem != null && message.ruleItem.length)
                for (var i = 0; i < message.ruleItem.length; ++i)
                    $root.msg.KeyAndVal.encode(message.ruleItem[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified JoinRoomResult message, length delimited. Does not implicitly {@link msg.JoinRoomResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.JoinRoomResult
         * @static
         * @param {msg.IJoinRoomResult} message JoinRoomResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        JoinRoomResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a JoinRoomResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.JoinRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.JoinRoomResult} JoinRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JoinRoomResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.JoinRoomResult();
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
                    if (!(message.ruleItem && message.ruleItem.length))
                        message.ruleItem = [];
                    message.ruleItem.push($root.msg.KeyAndVal.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a JoinRoomResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.JoinRoomResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.JoinRoomResult} JoinRoomResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        JoinRoomResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a JoinRoomResult message.
         * @function verify
         * @memberof msg.JoinRoomResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        JoinRoomResult.verify = function verify(message) {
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
            if (message.ruleItem != null && message.hasOwnProperty("ruleItem")) {
                if (!Array.isArray(message.ruleItem))
                    return "ruleItem: array expected";
                for (var i = 0; i < message.ruleItem.length; ++i) {
                    var error = $root.msg.KeyAndVal.verify(message.ruleItem[i]);
                    if (error)
                        return "ruleItem." + error;
                }
            }
            return null;
        };

        /**
         * Creates a JoinRoomResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.JoinRoomResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.JoinRoomResult} JoinRoomResult
         */
        JoinRoomResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.JoinRoomResult)
                return object;
            var message = new $root.msg.JoinRoomResult();
            if (object.roomId != null)
                message.roomId = object.roomId | 0;
            if (object.gameType0 != null)
                message.gameType0 = object.gameType0 | 0;
            if (object.gameType1 != null)
                message.gameType1 = object.gameType1 | 0;
            if (object.ruleItem) {
                if (!Array.isArray(object.ruleItem))
                    throw TypeError(".msg.JoinRoomResult.ruleItem: array expected");
                message.ruleItem = [];
                for (var i = 0; i < object.ruleItem.length; ++i) {
                    if (typeof object.ruleItem[i] !== "object")
                        throw TypeError(".msg.JoinRoomResult.ruleItem: object expected");
                    message.ruleItem[i] = $root.msg.KeyAndVal.fromObject(object.ruleItem[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a JoinRoomResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.JoinRoomResult
         * @static
         * @param {msg.JoinRoomResult} message JoinRoomResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        JoinRoomResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.ruleItem = [];
            if (options.defaults) {
                object.roomId = 0;
                object.gameType0 = 0;
                object.gameType1 = 0;
            }
            if (message.roomId != null && message.hasOwnProperty("roomId"))
                object.roomId = message.roomId;
            if (message.gameType0 != null && message.hasOwnProperty("gameType0"))
                object.gameType0 = message.gameType0;
            if (message.gameType1 != null && message.hasOwnProperty("gameType1"))
                object.gameType1 = message.gameType1;
            if (message.ruleItem && message.ruleItem.length) {
                object.ruleItem = [];
                for (var j = 0; j < message.ruleItem.length; ++j)
                    object.ruleItem[j] = $root.msg.KeyAndVal.toObject(message.ruleItem[j], options);
            }
            return object;
        };

        /**
         * Converts this JoinRoomResult to JSON.
         * @function toJSON
         * @memberof msg.JoinRoomResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        JoinRoomResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return JoinRoomResult;
    })();

    msg.TokenConfigItem = (function() {

        /**
         * Properties of a TokenConfigItem.
         * @memberof msg
         * @interface ITokenConfigItem
         * @property {string|null} [tokenAddress] TokenConfigItem tokenAddress
         * @property {string|null} [symbol] TokenConfigItem symbol
         * @property {number|null} [decimals] TokenConfigItem decimals
         * @property {string|null} [roomcardPerToken] TokenConfigItem roomcardPerToken
         * @property {string|null} [minRoomCards] TokenConfigItem minRoomCards
         * @property {string|null} [maxRoomCards] TokenConfigItem maxRoomCards
         * @property {string|null} [chainId] TokenConfigItem chainId
         * @property {string|null} [chainName] TokenConfigItem chainName
         * @property {string|null} [chainSymbol] TokenConfigItem chainSymbol
         * @property {string|null} [contractAddress] TokenConfigItem contractAddress
         * @property {string|null} [rpcUrl] TokenConfigItem rpcUrl
         * @property {boolean|null} [isActive] TokenConfigItem isActive
         */

        /**
         * Constructs a new TokenConfigItem.
         * @memberof msg
         * @classdesc Represents a TokenConfigItem.
         * @implements ITokenConfigItem
         * @constructor
         * @param {msg.ITokenConfigItem=} [properties] Properties to set
         */
        function TokenConfigItem(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TokenConfigItem tokenAddress.
         * @member {string} tokenAddress
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.tokenAddress = "";

        /**
         * TokenConfigItem symbol.
         * @member {string} symbol
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.symbol = "";

        /**
         * TokenConfigItem decimals.
         * @member {number} decimals
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.decimals = 0;

        /**
         * TokenConfigItem roomcardPerToken.
         * @member {string} roomcardPerToken
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.roomcardPerToken = "";

        /**
         * TokenConfigItem minRoomCards.
         * @member {string} minRoomCards
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.minRoomCards = "";

        /**
         * TokenConfigItem maxRoomCards.
         * @member {string} maxRoomCards
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.maxRoomCards = "";

        /**
         * TokenConfigItem chainId.
         * @member {string} chainId
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.chainId = "";

        /**
         * TokenConfigItem chainName.
         * @member {string} chainName
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.chainName = "";

        /**
         * TokenConfigItem chainSymbol.
         * @member {string} chainSymbol
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.chainSymbol = "";

        /**
         * TokenConfigItem contractAddress.
         * @member {string} contractAddress
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.contractAddress = "";

        /**
         * TokenConfigItem rpcUrl.
         * @member {string} rpcUrl
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.rpcUrl = "";

        /**
         * TokenConfigItem isActive.
         * @member {boolean} isActive
         * @memberof msg.TokenConfigItem
         * @instance
         */
        TokenConfigItem.prototype.isActive = false;

        /**
         * Creates a new TokenConfigItem instance using the specified properties.
         * @function create
         * @memberof msg.TokenConfigItem
         * @static
         * @param {msg.ITokenConfigItem=} [properties] Properties to set
         * @returns {msg.TokenConfigItem} TokenConfigItem instance
         */
        TokenConfigItem.create = function create(properties) {
            return new TokenConfigItem(properties);
        };

        /**
         * Encodes the specified TokenConfigItem message. Does not implicitly {@link msg.TokenConfigItem.verify|verify} messages.
         * @function encode
         * @memberof msg.TokenConfigItem
         * @static
         * @param {msg.ITokenConfigItem} message TokenConfigItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TokenConfigItem.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.tokenAddress != null && message.hasOwnProperty("tokenAddress"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.tokenAddress);
            if (message.symbol != null && message.hasOwnProperty("symbol"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.symbol);
            if (message.decimals != null && message.hasOwnProperty("decimals"))
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.decimals);
            if (message.roomcardPerToken != null && message.hasOwnProperty("roomcardPerToken"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.roomcardPerToken);
            if (message.minRoomCards != null && message.hasOwnProperty("minRoomCards"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.minRoomCards);
            if (message.maxRoomCards != null && message.hasOwnProperty("maxRoomCards"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.maxRoomCards);
            if (message.chainId != null && message.hasOwnProperty("chainId"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.chainId);
            if (message.chainName != null && message.hasOwnProperty("chainName"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.chainName);
            if (message.chainSymbol != null && message.hasOwnProperty("chainSymbol"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.chainSymbol);
            if (message.contractAddress != null && message.hasOwnProperty("contractAddress"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.contractAddress);
            if (message.rpcUrl != null && message.hasOwnProperty("rpcUrl"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.rpcUrl);
            if (message.isActive != null && message.hasOwnProperty("isActive"))
                writer.uint32(/* id 12, wireType 0 =*/96).bool(message.isActive);
            return writer;
        };

        /**
         * Encodes the specified TokenConfigItem message, length delimited. Does not implicitly {@link msg.TokenConfigItem.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.TokenConfigItem
         * @static
         * @param {msg.ITokenConfigItem} message TokenConfigItem message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TokenConfigItem.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TokenConfigItem message from the specified reader or buffer.
         * @function decode
         * @memberof msg.TokenConfigItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.TokenConfigItem} TokenConfigItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TokenConfigItem.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.TokenConfigItem();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.tokenAddress = reader.string();
                    break;
                case 2:
                    message.symbol = reader.string();
                    break;
                case 3:
                    message.decimals = reader.sint32();
                    break;
                case 4:
                    message.roomcardPerToken = reader.string();
                    break;
                case 5:
                    message.minRoomCards = reader.string();
                    break;
                case 6:
                    message.maxRoomCards = reader.string();
                    break;
                case 7:
                    message.chainId = reader.string();
                    break;
                case 8:
                    message.chainName = reader.string();
                    break;
                case 9:
                    message.chainSymbol = reader.string();
                    break;
                case 10:
                    message.contractAddress = reader.string();
                    break;
                case 11:
                    message.rpcUrl = reader.string();
                    break;
                case 12:
                    message.isActive = reader.bool();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TokenConfigItem message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.TokenConfigItem
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.TokenConfigItem} TokenConfigItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TokenConfigItem.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TokenConfigItem message.
         * @function verify
         * @memberof msg.TokenConfigItem
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TokenConfigItem.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.tokenAddress != null && message.hasOwnProperty("tokenAddress"))
                if (!$util.isString(message.tokenAddress))
                    return "tokenAddress: string expected";
            if (message.symbol != null && message.hasOwnProperty("symbol"))
                if (!$util.isString(message.symbol))
                    return "symbol: string expected";
            if (message.decimals != null && message.hasOwnProperty("decimals"))
                if (!$util.isInteger(message.decimals))
                    return "decimals: integer expected";
            if (message.roomcardPerToken != null && message.hasOwnProperty("roomcardPerToken"))
                if (!$util.isString(message.roomcardPerToken))
                    return "roomcardPerToken: string expected";
            if (message.minRoomCards != null && message.hasOwnProperty("minRoomCards"))
                if (!$util.isString(message.minRoomCards))
                    return "minRoomCards: string expected";
            if (message.maxRoomCards != null && message.hasOwnProperty("maxRoomCards"))
                if (!$util.isString(message.maxRoomCards))
                    return "maxRoomCards: string expected";
            if (message.chainId != null && message.hasOwnProperty("chainId"))
                if (!$util.isString(message.chainId))
                    return "chainId: string expected";
            if (message.chainName != null && message.hasOwnProperty("chainName"))
                if (!$util.isString(message.chainName))
                    return "chainName: string expected";
            if (message.chainSymbol != null && message.hasOwnProperty("chainSymbol"))
                if (!$util.isString(message.chainSymbol))
                    return "chainSymbol: string expected";
            if (message.contractAddress != null && message.hasOwnProperty("contractAddress"))
                if (!$util.isString(message.contractAddress))
                    return "contractAddress: string expected";
            if (message.rpcUrl != null && message.hasOwnProperty("rpcUrl"))
                if (!$util.isString(message.rpcUrl))
                    return "rpcUrl: string expected";
            if (message.isActive != null && message.hasOwnProperty("isActive"))
                if (typeof message.isActive !== "boolean")
                    return "isActive: boolean expected";
            return null;
        };

        /**
         * Creates a TokenConfigItem message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.TokenConfigItem
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.TokenConfigItem} TokenConfigItem
         */
        TokenConfigItem.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.TokenConfigItem)
                return object;
            var message = new $root.msg.TokenConfigItem();
            if (object.tokenAddress != null)
                message.tokenAddress = String(object.tokenAddress);
            if (object.symbol != null)
                message.symbol = String(object.symbol);
            if (object.decimals != null)
                message.decimals = object.decimals | 0;
            if (object.roomcardPerToken != null)
                message.roomcardPerToken = String(object.roomcardPerToken);
            if (object.minRoomCards != null)
                message.minRoomCards = String(object.minRoomCards);
            if (object.maxRoomCards != null)
                message.maxRoomCards = String(object.maxRoomCards);
            if (object.chainId != null)
                message.chainId = String(object.chainId);
            if (object.chainName != null)
                message.chainName = String(object.chainName);
            if (object.chainSymbol != null)
                message.chainSymbol = String(object.chainSymbol);
            if (object.contractAddress != null)
                message.contractAddress = String(object.contractAddress);
            if (object.rpcUrl != null)
                message.rpcUrl = String(object.rpcUrl);
            if (object.isActive != null)
                message.isActive = Boolean(object.isActive);
            return message;
        };

        /**
         * Creates a plain object from a TokenConfigItem message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.TokenConfigItem
         * @static
         * @param {msg.TokenConfigItem} message TokenConfigItem
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TokenConfigItem.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.tokenAddress = "";
                object.symbol = "";
                object.decimals = 0;
                object.roomcardPerToken = "";
                object.minRoomCards = "";
                object.maxRoomCards = "";
                object.chainId = "";
                object.chainName = "";
                object.chainSymbol = "";
                object.contractAddress = "";
                object.rpcUrl = "";
                object.isActive = false;
            }
            if (message.tokenAddress != null && message.hasOwnProperty("tokenAddress"))
                object.tokenAddress = message.tokenAddress;
            if (message.symbol != null && message.hasOwnProperty("symbol"))
                object.symbol = message.symbol;
            if (message.decimals != null && message.hasOwnProperty("decimals"))
                object.decimals = message.decimals;
            if (message.roomcardPerToken != null && message.hasOwnProperty("roomcardPerToken"))
                object.roomcardPerToken = message.roomcardPerToken;
            if (message.minRoomCards != null && message.hasOwnProperty("minRoomCards"))
                object.minRoomCards = message.minRoomCards;
            if (message.maxRoomCards != null && message.hasOwnProperty("maxRoomCards"))
                object.maxRoomCards = message.maxRoomCards;
            if (message.chainId != null && message.hasOwnProperty("chainId"))
                object.chainId = message.chainId;
            if (message.chainName != null && message.hasOwnProperty("chainName"))
                object.chainName = message.chainName;
            if (message.chainSymbol != null && message.hasOwnProperty("chainSymbol"))
                object.chainSymbol = message.chainSymbol;
            if (message.contractAddress != null && message.hasOwnProperty("contractAddress"))
                object.contractAddress = message.contractAddress;
            if (message.rpcUrl != null && message.hasOwnProperty("rpcUrl"))
                object.rpcUrl = message.rpcUrl;
            if (message.isActive != null && message.hasOwnProperty("isActive"))
                object.isActive = message.isActive;
            return object;
        };

        /**
         * Converts this TokenConfigItem to JSON.
         * @function toJSON
         * @memberof msg.TokenConfigItem
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TokenConfigItem.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return TokenConfigItem;
    })();

    msg.GetTokenConfigCmd = (function() {

        /**
         * Properties of a GetTokenConfigCmd.
         * @memberof msg
         * @interface IGetTokenConfigCmd
         */

        /**
         * Constructs a new GetTokenConfigCmd.
         * @memberof msg
         * @classdesc Represents a GetTokenConfigCmd.
         * @implements IGetTokenConfigCmd
         * @constructor
         * @param {msg.IGetTokenConfigCmd=} [properties] Properties to set
         */
        function GetTokenConfigCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Creates a new GetTokenConfigCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {msg.IGetTokenConfigCmd=} [properties] Properties to set
         * @returns {msg.GetTokenConfigCmd} GetTokenConfigCmd instance
         */
        GetTokenConfigCmd.create = function create(properties) {
            return new GetTokenConfigCmd(properties);
        };

        /**
         * Encodes the specified GetTokenConfigCmd message. Does not implicitly {@link msg.GetTokenConfigCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {msg.IGetTokenConfigCmd} message GetTokenConfigCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetTokenConfigCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            return writer;
        };

        /**
         * Encodes the specified GetTokenConfigCmd message, length delimited. Does not implicitly {@link msg.GetTokenConfigCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {msg.IGetTokenConfigCmd} message GetTokenConfigCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetTokenConfigCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetTokenConfigCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetTokenConfigCmd} GetTokenConfigCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetTokenConfigCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetTokenConfigCmd();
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
         * Decodes a GetTokenConfigCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetTokenConfigCmd} GetTokenConfigCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetTokenConfigCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetTokenConfigCmd message.
         * @function verify
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetTokenConfigCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            return null;
        };

        /**
         * Creates a GetTokenConfigCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetTokenConfigCmd} GetTokenConfigCmd
         */
        GetTokenConfigCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetTokenConfigCmd)
                return object;
            return new $root.msg.GetTokenConfigCmd();
        };

        /**
         * Creates a plain object from a GetTokenConfigCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetTokenConfigCmd
         * @static
         * @param {msg.GetTokenConfigCmd} message GetTokenConfigCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetTokenConfigCmd.toObject = function toObject() {
            return {};
        };

        /**
         * Converts this GetTokenConfigCmd to JSON.
         * @function toJSON
         * @memberof msg.GetTokenConfigCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetTokenConfigCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetTokenConfigCmd;
    })();

    msg.GetTokenConfigResult = (function() {

        /**
         * Properties of a GetTokenConfigResult.
         * @memberof msg
         * @interface IGetTokenConfigResult
         * @property {Array.<msg.ITokenConfigItem>|null} [tokenConfigList] GetTokenConfigResult tokenConfigList
         */

        /**
         * Constructs a new GetTokenConfigResult.
         * @memberof msg
         * @classdesc Represents a GetTokenConfigResult.
         * @implements IGetTokenConfigResult
         * @constructor
         * @param {msg.IGetTokenConfigResult=} [properties] Properties to set
         */
        function GetTokenConfigResult(properties) {
            this.tokenConfigList = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetTokenConfigResult tokenConfigList.
         * @member {Array.<msg.ITokenConfigItem>} tokenConfigList
         * @memberof msg.GetTokenConfigResult
         * @instance
         */
        GetTokenConfigResult.prototype.tokenConfigList = $util.emptyArray;

        /**
         * Creates a new GetTokenConfigResult instance using the specified properties.
         * @function create
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {msg.IGetTokenConfigResult=} [properties] Properties to set
         * @returns {msg.GetTokenConfigResult} GetTokenConfigResult instance
         */
        GetTokenConfigResult.create = function create(properties) {
            return new GetTokenConfigResult(properties);
        };

        /**
         * Encodes the specified GetTokenConfigResult message. Does not implicitly {@link msg.GetTokenConfigResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {msg.IGetTokenConfigResult} message GetTokenConfigResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetTokenConfigResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.tokenConfigList != null && message.tokenConfigList.length)
                for (var i = 0; i < message.tokenConfigList.length; ++i)
                    $root.msg.TokenConfigItem.encode(message.tokenConfigList[i], writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GetTokenConfigResult message, length delimited. Does not implicitly {@link msg.GetTokenConfigResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {msg.IGetTokenConfigResult} message GetTokenConfigResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetTokenConfigResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetTokenConfigResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetTokenConfigResult} GetTokenConfigResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetTokenConfigResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetTokenConfigResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    if (!(message.tokenConfigList && message.tokenConfigList.length))
                        message.tokenConfigList = [];
                    message.tokenConfigList.push($root.msg.TokenConfigItem.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetTokenConfigResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetTokenConfigResult} GetTokenConfigResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetTokenConfigResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetTokenConfigResult message.
         * @function verify
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetTokenConfigResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.tokenConfigList != null && message.hasOwnProperty("tokenConfigList")) {
                if (!Array.isArray(message.tokenConfigList))
                    return "tokenConfigList: array expected";
                for (var i = 0; i < message.tokenConfigList.length; ++i) {
                    var error = $root.msg.TokenConfigItem.verify(message.tokenConfigList[i]);
                    if (error)
                        return "tokenConfigList." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GetTokenConfigResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetTokenConfigResult} GetTokenConfigResult
         */
        GetTokenConfigResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetTokenConfigResult)
                return object;
            var message = new $root.msg.GetTokenConfigResult();
            if (object.tokenConfigList) {
                if (!Array.isArray(object.tokenConfigList))
                    throw TypeError(".msg.GetTokenConfigResult.tokenConfigList: array expected");
                message.tokenConfigList = [];
                for (var i = 0; i < object.tokenConfigList.length; ++i) {
                    if (typeof object.tokenConfigList[i] !== "object")
                        throw TypeError(".msg.GetTokenConfigResult.tokenConfigList: object expected");
                    message.tokenConfigList[i] = $root.msg.TokenConfigItem.fromObject(object.tokenConfigList[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GetTokenConfigResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetTokenConfigResult
         * @static
         * @param {msg.GetTokenConfigResult} message GetTokenConfigResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetTokenConfigResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.tokenConfigList = [];
            if (message.tokenConfigList && message.tokenConfigList.length) {
                object.tokenConfigList = [];
                for (var j = 0; j < message.tokenConfigList.length; ++j)
                    object.tokenConfigList[j] = $root.msg.TokenConfigItem.toObject(message.tokenConfigList[j], options);
            }
            return object;
        };

        /**
         * Converts this GetTokenConfigResult to JSON.
         * @function toJSON
         * @memberof msg.GetTokenConfigResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetTokenConfigResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetTokenConfigResult;
    })();

    msg.ChainDepositRecord = (function() {

        /**
         * Properties of a ChainDepositRecord.
         * @memberof msg
         * @interface IChainDepositRecord
         * @property {number|Long|null} [id] ChainDepositRecord id
         * @property {string|null} [chainId] ChainDepositRecord chainId
         * @property {string|null} [txHash] ChainDepositRecord txHash
         * @property {number|Long|null} [blockNumber] ChainDepositRecord blockNumber
         * @property {number|Long|null} [blockTimestamp] ChainDepositRecord blockTimestamp
         * @property {string|null} [fromAddress] ChainDepositRecord fromAddress
         * @property {string|null} [toAddress] ChainDepositRecord toAddress
         * @property {string|null} [tokenAddress] ChainDepositRecord tokenAddress
         * @property {string|null} [tokenSymbol] ChainDepositRecord tokenSymbol
         * @property {string|null} [amount] ChainDepositRecord amount
         * @property {string|null} [amountDisplay] ChainDepositRecord amountDisplay
         * @property {string|null} [tokenAmount] ChainDepositRecord tokenAmount
         * @property {string|null} [tokenAmountDisplay] ChainDepositRecord tokenAmountDisplay
         * @property {number|null} [status] ChainDepositRecord status
         * @property {number|null} [confirmations] ChainDepositRecord confirmations
         * @property {number|Long|null} [userId] ChainDepositRecord userId
         * @property {number|Long|null} [processedAt] ChainDepositRecord processedAt
         * @property {number|Long|null} [createdAt] ChainDepositRecord createdAt
         * @property {number|Long|null} [updatedAt] ChainDepositRecord updatedAt
         * @property {number|Long|null} [roomCards] ChainDepositRecord roomCards
         */

        /**
         * Constructs a new ChainDepositRecord.
         * @memberof msg
         * @classdesc Represents a ChainDepositRecord.
         * @implements IChainDepositRecord
         * @constructor
         * @param {msg.IChainDepositRecord=} [properties] Properties to set
         */
        function ChainDepositRecord(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ChainDepositRecord id.
         * @member {number|Long} id
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.id = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChainDepositRecord chainId.
         * @member {string} chainId
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.chainId = "";

        /**
         * ChainDepositRecord txHash.
         * @member {string} txHash
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.txHash = "";

        /**
         * ChainDepositRecord blockNumber.
         * @member {number|Long} blockNumber
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.blockNumber = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChainDepositRecord blockTimestamp.
         * @member {number|Long} blockTimestamp
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.blockTimestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChainDepositRecord fromAddress.
         * @member {string} fromAddress
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.fromAddress = "";

        /**
         * ChainDepositRecord toAddress.
         * @member {string} toAddress
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.toAddress = "";

        /**
         * ChainDepositRecord tokenAddress.
         * @member {string} tokenAddress
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.tokenAddress = "";

        /**
         * ChainDepositRecord tokenSymbol.
         * @member {string} tokenSymbol
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.tokenSymbol = "";

        /**
         * ChainDepositRecord amount.
         * @member {string} amount
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.amount = "";

        /**
         * ChainDepositRecord amountDisplay.
         * @member {string} amountDisplay
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.amountDisplay = "";

        /**
         * ChainDepositRecord tokenAmount.
         * @member {string} tokenAmount
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.tokenAmount = "";

        /**
         * ChainDepositRecord tokenAmountDisplay.
         * @member {string} tokenAmountDisplay
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.tokenAmountDisplay = "";

        /**
         * ChainDepositRecord status.
         * @member {number} status
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.status = 0;

        /**
         * ChainDepositRecord confirmations.
         * @member {number} confirmations
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.confirmations = 0;

        /**
         * ChainDepositRecord userId.
         * @member {number|Long} userId
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChainDepositRecord processedAt.
         * @member {number|Long} processedAt
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.processedAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChainDepositRecord createdAt.
         * @member {number|Long} createdAt
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.createdAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChainDepositRecord updatedAt.
         * @member {number|Long} updatedAt
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.updatedAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * ChainDepositRecord roomCards.
         * @member {number|Long} roomCards
         * @memberof msg.ChainDepositRecord
         * @instance
         */
        ChainDepositRecord.prototype.roomCards = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ChainDepositRecord instance using the specified properties.
         * @function create
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {msg.IChainDepositRecord=} [properties] Properties to set
         * @returns {msg.ChainDepositRecord} ChainDepositRecord instance
         */
        ChainDepositRecord.create = function create(properties) {
            return new ChainDepositRecord(properties);
        };

        /**
         * Encodes the specified ChainDepositRecord message. Does not implicitly {@link msg.ChainDepositRecord.verify|verify} messages.
         * @function encode
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {msg.IChainDepositRecord} message ChainDepositRecord message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChainDepositRecord.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && message.hasOwnProperty("id"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.id);
            if (message.chainId != null && message.hasOwnProperty("chainId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.chainId);
            if (message.txHash != null && message.hasOwnProperty("txHash"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.txHash);
            if (message.blockNumber != null && message.hasOwnProperty("blockNumber"))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.blockNumber);
            if (message.blockTimestamp != null && message.hasOwnProperty("blockTimestamp"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.blockTimestamp);
            if (message.fromAddress != null && message.hasOwnProperty("fromAddress"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.fromAddress);
            if (message.toAddress != null && message.hasOwnProperty("toAddress"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.toAddress);
            if (message.tokenAddress != null && message.hasOwnProperty("tokenAddress"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.tokenAddress);
            if (message.tokenSymbol != null && message.hasOwnProperty("tokenSymbol"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.tokenSymbol);
            if (message.amount != null && message.hasOwnProperty("amount"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.amount);
            if (message.amountDisplay != null && message.hasOwnProperty("amountDisplay"))
                writer.uint32(/* id 11, wireType 2 =*/90).string(message.amountDisplay);
            if (message.tokenAmount != null && message.hasOwnProperty("tokenAmount"))
                writer.uint32(/* id 12, wireType 2 =*/98).string(message.tokenAmount);
            if (message.tokenAmountDisplay != null && message.hasOwnProperty("tokenAmountDisplay"))
                writer.uint32(/* id 13, wireType 2 =*/106).string(message.tokenAmountDisplay);
            if (message.status != null && message.hasOwnProperty("status"))
                writer.uint32(/* id 14, wireType 0 =*/112).int32(message.status);
            if (message.confirmations != null && message.hasOwnProperty("confirmations"))
                writer.uint32(/* id 15, wireType 0 =*/120).int32(message.confirmations);
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 16, wireType 0 =*/128).int64(message.userId);
            if (message.processedAt != null && message.hasOwnProperty("processedAt"))
                writer.uint32(/* id 17, wireType 0 =*/136).int64(message.processedAt);
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                writer.uint32(/* id 18, wireType 0 =*/144).int64(message.createdAt);
            if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                writer.uint32(/* id 19, wireType 0 =*/152).int64(message.updatedAt);
            if (message.roomCards != null && message.hasOwnProperty("roomCards"))
                writer.uint32(/* id 20, wireType 0 =*/160).int64(message.roomCards);
            return writer;
        };

        /**
         * Encodes the specified ChainDepositRecord message, length delimited. Does not implicitly {@link msg.ChainDepositRecord.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {msg.IChainDepositRecord} message ChainDepositRecord message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChainDepositRecord.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ChainDepositRecord message from the specified reader or buffer.
         * @function decode
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.ChainDepositRecord} ChainDepositRecord
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChainDepositRecord.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.ChainDepositRecord();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.id = reader.int64();
                    break;
                case 2:
                    message.chainId = reader.string();
                    break;
                case 3:
                    message.txHash = reader.string();
                    break;
                case 4:
                    message.blockNumber = reader.int64();
                    break;
                case 5:
                    message.blockTimestamp = reader.int64();
                    break;
                case 6:
                    message.fromAddress = reader.string();
                    break;
                case 7:
                    message.toAddress = reader.string();
                    break;
                case 8:
                    message.tokenAddress = reader.string();
                    break;
                case 9:
                    message.tokenSymbol = reader.string();
                    break;
                case 10:
                    message.amount = reader.string();
                    break;
                case 11:
                    message.amountDisplay = reader.string();
                    break;
                case 12:
                    message.tokenAmount = reader.string();
                    break;
                case 13:
                    message.tokenAmountDisplay = reader.string();
                    break;
                case 14:
                    message.status = reader.int32();
                    break;
                case 15:
                    message.confirmations = reader.int32();
                    break;
                case 16:
                    message.userId = reader.int64();
                    break;
                case 17:
                    message.processedAt = reader.int64();
                    break;
                case 18:
                    message.createdAt = reader.int64();
                    break;
                case 19:
                    message.updatedAt = reader.int64();
                    break;
                case 20:
                    message.roomCards = reader.int64();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ChainDepositRecord message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.ChainDepositRecord} ChainDepositRecord
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChainDepositRecord.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChainDepositRecord message.
         * @function verify
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChainDepositRecord.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isInteger(message.id) && !(message.id && $util.isInteger(message.id.low) && $util.isInteger(message.id.high)))
                    return "id: integer|Long expected";
            if (message.chainId != null && message.hasOwnProperty("chainId"))
                if (!$util.isString(message.chainId))
                    return "chainId: string expected";
            if (message.txHash != null && message.hasOwnProperty("txHash"))
                if (!$util.isString(message.txHash))
                    return "txHash: string expected";
            if (message.blockNumber != null && message.hasOwnProperty("blockNumber"))
                if (!$util.isInteger(message.blockNumber) && !(message.blockNumber && $util.isInteger(message.blockNumber.low) && $util.isInteger(message.blockNumber.high)))
                    return "blockNumber: integer|Long expected";
            if (message.blockTimestamp != null && message.hasOwnProperty("blockTimestamp"))
                if (!$util.isInteger(message.blockTimestamp) && !(message.blockTimestamp && $util.isInteger(message.blockTimestamp.low) && $util.isInteger(message.blockTimestamp.high)))
                    return "blockTimestamp: integer|Long expected";
            if (message.fromAddress != null && message.hasOwnProperty("fromAddress"))
                if (!$util.isString(message.fromAddress))
                    return "fromAddress: string expected";
            if (message.toAddress != null && message.hasOwnProperty("toAddress"))
                if (!$util.isString(message.toAddress))
                    return "toAddress: string expected";
            if (message.tokenAddress != null && message.hasOwnProperty("tokenAddress"))
                if (!$util.isString(message.tokenAddress))
                    return "tokenAddress: string expected";
            if (message.tokenSymbol != null && message.hasOwnProperty("tokenSymbol"))
                if (!$util.isString(message.tokenSymbol))
                    return "tokenSymbol: string expected";
            if (message.amount != null && message.hasOwnProperty("amount"))
                if (!$util.isString(message.amount))
                    return "amount: string expected";
            if (message.amountDisplay != null && message.hasOwnProperty("amountDisplay"))
                if (!$util.isString(message.amountDisplay))
                    return "amountDisplay: string expected";
            if (message.tokenAmount != null && message.hasOwnProperty("tokenAmount"))
                if (!$util.isString(message.tokenAmount))
                    return "tokenAmount: string expected";
            if (message.tokenAmountDisplay != null && message.hasOwnProperty("tokenAmountDisplay"))
                if (!$util.isString(message.tokenAmountDisplay))
                    return "tokenAmountDisplay: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                if (!$util.isInteger(message.status))
                    return "status: integer expected";
            if (message.confirmations != null && message.hasOwnProperty("confirmations"))
                if (!$util.isInteger(message.confirmations))
                    return "confirmations: integer expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.processedAt != null && message.hasOwnProperty("processedAt"))
                if (!$util.isInteger(message.processedAt) && !(message.processedAt && $util.isInteger(message.processedAt.low) && $util.isInteger(message.processedAt.high)))
                    return "processedAt: integer|Long expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (!$util.isInteger(message.createdAt) && !(message.createdAt && $util.isInteger(message.createdAt.low) && $util.isInteger(message.createdAt.high)))
                    return "createdAt: integer|Long expected";
            if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                if (!$util.isInteger(message.updatedAt) && !(message.updatedAt && $util.isInteger(message.updatedAt.low) && $util.isInteger(message.updatedAt.high)))
                    return "updatedAt: integer|Long expected";
            if (message.roomCards != null && message.hasOwnProperty("roomCards"))
                if (!$util.isInteger(message.roomCards) && !(message.roomCards && $util.isInteger(message.roomCards.low) && $util.isInteger(message.roomCards.high)))
                    return "roomCards: integer|Long expected";
            return null;
        };

        /**
         * Creates a ChainDepositRecord message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.ChainDepositRecord} ChainDepositRecord
         */
        ChainDepositRecord.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.ChainDepositRecord)
                return object;
            var message = new $root.msg.ChainDepositRecord();
            if (object.id != null)
                if ($util.Long)
                    (message.id = $util.Long.fromValue(object.id)).unsigned = false;
                else if (typeof object.id === "string")
                    message.id = parseInt(object.id, 10);
                else if (typeof object.id === "number")
                    message.id = object.id;
                else if (typeof object.id === "object")
                    message.id = new $util.LongBits(object.id.low >>> 0, object.id.high >>> 0).toNumber();
            if (object.chainId != null)
                message.chainId = String(object.chainId);
            if (object.txHash != null)
                message.txHash = String(object.txHash);
            if (object.blockNumber != null)
                if ($util.Long)
                    (message.blockNumber = $util.Long.fromValue(object.blockNumber)).unsigned = false;
                else if (typeof object.blockNumber === "string")
                    message.blockNumber = parseInt(object.blockNumber, 10);
                else if (typeof object.blockNumber === "number")
                    message.blockNumber = object.blockNumber;
                else if (typeof object.blockNumber === "object")
                    message.blockNumber = new $util.LongBits(object.blockNumber.low >>> 0, object.blockNumber.high >>> 0).toNumber();
            if (object.blockTimestamp != null)
                if ($util.Long)
                    (message.blockTimestamp = $util.Long.fromValue(object.blockTimestamp)).unsigned = false;
                else if (typeof object.blockTimestamp === "string")
                    message.blockTimestamp = parseInt(object.blockTimestamp, 10);
                else if (typeof object.blockTimestamp === "number")
                    message.blockTimestamp = object.blockTimestamp;
                else if (typeof object.blockTimestamp === "object")
                    message.blockTimestamp = new $util.LongBits(object.blockTimestamp.low >>> 0, object.blockTimestamp.high >>> 0).toNumber();
            if (object.fromAddress != null)
                message.fromAddress = String(object.fromAddress);
            if (object.toAddress != null)
                message.toAddress = String(object.toAddress);
            if (object.tokenAddress != null)
                message.tokenAddress = String(object.tokenAddress);
            if (object.tokenSymbol != null)
                message.tokenSymbol = String(object.tokenSymbol);
            if (object.amount != null)
                message.amount = String(object.amount);
            if (object.amountDisplay != null)
                message.amountDisplay = String(object.amountDisplay);
            if (object.tokenAmount != null)
                message.tokenAmount = String(object.tokenAmount);
            if (object.tokenAmountDisplay != null)
                message.tokenAmountDisplay = String(object.tokenAmountDisplay);
            if (object.status != null)
                message.status = object.status | 0;
            if (object.confirmations != null)
                message.confirmations = object.confirmations | 0;
            if (object.userId != null)
                if ($util.Long)
                    (message.userId = $util.Long.fromValue(object.userId)).unsigned = false;
                else if (typeof object.userId === "string")
                    message.userId = parseInt(object.userId, 10);
                else if (typeof object.userId === "number")
                    message.userId = object.userId;
                else if (typeof object.userId === "object")
                    message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.processedAt != null)
                if ($util.Long)
                    (message.processedAt = $util.Long.fromValue(object.processedAt)).unsigned = false;
                else if (typeof object.processedAt === "string")
                    message.processedAt = parseInt(object.processedAt, 10);
                else if (typeof object.processedAt === "number")
                    message.processedAt = object.processedAt;
                else if (typeof object.processedAt === "object")
                    message.processedAt = new $util.LongBits(object.processedAt.low >>> 0, object.processedAt.high >>> 0).toNumber();
            if (object.createdAt != null)
                if ($util.Long)
                    (message.createdAt = $util.Long.fromValue(object.createdAt)).unsigned = false;
                else if (typeof object.createdAt === "string")
                    message.createdAt = parseInt(object.createdAt, 10);
                else if (typeof object.createdAt === "number")
                    message.createdAt = object.createdAt;
                else if (typeof object.createdAt === "object")
                    message.createdAt = new $util.LongBits(object.createdAt.low >>> 0, object.createdAt.high >>> 0).toNumber();
            if (object.updatedAt != null)
                if ($util.Long)
                    (message.updatedAt = $util.Long.fromValue(object.updatedAt)).unsigned = false;
                else if (typeof object.updatedAt === "string")
                    message.updatedAt = parseInt(object.updatedAt, 10);
                else if (typeof object.updatedAt === "number")
                    message.updatedAt = object.updatedAt;
                else if (typeof object.updatedAt === "object")
                    message.updatedAt = new $util.LongBits(object.updatedAt.low >>> 0, object.updatedAt.high >>> 0).toNumber();
            if (object.roomCards != null)
                if ($util.Long)
                    (message.roomCards = $util.Long.fromValue(object.roomCards)).unsigned = false;
                else if (typeof object.roomCards === "string")
                    message.roomCards = parseInt(object.roomCards, 10);
                else if (typeof object.roomCards === "number")
                    message.roomCards = object.roomCards;
                else if (typeof object.roomCards === "object")
                    message.roomCards = new $util.LongBits(object.roomCards.low >>> 0, object.roomCards.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ChainDepositRecord message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.ChainDepositRecord
         * @static
         * @param {msg.ChainDepositRecord} message ChainDepositRecord
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChainDepositRecord.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.id = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.id = options.longs === String ? "0" : 0;
                object.chainId = "";
                object.txHash = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.blockNumber = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.blockNumber = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.blockTimestamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.blockTimestamp = options.longs === String ? "0" : 0;
                object.fromAddress = "";
                object.toAddress = "";
                object.tokenAddress = "";
                object.tokenSymbol = "";
                object.amount = "";
                object.amountDisplay = "";
                object.tokenAmount = "";
                object.tokenAmountDisplay = "";
                object.status = 0;
                object.confirmations = 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.userId = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.processedAt = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.processedAt = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.createdAt = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.createdAt = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.updatedAt = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.updatedAt = options.longs === String ? "0" : 0;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.roomCards = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.roomCards = options.longs === String ? "0" : 0;
            }
            if (message.id != null && message.hasOwnProperty("id"))
                if (typeof message.id === "number")
                    object.id = options.longs === String ? String(message.id) : message.id;
                else
                    object.id = options.longs === String ? $util.Long.prototype.toString.call(message.id) : options.longs === Number ? new $util.LongBits(message.id.low >>> 0, message.id.high >>> 0).toNumber() : message.id;
            if (message.chainId != null && message.hasOwnProperty("chainId"))
                object.chainId = message.chainId;
            if (message.txHash != null && message.hasOwnProperty("txHash"))
                object.txHash = message.txHash;
            if (message.blockNumber != null && message.hasOwnProperty("blockNumber"))
                if (typeof message.blockNumber === "number")
                    object.blockNumber = options.longs === String ? String(message.blockNumber) : message.blockNumber;
                else
                    object.blockNumber = options.longs === String ? $util.Long.prototype.toString.call(message.blockNumber) : options.longs === Number ? new $util.LongBits(message.blockNumber.low >>> 0, message.blockNumber.high >>> 0).toNumber() : message.blockNumber;
            if (message.blockTimestamp != null && message.hasOwnProperty("blockTimestamp"))
                if (typeof message.blockTimestamp === "number")
                    object.blockTimestamp = options.longs === String ? String(message.blockTimestamp) : message.blockTimestamp;
                else
                    object.blockTimestamp = options.longs === String ? $util.Long.prototype.toString.call(message.blockTimestamp) : options.longs === Number ? new $util.LongBits(message.blockTimestamp.low >>> 0, message.blockTimestamp.high >>> 0).toNumber() : message.blockTimestamp;
            if (message.fromAddress != null && message.hasOwnProperty("fromAddress"))
                object.fromAddress = message.fromAddress;
            if (message.toAddress != null && message.hasOwnProperty("toAddress"))
                object.toAddress = message.toAddress;
            if (message.tokenAddress != null && message.hasOwnProperty("tokenAddress"))
                object.tokenAddress = message.tokenAddress;
            if (message.tokenSymbol != null && message.hasOwnProperty("tokenSymbol"))
                object.tokenSymbol = message.tokenSymbol;
            if (message.amount != null && message.hasOwnProperty("amount"))
                object.amount = message.amount;
            if (message.amountDisplay != null && message.hasOwnProperty("amountDisplay"))
                object.amountDisplay = message.amountDisplay;
            if (message.tokenAmount != null && message.hasOwnProperty("tokenAmount"))
                object.tokenAmount = message.tokenAmount;
            if (message.tokenAmountDisplay != null && message.hasOwnProperty("tokenAmountDisplay"))
                object.tokenAmountDisplay = message.tokenAmountDisplay;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = message.status;
            if (message.confirmations != null && message.hasOwnProperty("confirmations"))
                object.confirmations = message.confirmations;
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (typeof message.userId === "number")
                    object.userId = options.longs === String ? String(message.userId) : message.userId;
                else
                    object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.processedAt != null && message.hasOwnProperty("processedAt"))
                if (typeof message.processedAt === "number")
                    object.processedAt = options.longs === String ? String(message.processedAt) : message.processedAt;
                else
                    object.processedAt = options.longs === String ? $util.Long.prototype.toString.call(message.processedAt) : options.longs === Number ? new $util.LongBits(message.processedAt.low >>> 0, message.processedAt.high >>> 0).toNumber() : message.processedAt;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                if (typeof message.createdAt === "number")
                    object.createdAt = options.longs === String ? String(message.createdAt) : message.createdAt;
                else
                    object.createdAt = options.longs === String ? $util.Long.prototype.toString.call(message.createdAt) : options.longs === Number ? new $util.LongBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0).toNumber() : message.createdAt;
            if (message.updatedAt != null && message.hasOwnProperty("updatedAt"))
                if (typeof message.updatedAt === "number")
                    object.updatedAt = options.longs === String ? String(message.updatedAt) : message.updatedAt;
                else
                    object.updatedAt = options.longs === String ? $util.Long.prototype.toString.call(message.updatedAt) : options.longs === Number ? new $util.LongBits(message.updatedAt.low >>> 0, message.updatedAt.high >>> 0).toNumber() : message.updatedAt;
            if (message.roomCards != null && message.hasOwnProperty("roomCards"))
                if (typeof message.roomCards === "number")
                    object.roomCards = options.longs === String ? String(message.roomCards) : message.roomCards;
                else
                    object.roomCards = options.longs === String ? $util.Long.prototype.toString.call(message.roomCards) : options.longs === Number ? new $util.LongBits(message.roomCards.low >>> 0, message.roomCards.high >>> 0).toNumber() : message.roomCards;
            return object;
        };

        /**
         * Converts this ChainDepositRecord to JSON.
         * @function toJSON
         * @memberof msg.ChainDepositRecord
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChainDepositRecord.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return ChainDepositRecord;
    })();

    msg.GetRoomCardExchangeRecordCmd = (function() {

        /**
         * Properties of a GetRoomCardExchangeRecordCmd.
         * @memberof msg
         * @interface IGetRoomCardExchangeRecordCmd
         * @property {number|Long|null} [userId] GetRoomCardExchangeRecordCmd userId
         * @property {string|null} [address] GetRoomCardExchangeRecordCmd address
         * @property {string|null} [walletAddress] GetRoomCardExchangeRecordCmd walletAddress
         * @property {number|null} [page] GetRoomCardExchangeRecordCmd page
         * @property {number|null} [pageSize] GetRoomCardExchangeRecordCmd pageSize
         * @property {number|null} [size] GetRoomCardExchangeRecordCmd size
         */

        /**
         * Constructs a new GetRoomCardExchangeRecordCmd.
         * @memberof msg
         * @classdesc Represents a GetRoomCardExchangeRecordCmd.
         * @implements IGetRoomCardExchangeRecordCmd
         * @constructor
         * @param {msg.IGetRoomCardExchangeRecordCmd=} [properties] Properties to set
         */
        function GetRoomCardExchangeRecordCmd(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetRoomCardExchangeRecordCmd userId.
         * @member {number|Long} userId
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @instance
         */
        GetRoomCardExchangeRecordCmd.prototype.userId = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetRoomCardExchangeRecordCmd address.
         * @member {string} address
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @instance
         */
        GetRoomCardExchangeRecordCmd.prototype.address = "";

        /**
         * GetRoomCardExchangeRecordCmd walletAddress.
         * @member {string} walletAddress
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @instance
         */
        GetRoomCardExchangeRecordCmd.prototype.walletAddress = "";

        /**
         * GetRoomCardExchangeRecordCmd page.
         * @member {number} page
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @instance
         */
        GetRoomCardExchangeRecordCmd.prototype.page = 0;

        /**
         * GetRoomCardExchangeRecordCmd pageSize.
         * @member {number} pageSize
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @instance
         */
        GetRoomCardExchangeRecordCmd.prototype.pageSize = 0;

        /**
         * GetRoomCardExchangeRecordCmd size.
         * @member {number} size
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @instance
         */
        GetRoomCardExchangeRecordCmd.prototype.size = 0;

        /**
         * Creates a new GetRoomCardExchangeRecordCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {msg.IGetRoomCardExchangeRecordCmd=} [properties] Properties to set
         * @returns {msg.GetRoomCardExchangeRecordCmd} GetRoomCardExchangeRecordCmd instance
         */
        GetRoomCardExchangeRecordCmd.create = function create(properties) {
            return new GetRoomCardExchangeRecordCmd(properties);
        };

        /**
         * Encodes the specified GetRoomCardExchangeRecordCmd message. Does not implicitly {@link msg.GetRoomCardExchangeRecordCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {msg.IGetRoomCardExchangeRecordCmd} message GetRoomCardExchangeRecordCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRoomCardExchangeRecordCmd.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.userId != null && message.hasOwnProperty("userId"))
                writer.uint32(/* id 1, wireType 0 =*/8).int64(message.userId);
            if (message.address != null && message.hasOwnProperty("address"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.address);
            if (message.walletAddress != null && message.hasOwnProperty("walletAddress"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.walletAddress);
            if (message.page != null && message.hasOwnProperty("page"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.page);
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.pageSize);
            if (message.size != null && message.hasOwnProperty("size"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.size);
            return writer;
        };

        /**
         * Encodes the specified GetRoomCardExchangeRecordCmd message, length delimited. Does not implicitly {@link msg.GetRoomCardExchangeRecordCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {msg.IGetRoomCardExchangeRecordCmd} message GetRoomCardExchangeRecordCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRoomCardExchangeRecordCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetRoomCardExchangeRecordCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetRoomCardExchangeRecordCmd} GetRoomCardExchangeRecordCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRoomCardExchangeRecordCmd.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetRoomCardExchangeRecordCmd();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.userId = reader.int64();
                    break;
                case 2:
                    message.address = reader.string();
                    break;
                case 3:
                    message.walletAddress = reader.string();
                    break;
                case 4:
                    message.page = reader.int32();
                    break;
                case 5:
                    message.pageSize = reader.int32();
                    break;
                case 6:
                    message.size = reader.int32();
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetRoomCardExchangeRecordCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetRoomCardExchangeRecordCmd} GetRoomCardExchangeRecordCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRoomCardExchangeRecordCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetRoomCardExchangeRecordCmd message.
         * @function verify
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetRoomCardExchangeRecordCmd.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isInteger(message.userId) && !(message.userId && $util.isInteger(message.userId.low) && $util.isInteger(message.userId.high)))
                    return "userId: integer|Long expected";
            if (message.address != null && message.hasOwnProperty("address"))
                if (!$util.isString(message.address))
                    return "address: string expected";
            if (message.walletAddress != null && message.hasOwnProperty("walletAddress"))
                if (!$util.isString(message.walletAddress))
                    return "walletAddress: string expected";
            if (message.page != null && message.hasOwnProperty("page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            if (message.size != null && message.hasOwnProperty("size"))
                if (!$util.isInteger(message.size))
                    return "size: integer expected";
            return null;
        };

        /**
         * Creates a GetRoomCardExchangeRecordCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetRoomCardExchangeRecordCmd} GetRoomCardExchangeRecordCmd
         */
        GetRoomCardExchangeRecordCmd.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetRoomCardExchangeRecordCmd)
                return object;
            var message = new $root.msg.GetRoomCardExchangeRecordCmd();
            if (object.userId != null)
                if ($util.Long)
                    (message.userId = $util.Long.fromValue(object.userId)).unsigned = false;
                else if (typeof object.userId === "string")
                    message.userId = parseInt(object.userId, 10);
                else if (typeof object.userId === "number")
                    message.userId = object.userId;
                else if (typeof object.userId === "object")
                    message.userId = new $util.LongBits(object.userId.low >>> 0, object.userId.high >>> 0).toNumber();
            if (object.address != null)
                message.address = String(object.address);
            if (object.walletAddress != null)
                message.walletAddress = String(object.walletAddress);
            if (object.page != null)
                message.page = object.page | 0;
            if (object.pageSize != null)
                message.pageSize = object.pageSize | 0;
            if (object.size != null)
                message.size = object.size | 0;
            return message;
        };

        /**
         * Creates a plain object from a GetRoomCardExchangeRecordCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @static
         * @param {msg.GetRoomCardExchangeRecordCmd} message GetRoomCardExchangeRecordCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetRoomCardExchangeRecordCmd.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.userId = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.userId = options.longs === String ? "0" : 0;
                object.address = "";
                object.walletAddress = "";
                object.page = 0;
                object.pageSize = 0;
                object.size = 0;
            }
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (typeof message.userId === "number")
                    object.userId = options.longs === String ? String(message.userId) : message.userId;
                else
                    object.userId = options.longs === String ? $util.Long.prototype.toString.call(message.userId) : options.longs === Number ? new $util.LongBits(message.userId.low >>> 0, message.userId.high >>> 0).toNumber() : message.userId;
            if (message.address != null && message.hasOwnProperty("address"))
                object.address = message.address;
            if (message.walletAddress != null && message.hasOwnProperty("walletAddress"))
                object.walletAddress = message.walletAddress;
            if (message.page != null && message.hasOwnProperty("page"))
                object.page = message.page;
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                object.pageSize = message.pageSize;
            if (message.size != null && message.hasOwnProperty("size"))
                object.size = message.size;
            return object;
        };

        /**
         * Converts this GetRoomCardExchangeRecordCmd to JSON.
         * @function toJSON
         * @memberof msg.GetRoomCardExchangeRecordCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetRoomCardExchangeRecordCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetRoomCardExchangeRecordCmd;
    })();

    msg.GetRoomCardExchangeRecordResult = (function() {

        /**
         * Properties of a GetRoomCardExchangeRecordResult.
         * @memberof msg
         * @interface IGetRoomCardExchangeRecordResult
         * @property {number|null} [code] GetRoomCardExchangeRecordResult code
         * @property {string|null} [message] GetRoomCardExchangeRecordResult message
         * @property {number|Long|null} [total] GetRoomCardExchangeRecordResult total
         * @property {number|null} [page] GetRoomCardExchangeRecordResult page
         * @property {number|null} [pageSize] GetRoomCardExchangeRecordResult pageSize
         * @property {number|null} [size] GetRoomCardExchangeRecordResult size
         * @property {Array.<msg.IChainDepositRecord>|null} [data] GetRoomCardExchangeRecordResult data
         * @property {Array.<msg.IChainDepositRecord>|null} [records] GetRoomCardExchangeRecordResult records
         * @property {Array.<msg.IChainDepositRecord>|null} [list] GetRoomCardExchangeRecordResult list
         */

        /**
         * Constructs a new GetRoomCardExchangeRecordResult.
         * @memberof msg
         * @classdesc Represents a GetRoomCardExchangeRecordResult.
         * @implements IGetRoomCardExchangeRecordResult
         * @constructor
         * @param {msg.IGetRoomCardExchangeRecordResult=} [properties] Properties to set
         */
        function GetRoomCardExchangeRecordResult(properties) {
            this.data = [];
            this.records = [];
            this.list = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null)
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetRoomCardExchangeRecordResult code.
         * @member {number} code
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.code = 0;

        /**
         * GetRoomCardExchangeRecordResult message.
         * @member {string} message
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.message = "";

        /**
         * GetRoomCardExchangeRecordResult total.
         * @member {number|Long} total
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.total = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetRoomCardExchangeRecordResult page.
         * @member {number} page
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.page = 0;

        /**
         * GetRoomCardExchangeRecordResult pageSize.
         * @member {number} pageSize
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.pageSize = 0;

        /**
         * GetRoomCardExchangeRecordResult size.
         * @member {number} size
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.size = 0;

        /**
         * GetRoomCardExchangeRecordResult data.
         * @member {Array.<msg.IChainDepositRecord>} data
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.data = $util.emptyArray;

        /**
         * GetRoomCardExchangeRecordResult records.
         * @member {Array.<msg.IChainDepositRecord>} records
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.records = $util.emptyArray;

        /**
         * GetRoomCardExchangeRecordResult list.
         * @member {Array.<msg.IChainDepositRecord>} list
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         */
        GetRoomCardExchangeRecordResult.prototype.list = $util.emptyArray;

        /**
         * Creates a new GetRoomCardExchangeRecordResult instance using the specified properties.
         * @function create
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {msg.IGetRoomCardExchangeRecordResult=} [properties] Properties to set
         * @returns {msg.GetRoomCardExchangeRecordResult} GetRoomCardExchangeRecordResult instance
         */
        GetRoomCardExchangeRecordResult.create = function create(properties) {
            return new GetRoomCardExchangeRecordResult(properties);
        };

        /**
         * Encodes the specified GetRoomCardExchangeRecordResult message. Does not implicitly {@link msg.GetRoomCardExchangeRecordResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {msg.IGetRoomCardExchangeRecordResult} message GetRoomCardExchangeRecordResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRoomCardExchangeRecordResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && message.hasOwnProperty("code"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
            if (message.message != null && message.hasOwnProperty("message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            if (message.total != null && message.hasOwnProperty("total"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.total);
            if (message.page != null && message.hasOwnProperty("page"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.page);
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.pageSize);
            if (message.size != null && message.hasOwnProperty("size"))
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.size);
            if (message.data != null && message.data.length)
                for (var i = 0; i < message.data.length; ++i)
                    $root.msg.ChainDepositRecord.encode(message.data[i], writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.records != null && message.records.length)
                for (var i = 0; i < message.records.length; ++i)
                    $root.msg.ChainDepositRecord.encode(message.records[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.list != null && message.list.length)
                for (var i = 0; i < message.list.length; ++i)
                    $root.msg.ChainDepositRecord.encode(message.list[i], writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GetRoomCardExchangeRecordResult message, length delimited. Does not implicitly {@link msg.GetRoomCardExchangeRecordResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {msg.IGetRoomCardExchangeRecordResult} message GetRoomCardExchangeRecordResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRoomCardExchangeRecordResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetRoomCardExchangeRecordResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetRoomCardExchangeRecordResult} GetRoomCardExchangeRecordResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRoomCardExchangeRecordResult.decode = function decode(reader, length) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.msg.GetRoomCardExchangeRecordResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                switch (tag >>> 3) {
                case 1:
                    message.code = reader.int32();
                    break;
                case 2:
                    message.message = reader.string();
                    break;
                case 3:
                    message.total = reader.int64();
                    break;
                case 4:
                    message.page = reader.int32();
                    break;
                case 5:
                    message.pageSize = reader.int32();
                    break;
                case 6:
                    message.size = reader.int32();
                    break;
                case 7:
                    if (!(message.data && message.data.length))
                        message.data = [];
                    message.data.push($root.msg.ChainDepositRecord.decode(reader, reader.uint32()));
                    break;
                case 8:
                    if (!(message.records && message.records.length))
                        message.records = [];
                    message.records.push($root.msg.ChainDepositRecord.decode(reader, reader.uint32()));
                    break;
                case 9:
                    if (!(message.list && message.list.length))
                        message.list = [];
                    message.list.push($root.msg.ChainDepositRecord.decode(reader, reader.uint32()));
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GetRoomCardExchangeRecordResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetRoomCardExchangeRecordResult} GetRoomCardExchangeRecordResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRoomCardExchangeRecordResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetRoomCardExchangeRecordResult message.
         * @function verify
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetRoomCardExchangeRecordResult.verify = function verify(message) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (message.code != null && message.hasOwnProperty("code"))
                if (!$util.isInteger(message.code))
                    return "code: integer expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.total != null && message.hasOwnProperty("total"))
                if (!$util.isInteger(message.total) && !(message.total && $util.isInteger(message.total.low) && $util.isInteger(message.total.high)))
                    return "total: integer|Long expected";
            if (message.page != null && message.hasOwnProperty("page"))
                if (!$util.isInteger(message.page))
                    return "page: integer expected";
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            if (message.size != null && message.hasOwnProperty("size"))
                if (!$util.isInteger(message.size))
                    return "size: integer expected";
            if (message.data != null && message.hasOwnProperty("data")) {
                if (!Array.isArray(message.data))
                    return "data: array expected";
                for (var i = 0; i < message.data.length; ++i) {
                    var error = $root.msg.ChainDepositRecord.verify(message.data[i]);
                    if (error)
                        return "data." + error;
                }
            }
            if (message.records != null && message.hasOwnProperty("records")) {
                if (!Array.isArray(message.records))
                    return "records: array expected";
                for (var i = 0; i < message.records.length; ++i) {
                    var error = $root.msg.ChainDepositRecord.verify(message.records[i]);
                    if (error)
                        return "records." + error;
                }
            }
            if (message.list != null && message.hasOwnProperty("list")) {
                if (!Array.isArray(message.list))
                    return "list: array expected";
                for (var i = 0; i < message.list.length; ++i) {
                    var error = $root.msg.ChainDepositRecord.verify(message.list[i]);
                    if (error)
                        return "list." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GetRoomCardExchangeRecordResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetRoomCardExchangeRecordResult} GetRoomCardExchangeRecordResult
         */
        GetRoomCardExchangeRecordResult.fromObject = function fromObject(object) {
            if (object instanceof $root.msg.GetRoomCardExchangeRecordResult)
                return object;
            var message = new $root.msg.GetRoomCardExchangeRecordResult();
            if (object.code != null)
                message.code = object.code | 0;
            if (object.message != null)
                message.message = String(object.message);
            if (object.total != null)
                if ($util.Long)
                    (message.total = $util.Long.fromValue(object.total)).unsigned = false;
                else if (typeof object.total === "string")
                    message.total = parseInt(object.total, 10);
                else if (typeof object.total === "number")
                    message.total = object.total;
                else if (typeof object.total === "object")
                    message.total = new $util.LongBits(object.total.low >>> 0, object.total.high >>> 0).toNumber();
            if (object.page != null)
                message.page = object.page | 0;
            if (object.pageSize != null)
                message.pageSize = object.pageSize | 0;
            if (object.size != null)
                message.size = object.size | 0;
            if (object.data) {
                if (!Array.isArray(object.data))
                    throw TypeError(".msg.GetRoomCardExchangeRecordResult.data: array expected");
                message.data = [];
                for (var i = 0; i < object.data.length; ++i) {
                    if (typeof object.data[i] !== "object")
                        throw TypeError(".msg.GetRoomCardExchangeRecordResult.data: object expected");
                    message.data[i] = $root.msg.ChainDepositRecord.fromObject(object.data[i]);
                }
            }
            if (object.records) {
                if (!Array.isArray(object.records))
                    throw TypeError(".msg.GetRoomCardExchangeRecordResult.records: array expected");
                message.records = [];
                for (var i = 0; i < object.records.length; ++i) {
                    if (typeof object.records[i] !== "object")
                        throw TypeError(".msg.GetRoomCardExchangeRecordResult.records: object expected");
                    message.records[i] = $root.msg.ChainDepositRecord.fromObject(object.records[i]);
                }
            }
            if (object.list) {
                if (!Array.isArray(object.list))
                    throw TypeError(".msg.GetRoomCardExchangeRecordResult.list: array expected");
                message.list = [];
                for (var i = 0; i < object.list.length; ++i) {
                    if (typeof object.list[i] !== "object")
                        throw TypeError(".msg.GetRoomCardExchangeRecordResult.list: object expected");
                    message.list[i] = $root.msg.ChainDepositRecord.fromObject(object.list[i]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GetRoomCardExchangeRecordResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @static
         * @param {msg.GetRoomCardExchangeRecordResult} message GetRoomCardExchangeRecordResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetRoomCardExchangeRecordResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.data = [];
                object.records = [];
                object.list = [];
            }
            if (options.defaults) {
                object.code = 0;
                object.message = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.total = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.total = options.longs === String ? "0" : 0;
                object.page = 0;
                object.pageSize = 0;
                object.size = 0;
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = message.code;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            if (message.total != null && message.hasOwnProperty("total"))
                if (typeof message.total === "number")
                    object.total = options.longs === String ? String(message.total) : message.total;
                else
                    object.total = options.longs === String ? $util.Long.prototype.toString.call(message.total) : options.longs === Number ? new $util.LongBits(message.total.low >>> 0, message.total.high >>> 0).toNumber() : message.total;
            if (message.page != null && message.hasOwnProperty("page"))
                object.page = message.page;
            if (message.pageSize != null && message.hasOwnProperty("pageSize"))
                object.pageSize = message.pageSize;
            if (message.size != null && message.hasOwnProperty("size"))
                object.size = message.size;
            if (message.data && message.data.length) {
                object.data = [];
                for (var j = 0; j < message.data.length; ++j)
                    object.data[j] = $root.msg.ChainDepositRecord.toObject(message.data[j], options);
            }
            if (message.records && message.records.length) {
                object.records = [];
                for (var j = 0; j < message.records.length; ++j)
                    object.records[j] = $root.msg.ChainDepositRecord.toObject(message.records[j], options);
            }
            if (message.list && message.list.length) {
                object.list = [];
                for (var j = 0; j < message.list.length; ++j)
                    object.list[j] = $root.msg.ChainDepositRecord.toObject(message.list[j], options);
            }
            return object;
        };

        /**
         * Converts this GetRoomCardExchangeRecordResult to JSON.
         * @function toJSON
         * @memberof msg.GetRoomCardExchangeRecordResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetRoomCardExchangeRecordResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        return GetRoomCardExchangeRecordResult;
    })();

    return msg;
})();

module.exports = $root;
