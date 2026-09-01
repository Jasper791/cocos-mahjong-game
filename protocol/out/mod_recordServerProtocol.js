/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("../../../comm/script/protobufjs/minimal");

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots.recordServer || ($protobuf.roots.recordServer = {});

export const msg = $root.msg = (() => {

    /**
     * Namespace msg.
     * @exports msg
     * @namespace
     */
    const msg = {};

    /**
     * RecordServerMsgCodeDef enum.
     * @name msg.RecordServerMsgCodeDef
     * @enum {number}
     * @property {number} _Dummy=0 _Dummy value
     * @property {number} _GetRecordListCmd=501 _GetRecordListCmd value
     * @property {number} _GetRecordListResult=502 _GetRecordListResult value
     * @property {number} _GetRecordDetailzCmd=503 _GetRecordDetailzCmd value
     * @property {number} _GetRecordDetailzResult=504 _GetRecordDetailzResult value
     */
    msg.RecordServerMsgCodeDef = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "_Dummy"] = 0;
        values[valuesById[501] = "_GetRecordListCmd"] = 501;
        values[valuesById[502] = "_GetRecordListResult"] = 502;
        values[valuesById[503] = "_GetRecordDetailzCmd"] = 503;
        values[valuesById[504] = "_GetRecordDetailzResult"] = 504;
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
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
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
        KeyAndVal.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.key != null && Object.hasOwnProperty.call(message, "key") && message.key !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.key);
            if (message.val != null && Object.hasOwnProperty.call(message, "val") && message.val !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.val);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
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
        KeyAndVal.decode = function decode(reader, length, z, q, g) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (q === undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
            while (reader.pos < end) {
                let s = reader.pos;
                let tag = reader.tag();
                if (tag === z) {
                    z = undefined;
                    break;
                }
                let u = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.key = v;
                        else
                            delete message.key;
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.val = v;
                        else
                            delete message.val;
                        continue;
                    }
                }
                reader.skipType(u, q, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                }
            }
            if (z !== undefined)
                throw Error("missing end group");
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
        KeyAndVal.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.key != null && Object.hasOwnProperty.call(message, "key"))
                if (!$util.isInteger(message.key))
                    return "key: integer expected";
            if (message.val != null && Object.hasOwnProperty.call(message, "val"))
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
        KeyAndVal.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.KeyAndVal: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.key != null)
                if (Number(object.key) !== 0)
                    message.key = object.key | 0;
            if (object.val != null)
                if (Number(object.val) !== 0)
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
        KeyAndVal.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.key = 0;
                object.val = 0;
            }
            if (message.key != null && Object.hasOwnProperty.call(message, "key"))
                object.key = message.key;
            if (message.val != null && Object.hasOwnProperty.call(message, "val"))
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

        /**
         * Gets the default type url for KeyAndVal
         * @function getTypeUrl
         * @memberof msg.KeyAndVal
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        KeyAndVal.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.KeyAndVal";
        };

        return KeyAndVal;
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
         * @property {number|null} [currScore] Player currScore
         * @property {number|null} [totalScore] Player totalScore
         * @property {number|null} [seatIndex] Player seatIndex
         * @property {boolean|null} [zhuangFlag] Player zhuangFlag
         * @property {boolean|null} [ziMo] Player ziMo
         * @property {boolean|null} [hu] Player hu
         * @property {boolean|null} [dianPao] Player dianPao
         * @property {boolean|null} [diZhu] Player diZhu
         * @property {boolean|null} [nongMin] Player nongMin
         * @property {boolean|null} [winner] Player winner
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
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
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
         * Player zhuangFlag.
         * @member {boolean} zhuangFlag
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.zhuangFlag = false;

        /**
         * Player ziMo.
         * @member {boolean} ziMo
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.ziMo = false;

        /**
         * Player hu.
         * @member {boolean} hu
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.hu = false;

        /**
         * Player dianPao.
         * @member {boolean} dianPao
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.dianPao = false;

        /**
         * Player diZhu.
         * @member {boolean} diZhu
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.diZhu = false;

        /**
         * Player nongMin.
         * @member {boolean} nongMin
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.nongMin = false;

        /**
         * Player winner.
         * @member {boolean} winner
         * @memberof msg.Player
         * @instance
         */
        Player.prototype.winner = false;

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
        Player.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId") && message.userId !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.userName != null && Object.hasOwnProperty.call(message, "userName") && message.userName !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.userName);
            if (message.headImg != null && Object.hasOwnProperty.call(message, "headImg") && message.headImg !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.headImg);
            if (message.sex != null && Object.hasOwnProperty.call(message, "sex") && message.sex !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.sex);
            if (message.currScore != null && Object.hasOwnProperty.call(message, "currScore") && message.currScore !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.currScore);
            if (message.totalScore != null && Object.hasOwnProperty.call(message, "totalScore") && message.totalScore !== 0)
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.totalScore);
            if (message.seatIndex != null && Object.hasOwnProperty.call(message, "seatIndex") && message.seatIndex !== 0)
                writer.uint32(/* id 7, wireType 0 =*/56).sint32(message.seatIndex);
            if (message.zhuangFlag != null && Object.hasOwnProperty.call(message, "zhuangFlag") && message.zhuangFlag !== false)
                writer.uint32(/* id 8, wireType 0 =*/64).bool(message.zhuangFlag);
            if (message.ziMo != null && Object.hasOwnProperty.call(message, "ziMo") && message.ziMo !== false)
                writer.uint32(/* id 9, wireType 0 =*/72).bool(message.ziMo);
            if (message.hu != null && Object.hasOwnProperty.call(message, "hu") && message.hu !== false)
                writer.uint32(/* id 10, wireType 0 =*/80).bool(message.hu);
            if (message.dianPao != null && Object.hasOwnProperty.call(message, "dianPao") && message.dianPao !== false)
                writer.uint32(/* id 11, wireType 0 =*/88).bool(message.dianPao);
            if (message.diZhu != null && Object.hasOwnProperty.call(message, "diZhu") && message.diZhu !== false)
                writer.uint32(/* id 12, wireType 0 =*/96).bool(message.diZhu);
            if (message.nongMin != null && Object.hasOwnProperty.call(message, "nongMin") && message.nongMin !== false)
                writer.uint32(/* id 13, wireType 0 =*/104).bool(message.nongMin);
            if (message.winner != null && Object.hasOwnProperty.call(message, "winner") && message.winner !== false)
                writer.uint32(/* id 14, wireType 0 =*/112).bool(message.winner);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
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
        Player.decode = function decode(reader, length, z, q, g) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (q === undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
            while (reader.pos < end) {
                let s = reader.pos;
                let tag = reader.tag();
                if (tag === z) {
                    z = undefined;
                    break;
                }
                let u = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.userId = v;
                        else
                            delete message.userId;
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        if ((v = reader.stringVerify()).length)
                            message.userName = v;
                        else
                            delete message.userName;
                        continue;
                    }
                case 3: {
                        if (u !== 2)
                            break;
                        if ((v = reader.stringVerify()).length)
                            message.headImg = v;
                        else
                            delete message.headImg;
                        continue;
                    }
                case 4: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.sex = v;
                        else
                            delete message.sex;
                        continue;
                    }
                case 5: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.currScore = v;
                        else
                            delete message.currScore;
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.totalScore = v;
                        else
                            delete message.totalScore;
                        continue;
                    }
                case 7: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.seatIndex = v;
                        else
                            delete message.seatIndex;
                        continue;
                    }
                case 8: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.zhuangFlag = v;
                        else
                            delete message.zhuangFlag;
                        continue;
                    }
                case 9: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.ziMo = v;
                        else
                            delete message.ziMo;
                        continue;
                    }
                case 10: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.hu = v;
                        else
                            delete message.hu;
                        continue;
                    }
                case 11: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.dianPao = v;
                        else
                            delete message.dianPao;
                        continue;
                    }
                case 12: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.diZhu = v;
                        else
                            delete message.diZhu;
                        continue;
                    }
                case 13: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.nongMin = v;
                        else
                            delete message.nongMin;
                        continue;
                    }
                case 14: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.winner = v;
                        else
                            delete message.winner;
                        continue;
                    }
                }
                reader.skipType(u, q, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                }
            }
            if (z !== undefined)
                throw Error("missing end group");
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
        Player.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.userName != null && Object.hasOwnProperty.call(message, "userName"))
                if (!$util.isString(message.userName))
                    return "userName: string expected";
            if (message.headImg != null && Object.hasOwnProperty.call(message, "headImg"))
                if (!$util.isString(message.headImg))
                    return "headImg: string expected";
            if (message.sex != null && Object.hasOwnProperty.call(message, "sex"))
                if (!$util.isInteger(message.sex))
                    return "sex: integer expected";
            if (message.currScore != null && Object.hasOwnProperty.call(message, "currScore"))
                if (!$util.isInteger(message.currScore))
                    return "currScore: integer expected";
            if (message.totalScore != null && Object.hasOwnProperty.call(message, "totalScore"))
                if (!$util.isInteger(message.totalScore))
                    return "totalScore: integer expected";
            if (message.seatIndex != null && Object.hasOwnProperty.call(message, "seatIndex"))
                if (!$util.isInteger(message.seatIndex))
                    return "seatIndex: integer expected";
            if (message.zhuangFlag != null && Object.hasOwnProperty.call(message, "zhuangFlag"))
                if (typeof message.zhuangFlag !== "boolean")
                    return "zhuangFlag: boolean expected";
            if (message.ziMo != null && Object.hasOwnProperty.call(message, "ziMo"))
                if (typeof message.ziMo !== "boolean")
                    return "ziMo: boolean expected";
            if (message.hu != null && Object.hasOwnProperty.call(message, "hu"))
                if (typeof message.hu !== "boolean")
                    return "hu: boolean expected";
            if (message.dianPao != null && Object.hasOwnProperty.call(message, "dianPao"))
                if (typeof message.dianPao !== "boolean")
                    return "dianPao: boolean expected";
            if (message.diZhu != null && Object.hasOwnProperty.call(message, "diZhu"))
                if (typeof message.diZhu !== "boolean")
                    return "diZhu: boolean expected";
            if (message.nongMin != null && Object.hasOwnProperty.call(message, "nongMin"))
                if (typeof message.nongMin !== "boolean")
                    return "nongMin: boolean expected";
            if (message.winner != null && Object.hasOwnProperty.call(message, "winner"))
                if (typeof message.winner !== "boolean")
                    return "winner: boolean expected";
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
        Player.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.Player: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.userId != null)
                if (Number(object.userId) !== 0)
                    message.userId = object.userId | 0;
            if (object.userName != null)
                if (typeof object.userName !== "string" || object.userName.length)
                    message.userName = String(object.userName);
            if (object.headImg != null)
                if (typeof object.headImg !== "string" || object.headImg.length)
                    message.headImg = String(object.headImg);
            if (object.sex != null)
                if (Number(object.sex) !== 0)
                    message.sex = object.sex | 0;
            if (object.currScore != null)
                if (Number(object.currScore) !== 0)
                    message.currScore = object.currScore | 0;
            if (object.totalScore != null)
                if (Number(object.totalScore) !== 0)
                    message.totalScore = object.totalScore | 0;
            if (object.seatIndex != null)
                if (Number(object.seatIndex) !== 0)
                    message.seatIndex = object.seatIndex | 0;
            if (object.zhuangFlag != null)
                if (object.zhuangFlag)
                    message.zhuangFlag = Boolean(object.zhuangFlag);
            if (object.ziMo != null)
                if (object.ziMo)
                    message.ziMo = Boolean(object.ziMo);
            if (object.hu != null)
                if (object.hu)
                    message.hu = Boolean(object.hu);
            if (object.dianPao != null)
                if (object.dianPao)
                    message.dianPao = Boolean(object.dianPao);
            if (object.diZhu != null)
                if (object.diZhu)
                    message.diZhu = Boolean(object.diZhu);
            if (object.nongMin != null)
                if (object.nongMin)
                    message.nongMin = Boolean(object.nongMin);
            if (object.winner != null)
                if (object.winner)
                    message.winner = Boolean(object.winner);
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
        Player.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.userId = 0;
                object.userName = "";
                object.headImg = "";
                object.sex = 0;
                object.currScore = 0;
                object.totalScore = 0;
                object.seatIndex = 0;
                object.zhuangFlag = false;
                object.ziMo = false;
                object.hu = false;
                object.dianPao = false;
                object.diZhu = false;
                object.nongMin = false;
                object.winner = false;
            }
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                object.userId = message.userId;
            if (message.userName != null && Object.hasOwnProperty.call(message, "userName"))
                object.userName = message.userName;
            if (message.headImg != null && Object.hasOwnProperty.call(message, "headImg"))
                object.headImg = message.headImg;
            if (message.sex != null && Object.hasOwnProperty.call(message, "sex"))
                object.sex = message.sex;
            if (message.currScore != null && Object.hasOwnProperty.call(message, "currScore"))
                object.currScore = message.currScore;
            if (message.totalScore != null && Object.hasOwnProperty.call(message, "totalScore"))
                object.totalScore = message.totalScore;
            if (message.seatIndex != null && Object.hasOwnProperty.call(message, "seatIndex"))
                object.seatIndex = message.seatIndex;
            if (message.zhuangFlag != null && Object.hasOwnProperty.call(message, "zhuangFlag"))
                object.zhuangFlag = message.zhuangFlag;
            if (message.ziMo != null && Object.hasOwnProperty.call(message, "ziMo"))
                object.ziMo = message.ziMo;
            if (message.hu != null && Object.hasOwnProperty.call(message, "hu"))
                object.hu = message.hu;
            if (message.dianPao != null && Object.hasOwnProperty.call(message, "dianPao"))
                object.dianPao = message.dianPao;
            if (message.diZhu != null && Object.hasOwnProperty.call(message, "diZhu"))
                object.diZhu = message.diZhu;
            if (message.nongMin != null && Object.hasOwnProperty.call(message, "nongMin"))
                object.nongMin = message.nongMin;
            if (message.winner != null && Object.hasOwnProperty.call(message, "winner"))
                object.winner = message.winner;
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

        /**
         * Gets the default type url for Player
         * @function getTypeUrl
         * @memberof msg.Player
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Player.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.Player";
        };

        return Player;
    })();

    msg.GetRecordListCmd = (function() {

        /**
         * Properties of a GetRecordListCmd.
         * @memberof msg
         * @interface IGetRecordListCmd
         * @property {number|null} [userId] GetRecordListCmd userId
         * @property {number|null} [clubId] GetRecordListCmd clubId
         * @property {number|null} [gameType0] GetRecordListCmd gameType0
         * @property {number|null} [gameType1] GetRecordListCmd gameType1
         * @property {number|null} [pageIndex] GetRecordListCmd pageIndex
         * @property {number|null} [pageSize] GetRecordListCmd pageSize
         */

        /**
         * Constructs a new GetRecordListCmd.
         * @memberof msg
         * @classdesc Represents a GetRecordListCmd.
         * @implements IGetRecordListCmd
         * @constructor
         * @param {msg.IGetRecordListCmd=} [properties] Properties to set
         */
        function GetRecordListCmd(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetRecordListCmd userId.
         * @member {number} userId
         * @memberof msg.GetRecordListCmd
         * @instance
         */
        GetRecordListCmd.prototype.userId = 0;

        /**
         * GetRecordListCmd clubId.
         * @member {number} clubId
         * @memberof msg.GetRecordListCmd
         * @instance
         */
        GetRecordListCmd.prototype.clubId = 0;

        /**
         * GetRecordListCmd gameType0.
         * @member {number} gameType0
         * @memberof msg.GetRecordListCmd
         * @instance
         */
        GetRecordListCmd.prototype.gameType0 = 0;

        /**
         * GetRecordListCmd gameType1.
         * @member {number} gameType1
         * @memberof msg.GetRecordListCmd
         * @instance
         */
        GetRecordListCmd.prototype.gameType1 = 0;

        /**
         * GetRecordListCmd pageIndex.
         * @member {number} pageIndex
         * @memberof msg.GetRecordListCmd
         * @instance
         */
        GetRecordListCmd.prototype.pageIndex = 0;

        /**
         * GetRecordListCmd pageSize.
         * @member {number} pageSize
         * @memberof msg.GetRecordListCmd
         * @instance
         */
        GetRecordListCmd.prototype.pageSize = 0;

        /**
         * Creates a new GetRecordListCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {msg.IGetRecordListCmd=} [properties] Properties to set
         * @returns {msg.GetRecordListCmd} GetRecordListCmd instance
         */
        GetRecordListCmd.create = function create(properties) {
            return new GetRecordListCmd(properties);
        };

        /**
         * Encodes the specified GetRecordListCmd message. Does not implicitly {@link msg.GetRecordListCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {msg.IGetRecordListCmd} message GetRecordListCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordListCmd.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId") && message.userId !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.clubId != null && Object.hasOwnProperty.call(message, "clubId") && message.clubId !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.clubId);
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0") && message.gameType0 !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.gameType0);
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1") && message.gameType1 !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.gameType1);
            if (message.pageIndex != null && Object.hasOwnProperty.call(message, "pageIndex") && message.pageIndex !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.pageIndex);
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize") && message.pageSize !== 0)
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.pageSize);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetRecordListCmd message, length delimited. Does not implicitly {@link msg.GetRecordListCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {msg.IGetRecordListCmd} message GetRecordListCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordListCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetRecordListCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetRecordListCmd} GetRecordListCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordListCmd.decode = function decode(reader, length, z, q, g) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (q === undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
            while (reader.pos < end) {
                let s = reader.pos;
                let tag = reader.tag();
                if (tag === z) {
                    z = undefined;
                    break;
                }
                let u = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.userId = v;
                        else
                            delete message.userId;
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.clubId = v;
                        else
                            delete message.clubId;
                        continue;
                    }
                case 3: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.gameType0 = v;
                        else
                            delete message.gameType0;
                        continue;
                    }
                case 4: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.gameType1 = v;
                        else
                            delete message.gameType1;
                        continue;
                    }
                case 5: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.pageIndex = v;
                        else
                            delete message.pageIndex;
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.pageSize = v;
                        else
                            delete message.pageSize;
                        continue;
                    }
                }
                reader.skipType(u, q, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                }
            }
            if (z !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a GetRecordListCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetRecordListCmd} GetRecordListCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordListCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetRecordListCmd message.
         * @function verify
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetRecordListCmd.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.clubId != null && Object.hasOwnProperty.call(message, "clubId"))
                if (!$util.isInteger(message.clubId))
                    return "clubId: integer expected";
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0"))
                if (!$util.isInteger(message.gameType0))
                    return "gameType0: integer expected";
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                if (!$util.isInteger(message.gameType1))
                    return "gameType1: integer expected";
            if (message.pageIndex != null && Object.hasOwnProperty.call(message, "pageIndex"))
                if (!$util.isInteger(message.pageIndex))
                    return "pageIndex: integer expected";
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                if (!$util.isInteger(message.pageSize))
                    return "pageSize: integer expected";
            return null;
        };

        /**
         * Creates a GetRecordListCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetRecordListCmd} GetRecordListCmd
         */
        GetRecordListCmd.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetRecordListCmd: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.userId != null)
                if (Number(object.userId) !== 0)
                    message.userId = object.userId | 0;
            if (object.clubId != null)
                if (Number(object.clubId) !== 0)
                    message.clubId = object.clubId | 0;
            if (object.gameType0 != null)
                if (Number(object.gameType0) !== 0)
                    message.gameType0 = object.gameType0 | 0;
            if (object.gameType1 != null)
                if (Number(object.gameType1) !== 0)
                    message.gameType1 = object.gameType1 | 0;
            if (object.pageIndex != null)
                if (Number(object.pageIndex) !== 0)
                    message.pageIndex = object.pageIndex | 0;
            if (object.pageSize != null)
                if (Number(object.pageSize) !== 0)
                    message.pageSize = object.pageSize | 0;
            return message;
        };

        /**
         * Creates a plain object from a GetRecordListCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {msg.GetRecordListCmd} message GetRecordListCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetRecordListCmd.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.userId = 0;
                object.clubId = 0;
                object.gameType0 = 0;
                object.gameType1 = 0;
                object.pageIndex = 0;
                object.pageSize = 0;
            }
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                object.userId = message.userId;
            if (message.clubId != null && Object.hasOwnProperty.call(message, "clubId"))
                object.clubId = message.clubId;
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0"))
                object.gameType0 = message.gameType0;
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                object.gameType1 = message.gameType1;
            if (message.pageIndex != null && Object.hasOwnProperty.call(message, "pageIndex"))
                object.pageIndex = message.pageIndex;
            if (message.pageSize != null && Object.hasOwnProperty.call(message, "pageSize"))
                object.pageSize = message.pageSize;
            return object;
        };

        /**
         * Converts this GetRecordListCmd to JSON.
         * @function toJSON
         * @memberof msg.GetRecordListCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetRecordListCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetRecordListCmd
         * @function getTypeUrl
         * @memberof msg.GetRecordListCmd
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetRecordListCmd.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetRecordListCmd";
        };

        return GetRecordListCmd;
    })();

    msg.GetRecordListResult = (function() {

        /**
         * Properties of a GetRecordListResult.
         * @memberof msg
         * @interface IGetRecordListResult
         * @property {number|null} [userId] GetRecordListResult userId
         * @property {number|null} [clubId] GetRecordListResult clubId
         * @property {number|null} [gameType0] GetRecordListResult gameType0
         * @property {number|null} [gameType1] GetRecordListResult gameType1
         * @property {number|null} [pageIndex] GetRecordListResult pageIndex
         * @property {number|null} [totalCount] GetRecordListResult totalCount
         * @property {Array.<msg.GetRecordListResult.IARecord>|null} [recordz] GetRecordListResult recordz
         */

        /**
         * Constructs a new GetRecordListResult.
         * @memberof msg
         * @classdesc Represents a GetRecordListResult.
         * @implements IGetRecordListResult
         * @constructor
         * @param {msg.IGetRecordListResult=} [properties] Properties to set
         */
        function GetRecordListResult(properties) {
            this.recordz = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetRecordListResult userId.
         * @member {number} userId
         * @memberof msg.GetRecordListResult
         * @instance
         */
        GetRecordListResult.prototype.userId = 0;

        /**
         * GetRecordListResult clubId.
         * @member {number} clubId
         * @memberof msg.GetRecordListResult
         * @instance
         */
        GetRecordListResult.prototype.clubId = 0;

        /**
         * GetRecordListResult gameType0.
         * @member {number} gameType0
         * @memberof msg.GetRecordListResult
         * @instance
         */
        GetRecordListResult.prototype.gameType0 = 0;

        /**
         * GetRecordListResult gameType1.
         * @member {number} gameType1
         * @memberof msg.GetRecordListResult
         * @instance
         */
        GetRecordListResult.prototype.gameType1 = 0;

        /**
         * GetRecordListResult pageIndex.
         * @member {number} pageIndex
         * @memberof msg.GetRecordListResult
         * @instance
         */
        GetRecordListResult.prototype.pageIndex = 0;

        /**
         * GetRecordListResult totalCount.
         * @member {number} totalCount
         * @memberof msg.GetRecordListResult
         * @instance
         */
        GetRecordListResult.prototype.totalCount = 0;

        /**
         * GetRecordListResult recordz.
         * @member {Array.<msg.GetRecordListResult.IARecord>} recordz
         * @memberof msg.GetRecordListResult
         * @instance
         */
        GetRecordListResult.prototype.recordz = $util.emptyArray;

        /**
         * Creates a new GetRecordListResult instance using the specified properties.
         * @function create
         * @memberof msg.GetRecordListResult
         * @static
         * @param {msg.IGetRecordListResult=} [properties] Properties to set
         * @returns {msg.GetRecordListResult} GetRecordListResult instance
         */
        GetRecordListResult.create = function create(properties) {
            return new GetRecordListResult(properties);
        };

        /**
         * Encodes the specified GetRecordListResult message. Does not implicitly {@link msg.GetRecordListResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetRecordListResult
         * @static
         * @param {msg.IGetRecordListResult} message GetRecordListResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordListResult.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId") && message.userId !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.userId);
            if (message.clubId != null && Object.hasOwnProperty.call(message, "clubId") && message.clubId !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.clubId);
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0") && message.gameType0 !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.gameType0);
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1") && message.gameType1 !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.gameType1);
            if (message.pageIndex != null && Object.hasOwnProperty.call(message, "pageIndex") && message.pageIndex !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.pageIndex);
            if (message.totalCount != null && Object.hasOwnProperty.call(message, "totalCount") && message.totalCount !== 0)
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.totalCount);
            if (message.recordz != null && message.recordz.length)
                for (let i = 0; i < message.recordz.length; ++i)
                    $root.msg.GetRecordListResult.ARecord.encode(message.recordz[i], writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetRecordListResult message, length delimited. Does not implicitly {@link msg.GetRecordListResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetRecordListResult
         * @static
         * @param {msg.IGetRecordListResult} message GetRecordListResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordListResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetRecordListResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetRecordListResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetRecordListResult} GetRecordListResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordListResult.decode = function decode(reader, length, z, q, g) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (q === undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
            while (reader.pos < end) {
                let s = reader.pos;
                let tag = reader.tag();
                if (tag === z) {
                    z = undefined;
                    break;
                }
                let u = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.userId = v;
                        else
                            delete message.userId;
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.clubId = v;
                        else
                            delete message.clubId;
                        continue;
                    }
                case 3: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.gameType0 = v;
                        else
                            delete message.gameType0;
                        continue;
                    }
                case 4: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.gameType1 = v;
                        else
                            delete message.gameType1;
                        continue;
                    }
                case 5: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.pageIndex = v;
                        else
                            delete message.pageIndex;
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.totalCount = v;
                        else
                            delete message.totalCount;
                        continue;
                    }
                case 7: {
                        if (u !== 2)
                            break;
                        if (!(message.recordz && message.recordz.length))
                            message.recordz = [];
                        message.recordz.push($root.msg.GetRecordListResult.ARecord.decode(reader, reader.uint32(), undefined, q + 1));
                        continue;
                    }
                }
                reader.skipType(u, q, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                }
            }
            if (z !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a GetRecordListResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetRecordListResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetRecordListResult} GetRecordListResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordListResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetRecordListResult message.
         * @function verify
         * @memberof msg.GetRecordListResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetRecordListResult.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                if (!$util.isInteger(message.userId))
                    return "userId: integer expected";
            if (message.clubId != null && Object.hasOwnProperty.call(message, "clubId"))
                if (!$util.isInteger(message.clubId))
                    return "clubId: integer expected";
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0"))
                if (!$util.isInteger(message.gameType0))
                    return "gameType0: integer expected";
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                if (!$util.isInteger(message.gameType1))
                    return "gameType1: integer expected";
            if (message.pageIndex != null && Object.hasOwnProperty.call(message, "pageIndex"))
                if (!$util.isInteger(message.pageIndex))
                    return "pageIndex: integer expected";
            if (message.totalCount != null && Object.hasOwnProperty.call(message, "totalCount"))
                if (!$util.isInteger(message.totalCount))
                    return "totalCount: integer expected";
            if (message.recordz != null && Object.hasOwnProperty.call(message, "recordz")) {
                if (!Array.isArray(message.recordz))
                    return "recordz: array expected";
                for (let i = 0; i < message.recordz.length; ++i) {
                    let error = $root.msg.GetRecordListResult.ARecord.verify(message.recordz[i], q + 1);
                    if (error)
                        return "recordz." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GetRecordListResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetRecordListResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetRecordListResult} GetRecordListResult
         */
        GetRecordListResult.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetRecordListResult: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.userId != null)
                if (Number(object.userId) !== 0)
                    message.userId = object.userId | 0;
            if (object.clubId != null)
                if (Number(object.clubId) !== 0)
                    message.clubId = object.clubId | 0;
            if (object.gameType0 != null)
                if (Number(object.gameType0) !== 0)
                    message.gameType0 = object.gameType0 | 0;
            if (object.gameType1 != null)
                if (Number(object.gameType1) !== 0)
                    message.gameType1 = object.gameType1 | 0;
            if (object.pageIndex != null)
                if (Number(object.pageIndex) !== 0)
                    message.pageIndex = object.pageIndex | 0;
            if (object.totalCount != null)
                if (Number(object.totalCount) !== 0)
                    message.totalCount = object.totalCount | 0;
            if (object.recordz) {
                if (!Array.isArray(object.recordz))
                    throw TypeError(".msg.GetRecordListResult.recordz: array expected");
                message.recordz = Array(object.recordz.length);
                for (let i = 0; i < object.recordz.length; ++i) {
                    if (!$util.isObject(object.recordz[i]))
                        throw TypeError(".msg.GetRecordListResult.recordz: object expected");
                    message.recordz[i] = $root.msg.GetRecordListResult.ARecord.fromObject(object.recordz[i], q + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GetRecordListResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetRecordListResult
         * @static
         * @param {msg.GetRecordListResult} message GetRecordListResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetRecordListResult.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.recordz = [];
            if (options.defaults) {
                object.userId = 0;
                object.clubId = 0;
                object.gameType0 = 0;
                object.gameType1 = 0;
                object.pageIndex = 0;
                object.totalCount = 0;
            }
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                object.userId = message.userId;
            if (message.clubId != null && Object.hasOwnProperty.call(message, "clubId"))
                object.clubId = message.clubId;
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0"))
                object.gameType0 = message.gameType0;
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                object.gameType1 = message.gameType1;
            if (message.pageIndex != null && Object.hasOwnProperty.call(message, "pageIndex"))
                object.pageIndex = message.pageIndex;
            if (message.totalCount != null && Object.hasOwnProperty.call(message, "totalCount"))
                object.totalCount = message.totalCount;
            if (message.recordz && message.recordz.length) {
                object.recordz = Array(message.recordz.length);
                for (let j = 0; j < message.recordz.length; ++j)
                    object.recordz[j] = $root.msg.GetRecordListResult.ARecord.toObject(message.recordz[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this GetRecordListResult to JSON.
         * @function toJSON
         * @memberof msg.GetRecordListResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetRecordListResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetRecordListResult
         * @function getTypeUrl
         * @memberof msg.GetRecordListResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetRecordListResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetRecordListResult";
        };

        GetRecordListResult.ARecord = (function() {

            /**
             * Properties of a ARecord.
             * @memberof msg.GetRecordListResult
             * @interface IARecord
             * @property {number|null} [gameType1] ARecord gameType1
             * @property {number|null} [roomId] ARecord roomId
             * @property {string|null} [roomUUId] ARecord roomUUId
             * @property {number|null} [costRoomCard] ARecord costRoomCard
             * @property {number|null} [actualRoundCount] ARecord actualRoundCount
             * @property {number|Long|null} [createTime] ARecord createTime
             * @property {number|Long|null} [overTime] ARecord overTime
             * @property {Array.<msg.IPlayer>|null} [player] ARecord player
             */

            /**
             * Constructs a new ARecord.
             * @memberof msg.GetRecordListResult
             * @classdesc Represents a ARecord.
             * @implements IARecord
             * @constructor
             * @param {msg.GetRecordListResult.IARecord=} [properties] Properties to set
             */
            function ARecord(properties) {
                this.player = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ARecord gameType1.
             * @member {number} gameType1
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.gameType1 = 0;

            /**
             * ARecord roomId.
             * @member {number} roomId
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.roomId = 0;

            /**
             * ARecord roomUUId.
             * @member {string} roomUUId
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.roomUUId = "";

            /**
             * ARecord costRoomCard.
             * @member {number} costRoomCard
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.costRoomCard = 0;

            /**
             * ARecord actualRoundCount.
             * @member {number} actualRoundCount
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.actualRoundCount = 0;

            /**
             * ARecord createTime.
             * @member {number|Long} createTime
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.createTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

            /**
             * ARecord overTime.
             * @member {number|Long} overTime
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.overTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

            /**
             * ARecord player.
             * @member {Array.<msg.IPlayer>} player
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             */
            ARecord.prototype.player = $util.emptyArray;

            /**
             * Creates a new ARecord instance using the specified properties.
             * @function create
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {msg.GetRecordListResult.IARecord=} [properties] Properties to set
             * @returns {msg.GetRecordListResult.ARecord} ARecord instance
             */
            ARecord.create = function create(properties) {
                return new ARecord(properties);
            };

            /**
             * Encodes the specified ARecord message. Does not implicitly {@link msg.GetRecordListResult.ARecord.verify|verify} messages.
             * @function encode
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {msg.GetRecordListResult.IARecord} message ARecord message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ARecord.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1") && message.gameType1 !== 0)
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.gameType1);
                if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId") && message.roomId !== 0)
                    writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.roomId);
                if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId") && message.roomUUId !== "")
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.roomUUId);
                if (message.costRoomCard != null && Object.hasOwnProperty.call(message, "costRoomCard") && message.costRoomCard !== 0)
                    writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.costRoomCard);
                if (message.actualRoundCount != null && Object.hasOwnProperty.call(message, "actualRoundCount") && message.actualRoundCount !== 0)
                    writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.actualRoundCount);
                if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime") && (typeof message.createTime === "object" ? message.createTime.low || message.createTime.high : message.createTime !== 0))
                    writer.uint32(/* id 6, wireType 0 =*/48).sint64(message.createTime);
                if (message.overTime != null && Object.hasOwnProperty.call(message, "overTime") && (typeof message.overTime === "object" ? message.overTime.low || message.overTime.high : message.overTime !== 0))
                    writer.uint32(/* id 7, wireType 0 =*/56).sint64(message.overTime);
                if (message.player != null && message.player.length)
                    for (let i = 0; i < message.player.length; ++i)
                        $root.msg.Player.encode(message.player[i], writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
                if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                    for (let i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified ARecord message, length delimited. Does not implicitly {@link msg.GetRecordListResult.ARecord.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {msg.GetRecordListResult.IARecord} message ARecord message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ARecord.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a ARecord message from the specified reader or buffer.
             * @function decode
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.GetRecordListResult.ARecord} ARecord
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ARecord.decode = function decode(reader, length, z, q, g) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (q === undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw Error("max depth exceeded");
                let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
                while (reader.pos < end) {
                    let s = reader.pos;
                    let tag = reader.tag();
                    if (tag === z) {
                        z = undefined;
                        break;
                    }
                    let u = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (u !== 0)
                                break;
                            if (v = reader.sint32())
                                message.gameType1 = v;
                            else
                                delete message.gameType1;
                            continue;
                        }
                    case 2: {
                            if (u !== 0)
                                break;
                            if (v = reader.sint32())
                                message.roomId = v;
                            else
                                delete message.roomId;
                            continue;
                        }
                    case 3: {
                            if (u !== 2)
                                break;
                            if ((v = reader.stringVerify()).length)
                                message.roomUUId = v;
                            else
                                delete message.roomUUId;
                            continue;
                        }
                    case 4: {
                            if (u !== 0)
                                break;
                            if (v = reader.sint32())
                                message.costRoomCard = v;
                            else
                                delete message.costRoomCard;
                            continue;
                        }
                    case 5: {
                            if (u !== 0)
                                break;
                            if (v = reader.sint32())
                                message.actualRoundCount = v;
                            else
                                delete message.actualRoundCount;
                            continue;
                        }
                    case 6: {
                            if (u !== 0)
                                break;
                            if (typeof (v = reader.sint64()) === "object" ? v.low || v.high : v !== 0)
                                message.createTime = v;
                            else
                                delete message.createTime;
                            continue;
                        }
                    case 7: {
                            if (u !== 0)
                                break;
                            if (typeof (v = reader.sint64()) === "object" ? v.low || v.high : v !== 0)
                                message.overTime = v;
                            else
                                delete message.overTime;
                            continue;
                        }
                    case 8: {
                            if (u !== 2)
                                break;
                            if (!(message.player && message.player.length))
                                message.player = [];
                            message.player.push($root.msg.Player.decode(reader, reader.uint32(), undefined, q + 1));
                            continue;
                        }
                    }
                    reader.skipType(u, q, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                    }
                }
                if (z !== undefined)
                    throw Error("missing end group");
                return message;
            };

            /**
             * Decodes a ARecord message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.GetRecordListResult.ARecord} ARecord
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ARecord.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a ARecord message.
             * @function verify
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ARecord.verify = function verify(message, q) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    return "max depth exceeded";
                if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                    if (!$util.isInteger(message.gameType1))
                        return "gameType1: integer expected";
                if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                    if (!$util.isInteger(message.roomId))
                        return "roomId: integer expected";
                if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId"))
                    if (!$util.isString(message.roomUUId))
                        return "roomUUId: string expected";
                if (message.costRoomCard != null && Object.hasOwnProperty.call(message, "costRoomCard"))
                    if (!$util.isInteger(message.costRoomCard))
                        return "costRoomCard: integer expected";
                if (message.actualRoundCount != null && Object.hasOwnProperty.call(message, "actualRoundCount"))
                    if (!$util.isInteger(message.actualRoundCount))
                        return "actualRoundCount: integer expected";
                if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime"))
                    if (!$util.isInteger(message.createTime) && !(message.createTime && $util.isInteger(message.createTime.low) && $util.isInteger(message.createTime.high)))
                        return "createTime: integer|Long expected";
                if (message.overTime != null && Object.hasOwnProperty.call(message, "overTime"))
                    if (!$util.isInteger(message.overTime) && !(message.overTime && $util.isInteger(message.overTime.low) && $util.isInteger(message.overTime.high)))
                        return "overTime: integer|Long expected";
                if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                    if (!Array.isArray(message.player))
                        return "player: array expected";
                    for (let i = 0; i < message.player.length; ++i) {
                        let error = $root.msg.Player.verify(message.player[i], q + 1);
                        if (error)
                            return "player." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a ARecord message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.GetRecordListResult.ARecord} ARecord
             */
            ARecord.fromObject = function fromObject(object, q) {
                if (object instanceof C)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".msg.GetRecordListResult.ARecord: object expected");
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let message = new C();
                if (object.gameType1 != null)
                    if (Number(object.gameType1) !== 0)
                        message.gameType1 = object.gameType1 | 0;
                if (object.roomId != null)
                    if (Number(object.roomId) !== 0)
                        message.roomId = object.roomId | 0;
                if (object.roomUUId != null)
                    if (typeof object.roomUUId !== "string" || object.roomUUId.length)
                        message.roomUUId = String(object.roomUUId);
                if (object.costRoomCard != null)
                    if (Number(object.costRoomCard) !== 0)
                        message.costRoomCard = object.costRoomCard | 0;
                if (object.actualRoundCount != null)
                    if (Number(object.actualRoundCount) !== 0)
                        message.actualRoundCount = object.actualRoundCount | 0;
                if (object.createTime != null)
                    if (typeof object.createTime === "object" ? object.createTime.low || object.createTime.high : Number(object.createTime) !== 0)
                        if ($util.Long)
                            message.createTime = $util.Long.fromValue(object.createTime, false);
                        else if (typeof object.createTime === "string")
                            message.createTime = parseInt(object.createTime, 10);
                        else if (typeof object.createTime === "number")
                            message.createTime = object.createTime;
                        else if (typeof object.createTime === "object")
                            message.createTime = new $util.LongBits(object.createTime.low >>> 0, object.createTime.high >>> 0).toNumber();
                if (object.overTime != null)
                    if (typeof object.overTime === "object" ? object.overTime.low || object.overTime.high : Number(object.overTime) !== 0)
                        if ($util.Long)
                            message.overTime = $util.Long.fromValue(object.overTime, false);
                        else if (typeof object.overTime === "string")
                            message.overTime = parseInt(object.overTime, 10);
                        else if (typeof object.overTime === "number")
                            message.overTime = object.overTime;
                        else if (typeof object.overTime === "object")
                            message.overTime = new $util.LongBits(object.overTime.low >>> 0, object.overTime.high >>> 0).toNumber();
                if (object.player) {
                    if (!Array.isArray(object.player))
                        throw TypeError(".msg.GetRecordListResult.ARecord.player: array expected");
                    message.player = Array(object.player.length);
                    for (let i = 0; i < object.player.length; ++i) {
                        if (!$util.isObject(object.player[i]))
                            throw TypeError(".msg.GetRecordListResult.ARecord.player: object expected");
                        message.player[i] = $root.msg.Player.fromObject(object.player[i], q + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a ARecord message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {msg.GetRecordListResult.ARecord} message ARecord
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ARecord.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.player = [];
                if (options.defaults) {
                    object.gameType1 = 0;
                    object.roomId = 0;
                    object.roomUUId = "";
                    object.costRoomCard = 0;
                    object.actualRoundCount = 0;
                    if ($util.Long) {
                        let long = new $util.Long(0, 0, false);
                        object.createTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                    } else
                        object.createTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                    if ($util.Long) {
                        let long = new $util.Long(0, 0, false);
                        object.overTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                    } else
                        object.overTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                }
                if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                    object.gameType1 = message.gameType1;
                if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                    object.roomId = message.roomId;
                if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId"))
                    object.roomUUId = message.roomUUId;
                if (message.costRoomCard != null && Object.hasOwnProperty.call(message, "costRoomCard"))
                    object.costRoomCard = message.costRoomCard;
                if (message.actualRoundCount != null && Object.hasOwnProperty.call(message, "actualRoundCount"))
                    object.actualRoundCount = message.actualRoundCount;
                if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime"))
                    if (typeof BigInt !== "undefined" && options.longs === BigInt)
                        object.createTime = typeof message.createTime === "number" ? BigInt(message.createTime) : $util.Long.fromBits(message.createTime.low >>> 0, message.createTime.high >>> 0, false).toBigInt();
                    else if (typeof message.createTime === "number")
                        object.createTime = options.longs === String ? String(message.createTime) : message.createTime;
                    else
                        object.createTime = options.longs === String ? $util.Long.prototype.toString.call(message.createTime) : options.longs === Number ? new $util.LongBits(message.createTime.low >>> 0, message.createTime.high >>> 0).toNumber() : message.createTime;
                if (message.overTime != null && Object.hasOwnProperty.call(message, "overTime"))
                    if (typeof BigInt !== "undefined" && options.longs === BigInt)
                        object.overTime = typeof message.overTime === "number" ? BigInt(message.overTime) : $util.Long.fromBits(message.overTime.low >>> 0, message.overTime.high >>> 0, false).toBigInt();
                    else if (typeof message.overTime === "number")
                        object.overTime = options.longs === String ? String(message.overTime) : message.overTime;
                    else
                        object.overTime = options.longs === String ? $util.Long.prototype.toString.call(message.overTime) : options.longs === Number ? new $util.LongBits(message.overTime.low >>> 0, message.overTime.high >>> 0).toNumber() : message.overTime;
                if (message.player && message.player.length) {
                    object.player = Array(message.player.length);
                    for (let j = 0; j < message.player.length; ++j)
                        object.player[j] = $root.msg.Player.toObject(message.player[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this ARecord to JSON.
             * @function toJSON
             * @memberof msg.GetRecordListResult.ARecord
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ARecord.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ARecord
             * @function getTypeUrl
             * @memberof msg.GetRecordListResult.ARecord
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ARecord.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/msg.GetRecordListResult.ARecord";
            };

            return ARecord;
        })();

        return GetRecordListResult;
    })();

    msg.GetRecordDetailzCmd = (function() {

        /**
         * Properties of a GetRecordDetailzCmd.
         * @memberof msg
         * @interface IGetRecordDetailzCmd
         * @property {string|null} [roomUUId] 房间 UUId
         */

        /**
         * Constructs a new GetRecordDetailzCmd.
         * @memberof msg
         * @classdesc Represents a GetRecordDetailzCmd.
         * @implements IGetRecordDetailzCmd
         * @constructor
         * @param {msg.IGetRecordDetailzCmd=} [properties] Properties to set
         */
        function GetRecordDetailzCmd(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * 房间 UUId
         * @member {string} roomUUId
         * @memberof msg.GetRecordDetailzCmd
         * @instance
         */
        GetRecordDetailzCmd.prototype.roomUUId = "";

        /**
         * Creates a new GetRecordDetailzCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {msg.IGetRecordDetailzCmd=} [properties] Properties to set
         * @returns {msg.GetRecordDetailzCmd} GetRecordDetailzCmd instance
         */
        GetRecordDetailzCmd.create = function create(properties) {
            return new GetRecordDetailzCmd(properties);
        };

        /**
         * Encodes the specified GetRecordDetailzCmd message. Does not implicitly {@link msg.GetRecordDetailzCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {msg.IGetRecordDetailzCmd} message GetRecordDetailzCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordDetailzCmd.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId") && message.roomUUId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.roomUUId);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetRecordDetailzCmd message, length delimited. Does not implicitly {@link msg.GetRecordDetailzCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {msg.IGetRecordDetailzCmd} message GetRecordDetailzCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordDetailzCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetRecordDetailzCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetRecordDetailzCmd} GetRecordDetailzCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordDetailzCmd.decode = function decode(reader, length, z, q, g) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (q === undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
            while (reader.pos < end) {
                let s = reader.pos;
                let tag = reader.tag();
                if (tag === z) {
                    z = undefined;
                    break;
                }
                let u = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (u !== 2)
                            break;
                        if ((v = reader.stringVerify()).length)
                            message.roomUUId = v;
                        else
                            delete message.roomUUId;
                        continue;
                    }
                }
                reader.skipType(u, q, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                }
            }
            if (z !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a GetRecordDetailzCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetRecordDetailzCmd} GetRecordDetailzCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordDetailzCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetRecordDetailzCmd message.
         * @function verify
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetRecordDetailzCmd.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId"))
                if (!$util.isString(message.roomUUId))
                    return "roomUUId: string expected";
            return null;
        };

        /**
         * Creates a GetRecordDetailzCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetRecordDetailzCmd} GetRecordDetailzCmd
         */
        GetRecordDetailzCmd.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetRecordDetailzCmd: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.roomUUId != null)
                if (typeof object.roomUUId !== "string" || object.roomUUId.length)
                    message.roomUUId = String(object.roomUUId);
            return message;
        };

        /**
         * Creates a plain object from a GetRecordDetailzCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {msg.GetRecordDetailzCmd} message GetRecordDetailzCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetRecordDetailzCmd.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.roomUUId = "";
            if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId"))
                object.roomUUId = message.roomUUId;
            return object;
        };

        /**
         * Converts this GetRecordDetailzCmd to JSON.
         * @function toJSON
         * @memberof msg.GetRecordDetailzCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetRecordDetailzCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetRecordDetailzCmd
         * @function getTypeUrl
         * @memberof msg.GetRecordDetailzCmd
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetRecordDetailzCmd.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetRecordDetailzCmd";
        };

        return GetRecordDetailzCmd;
    })();

    msg.GetRecordDetailzResult = (function() {

        /**
         * Properties of a GetRecordDetailzResult.
         * @memberof msg
         * @interface IGetRecordDetailzResult
         * @property {number|null} [gameType0] GetRecordDetailzResult gameType0
         * @property {number|null} [gameType1] GetRecordDetailzResult gameType1
         * @property {number|null} [roomId] GetRecordDetailzResult roomId
         * @property {string|null} [roomUUId] GetRecordDetailzResult roomUUId
         * @property {number|null} [costRoomCard] GetRecordDetailzResult costRoomCard
         * @property {number|null} [actualRoundCount] GetRecordDetailzResult actualRoundCount
         * @property {number|Long|null} [createTime] GetRecordDetailzResult createTime
         * @property {Array.<msg.GetRecordDetailzResult.IARound>|null} [round] GetRecordDetailzResult round
         */

        /**
         * Constructs a new GetRecordDetailzResult.
         * @memberof msg
         * @classdesc Represents a GetRecordDetailzResult.
         * @implements IGetRecordDetailzResult
         * @constructor
         * @param {msg.IGetRecordDetailzResult=} [properties] Properties to set
         */
        function GetRecordDetailzResult(properties) {
            this.round = [];
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetRecordDetailzResult gameType0.
         * @member {number} gameType0
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.gameType0 = 0;

        /**
         * GetRecordDetailzResult gameType1.
         * @member {number} gameType1
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.gameType1 = 0;

        /**
         * GetRecordDetailzResult roomId.
         * @member {number} roomId
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.roomId = 0;

        /**
         * GetRecordDetailzResult roomUUId.
         * @member {string} roomUUId
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.roomUUId = "";

        /**
         * GetRecordDetailzResult costRoomCard.
         * @member {number} costRoomCard
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.costRoomCard = 0;

        /**
         * GetRecordDetailzResult actualRoundCount.
         * @member {number} actualRoundCount
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.actualRoundCount = 0;

        /**
         * GetRecordDetailzResult createTime.
         * @member {number|Long} createTime
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.createTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * GetRecordDetailzResult round.
         * @member {Array.<msg.GetRecordDetailzResult.IARound>} round
         * @memberof msg.GetRecordDetailzResult
         * @instance
         */
        GetRecordDetailzResult.prototype.round = $util.emptyArray;

        /**
         * Creates a new GetRecordDetailzResult instance using the specified properties.
         * @function create
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {msg.IGetRecordDetailzResult=} [properties] Properties to set
         * @returns {msg.GetRecordDetailzResult} GetRecordDetailzResult instance
         */
        GetRecordDetailzResult.create = function create(properties) {
            return new GetRecordDetailzResult(properties);
        };

        /**
         * Encodes the specified GetRecordDetailzResult message. Does not implicitly {@link msg.GetRecordDetailzResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {msg.IGetRecordDetailzResult} message GetRecordDetailzResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordDetailzResult.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0") && message.gameType0 !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.gameType0);
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1") && message.gameType1 !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.gameType1);
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId") && message.roomId !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.roomId);
            if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId") && message.roomUUId !== "")
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.roomUUId);
            if (message.costRoomCard != null && Object.hasOwnProperty.call(message, "costRoomCard") && message.costRoomCard !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.costRoomCard);
            if (message.actualRoundCount != null && Object.hasOwnProperty.call(message, "actualRoundCount") && message.actualRoundCount !== 0)
                writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.actualRoundCount);
            if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime") && (typeof message.createTime === "object" ? message.createTime.low || message.createTime.high : message.createTime !== 0))
                writer.uint32(/* id 7, wireType 0 =*/56).sint64(message.createTime);
            if (message.round != null && message.round.length)
                for (let i = 0; i < message.round.length; ++i)
                    $root.msg.GetRecordDetailzResult.ARound.encode(message.round[i], writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetRecordDetailzResult message, length delimited. Does not implicitly {@link msg.GetRecordDetailzResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {msg.IGetRecordDetailzResult} message GetRecordDetailzResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetRecordDetailzResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetRecordDetailzResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetRecordDetailzResult} GetRecordDetailzResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordDetailzResult.decode = function decode(reader, length, z, q, g) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (q === undefined)
                q = 0;
            if (q > $Reader.recursionLimit)
                throw Error("max depth exceeded");
            let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
            while (reader.pos < end) {
                let s = reader.pos;
                let tag = reader.tag();
                if (tag === z) {
                    z = undefined;
                    break;
                }
                let u = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.gameType0 = v;
                        else
                            delete message.gameType0;
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.gameType1 = v;
                        else
                            delete message.gameType1;
                        continue;
                    }
                case 3: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.roomId = v;
                        else
                            delete message.roomId;
                        continue;
                    }
                case 4: {
                        if (u !== 2)
                            break;
                        if ((v = reader.stringVerify()).length)
                            message.roomUUId = v;
                        else
                            delete message.roomUUId;
                        continue;
                    }
                case 5: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.costRoomCard = v;
                        else
                            delete message.costRoomCard;
                        continue;
                    }
                case 6: {
                        if (u !== 0)
                            break;
                        if (v = reader.sint32())
                            message.actualRoundCount = v;
                        else
                            delete message.actualRoundCount;
                        continue;
                    }
                case 7: {
                        if (u !== 0)
                            break;
                        if (typeof (v = reader.sint64()) === "object" ? v.low || v.high : v !== 0)
                            message.createTime = v;
                        else
                            delete message.createTime;
                        continue;
                    }
                case 8: {
                        if (u !== 2)
                            break;
                        if (!(message.round && message.round.length))
                            message.round = [];
                        message.round.push($root.msg.GetRecordDetailzResult.ARound.decode(reader, reader.uint32(), undefined, q + 1));
                        continue;
                    }
                }
                reader.skipType(u, q, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                }
            }
            if (z !== undefined)
                throw Error("missing end group");
            return message;
        };

        /**
         * Decodes a GetRecordDetailzResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetRecordDetailzResult} GetRecordDetailzResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetRecordDetailzResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetRecordDetailzResult message.
         * @function verify
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetRecordDetailzResult.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0"))
                if (!$util.isInteger(message.gameType0))
                    return "gameType0: integer expected";
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                if (!$util.isInteger(message.gameType1))
                    return "gameType1: integer expected";
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                if (!$util.isInteger(message.roomId))
                    return "roomId: integer expected";
            if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId"))
                if (!$util.isString(message.roomUUId))
                    return "roomUUId: string expected";
            if (message.costRoomCard != null && Object.hasOwnProperty.call(message, "costRoomCard"))
                if (!$util.isInteger(message.costRoomCard))
                    return "costRoomCard: integer expected";
            if (message.actualRoundCount != null && Object.hasOwnProperty.call(message, "actualRoundCount"))
                if (!$util.isInteger(message.actualRoundCount))
                    return "actualRoundCount: integer expected";
            if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime"))
                if (!$util.isInteger(message.createTime) && !(message.createTime && $util.isInteger(message.createTime.low) && $util.isInteger(message.createTime.high)))
                    return "createTime: integer|Long expected";
            if (message.round != null && Object.hasOwnProperty.call(message, "round")) {
                if (!Array.isArray(message.round))
                    return "round: array expected";
                for (let i = 0; i < message.round.length; ++i) {
                    let error = $root.msg.GetRecordDetailzResult.ARound.verify(message.round[i], q + 1);
                    if (error)
                        return "round." + error;
                }
            }
            return null;
        };

        /**
         * Creates a GetRecordDetailzResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetRecordDetailzResult} GetRecordDetailzResult
         */
        GetRecordDetailzResult.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetRecordDetailzResult: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.gameType0 != null)
                if (Number(object.gameType0) !== 0)
                    message.gameType0 = object.gameType0 | 0;
            if (object.gameType1 != null)
                if (Number(object.gameType1) !== 0)
                    message.gameType1 = object.gameType1 | 0;
            if (object.roomId != null)
                if (Number(object.roomId) !== 0)
                    message.roomId = object.roomId | 0;
            if (object.roomUUId != null)
                if (typeof object.roomUUId !== "string" || object.roomUUId.length)
                    message.roomUUId = String(object.roomUUId);
            if (object.costRoomCard != null)
                if (Number(object.costRoomCard) !== 0)
                    message.costRoomCard = object.costRoomCard | 0;
            if (object.actualRoundCount != null)
                if (Number(object.actualRoundCount) !== 0)
                    message.actualRoundCount = object.actualRoundCount | 0;
            if (object.createTime != null)
                if (typeof object.createTime === "object" ? object.createTime.low || object.createTime.high : Number(object.createTime) !== 0)
                    if ($util.Long)
                        message.createTime = $util.Long.fromValue(object.createTime, false);
                    else if (typeof object.createTime === "string")
                        message.createTime = parseInt(object.createTime, 10);
                    else if (typeof object.createTime === "number")
                        message.createTime = object.createTime;
                    else if (typeof object.createTime === "object")
                        message.createTime = new $util.LongBits(object.createTime.low >>> 0, object.createTime.high >>> 0).toNumber();
            if (object.round) {
                if (!Array.isArray(object.round))
                    throw TypeError(".msg.GetRecordDetailzResult.round: array expected");
                message.round = Array(object.round.length);
                for (let i = 0; i < object.round.length; ++i) {
                    if (!$util.isObject(object.round[i]))
                        throw TypeError(".msg.GetRecordDetailzResult.round: object expected");
                    message.round[i] = $root.msg.GetRecordDetailzResult.ARound.fromObject(object.round[i], q + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GetRecordDetailzResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {msg.GetRecordDetailzResult} message GetRecordDetailzResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetRecordDetailzResult.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.round = [];
            if (options.defaults) {
                object.gameType0 = 0;
                object.gameType1 = 0;
                object.roomId = 0;
                object.roomUUId = "";
                object.costRoomCard = 0;
                object.actualRoundCount = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.createTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.createTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.gameType0 != null && Object.hasOwnProperty.call(message, "gameType0"))
                object.gameType0 = message.gameType0;
            if (message.gameType1 != null && Object.hasOwnProperty.call(message, "gameType1"))
                object.gameType1 = message.gameType1;
            if (message.roomId != null && Object.hasOwnProperty.call(message, "roomId"))
                object.roomId = message.roomId;
            if (message.roomUUId != null && Object.hasOwnProperty.call(message, "roomUUId"))
                object.roomUUId = message.roomUUId;
            if (message.costRoomCard != null && Object.hasOwnProperty.call(message, "costRoomCard"))
                object.costRoomCard = message.costRoomCard;
            if (message.actualRoundCount != null && Object.hasOwnProperty.call(message, "actualRoundCount"))
                object.actualRoundCount = message.actualRoundCount;
            if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.createTime = typeof message.createTime === "number" ? BigInt(message.createTime) : $util.Long.fromBits(message.createTime.low >>> 0, message.createTime.high >>> 0, false).toBigInt();
                else if (typeof message.createTime === "number")
                    object.createTime = options.longs === String ? String(message.createTime) : message.createTime;
                else
                    object.createTime = options.longs === String ? $util.Long.prototype.toString.call(message.createTime) : options.longs === Number ? new $util.LongBits(message.createTime.low >>> 0, message.createTime.high >>> 0).toNumber() : message.createTime;
            if (message.round && message.round.length) {
                object.round = Array(message.round.length);
                for (let j = 0; j < message.round.length; ++j)
                    object.round[j] = $root.msg.GetRecordDetailzResult.ARound.toObject(message.round[j], options, q + 1);
            }
            return object;
        };

        /**
         * Converts this GetRecordDetailzResult to JSON.
         * @function toJSON
         * @memberof msg.GetRecordDetailzResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetRecordDetailzResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetRecordDetailzResult
         * @function getTypeUrl
         * @memberof msg.GetRecordDetailzResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetRecordDetailzResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetRecordDetailzResult";
        };

        GetRecordDetailzResult.ARound = (function() {

            /**
             * Properties of a ARound.
             * @memberof msg.GetRecordDetailzResult
             * @interface IARound
             * @property {number|null} [roundIndex] ARound roundIndex
             * @property {number|Long|null} [createTime] ARound createTime
             * @property {Array.<msg.IPlayer>|null} [player] ARound player
             * @property {string|null} [playbackStub] ARound playbackStub
             */

            /**
             * Constructs a new ARound.
             * @memberof msg.GetRecordDetailzResult
             * @classdesc Represents a ARound.
             * @implements IARound
             * @constructor
             * @param {msg.GetRecordDetailzResult.IARound=} [properties] Properties to set
             */
            function ARound(properties) {
                this.player = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ARound roundIndex.
             * @member {number} roundIndex
             * @memberof msg.GetRecordDetailzResult.ARound
             * @instance
             */
            ARound.prototype.roundIndex = 0;

            /**
             * ARound createTime.
             * @member {number|Long} createTime
             * @memberof msg.GetRecordDetailzResult.ARound
             * @instance
             */
            ARound.prototype.createTime = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

            /**
             * ARound player.
             * @member {Array.<msg.IPlayer>} player
             * @memberof msg.GetRecordDetailzResult.ARound
             * @instance
             */
            ARound.prototype.player = $util.emptyArray;

            /**
             * ARound playbackStub.
             * @member {string} playbackStub
             * @memberof msg.GetRecordDetailzResult.ARound
             * @instance
             */
            ARound.prototype.playbackStub = "";

            /**
             * Creates a new ARound instance using the specified properties.
             * @function create
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {msg.GetRecordDetailzResult.IARound=} [properties] Properties to set
             * @returns {msg.GetRecordDetailzResult.ARound} ARound instance
             */
            ARound.create = function create(properties) {
                return new ARound(properties);
            };

            /**
             * Encodes the specified ARound message. Does not implicitly {@link msg.GetRecordDetailzResult.ARound.verify|verify} messages.
             * @function encode
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {msg.GetRecordDetailzResult.IARound} message ARound message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ARound.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.roundIndex != null && Object.hasOwnProperty.call(message, "roundIndex") && message.roundIndex !== 0)
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.roundIndex);
                if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime") && (typeof message.createTime === "object" ? message.createTime.low || message.createTime.high : message.createTime !== 0))
                    writer.uint32(/* id 2, wireType 0 =*/16).sint64(message.createTime);
                if (message.player != null && message.player.length)
                    for (let i = 0; i < message.player.length; ++i)
                        $root.msg.Player.encode(message.player[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                if (message.playbackStub != null && Object.hasOwnProperty.call(message, "playbackStub") && message.playbackStub !== "")
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.playbackStub);
                if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                    for (let i = 0; i < message.$unknowns.length; ++i)
                        writer.raw(message.$unknowns[i]);
                return writer;
            };

            /**
             * Encodes the specified ARound message, length delimited. Does not implicitly {@link msg.GetRecordDetailzResult.ARound.verify|verify} messages.
             * @function encodeDelimited
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {msg.GetRecordDetailzResult.IARound} message ARound message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ARound.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a ARound message from the specified reader or buffer.
             * @function decode
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {msg.GetRecordDetailzResult.ARound} ARound
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ARound.decode = function decode(reader, length, z, q, g) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (q === undefined)
                    q = 0;
                if (q > $Reader.recursionLimit)
                    throw Error("max depth exceeded");
                let end = length === undefined ? reader.len : reader.pos + length, message = g || new C(), v;
                while (reader.pos < end) {
                    let s = reader.pos;
                    let tag = reader.tag();
                    if (tag === z) {
                        z = undefined;
                        break;
                    }
                    let u = tag & 7;
                    switch (tag >>>= 3) {
                    case 1: {
                            if (u !== 0)
                                break;
                            if (v = reader.sint32())
                                message.roundIndex = v;
                            else
                                delete message.roundIndex;
                            continue;
                        }
                    case 2: {
                            if (u !== 0)
                                break;
                            if (typeof (v = reader.sint64()) === "object" ? v.low || v.high : v !== 0)
                                message.createTime = v;
                            else
                                delete message.createTime;
                            continue;
                        }
                    case 3: {
                            if (u !== 2)
                                break;
                            if (!(message.player && message.player.length))
                                message.player = [];
                            message.player.push($root.msg.Player.decode(reader, reader.uint32(), undefined, q + 1));
                            continue;
                        }
                    case 4: {
                            if (u !== 2)
                                break;
                            if ((v = reader.stringVerify()).length)
                                message.playbackStub = v;
                            else
                                delete message.playbackStub;
                            continue;
                        }
                    }
                    reader.skipType(u, q, tag);
                    if (!reader.discardUnknown) {
                        $util.makeProp(message, "$unknowns", false);
                        (message.$unknowns || (message.$unknowns = [])).push(reader.raw(s, reader.pos));
                    }
                }
                if (z !== undefined)
                    throw Error("missing end group");
                return message;
            };

            /**
             * Decodes a ARound message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {msg.GetRecordDetailzResult.ARound} ARound
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ARound.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a ARound message.
             * @function verify
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ARound.verify = function verify(message, q) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    return "max depth exceeded";
                if (message.roundIndex != null && Object.hasOwnProperty.call(message, "roundIndex"))
                    if (!$util.isInteger(message.roundIndex))
                        return "roundIndex: integer expected";
                if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime"))
                    if (!$util.isInteger(message.createTime) && !(message.createTime && $util.isInteger(message.createTime.low) && $util.isInteger(message.createTime.high)))
                        return "createTime: integer|Long expected";
                if (message.player != null && Object.hasOwnProperty.call(message, "player")) {
                    if (!Array.isArray(message.player))
                        return "player: array expected";
                    for (let i = 0; i < message.player.length; ++i) {
                        let error = $root.msg.Player.verify(message.player[i], q + 1);
                        if (error)
                            return "player." + error;
                    }
                }
                if (message.playbackStub != null && Object.hasOwnProperty.call(message, "playbackStub"))
                    if (!$util.isString(message.playbackStub))
                        return "playbackStub: string expected";
                return null;
            };

            /**
             * Creates a ARound message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {msg.GetRecordDetailzResult.ARound} ARound
             */
            ARound.fromObject = function fromObject(object, q) {
                if (object instanceof C)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".msg.GetRecordDetailzResult.ARound: object expected");
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let message = new C();
                if (object.roundIndex != null)
                    if (Number(object.roundIndex) !== 0)
                        message.roundIndex = object.roundIndex | 0;
                if (object.createTime != null)
                    if (typeof object.createTime === "object" ? object.createTime.low || object.createTime.high : Number(object.createTime) !== 0)
                        if ($util.Long)
                            message.createTime = $util.Long.fromValue(object.createTime, false);
                        else if (typeof object.createTime === "string")
                            message.createTime = parseInt(object.createTime, 10);
                        else if (typeof object.createTime === "number")
                            message.createTime = object.createTime;
                        else if (typeof object.createTime === "object")
                            message.createTime = new $util.LongBits(object.createTime.low >>> 0, object.createTime.high >>> 0).toNumber();
                if (object.player) {
                    if (!Array.isArray(object.player))
                        throw TypeError(".msg.GetRecordDetailzResult.ARound.player: array expected");
                    message.player = Array(object.player.length);
                    for (let i = 0; i < object.player.length; ++i) {
                        if (!$util.isObject(object.player[i]))
                            throw TypeError(".msg.GetRecordDetailzResult.ARound.player: object expected");
                        message.player[i] = $root.msg.Player.fromObject(object.player[i], q + 1);
                    }
                }
                if (object.playbackStub != null)
                    if (typeof object.playbackStub !== "string" || object.playbackStub.length)
                        message.playbackStub = String(object.playbackStub);
                return message;
            };

            /**
             * Creates a plain object from a ARound message. Also converts values to other types if specified.
             * @function toObject
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {msg.GetRecordDetailzResult.ARound} message ARound
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ARound.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.player = [];
                if (options.defaults) {
                    object.roundIndex = 0;
                    if ($util.Long) {
                        let long = new $util.Long(0, 0, false);
                        object.createTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                    } else
                        object.createTime = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
                    object.playbackStub = "";
                }
                if (message.roundIndex != null && Object.hasOwnProperty.call(message, "roundIndex"))
                    object.roundIndex = message.roundIndex;
                if (message.createTime != null && Object.hasOwnProperty.call(message, "createTime"))
                    if (typeof BigInt !== "undefined" && options.longs === BigInt)
                        object.createTime = typeof message.createTime === "number" ? BigInt(message.createTime) : $util.Long.fromBits(message.createTime.low >>> 0, message.createTime.high >>> 0, false).toBigInt();
                    else if (typeof message.createTime === "number")
                        object.createTime = options.longs === String ? String(message.createTime) : message.createTime;
                    else
                        object.createTime = options.longs === String ? $util.Long.prototype.toString.call(message.createTime) : options.longs === Number ? new $util.LongBits(message.createTime.low >>> 0, message.createTime.high >>> 0).toNumber() : message.createTime;
                if (message.player && message.player.length) {
                    object.player = Array(message.player.length);
                    for (let j = 0; j < message.player.length; ++j)
                        object.player[j] = $root.msg.Player.toObject(message.player[j], options, q + 1);
                }
                if (message.playbackStub != null && Object.hasOwnProperty.call(message, "playbackStub"))
                    object.playbackStub = message.playbackStub;
                return object;
            };

            /**
             * Converts this ARound to JSON.
             * @function toJSON
             * @memberof msg.GetRecordDetailzResult.ARound
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ARound.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ARound
             * @function getTypeUrl
             * @memberof msg.GetRecordDetailzResult.ARound
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ARound.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/msg.GetRecordDetailzResult.ARound";
            };

            return ARound;
        })();

        return GetRecordDetailzResult;
    })();

    return msg;
})();

module.exports = $root;
