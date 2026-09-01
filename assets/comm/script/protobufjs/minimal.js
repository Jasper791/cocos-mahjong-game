"use strict";

var $protobuf;
if (typeof protobuf !== "undefined") {
    $protobuf = protobuf;
} else if (typeof window !== "undefined" && window.protobuf) {
    $protobuf = window.protobuf;
} else if (typeof global !== "undefined" && global.protobuf) {
    $protobuf = global.protobuf;
} else if (typeof globalThis !== "undefined" && globalThis.protobuf) {
    $protobuf = globalThis.protobuf;
} else {
    $protobuf = require("./protobuf");
}

module.exports = $protobuf;

export default $protobuf;
