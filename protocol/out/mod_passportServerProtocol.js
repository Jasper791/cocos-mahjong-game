/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("../../../comm/script/protobufjs/minimal");

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots.passportServer || ($protobuf.roots.passportServer = {});

export const msg = $root.msg = (() => {

    /**
     * Namespace msg.
     * @exports msg
     * @namespace
     */
    const msg = {};

    /**
     * PassportServerMsgCodeDef enum.
     * @name msg.PassportServerMsgCodeDef
     * @enum {number}
     * @property {number} _Dummy=0 _Dummy value
     * @property {number} _UserLoginCmd=101 _UserLoginCmd value
     * @property {number} _UserLoginResult=102 _UserLoginResult value
     * @property {number} _GetSMSAuthCodeCmd=103 _GetSMSAuthCodeCmd value
     * @property {number} _GetSMSAuthCodeResult=104 _GetSMSAuthCodeResult value
     * @property {number} _GetWalletChallengeCmd=105 _GetWalletChallengeCmd value
     * @property {number} _GetWalletChallengeResult=106 _GetWalletChallengeResult value
     */
    msg.PassportServerMsgCodeDef = (function() {
        const valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "_Dummy"] = 0;
        values[valuesById[101] = "_UserLoginCmd"] = 101;
        values[valuesById[102] = "_UserLoginResult"] = 102;
        values[valuesById[103] = "_GetSMSAuthCodeCmd"] = 103;
        values[valuesById[104] = "_GetSMSAuthCodeResult"] = 104;
        values[valuesById[105] = "_GetWalletChallengeCmd"] = 105;
        values[valuesById[106] = "_GetWalletChallengeResult"] = 106;
        return values;
    })();

    msg.UserLoginCmd = (function() {

        /**
         * Properties of a UserLoginCmd.
         * @memberof msg
         * @interface IUserLoginCmd
         * @property {number|null} [loginMethod] UserLoginCmd loginMethod
         * @property {string|null} [propertyStr] UserLoginCmd propertyStr
         */

        /**
         * Constructs a new UserLoginCmd.
         * @memberof msg
         * @classdesc Represents a UserLoginCmd.
         * @implements IUserLoginCmd
         * @constructor
         * @param {msg.IUserLoginCmd=} [properties] Properties to set
         */
        function UserLoginCmd(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserLoginCmd loginMethod.
         * @member {number} loginMethod
         * @memberof msg.UserLoginCmd
         * @instance
         */
        UserLoginCmd.prototype.loginMethod = 0;

        /**
         * UserLoginCmd propertyStr.
         * @member {string} propertyStr
         * @memberof msg.UserLoginCmd
         * @instance
         */
        UserLoginCmd.prototype.propertyStr = "";

        /**
         * Creates a new UserLoginCmd instance using the specified properties.
         * @function create
         * @memberof msg.UserLoginCmd
         * @static
         * @param {msg.IUserLoginCmd=} [properties] Properties to set
         * @returns {msg.UserLoginCmd} UserLoginCmd instance
         */
        UserLoginCmd.create = function create(properties) {
            return new UserLoginCmd(properties);
        };

        /**
         * Encodes the specified UserLoginCmd message. Does not implicitly {@link msg.UserLoginCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.UserLoginCmd
         * @static
         * @param {msg.IUserLoginCmd} message UserLoginCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginCmd.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.loginMethod != null && Object.hasOwnProperty.call(message, "loginMethod") && message.loginMethod !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.loginMethod);
            if (message.propertyStr != null && Object.hasOwnProperty.call(message, "propertyStr") && message.propertyStr !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.propertyStr);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified UserLoginCmd message, length delimited. Does not implicitly {@link msg.UserLoginCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.UserLoginCmd
         * @static
         * @param {msg.IUserLoginCmd} message UserLoginCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserLoginCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.UserLoginCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.UserLoginCmd} UserLoginCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserLoginCmd.decode = function decode(reader, length, z, q, g) {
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
                            message.loginMethod = v;
                        else
                            delete message.loginMethod;
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        if ((v = reader.stringVerify()).length)
                            message.propertyStr = v;
                        else
                            delete message.propertyStr;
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
         * Decodes a UserLoginCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.UserLoginCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.UserLoginCmd} UserLoginCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserLoginCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserLoginCmd message.
         * @function verify
         * @memberof msg.UserLoginCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserLoginCmd.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.loginMethod != null && Object.hasOwnProperty.call(message, "loginMethod"))
                if (!$util.isInteger(message.loginMethod))
                    return "loginMethod: integer expected";
            if (message.propertyStr != null && Object.hasOwnProperty.call(message, "propertyStr"))
                if (!$util.isString(message.propertyStr))
                    return "propertyStr: string expected";
            return null;
        };

        /**
         * Creates a UserLoginCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.UserLoginCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.UserLoginCmd} UserLoginCmd
         */
        UserLoginCmd.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.UserLoginCmd: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.loginMethod != null)
                if (Number(object.loginMethod) !== 0)
                    message.loginMethod = object.loginMethod | 0;
            if (object.propertyStr != null)
                if (typeof object.propertyStr !== "string" || object.propertyStr.length)
                    message.propertyStr = String(object.propertyStr);
            return message;
        };

        /**
         * Creates a plain object from a UserLoginCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.UserLoginCmd
         * @static
         * @param {msg.UserLoginCmd} message UserLoginCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserLoginCmd.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.loginMethod = 0;
                object.propertyStr = "";
            }
            if (message.loginMethod != null && Object.hasOwnProperty.call(message, "loginMethod"))
                object.loginMethod = message.loginMethod;
            if (message.propertyStr != null && Object.hasOwnProperty.call(message, "propertyStr"))
                object.propertyStr = message.propertyStr;
            return object;
        };

        /**
         * Converts this UserLoginCmd to JSON.
         * @function toJSON
         * @memberof msg.UserLoginCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserLoginCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UserLoginCmd
         * @function getTypeUrl
         * @memberof msg.UserLoginCmd
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UserLoginCmd.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.UserLoginCmd";
        };

        return UserLoginCmd;
    })();

    msg.UserLoginResult = (function() {

        /**
         * Properties of a UserLoginResult.
         * @memberof msg
         * @interface IUserLoginResult
         * @property {number|null} [userId] UserLoginResult userId
         * @property {string|null} [userName] UserLoginResult userName
         * @property {string|null} [ticket] UserLoginResult ticket
         * @property {string|null} [ukeyStr] UserLoginResult ukeyStr
         * @property {number|Long|null} [ukeyExpireAt] UserLoginResult ukeyExpireAt
         */

        /**
         * Constructs a new UserLoginResult.
         * @memberof msg
         * @classdesc Represents a UserLoginResult.
         * @implements IUserLoginResult
         * @constructor
         * @param {msg.IUserLoginResult=} [properties] Properties to set
         */
        function UserLoginResult(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UserLoginResult userId.
         * @member {number} userId
         * @memberof msg.UserLoginResult
         * @instance
         */
        UserLoginResult.prototype.userId = 0;

        /**
         * UserLoginResult userName.
         * @member {string} userName
         * @memberof msg.UserLoginResult
         * @instance
         */
        UserLoginResult.prototype.userName = "";

        /**
         * UserLoginResult ticket.
         * @member {string} ticket
         * @memberof msg.UserLoginResult
         * @instance
         */
        UserLoginResult.prototype.ticket = "";

        /**
         * UserLoginResult ukeyStr.
         * @member {string} ukeyStr
         * @memberof msg.UserLoginResult
         * @instance
         */
        UserLoginResult.prototype.ukeyStr = "";

        /**
         * UserLoginResult ukeyExpireAt.
         * @member {number|Long} ukeyExpireAt
         * @memberof msg.UserLoginResult
         * @instance
         */
        UserLoginResult.prototype.ukeyExpireAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new UserLoginResult instance using the specified properties.
         * @function create
         * @memberof msg.UserLoginResult
         * @static
         * @param {msg.IUserLoginResult=} [properties] Properties to set
         * @returns {msg.UserLoginResult} UserLoginResult instance
         */
        UserLoginResult.create = function create(properties) {
            return new UserLoginResult(properties);
        };

        /**
         * Encodes the specified UserLoginResult message. Does not implicitly {@link msg.UserLoginResult.verify|verify} messages.
         * @function encode
         * @memberof msg.UserLoginResult
         * @static
         * @param {msg.IUserLoginResult} message UserLoginResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginResult.encode = function encode(message, writer, q) {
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
            if (message.ticket != null && Object.hasOwnProperty.call(message, "ticket") && message.ticket !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.ticket);
            if (message.ukeyStr != null && Object.hasOwnProperty.call(message, "ukeyStr") && message.ukeyStr !== "")
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.ukeyStr);
            if (message.ukeyExpireAt != null && Object.hasOwnProperty.call(message, "ukeyExpireAt") && (typeof message.ukeyExpireAt === "object" ? message.ukeyExpireAt.low || message.ukeyExpireAt.high : message.ukeyExpireAt !== 0))
                writer.uint32(/* id 5, wireType 0 =*/40).sint64(message.ukeyExpireAt);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified UserLoginResult message, length delimited. Does not implicitly {@link msg.UserLoginResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.UserLoginResult
         * @static
         * @param {msg.IUserLoginResult} message UserLoginResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UserLoginResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a UserLoginResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.UserLoginResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.UserLoginResult} UserLoginResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserLoginResult.decode = function decode(reader, length, z, q, g) {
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
                            message.ticket = v;
                        else
                            delete message.ticket;
                        continue;
                    }
                case 4: {
                        if (u !== 2)
                            break;
                        if ((v = reader.stringVerify()).length)
                            message.ukeyStr = v;
                        else
                            delete message.ukeyStr;
                        continue;
                    }
                case 5: {
                        if (u !== 0)
                            break;
                        if (typeof (v = reader.sint64()) === "object" ? v.low || v.high : v !== 0)
                            message.ukeyExpireAt = v;
                        else
                            delete message.ukeyExpireAt;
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
         * Decodes a UserLoginResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.UserLoginResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.UserLoginResult} UserLoginResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UserLoginResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a UserLoginResult message.
         * @function verify
         * @memberof msg.UserLoginResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UserLoginResult.verify = function verify(message, q) {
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
            if (message.ticket != null && Object.hasOwnProperty.call(message, "ticket"))
                if (!$util.isString(message.ticket))
                    return "ticket: string expected";
            if (message.ukeyStr != null && Object.hasOwnProperty.call(message, "ukeyStr"))
                if (!$util.isString(message.ukeyStr))
                    return "ukeyStr: string expected";
            if (message.ukeyExpireAt != null && Object.hasOwnProperty.call(message, "ukeyExpireAt"))
                if (!$util.isInteger(message.ukeyExpireAt) && !(message.ukeyExpireAt && $util.isInteger(message.ukeyExpireAt.low) && $util.isInteger(message.ukeyExpireAt.high)))
                    return "ukeyExpireAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a UserLoginResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.UserLoginResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.UserLoginResult} UserLoginResult
         */
        UserLoginResult.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.UserLoginResult: object expected");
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
            if (object.ticket != null)
                if (typeof object.ticket !== "string" || object.ticket.length)
                    message.ticket = String(object.ticket);
            if (object.ukeyStr != null)
                if (typeof object.ukeyStr !== "string" || object.ukeyStr.length)
                    message.ukeyStr = String(object.ukeyStr);
            if (object.ukeyExpireAt != null)
                if (typeof object.ukeyExpireAt === "object" ? object.ukeyExpireAt.low || object.ukeyExpireAt.high : Number(object.ukeyExpireAt) !== 0)
                    if ($util.Long)
                        message.ukeyExpireAt = $util.Long.fromValue(object.ukeyExpireAt, false);
                    else if (typeof object.ukeyExpireAt === "string")
                        message.ukeyExpireAt = parseInt(object.ukeyExpireAt, 10);
                    else if (typeof object.ukeyExpireAt === "number")
                        message.ukeyExpireAt = object.ukeyExpireAt;
                    else if (typeof object.ukeyExpireAt === "object")
                        message.ukeyExpireAt = new $util.LongBits(object.ukeyExpireAt.low >>> 0, object.ukeyExpireAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a UserLoginResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.UserLoginResult
         * @static
         * @param {msg.UserLoginResult} message UserLoginResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UserLoginResult.toObject = function toObject(message, options, q) {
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
                object.ticket = "";
                object.ukeyStr = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.ukeyExpireAt = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : typeof BigInt !== "undefined" && options.longs === BigInt ? long.toBigInt() : long;
                } else
                    object.ukeyExpireAt = options.longs === String ? "0" : typeof BigInt !== "undefined" && options.longs === BigInt ? BigInt("0") : 0;
            }
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                object.userId = message.userId;
            if (message.userName != null && Object.hasOwnProperty.call(message, "userName"))
                object.userName = message.userName;
            if (message.ticket != null && Object.hasOwnProperty.call(message, "ticket"))
                object.ticket = message.ticket;
            if (message.ukeyStr != null && Object.hasOwnProperty.call(message, "ukeyStr"))
                object.ukeyStr = message.ukeyStr;
            if (message.ukeyExpireAt != null && Object.hasOwnProperty.call(message, "ukeyExpireAt"))
                if (typeof BigInt !== "undefined" && options.longs === BigInt)
                    object.ukeyExpireAt = typeof message.ukeyExpireAt === "number" ? BigInt(message.ukeyExpireAt) : $util.Long.fromBits(message.ukeyExpireAt.low >>> 0, message.ukeyExpireAt.high >>> 0, false).toBigInt();
                else if (typeof message.ukeyExpireAt === "number")
                    object.ukeyExpireAt = options.longs === String ? String(message.ukeyExpireAt) : message.ukeyExpireAt;
                else
                    object.ukeyExpireAt = options.longs === String ? $util.Long.prototype.toString.call(message.ukeyExpireAt) : options.longs === Number ? new $util.LongBits(message.ukeyExpireAt.low >>> 0, message.ukeyExpireAt.high >>> 0).toNumber() : message.ukeyExpireAt;
            return object;
        };

        /**
         * Converts this UserLoginResult to JSON.
         * @function toJSON
         * @memberof msg.UserLoginResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UserLoginResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UserLoginResult
         * @function getTypeUrl
         * @memberof msg.UserLoginResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UserLoginResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.UserLoginResult";
        };

        return UserLoginResult;
    })();

    msg.GetSMSAuthCodeCmd = (function() {

        /**
         * Properties of a GetSMSAuthCodeCmd.
         * @memberof msg
         * @interface IGetSMSAuthCodeCmd
         * @property {string|null} [phoneNumber] GetSMSAuthCodeCmd phoneNumber
         */

        /**
         * Constructs a new GetSMSAuthCodeCmd.
         * @memberof msg
         * @classdesc Represents a GetSMSAuthCodeCmd.
         * @implements IGetSMSAuthCodeCmd
         * @constructor
         * @param {msg.IGetSMSAuthCodeCmd=} [properties] Properties to set
         */
        function GetSMSAuthCodeCmd(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetSMSAuthCodeCmd phoneNumber.
         * @member {string} phoneNumber
         * @memberof msg.GetSMSAuthCodeCmd
         * @instance
         */
        GetSMSAuthCodeCmd.prototype.phoneNumber = "";

        /**
         * Creates a new GetSMSAuthCodeCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {msg.IGetSMSAuthCodeCmd=} [properties] Properties to set
         * @returns {msg.GetSMSAuthCodeCmd} GetSMSAuthCodeCmd instance
         */
        GetSMSAuthCodeCmd.create = function create(properties) {
            return new GetSMSAuthCodeCmd(properties);
        };

        /**
         * Encodes the specified GetSMSAuthCodeCmd message. Does not implicitly {@link msg.GetSMSAuthCodeCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {msg.IGetSMSAuthCodeCmd} message GetSMSAuthCodeCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetSMSAuthCodeCmd.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.phoneNumber != null && Object.hasOwnProperty.call(message, "phoneNumber") && message.phoneNumber !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.phoneNumber);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetSMSAuthCodeCmd message, length delimited. Does not implicitly {@link msg.GetSMSAuthCodeCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {msg.IGetSMSAuthCodeCmd} message GetSMSAuthCodeCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetSMSAuthCodeCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetSMSAuthCodeCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetSMSAuthCodeCmd} GetSMSAuthCodeCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetSMSAuthCodeCmd.decode = function decode(reader, length, z, q, g) {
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
                            message.phoneNumber = v;
                        else
                            delete message.phoneNumber;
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
         * Decodes a GetSMSAuthCodeCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetSMSAuthCodeCmd} GetSMSAuthCodeCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetSMSAuthCodeCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetSMSAuthCodeCmd message.
         * @function verify
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetSMSAuthCodeCmd.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.phoneNumber != null && Object.hasOwnProperty.call(message, "phoneNumber"))
                if (!$util.isString(message.phoneNumber))
                    return "phoneNumber: string expected";
            return null;
        };

        /**
         * Creates a GetSMSAuthCodeCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetSMSAuthCodeCmd} GetSMSAuthCodeCmd
         */
        GetSMSAuthCodeCmd.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetSMSAuthCodeCmd: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.phoneNumber != null)
                if (typeof object.phoneNumber !== "string" || object.phoneNumber.length)
                    message.phoneNumber = String(object.phoneNumber);
            return message;
        };

        /**
         * Creates a plain object from a GetSMSAuthCodeCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {msg.GetSMSAuthCodeCmd} message GetSMSAuthCodeCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetSMSAuthCodeCmd.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.phoneNumber = "";
            if (message.phoneNumber != null && Object.hasOwnProperty.call(message, "phoneNumber"))
                object.phoneNumber = message.phoneNumber;
            return object;
        };

        /**
         * Converts this GetSMSAuthCodeCmd to JSON.
         * @function toJSON
         * @memberof msg.GetSMSAuthCodeCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetSMSAuthCodeCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetSMSAuthCodeCmd
         * @function getTypeUrl
         * @memberof msg.GetSMSAuthCodeCmd
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetSMSAuthCodeCmd.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetSMSAuthCodeCmd";
        };

        return GetSMSAuthCodeCmd;
    })();

    msg.GetSMSAuthCodeResult = (function() {

        /**
         * Properties of a GetSMSAuthCodeResult.
         * @memberof msg
         * @interface IGetSMSAuthCodeResult
         * @property {string|null} [phoneNumber] GetSMSAuthCodeResult phoneNumber
         * @property {boolean|null} [succezz] GetSMSAuthCodeResult succezz
         */

        /**
         * Constructs a new GetSMSAuthCodeResult.
         * @memberof msg
         * @classdesc Represents a GetSMSAuthCodeResult.
         * @implements IGetSMSAuthCodeResult
         * @constructor
         * @param {msg.IGetSMSAuthCodeResult=} [properties] Properties to set
         */
        function GetSMSAuthCodeResult(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetSMSAuthCodeResult phoneNumber.
         * @member {string} phoneNumber
         * @memberof msg.GetSMSAuthCodeResult
         * @instance
         */
        GetSMSAuthCodeResult.prototype.phoneNumber = "";

        /**
         * GetSMSAuthCodeResult succezz.
         * @member {boolean} succezz
         * @memberof msg.GetSMSAuthCodeResult
         * @instance
         */
        GetSMSAuthCodeResult.prototype.succezz = false;

        /**
         * Creates a new GetSMSAuthCodeResult instance using the specified properties.
         * @function create
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {msg.IGetSMSAuthCodeResult=} [properties] Properties to set
         * @returns {msg.GetSMSAuthCodeResult} GetSMSAuthCodeResult instance
         */
        GetSMSAuthCodeResult.create = function create(properties) {
            return new GetSMSAuthCodeResult(properties);
        };

        /**
         * Encodes the specified GetSMSAuthCodeResult message. Does not implicitly {@link msg.GetSMSAuthCodeResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {msg.IGetSMSAuthCodeResult} message GetSMSAuthCodeResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetSMSAuthCodeResult.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.phoneNumber != null && Object.hasOwnProperty.call(message, "phoneNumber") && message.phoneNumber !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.phoneNumber);
            if (message.succezz != null && Object.hasOwnProperty.call(message, "succezz") && message.succezz !== false)
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.succezz);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetSMSAuthCodeResult message, length delimited. Does not implicitly {@link msg.GetSMSAuthCodeResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {msg.IGetSMSAuthCodeResult} message GetSMSAuthCodeResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetSMSAuthCodeResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetSMSAuthCodeResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetSMSAuthCodeResult} GetSMSAuthCodeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetSMSAuthCodeResult.decode = function decode(reader, length, z, q, g) {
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
                            message.phoneNumber = v;
                        else
                            delete message.phoneNumber;
                        continue;
                    }
                case 2: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.succezz = v;
                        else
                            delete message.succezz;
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
         * Decodes a GetSMSAuthCodeResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetSMSAuthCodeResult} GetSMSAuthCodeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetSMSAuthCodeResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetSMSAuthCodeResult message.
         * @function verify
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetSMSAuthCodeResult.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.phoneNumber != null && Object.hasOwnProperty.call(message, "phoneNumber"))
                if (!$util.isString(message.phoneNumber))
                    return "phoneNumber: string expected";
            if (message.succezz != null && Object.hasOwnProperty.call(message, "succezz"))
                if (typeof message.succezz !== "boolean")
                    return "succezz: boolean expected";
            return null;
        };

        /**
         * Creates a GetSMSAuthCodeResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetSMSAuthCodeResult} GetSMSAuthCodeResult
         */
        GetSMSAuthCodeResult.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetSMSAuthCodeResult: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.phoneNumber != null)
                if (typeof object.phoneNumber !== "string" || object.phoneNumber.length)
                    message.phoneNumber = String(object.phoneNumber);
            if (object.succezz != null)
                if (object.succezz)
                    message.succezz = Boolean(object.succezz);
            return message;
        };

        /**
         * Creates a plain object from a GetSMSAuthCodeResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {msg.GetSMSAuthCodeResult} message GetSMSAuthCodeResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetSMSAuthCodeResult.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.phoneNumber = "";
                object.succezz = false;
            }
            if (message.phoneNumber != null && Object.hasOwnProperty.call(message, "phoneNumber"))
                object.phoneNumber = message.phoneNumber;
            if (message.succezz != null && Object.hasOwnProperty.call(message, "succezz"))
                object.succezz = message.succezz;
            return object;
        };

        /**
         * Converts this GetSMSAuthCodeResult to JSON.
         * @function toJSON
         * @memberof msg.GetSMSAuthCodeResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetSMSAuthCodeResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetSMSAuthCodeResult
         * @function getTypeUrl
         * @memberof msg.GetSMSAuthCodeResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetSMSAuthCodeResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetSMSAuthCodeResult";
        };

        return GetSMSAuthCodeResult;
    })();

    msg.GetWalletChallengeCmd = (function() {

        /**
         * Properties of a GetWalletChallengeCmd.
         * @memberof msg
         * @interface IGetWalletChallengeCmd
         * @property {string|null} [walletAddress] GetWalletChallengeCmd walletAddress
         */

        /**
         * Constructs a new GetWalletChallengeCmd.
         * @memberof msg
         * @classdesc Represents a GetWalletChallengeCmd.
         * @implements IGetWalletChallengeCmd
         * @constructor
         * @param {msg.IGetWalletChallengeCmd=} [properties] Properties to set
         */
        function GetWalletChallengeCmd(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetWalletChallengeCmd walletAddress.
         * @member {string} walletAddress
         * @memberof msg.GetWalletChallengeCmd
         * @instance
         */
        GetWalletChallengeCmd.prototype.walletAddress = "";

        /**
         * Creates a new GetWalletChallengeCmd instance using the specified properties.
         * @function create
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {msg.IGetWalletChallengeCmd=} [properties] Properties to set
         * @returns {msg.GetWalletChallengeCmd} GetWalletChallengeCmd instance
         */
        GetWalletChallengeCmd.create = function create(properties) {
            return new GetWalletChallengeCmd(properties);
        };

        /**
         * Encodes the specified GetWalletChallengeCmd message. Does not implicitly {@link msg.GetWalletChallengeCmd.verify|verify} messages.
         * @function encode
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {msg.IGetWalletChallengeCmd} message GetWalletChallengeCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWalletChallengeCmd.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.walletAddress != null && Object.hasOwnProperty.call(message, "walletAddress") && message.walletAddress !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.walletAddress);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetWalletChallengeCmd message, length delimited. Does not implicitly {@link msg.GetWalletChallengeCmd.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {msg.IGetWalletChallengeCmd} message GetWalletChallengeCmd message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWalletChallengeCmd.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetWalletChallengeCmd message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetWalletChallengeCmd} GetWalletChallengeCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWalletChallengeCmd.decode = function decode(reader, length, z, q, g) {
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
                            message.walletAddress = v;
                        else
                            delete message.walletAddress;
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
         * Decodes a GetWalletChallengeCmd message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetWalletChallengeCmd} GetWalletChallengeCmd
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWalletChallengeCmd.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetWalletChallengeCmd message.
         * @function verify
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetWalletChallengeCmd.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.walletAddress != null && Object.hasOwnProperty.call(message, "walletAddress"))
                if (!$util.isString(message.walletAddress))
                    return "walletAddress: string expected";
            return null;
        };

        /**
         * Creates a GetWalletChallengeCmd message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetWalletChallengeCmd} GetWalletChallengeCmd
         */
        GetWalletChallengeCmd.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetWalletChallengeCmd: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.walletAddress != null)
                if (typeof object.walletAddress !== "string" || object.walletAddress.length)
                    message.walletAddress = String(object.walletAddress);
            return message;
        };

        /**
         * Creates a plain object from a GetWalletChallengeCmd message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {msg.GetWalletChallengeCmd} message GetWalletChallengeCmd
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetWalletChallengeCmd.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.walletAddress = "";
            if (message.walletAddress != null && Object.hasOwnProperty.call(message, "walletAddress"))
                object.walletAddress = message.walletAddress;
            return object;
        };

        /**
         * Converts this GetWalletChallengeCmd to JSON.
         * @function toJSON
         * @memberof msg.GetWalletChallengeCmd
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetWalletChallengeCmd.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetWalletChallengeCmd
         * @function getTypeUrl
         * @memberof msg.GetWalletChallengeCmd
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetWalletChallengeCmd.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetWalletChallengeCmd";
        };

        return GetWalletChallengeCmd;
    })();

    msg.GetWalletChallengeResult = (function() {

        /**
         * Properties of a GetWalletChallengeResult.
         * @memberof msg
         * @interface IGetWalletChallengeResult
         * @property {string|null} [walletAddress] GetWalletChallengeResult walletAddress
         * @property {string|null} [challenge] GetWalletChallengeResult challenge
         * @property {boolean|null} [succezz] GetWalletChallengeResult succezz
         */

        /**
         * Constructs a new GetWalletChallengeResult.
         * @memberof msg
         * @classdesc Represents a GetWalletChallengeResult.
         * @implements IGetWalletChallengeResult
         * @constructor
         * @param {msg.IGetWalletChallengeResult=} [properties] Properties to set
         */
        function GetWalletChallengeResult(properties) {
            if (properties)
                for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GetWalletChallengeResult walletAddress.
         * @member {string} walletAddress
         * @memberof msg.GetWalletChallengeResult
         * @instance
         */
        GetWalletChallengeResult.prototype.walletAddress = "";

        /**
         * GetWalletChallengeResult challenge.
         * @member {string} challenge
         * @memberof msg.GetWalletChallengeResult
         * @instance
         */
        GetWalletChallengeResult.prototype.challenge = "";

        /**
         * GetWalletChallengeResult succezz.
         * @member {boolean} succezz
         * @memberof msg.GetWalletChallengeResult
         * @instance
         */
        GetWalletChallengeResult.prototype.succezz = false;

        /**
         * Creates a new GetWalletChallengeResult instance using the specified properties.
         * @function create
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {msg.IGetWalletChallengeResult=} [properties] Properties to set
         * @returns {msg.GetWalletChallengeResult} GetWalletChallengeResult instance
         */
        GetWalletChallengeResult.create = function create(properties) {
            return new GetWalletChallengeResult(properties);
        };

        /**
         * Encodes the specified GetWalletChallengeResult message. Does not implicitly {@link msg.GetWalletChallengeResult.verify|verify} messages.
         * @function encode
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {msg.IGetWalletChallengeResult} message GetWalletChallengeResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWalletChallengeResult.encode = function encode(message, writer, q) {
            if (!writer)
                writer = $Writer.create();
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            if (message.walletAddress != null && Object.hasOwnProperty.call(message, "walletAddress") && message.walletAddress !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.walletAddress);
            if (message.challenge != null && Object.hasOwnProperty.call(message, "challenge") && message.challenge !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.challenge);
            if (message.succezz != null && Object.hasOwnProperty.call(message, "succezz") && message.succezz !== false)
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.succezz);
            if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified GetWalletChallengeResult message, length delimited. Does not implicitly {@link msg.GetWalletChallengeResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {msg.IGetWalletChallengeResult} message GetWalletChallengeResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GetWalletChallengeResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GetWalletChallengeResult message from the specified reader or buffer.
         * @function decode
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {msg.GetWalletChallengeResult} GetWalletChallengeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWalletChallengeResult.decode = function decode(reader, length, z, q, g) {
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
                            message.walletAddress = v;
                        else
                            delete message.walletAddress;
                        continue;
                    }
                case 2: {
                        if (u !== 2)
                            break;
                        if ((v = reader.stringVerify()).length)
                            message.challenge = v;
                        else
                            delete message.challenge;
                        continue;
                    }
                case 3: {
                        if (u !== 0)
                            break;
                        if (v = reader.bool())
                            message.succezz = v;
                        else
                            delete message.succezz;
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
         * Decodes a GetWalletChallengeResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {msg.GetWalletChallengeResult} GetWalletChallengeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GetWalletChallengeResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GetWalletChallengeResult message.
         * @function verify
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GetWalletChallengeResult.verify = function verify(message, q) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                return "max depth exceeded";
            if (message.walletAddress != null && Object.hasOwnProperty.call(message, "walletAddress"))
                if (!$util.isString(message.walletAddress))
                    return "walletAddress: string expected";
            if (message.challenge != null && Object.hasOwnProperty.call(message, "challenge"))
                if (!$util.isString(message.challenge))
                    return "challenge: string expected";
            if (message.succezz != null && Object.hasOwnProperty.call(message, "succezz"))
                if (typeof message.succezz !== "boolean")
                    return "succezz: boolean expected";
            return null;
        };

        /**
         * Creates a GetWalletChallengeResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {msg.GetWalletChallengeResult} GetWalletChallengeResult
         */
        GetWalletChallengeResult.fromObject = function fromObject(object, q) {
            if (object instanceof C)
                return object;
            if (!$util.isObject(object))
                throw TypeError(".msg.GetWalletChallengeResult: object expected");
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let message = new C();
            if (object.walletAddress != null)
                if (typeof object.walletAddress !== "string" || object.walletAddress.length)
                    message.walletAddress = String(object.walletAddress);
            if (object.challenge != null)
                if (typeof object.challenge !== "string" || object.challenge.length)
                    message.challenge = String(object.challenge);
            if (object.succezz != null)
                if (object.succezz)
                    message.succezz = Boolean(object.succezz);
            return message;
        };

        /**
         * Creates a plain object from a GetWalletChallengeResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {msg.GetWalletChallengeResult} message GetWalletChallengeResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GetWalletChallengeResult.toObject = function toObject(message, options, q) {
            if (!options)
                options = {};
            if (q === undefined)
                q = 0;
            if (q > $util.recursionLimit)
                throw Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.walletAddress = "";
                object.challenge = "";
                object.succezz = false;
            }
            if (message.walletAddress != null && Object.hasOwnProperty.call(message, "walletAddress"))
                object.walletAddress = message.walletAddress;
            if (message.challenge != null && Object.hasOwnProperty.call(message, "challenge"))
                object.challenge = message.challenge;
            if (message.succezz != null && Object.hasOwnProperty.call(message, "succezz"))
                object.succezz = message.succezz;
            return object;
        };

        /**
         * Converts this GetWalletChallengeResult to JSON.
         * @function toJSON
         * @memberof msg.GetWalletChallengeResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GetWalletChallengeResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GetWalletChallengeResult
         * @function getTypeUrl
         * @memberof msg.GetWalletChallengeResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GetWalletChallengeResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/msg.GetWalletChallengeResult";
        };

        return GetWalletChallengeResult;
    })();

    return msg;
})();

module.exports = $root;
