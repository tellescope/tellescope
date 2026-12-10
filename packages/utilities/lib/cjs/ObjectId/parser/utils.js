"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isAnyArrayBuffer = isAnyArrayBuffer;
exports.isUint8Array = isUint8Array;
exports.isBigInt64Array = isBigInt64Array;
exports.isBigUInt64Array = isBigUInt64Array;
exports.isRegExp = isRegExp;
exports.isMap = isMap;
exports.isDate = isDate;
function isAnyArrayBuffer(value) {
    return ['[object ArrayBuffer]', '[object SharedArrayBuffer]'].includes(Object.prototype.toString.call(value));
}
function isUint8Array(value) {
    return Object.prototype.toString.call(value) === '[object Uint8Array]';
}
function isBigInt64Array(value) {
    return Object.prototype.toString.call(value) === '[object BigInt64Array]';
}
function isBigUInt64Array(value) {
    return Object.prototype.toString.call(value) === '[object BigUint64Array]';
}
function isRegExp(d) {
    return Object.prototype.toString.call(d) === '[object RegExp]';
}
function isMap(d) {
    return Object.prototype.toString.call(d) === '[object Map]';
}
function isDate(d) {
    return Object.prototype.toString.call(d) === '[object Date]';
}
//# sourceMappingURL=utils.js.map