var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import { is_https_embed_url, remove_script_tags, sanitize_html, sanitize_user_html } from "@tellescope/utilities";
import { WEBHOOK_MODELS, TIMEZONE_MAP, VALID_STATES, } from "@tellescope/types-models";
import v from 'validator';
export var isDate = v.isDate, isEmail = v.isEmail, isMobilePhone = v.isMobilePhone, isSlug = v.isSlug, isMongoId = v.isMongoId, isMimeType = v.isMimeType, isURL = v.isURL;
// import {
//   BUSINESS_TYPE,
// } from "@tellescope/constants"
import { filter_object, is_defined, is_object, is_whitespace, object_is_empty, to_object_id, } from "@tellescope/utilities";
import { ACTIVE_CAMPAIGN_TITLE, ALL_ACCESS, ASSIGNED_ACCESS, ATHENA_TITLE, AUTOMATED_ACTION_CANCEL_REASONS, BRIDGE_TITLE, CANDID_TITLE, CANVAS_TITLE, DEFAULT_ACCESS, DEVELOP_HEALTH_TITLE, DOCSUMO_TITLE, DOSESPOT_TITLE, EMOTII_TITLE, ENDUSER_FIELD_TYPES, FULLSCRIPT_INTEGRATIONS_TITLE, GOGO_MEDS_TITLE, INSURANCE_RELATIONSHIPS, MFAX_TITLE, NO_ACCESS, OUTLOOK_INTEGRATIONS_TITLE, PAGER_DUTY_TITLE, SELECTABLE_AI_MODELS, SMART_METER_TITLE, SQUARE_INTEGRATIONS_TITLE, STRIPE_TITLE, ZENDESK_INTEGRATIONS_TITLE, ZOHO_TITLE, ZOOM_TITLE, ZUS_TITLE, } from "@tellescope/constants";
var EXAMPLE_OBJECT_ID = '60398b0231a295e64f084fd9';
var getTypeString = function () { return "string"; };
var getTypeNumber = function () { return "number"; };
var getExampleString = function () { return 'example string'; };
var getExampleObjectId = function () { return EXAMPLE_OBJECT_ID; };
var escape_fieldValue = function (f) { return (typeof f === 'string'
    ? remove_script_tags(f)
    : f); };
export var MAX_FILE_SIZE = 1000000000; // 1gb megabytes in bytes
var DEFAULT_MAX_LENGTH = 50000;
export var build_validator = function (escapeFunction, options) {
    if (options === void 0) { options = {}; }
    var shouldTruncate = options.shouldTruncate, isOptional = options.isOptional, toLower = options.toLower, emptyStringOk = options.emptyStringOk, emptyListOk = options.emptyListOk, nullOk = options.nullOk, isObject = options.isObject, isNumber = options.isNumber, listOf = options.listOf, isBoolean = options.isBoolean, unique = options.unique, _a = options.field, field = _a === void 0 ? '' : _a, escapeHTML = options.escapeHTML, sanitizeUserHTML = options.sanitizeUserHTML;
    var minLength = options.minLength || 0;
    var maxLength = options.maxLength || DEFAULT_MAX_LENGTH;
    return function (fieldValue) {
        if (isOptional && fieldValue === undefined)
            return undefined;
        if (isOptional && fieldValue === null && !nullOk)
            return undefined;
        if (nullOk && fieldValue === null)
            return null;
        // ensure this comes before emptyStringOk to ensure empty string types are coerced to empty array when empty list is ok
        if (listOf && (fieldValue === null || fieldValue === void 0 ? void 0 : fieldValue.length) === 0) {
            if (emptyListOk)
                return [];
            else
                throw new Error("Expecting a list of values but list is empty");
        }
        if ((emptyStringOk || isOptional) && fieldValue === '')
            return '';
        if (!emptyStringOk && fieldValue === '')
            throw "Expecting non-empty string but got ".concat(escape_fieldValue(fieldValue));
        if (isObject && typeof fieldValue !== 'object') {
            try {
                if (typeof fieldValue !== 'string')
                    throw '';
                // be helpful and decodeURI if needed (%22 is invalid in JSON unless at least one '"" is present, so this should be safe)
                if (fieldValue && fieldValue.includes('%22') && !fieldValue.includes('"')) {
                    fieldValue = JSON.parse(decodeURIComponent(fieldValue));
                }
                else {
                    fieldValue = JSON.parse(fieldValue); // seems necessary for parsing query string
                }
            }
            catch (err) {
                throw "Expecting an object but got ".concat(escape_fieldValue(fieldValue));
            }
        }
        if (isNumber && fieldValue === 0)
            return 0; // avoid falsey issues later
        if (!isOptional && !fieldValue && !(isBoolean && fieldValue === false)) {
            throw { message: 'missing value', field: field };
        }
        // asserts for listOf === true, that fieldValue typed as array
        if (listOf && !Array.isArray(fieldValue))
            throw "Expecting a list of values but got ".concat(escape_fieldValue(fieldValue));
        if (toLower && typeof fieldValue === 'string') {
            fieldValue = fieldValue.toLowerCase();
        }
        var values = listOf && Array.isArray(fieldValue) ? fieldValue.filter(function (a) { return !!a || (a === 0 && isNumber); }) : [fieldValue];
        if (listOf && unique && Array.isArray(values)) {
            values = Array.from(new Set(values));
        }
        var escapedValues = [];
        if (values.length > 1000)
            throw new Error("Arrays should not contain more than 1000 elements");
        for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
            var value = values_1[_i];
            if (emptyStringOk && value === '') {
                escapedValues.push('');
                continue;
            }
            var escapedValue = escapeFunction(value); // may throw exception, this is fine
            if (typeof escapedValue === 'string' && escapeHTML) {
                escapedValue = sanitize_html(escapedValue);
            }
            // before the maxLength check below, so the limit applies to what actually gets stored
            // (sanitizing can lengthen a value: external links gain target/rel)
            if (typeof escapedValue === 'string' && sanitizeUserHTML) {
                escapedValue = sanitize_user_html(escapedValue);
            }
            if (typeof escapedValue === 'string') { // is string
                if (escapedValue.length > maxLength) {
                    if (shouldTruncate) {
                        escapedValue = escapedValue.substring(0, maxLength);
                    }
                    else {
                        throw "Length of escapedValue ".concat(escapedValue, " exceeds maxLength ").concat(maxLength);
                    }
                }
                if (escapedValue.length < minLength) {
                    throw new Error("Length of escapedValue ".concat(escapedValue, " shorter than minLength ").concat(minLength));
                }
                if (!isOptional && escapedValue.length === 0) {
                    throw "Value has 0 length after escaping but field is required";
                }
            }
            else if (isObject && is_object(escapedValue)) { // is parsed JSON
                var parsed = JSON.stringify(escapedValue);
                if (parsed.length > maxLength) {
                    throw "Length of JSON ".concat(parsed, " exceeds maxLength ").concat(maxLength);
                }
            }
            escapedValues.push(escapedValue);
        }
        return listOf ? escapedValues : escapedValues[0];
    };
};
export var fieldsToValidationOld = function (fs) {
    var validation = {};
    for (var f in fs) {
        validation[f] = fs[f].validator.validate({ isOptional: !fs[f].required });
    }
    return validation;
};
/********************************* VALIDATORS *********************************/
var optionsWithDefaults = function (options) {
    if (options === void 0) { options = {}; }
    return {
        maxLength: options.maxLength || 1000,
        minLength: options.minLength || 0,
        shouldTruncate: options.shouldTruncate || false,
        isOptional: options.isOptional || false,
        emptyStringOk: options.emptyStringOk || false,
        nullOk: options.nullOk || false,
        isObject: options.isObject || false,
        isNumber: options.isNumber || false,
        isBoolean: options.isBoolean || false,
        listOf: options.listOf || false,
        emptyListOk: options.emptyListOk || false,
    };
};
export var binaryOrValidator = function (f1, f2) { return function (o) {
    if (o === void 0) { o = {}; }
    return build_validator(function (value) {
        try {
            return f1(value);
        }
        catch (err) {
            return f2(value);
        }
    }, __assign(__assign({}, o), { listOf: false }));
}; };
export var orValidator = function (validators, _o) { return ({
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (value) {
            for (var field in validators) {
                var escape_1 = validators[field];
                try {
                    // console.log(field, value)
                    return escape_1.validate()(value);
                }
                catch (err) {
                    // console.error(err)
                    continue;
                }
            }
            throw "Value does not match any of the expected options: ".concat(typeof value === 'object' ? JSON.stringify(value, null, 2) : '');
        }, __assign(__assign(__assign({}, _o), o), { listOf: false }));
    },
    getExample: function () { return Object.values(validators)[0].getExample(); },
    getType: function () { return [Object.values(validators).map(function (v) { return v.getType(); })]; }
}); };
export var filterCommandsValidator = function (o) {
    if (o === void 0) { o = {}; }
    return build_validator(function (value) {
        if (!is_object(value)) {
            throw new Error("Expecting object value for FilterType");
        }
        // this incorrectly prevents multiple combinations (e.g. gt and lt)
        // if (value._exists && typeof value._exists === 'boolean' ) return { _exists: value._exists }
        // if (value._gt && typeof value._gt === 'number' ) return { _gt: value._gt }
        // if (value._gte && typeof value._gte === 'number' ) return { _gte: value._gte }
        // if (value._lt && typeof value._lt === 'number' ) return { _lt: value._lt }
        // if (value._lte && typeof value._gt === 'number' ) return { _lte: value._lte }
        // if (value._all && Array.isArray(value._all)) return { _all: value._all }
        // if (value._in && Array.isArray(value._in)) return { _in: value._in }
        // if (value._nin && Array.isArray(value._nin)) return { _nin: value._nin }
        // if (value._ne) return { _ne: value._ne }
        if (Object.keys(value).find(function (k) { return k.startsWith('$'); })) { // ignore any $ injections
            throw new Error("Unknown filter value ".concat(JSON.stringify(value)));
        }
        return value;
    }, __assign(__assign({}, o), { isObject: true, listOf: false }));
};
export var convertCommand = function (key, value) {
    if (key === '_exists') {
        return { $exists: value };
    }
    else if (key === '_lt') {
        return { $lt: value };
    }
    else if (key === '_lte') {
        return { $lte: value };
    }
    else if (key === '_gt') {
        return { $gt: value };
    }
    else if (key === '_gte') {
        return { $gte: value };
    }
    else if (key === '_all') {
        return { $all: value };
    }
    else if (key === '_in') {
        return { $in: value };
    }
    else if (key === '_nin') {
        return { $nin: value };
    }
    else if (key === '_ne') {
        return { $ne: value };
    }
    return null;
};
export var convertCommands = function (operators) {
    var filterOperators = {};
    for (var field in operators) {
        var value = operators[field];
        var keys = Object.keys(value);
        for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
            var key = keys_1[_i];
            var converted = convertCommand(key, value[key]);
            if (converted) {
                filterOperators[field] = __assign(__assign({}, filterOperators[field]), converted);
            }
        }
    }
    return filterOperators;
};
export var objectValidatorOld = function (i, objectOptions) {
    if (objectOptions === void 0) { objectOptions = { emptyOk: true }; }
    return function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (object) {
            var _a;
            var emptyOk = (_a = objectOptions.emptyOk) !== null && _a !== void 0 ? _a : true;
            var validated = {};
            if (!is_object(object)) {
                throw new Error("Expected a non-null object by got ".concat(object));
            }
            if (!emptyOk && object_is_empty(object)) {
                throw new Error("Expected a non-empty object");
            }
            // don't throw on unrecognized fields, just ignore/don't validate them
            if (objectOptions.throwOnUnrecognizedField) {
                var unrecognizedFields = [];
                for (var field in object) {
                    if (!i[field]) {
                        unrecognizedFields.push(field);
                    }
                }
                if (unrecognizedFields.length > 0) {
                    throw new Error("Got unexpected field(s) [".concat(unrecognizedFields.join(', '), "]"));
                }
            }
            for (var field in i) {
                var value = object[field];
                var escaped = i[field](value); // may be required
                if (escaped === undefined)
                    continue;
                validated[field] = escaped;
            }
            return validated;
        }, __assign(__assign({}, o), { isObject: true, listOf: false }));
    };
};
export var listValidatorOld = function (b) { return function (o) { return build_validator(b, __assign(__assign({}, o), { listOf: true })); }; };
var exampleObject = function (fields) {
    var examples = {};
    for (var field in fields) {
        examples[field] = fields[field].getExample();
    }
    return examples;
};
var typeObject = function (fields) {
    var types = {};
    for (var field in fields) {
        types[field] = fields[field].getType();
    }
    return types;
};
export var objectValidator = function (i, objectOptions) {
    if (objectOptions === void 0) { objectOptions = { emptyOk: true }; }
    return ({
        validate: function (o) {
            if (o === void 0) { o = {}; }
            return build_validator(function (_object) {
                var _a, _b;
                var object = ((_a = objectOptions.inputModifier) === null || _a === void 0 ? void 0 : _a.call(objectOptions, _object)) || _object;
                var emptyOk = (_b = objectOptions.emptyOk) !== null && _b !== void 0 ? _b : true;
                // const isOptional = !!objectOptions.isOptional || o.isOptional
                var validated = {};
                if (!is_object(object)) {
                    throw new Error("Expected a non-null object by got ".concat(object));
                }
                if (!emptyOk && object_is_empty(object)) {
                    throw new Error("Expected a non-empty object");
                }
                // don't throw on unrecognized fields, just ignore/don't validate them
                if (objectOptions.throwOnUnrecognizedField) {
                    var unrecognizedFields = [];
                    for (var field in object) {
                        if (!i[field]) {
                            unrecognizedFields.push(field);
                        }
                    }
                    if (unrecognizedFields.length > 0) {
                        throw new Error("Got unexpected field(s) [".concat(unrecognizedFields.join(', '), "]"));
                    }
                }
                for (var field in i) {
                    // console.log('validating field of object', field)
                    var value = object[field];
                    try {
                        var escaped = i[field].validate({ field: field })(value); // may be required
                        // console.log('escaped', escaped)
                        if (escaped === undefined)
                            continue;
                        validated[field] = escaped;
                    }
                    catch (err) {
                        if (err.message === 'missing value') {
                            throw __assign(__assign({}, err), { field: o.field || field });
                        }
                        throw err;
                    }
                }
                return validated;
            }, __assign(__assign({}, o), { maxLength: 100000, isObject: true, listOf: false, isOptional: !!objectOptions.isOptional || o.isOptional }));
        },
        getExample: function () { return exampleObject(i); },
        getType: function () { return typeObject(i); },
    });
};
export var listOfObjectsValidator = function (i, objectOptions) {
    if (objectOptions === void 0) { objectOptions = { emptyOk: true }; }
    return ({
        validate: function (o) {
            if (o === void 0) { o = {}; }
            return build_validator(function (object) {
                var emptyOk = !!objectOptions.emptyOk || o.emptyListOk;
                var validated = {};
                if (!is_object(object)) {
                    throw new Error("Expected a non-null object by got ".concat(object));
                }
                if (!emptyOk && object_is_empty(object)) {
                    throw new Error("Expected a non-empty object");
                }
                // don't throw on unrecognized fields, just ignore/don't validate them
                // const unrecognizedFields = []
                // for (const field in object) {
                //   if (!(i as Indexable)[field]) {
                //     unrecognizedFields.push(field)
                //   } 
                // }
                // if (unrecognizedFields.length > 0) {
                //   throw new Error(`Got unexpected field(s) [${unrecognizedFields.join(', ')}]`)
                // }
                for (var field in i) {
                    var value = object[field];
                    var escaped = i[field].validate()(value); // may be required
                    if (escaped === undefined)
                        continue;
                    validated[field] = escaped;
                }
                return validated;
            }, __assign(__assign({}, o), { isObject: true, listOf: true, emptyListOk: !!objectOptions.emptyOk || o.emptyListOk }));
        },
        getExample: function () { return [exampleObject(i)]; },
        getType: function () { return [typeObject(i)]; } // don't forget list
    });
};
export var objectAnyFieldsValidator = function (valueValidator) { return ({
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (object) {
            if (object === void 0) { object = {}; }
            if (!is_object(object)) {
                throw new Error("Expected a non-null object by got ${object}");
            }
            var validated = {};
            for (var field in object) {
                if (valueValidator) {
                    validated[field] = valueValidator.validate()(object[field]);
                }
                else if (typeof object[field] === 'number') {
                    validated[field] = numberValidator.validate()(object[field]);
                }
                else if (typeof object[field] === 'string') {
                    validated[field] = stringValidator.validate({ emptyStringOk: true })(object[field]);
                }
                else if (object[field] === null) {
                    validated[field] = null;
                }
                else {
                    if (valueValidator) {
                        throw new Error("Field ".concat(field, " is not a string or number"));
                    }
                    validated[field] = object[field];
                }
            }
            return validated;
        }, __assign(__assign({}, o), { isObject: true, listOf: false, isOptional: true }));
    },
    getExample: function () { var _a, _b; return "{ \"key\": ".concat((_b = (_a = valueValidator === null || valueValidator === void 0 ? void 0 : valueValidator.getExample) === null || _a === void 0 ? void 0 : _a.call(valueValidator)) !== null && _b !== void 0 ? _b : '"value"', " }"); },
    getType: function () { var _a, _b; return "{ \"key\": ".concat((_b = (_a = valueValidator === null || valueValidator === void 0 ? void 0 : valueValidator.getType) === null || _a === void 0 ? void 0 : _a.call(valueValidator)) !== null && _b !== void 0 ? _b : 'string', " }"); },
}); };
export var objectAnyFieldsAnyValuesValidator = objectAnyFieldsValidator();
// Values inside conditional logic were previously compiled and executed with new Function()
// by responses_satisfy_conditions when they took the form $JS(...). That sink is removed; this rejects
// the syntax at write time so it cannot be reintroduced through stored configuration.
//
// The check recurses because a CompoundFilter nests arbitrarily —
// { $and: [{ condition: { <fieldId>: { $gt: "..." } } }] } — while objectAnyFieldsValidator only
// inspects top-level values, so the string was never previously examined at all.
var JS_EXPRESSION_PREFIX = '$JS(';
var MAX_FILTER_DEPTH = 200; // far beyond any real form logic; guards against stack overflow on hostile input
var throw_on_js_expression = function (value, depth) {
    if (depth === void 0) { depth = 0; }
    if (depth > MAX_FILTER_DEPTH) {
        throw new Error("Conditional logic is nested too deeply");
    }
    if (typeof value === 'string') {
        if (value.trimStart().startsWith(JS_EXPRESSION_PREFIX)) {
            throw new Error("Conditional logic values may not contain ".concat(JS_EXPRESSION_PREFIX, "...) expressions"));
        }
        return;
    }
    if (Array.isArray(value)) {
        for (var _i = 0, value_1 = value; _i < value_1.length; _i++) {
            var entry = value_1[_i];
            throw_on_js_expression(entry, depth + 1);
        }
        return;
    }
    if (is_object(value)) {
        for (var key in value) {
            throw_on_js_expression(value[key], depth + 1);
        }
    }
};
var with_js_expression_check = function (validator) { return (__assign(__assign({}, validator), { validate: (function (o) {
        if (o === void 0) { o = {}; }
        var escape = validator.validate(o);
        return function (value) {
            var validated = escape(value);
            throw_on_js_expression(validated);
            return validated;
        };
    }) })); };
export var basicFilterValidator = with_js_expression_check(objectAnyFieldsAnyValuesValidator);
export var compoundFilterValidator = with_js_expression_check(objectAnyFieldsAnyValuesValidator);
export var optionalEmptyObjectValidator = ({
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (object) {
            return {};
        }, __assign(__assign({}, o), { isOptional: true, isObject: true, listOf: false }));
    },
    getExample: function () { return "{ }"; },
    getType: function () { return "{ }"; },
});
export var optionalAnyObjectValidator = ({
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (object) {
            if (typeof object !== 'object')
                throw "Must be an object value";
            return object;
        }, __assign(__assign({}, o), { isOptional: true, isObject: true, listOf: false }));
    },
    getExample: function () { return "{ }"; },
    getType: function () { return "{ }"; },
});
export var escapeString = function (o) {
    if (o === void 0) { o = {}; }
    return function (string) {
        if (typeof string !== "string")
            throw new Error('Expecting string value');
        if (o.trim) {
            string = string.trim();
            if (o.isOptional && string === '') {
                throw new Error(o.errorMessage || "String is only whitespace");
            }
        }
        return string;
    };
};
export var stringValidator = {
    validate: function (o) {
        var _a;
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 1000, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidatorOptional = {
    validate: function (o) {
        var _a;
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 1000, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidatorOptionalEmptyOkay = {
    validate: function (o) {
        var _a;
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 1000, listOf: false, isOptional: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator5000OptionalEmptyOkay = {
    validate: function (o) {
        var _a;
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 5000, listOf: false, isOptional: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator100 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 100, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString
};
export var stringValidator100Optional = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 100, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString
};
export var stringValidator100EscapeHTML = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 100, listOf: false, escapeHTML: true }));
    },
    getExample: getExampleString,
    getType: getTypeString
};
export var stringValidator105 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 105, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator210 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 210, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator250 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 250, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator1000 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 1000, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator1000Optional = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 1000, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator5000 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 5000, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator20000ptional = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 20000, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator5000EmptyOkay = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 5000, listOf: false, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator5000Optional = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 5000, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator25000 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 25000, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator100000 = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 100000, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator100000EmptyOkay = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 100000, listOf: false, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator100000OptionalEmptyOkay = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 100000, isOptional: true, listOf: false, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator100000OptionalEmptyOkayEscapeHTML = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 100000, isOptional: true, listOf: false, emptyStringOk: true, escapeHTML: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator25000OptionalEmptyOkay = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 25000, isOptional: true, listOf: false, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
// For HTML authored by whoever fills out a form (including anonymous visitors on public intake pages),
// which is stored as HTML and later rendered as HTML. 30000 rather than the 25000 of its plain-text
// neighbor is headroom for the sanitizer's own additions (~40 characters of target/rel per external
// link), so an answer that was accepted once is still accepted when the client re-submits the stored,
// slightly longer version of it.
export var stringValidator30000RichTextHTML = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 30000, isOptional: true, listOf: false, emptyStringOk: true, sanitizeUserHTML: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var stringValidator25000EmptyOkay = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 25000, listOf: false, emptyStringOk: true }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export var SMSMessageValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeString(o), __assign(__assign({}, o), { maxLength: 1200, listOf: false }));
    },
    getExample: getExampleString,
    getType: getTypeString,
};
/**
 * An opaque JSON string: stored verbatim, parsed only to check it is well-formed.
 *
 * Used for the ai_documents `card` and ai_document_versions `definition` blobs. The front end owns
 * the shape; storing the STRING rather than a typed object is deliberate, because a definition's
 * object keys are tool identifiers like `namespace.tool`, and Mongo reads a dot inside a `$set` key
 * as a path separator.
 *
 * Three things here are load-bearing:
 *
 *  1. `isObject` stays FALSE. build_validator's `isObject: true` branch JSON.parses the value and
 *     REPLACES it with the parsed object, so the field would reach Mongo as an object — exactly
 *     what this validator exists to avoid. The parse-check below is done by hand instead, the same
 *     way agentSystemValidator does it.
 *  2. `maxLength` is passed through explicitly. The option is `maxLength` (not `maxChars`) and
 *     defaults to DEFAULT_MAX_LENGTH (50,000), so a real definition would 400 without it.
 *  3. The length check happens HERE, before build_validator's generic one, because that one
 *     interpolates the entire value into its error message — a 2 MB definition would come back as
 *     a 2 MB error body and be written to the logs.
 */
export var jsonStringValidator = function (_a) {
    var maxLength = _a.maxLength, _b = _a.label, label = _b === void 0 ? 'value' : _b;
    return ({
        validate: function (o) {
            if (o === void 0) { o = {}; }
            return build_validator(function (value) {
                if (typeof value !== 'string')
                    throw new Error("".concat(label, " must be a JSON string"));
                // length first: never interpolate the value itself into an error
                if (value.length > maxLength) {
                    throw new Error("".concat(label, " exceeds the ").concat(maxLength, " character limit (received ").concat(value.length, ")"));
                }
                var parsed;
                try {
                    parsed = JSON.parse(value);
                }
                catch (err) {
                    throw new Error("".concat(label, " must be a JSON string, but it is not valid JSON"));
                }
                // is_object is true for arrays and false for null, so both are screened explicitly
                if (!is_object(parsed) || Array.isArray(parsed)) {
                    throw new Error("".concat(label, " must be a JSON string encoding an object"));
                }
                return value; // the parse is a check, not a transform — the original string is what is stored
            }, __assign(__assign({}, o), { isObject: false, listOf: false, maxLength: maxLength }));
        },
        getExample: function () { return '{"format":"tellescope-ai-app","version":1}'; },
        getType: getTypeString,
    });
};
/** `^[a-z][a-z0-9-]{0,49}$` — a free slug, NOT an enum, so the front end can introduce a new kind
 *  of ai_document without a backend deploy. The server branches on exactly one value, 'agent'. */
export var AI_DOCUMENT_KIND_REGEX = /^[a-z][a-z0-9-]{0,49}$/;
export var aiDocumentKindValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (value) {
            if (typeof value !== 'string')
                throw new Error('kind must be a string');
            if (!AI_DOCUMENT_KIND_REGEX.test(value)) {
                throw new Error("kind must be a lowercase slug of 1-50 characters matching ^[a-z][a-z0-9-]{0,49}$ (e.g. 'app', 'agent')");
            }
            return value;
        }, __assign(__assign({}, o), { listOf: false, maxLength: 50 }));
    },
    getExample: function () { return 'app'; },
    getType: getTypeString,
};
export var listValidator = function (b, _o) { return ({
    validate: function (o) { return build_validator(b.validate(o), __assign(__assign(__assign({}, _o), o), { listOf: true })); },
    getExample: function () { return [b.getExample()]; },
    getType: function () { return [b.getExample()]; },
}); };
export var listValidatorEmptyOk = function (b, o) { return ({
    validate: function (o) { return build_validator(b.validate(o), __assign(__assign({}, o), { listOf: true, emptyListOk: true })); },
    getExample: function () { return [b.getExample()]; },
    getType: function () { return [b.getExample()]; },
}); };
export var listValidatorOptionalOrEmptyOk = function (b, o) { return ({
    validate: function (o) { return build_validator(b.validate(o), __assign(__assign({}, o), { listOf: true, emptyListOk: true, isOptional: true })); },
    getExample: function () { return [b.getExample()]; },
    getType: function () { return [b.getExample()]; },
}); };
export var listValidatorUnique = function (b, _o) { return ({
    validate: function (o) { return build_validator(b.validate(o), __assign(__assign(__assign({}, _o), o), { listOf: true, unique: true })); },
    getExample: function () { return [b.getExample()]; },
    getType: function () { return [b.getExample()]; },
}); };
export var listValidatorUniqueEmptyOkay = function (b, _o) { return ({
    validate: function (o) { return build_validator(b.validate(o), __assign(__assign(__assign({}, _o), o), { listOf: true, unique: true, emptyListOk: true })); },
    getExample: function () { return [b.getExample()]; },
    getType: function () { return [b.getExample()]; },
}); };
export var listValidatorUniqueOptionalEmptyOkay = function (b, _o) { return ({
    validate: function (o) { return build_validator(b.validate(o), __assign(__assign(__assign({}, _o), o), { listOf: true, unique: true, emptyListOk: true, isOptional: true })); },
    getExample: function () { return [b.getExample()]; },
    getType: function () { return [b.getExample()]; },
}); };
export var listOfStringsValidator = listValidator(stringValidator);
export var listOfStringsValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(stringValidator);
export var listOfStringsValidatorEmptyOk = listValidatorEmptyOk(stringValidator);
export var listOfStringsValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(stringValidator);
export var listOfObjectAnyFieldsAnyValuesValidator = listValidator(objectAnyFieldsAnyValuesValidator);
export var listOfUniqueStringsValidatorEmptyOk = listValidatorUniqueEmptyOkay(stringValidator);
export var booleanValidatorBuilder = function (defaults) { return ({
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (boolean) {
            if (boolean === 'true')
                return true;
            if (boolean === 'false')
                return false;
            if (typeof boolean !== 'boolean') {
                throw new Error(options.errorMessage || "Invalid boolean");
            }
            return boolean;
        }, __assign(__assign(__assign({}, defaults), options), { isBoolean: true, listOf: false }));
    },
    getExample: function () { return true; },
    getType: function () { return "boolean"; },
}); };
export var booleanValidator = booleanValidatorBuilder({});
export var booleanValidatorOptional = booleanValidatorBuilder({ isOptional: true });
export var escapeMongoId = function (mongoId) {
    if (typeof mongoId !== 'string')
        throw new Error('Expecting string id');
    if (!isMongoId(mongoId)) {
        throw new Error("Invalid id");
    }
    return mongoId;
};
export var mongoIdValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (s) { return to_object_id(escapeMongoId(s)); }, __assign(__assign({}, optionsWithDefaults(o)), { maxLength: 100, listOf: false }));
    },
    getType: getTypeString,
    getExample: getExampleObjectId,
};
export var buildMongoIdStringValidator = function (options) { return ({
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(escapeMongoId, __assign(__assign({}, optionsWithDefaults(__assign(__assign({}, options), o))), { maxLength: 100, listOf: false }));
    },
    getType: getTypeString,
    getExample: getExampleObjectId,
}); };
export var nullValidator = function (o) {
    if (o === void 0) { o = {}; }
    return build_validator(function (v) {
        if (v !== null)
            throw Error('Expecting null');
        return v;
    }, __assign(__assign({}, o), { listOf: false }));
};
export var stringReadonlyValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (s) { throw new Error("This field cannot be updated"); }, __assign(__assign({}, o), { isOptional: true, emptyStringOk: true, listOf: false }));
    },
    getType: getTypeString,
    getExample: function () { return "string (readonly)"; },
};
export var mongoIdRequired = mongoIdValidator.validate();
export var mongoIdOptional = mongoIdValidator.validate({ isOptional: true });
export var listOfMongoIdValidator = listValidator(mongoIdValidator);
export var mongoIdStringRequired = buildMongoIdStringValidator({ isOptional: false });
export var mongoIdStringOptional = buildMongoIdStringValidator({ isOptional: true });
export var listOfMongoIdStringValidator = listValidator(mongoIdStringRequired);
export var listOfMongoIdStringValidatorOptional = listValidator(mongoIdStringRequired, { isOptional: true });
export var listOfMongoIdStringValidatorEmptyOk = listValidatorEmptyOk(mongoIdStringRequired);
export var listOfMongoIdStringValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(mongoIdStringRequired);
export var sharedWithOrganizationIdsValidator = listValidatorEmptyOk(listValidator(mongoIdStringRequired));
export var listOfListsOfMongoIdStringsValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(listValidator(mongoIdStringRequired));
/**
 * The `isSlug` check that validator 13.11.0 applied, inlined verbatim.
 *
 * Production has always validated Organization `subdomain` with this exact pattern, and this is a
 * dependency upgrade, so the accept-set must not move: it keeps "Acme", "My-Org" and "demo_org_1"
 * valid, and — deliberately — also keeps accepting values that are NOT really valid DNS labels
 * ("acme.health", "org/sub", "my@org", "caf\u00e9", 64+ characters). Tightening that is a separate,
 * API-visible decision.
 *
 * Inlined rather than left as `isSlug(s)` because validator 13.15.35 narrowed the pattern to
 * lowercase-only with alphanumeric ends, which would start rejecting mixed-case subdomains that
 * customers already have, and would newly accept 1- and 2-character slugs that the UI has always
 * refused. Unlike `isDate`, this one is a genuine behavior change in the upgrade, so it is pinned
 * here. Verified identical to 13.11.0's `isSlug` across 24 inputs; regex, so timezone-independent.
 *
 * If the DNS-label tightening is wanted later, it needs its own PR plus a check of existing
 * `organizations.subdomain` values.
 *
 * Exported so the webapp's client-side check uses the same pattern: its bundled `isSlug` would
 * otherwise move to 13.15.35's stricter one and start rejecting subdomains the API still accepts.
 */
export var SUBDOMAIN_SLUG_REGEX = /^[^\s-_](?!.*?[-_]{2,})[a-z0-9-\\][^\s]*[^-_\s]$/;
export var slugValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (s) {
            if (typeof s !== 'string')
                throw new Error("Expecting a string");
            if (!SUBDOMAIN_SLUG_REGEX.test(s))
                throw new Error("Invalid format for ".concat(s));
            return s;
        }, __assign(__assign({}, optionsWithDefaults(o)), { maxLength: 10000, listOf: false }));
    },
    getType: getTypeString,
    getExample: function () { return 'this-is-a-slug'; },
};
export var first_letter_capitalized = function (s) {
    if (s === void 0) { s = ''; }
    return s.charAt(0).toUpperCase() + s.slice(1);
};
export var escape_name = function (namestring) { return namestring.replaceAll(/[^a-zA-Z0-9-_ /.]/g, '').substring(0, 100); };
// enforces first-letter capitalization
export var nameValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (name) {
            if (typeof name !== 'string')
                throw new Error('Expecting string value');
            // need to explicitly trim here, trim: true not currently working (mar 7, 2024)
            name = name.trim().substring(0, 100); // escape_name(name)  
            if (!name)
                throw new Error("Invalid name");
            return first_letter_capitalized(name);
        }, __assign(__assign({}, options), { maxLength: 100, trim: true, listOf: false }));
    },
    getExample: function () { return 'John'; },
    getType: getTypeString,
};
export var emailValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (email) {
            if (typeof email !== 'string')
                throw new Error('Expecting string value');
            if (!isEmail(email)) {
                throw new Error(options.errorMessage || "Invalid email: ".concat(escape_fieldValue(email)));
            }
            return email.toLowerCase();
        }, __assign(__assign({}, options), { maxLength: 250, listOf: false }));
    },
    getExample: function () { return "example@tellescope.com"; },
    getType: getTypeString,
};
export var emailValidatorOptional = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (email) {
            if (typeof email !== 'string')
                throw new Error('Expecting string value');
            if (!isEmail(email)) {
                throw new Error(options.errorMessage || "Invalid email: ".concat(escape_fieldValue(email)));
            }
            return email.toLowerCase();
        }, __assign(__assign({}, options), { maxLength: 250, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: function () { return "example@tellescope.com"; },
    getType: getTypeString,
};
// Unique, optional list of emails (empty list accepted). Each entry runs the same isEmail
// check and lowercasing as emailValidator, so callers get normalized addresses.
export var listOfEmailsValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(emailValidator);
export var emailValidatorEmptyOkay = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (email) {
            if (typeof email !== 'string')
                throw new Error('Expecting string value');
            if (!isEmail(email)) {
                throw new Error(options.errorMessage || "Invalid email: ".concat(escape_fieldValue(email)));
            }
            return email.toLowerCase();
        }, __assign(__assign({}, options), { maxLength: 250, emptyStringOk: true, listOf: false }));
    },
    getExample: function () { return "example@tellescope.com"; },
    getType: getTypeString,
};
export var numberValidatorBuilder = function (_a) {
    var lower = _a.lower, upper = _a.upper, higherOptions = __rest(_a, ["lower", "upper"]);
    return ({
        validate: function (options) {
            if (options === void 0) { options = {}; }
            options.isNumber = true;
            return build_validator(function (number) {
                number = Number(number); // ok to throw error!
                if (typeof number !== "number" || isNaN(number)) {
                    throw new Error(options.errorMessage || "Not a valid number");
                }
                if (!(lower || upper))
                    return number;
                if (!(number >= lower && number <= upper)) {
                    throw new Error(options.errorMessage || "Not a valid number for [".concat(lower, "-").concat(upper, "]"));
                }
                return number;
            }, __assign(__assign({}, optionsWithDefaults(__assign(__assign({}, higherOptions), options))), { listOf: false }));
        },
        getExample: function () { return lower; },
        getType: getTypeNumber,
    });
};
export var nonNegNumberValidator = numberValidatorBuilder({ lower: 0, upper: 10000000000000 }); // max is 2286 in UTC MS
export var nonNegNumberValidatorOptional = numberValidatorBuilder({ lower: 0, upper: 10000000000000, isOptional: true }); // max is 2286 in UTC MS
export var positiveNumberValidator = numberValidatorBuilder({ lower: 1, upper: 10000000000000 }); // max is 2286 in UTC MS
export var numberValidator = numberValidatorBuilder({ lower: -10000000000000, upper: 10000000000000 }); // max is 2286 in UTC MS
export var numberValidatorOptional = numberValidatorBuilder({ lower: -10000000000000, upper: 10000000000000, isOptional: true, emptyStringOk: true }); // max is 2286 in UTC MS
export var listOfNumbersValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(numberValidator, { isNumber: true });
export var inclusionProjectionValidator = objectAnyFieldsValidator(numberValidatorBuilder({ lower: 1, upper: 1 }));
// Day of month and time validators for automation events
export var numberValidatorMin1Max31 = numberValidatorBuilder({ lower: 1, upper: 31 });
export var numberValidatorMin0Max23Optional = numberValidatorBuilder({ lower: 0, upper: 23, isOptional: true });
export var numberValidatorMin0Max59Optional = numberValidatorBuilder({ lower: 0, upper: 59, isOptional: true });
export var externalIdNumberValidator = numberValidatorBuilder({ lower: 0, upper: Number.MAX_SAFE_INTEGER });
export var externalIdNumberValidatorOptional = numberValidatorBuilder({ lower: 0, upper: Number.MAX_SAFE_INTEGER, isOptional: true });
export var fileSizeValidator = numberValidatorBuilder({ lower: 0, upper: MAX_FILE_SIZE });
export var numberValidatorMin1Max100Optional = numberValidatorBuilder({ lower: 1, upper: 100, isOptional: true });
// AutomatedAction.cancelReason is an index into AUTOMATED_ACTION_CANCEL_REASONS, which is append-only,
// so the upper bound grows with the array rather than being pinned to a literal
export var automatedActionCancelReasonValidator = numberValidatorBuilder({ lower: 0, upper: AUTOMATED_ACTION_CANCEL_REASONS.length - 1 });
export var numberOrStringValidatorEmptyOkay = orValidator({
    number: numberValidator,
    string: stringValidator5000EmptyOkay,
});
export var numberOrStringValidatorOptional = orValidator({
    number: numberValidatorOptional,
    string: stringValidatorOptional
});
// Fixed rather than `new Date()`: getExample is evaluated once per date field when the OpenAPI
// spec is generated, producing ~512 timestamps. A live clock made every regeneration of
// packages/public/schema/openapi.json emit a ~1900-line diff of nothing but changed examples.
var EXAMPLE_DATE_ISO = new Date('2024-01-01T00:00:00.000Z').toISOString();
// NOTE on `isDate` below, which reads backwards and is deliberately left that way.
//
// A true return REJECTS. That is not what it looks like, but it IS what production has always done:
// bare YYYY-MM-DD is rejected, ISO datetimes are accepted, and an unparseable string is accepted and
// stored as an `Invalid Date`. Changing any of that is an API-visible change to ~135 schema fields
// and belongs in its own PR, not in a dependency upgrade.
//
// What DID change, and why this comment exists: in validator 13.11.0 `isDate` was timezone-dependent
// (its last step compared a UTC-parsed date against a local-time `.getDate()`), so it returned false
// west of Greenwich and true in UTC. The servers run UTC, so the behavior above is what production
// did — but a US developer's machine disagreed, which made this code look broken locally. 13.12.0
// fixed the timezone bug (#2257). Verified across 26 inputs and four timezones: 13.15.35 returns
// exactly what 13.11.0 returned under UTC, everywhere. So the upgrade preserves production behavior
// and additionally makes it reproducible off-server. `api_tests/validation_behavior_locks` pins it.
//
// Known, deliberately NOT fixed here: an unparseable string persists as an `Invalid Date`.
export var dateValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (date) {
            if (isDate(date))
                throw new Error(options.errorMessage || "Invalid date");
            return new Date(date);
        }, __assign(__assign({}, options), { maxLength: 250, listOf: false }));
    },
    getExample: function () { return EXAMPLE_DATE_ISO; },
    getType: function () { return "Date"; },
};
export var dateOptionalOrEmptyStringValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (date) {
            if (date === '')
                return date;
            // coerce to string in case date is an actual Date object
            if (isDate(date === null || date === void 0 ? void 0 : date.toString()))
                throw new Error(options.errorMessage || "Invalid date");
            return new Date(date);
        }, __assign(__assign({}, options), { maxLength: 250, emptyStringOk: true, isOptional: true, listOf: false }));
    },
    getExample: function () { return EXAMPLE_DATE_ISO; },
    getType: function () { return "Date"; },
};
export var dateValidatorOptional = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (date) {
            if (isDate(date))
                throw new Error(options.errorMessage || "Invalid date");
            return new Date(date);
        }, __assign(__assign({}, options), { maxLength: 250, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: function () { return EXAMPLE_DATE_ISO; },
    getType: function () { return "Date"; },
};
export var dateRangeValidator = objectValidator({
    from: dateOptionalOrEmptyStringValidator,
    to: dateOptionalOrEmptyStringValidator,
});
export var dateRangeOptionalValidator = objectValidator({
    from: dateOptionalOrEmptyStringValidator,
    to: dateOptionalOrEmptyStringValidator,
}, { isOptional: true, emptyOk: true });
export var exactMatchValidator = function (matches, options) { return ({
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (match) {
            if (matches.filter(function (m) { return m === match; }).length === 0) {
                throw new Error("Value must match one of ".concat(matches));
            }
            return match;
        }, __assign(__assign({}, o), { nullOk: matches.includes(null), listOf: false }));
    },
    getExample: function () { var _a; return (_a = matches[0]) !== null && _a !== void 0 ? _a : 'null'; },
    getType: getTypeString,
}); };
export var exactMatchValidatorOptional = function (matches) { return ({
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (match) {
            if (matches.filter(function (m) { return m === match; }).length === 0) {
                throw new Error("Value must match one of ".concat(matches));
            }
            return match;
        }, __assign(__assign({}, o), { nullOk: matches.includes(null), listOf: false, isOptional: true }));
    },
    getExample: function () { var _a; return (_a = matches[0]) !== null && _a !== void 0 ? _a : 'null'; },
    getType: getTypeString,
}); };
export var exactMatchListValidator = function (matches) { return listValidator(exactMatchValidator(matches)); };
// export for backwards compatibility after moving to types-models
export { VALID_STATES };
export var stateValidator = exactMatchValidator(VALID_STATES);
export var stateValidatorOptional = exactMatchValidatorOptional(VALID_STATES);
export var journeysValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (journeys) {
            if (typeof journeys !== 'object') {
                throw new Error('Expecting an object');
            }
            var mIdValidator = mongoIdValidator.validate();
            var stateValidator = stringValidator.validate({ isOptional: true, maxLength: 75, errorMessage: "Journey state names may not exceed 75 characters" });
            for (var j in journeys) {
                mIdValidator(j);
                journeys[j] = stateValidator(journeys[j]);
            }
            return journeys;
        }, __assign(__assign({}, options), { isObject: true, listOf: false }));
    },
    getExample: function () {
        var _a;
        return (_a = {}, _a[EXAMPLE_OBJECT_ID] = "status", _a);
    },
    getType: function () { return ({ string: "string" }); },
};
export var escape_phone_number = function (p) {
    if (p === void 0) { p = ''; }
    return p.replace(/[^\d+]/g, '');
};
// SMS short codes are valid message endpoints but not E.164: no country code and no leading '+'.
// escape_phone_number preserves '+', so '+1894546' fails this and falls through to the strict
// path below — which is what keeps short codes stored in the bare form inbound matching expects.
var SHORT_CODE_REGEX = /^\d{5,6}$/;
export var phoneValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (phone) {
            if (typeof phone !== "string")
                throw new Error("Expecting phone to be string but got ".concat(phone));
            var escaped = escape_phone_number(phone);
            if (escaped === '311')
                return escaped;
            if (SHORT_CODE_REGEX.test(escaped))
                return escaped;
            if (escaped.length < 10)
                throw new Error("Phone number must be at least 10 digits");
            escaped = escaped.startsWith('+') ? escaped
                : escaped.length === 10 ? '+1' + escaped // assume US country code for now
                    : "+" + escaped; // assume country code provided, but missing leading +
            // phone numbers from Gambia, which is not supported by isMobilePhone
            if (escaped.length === 11 && escaped.startsWith('+220') && /[0-9]$/.test(escaped.substring(1))) {
                return escaped;
            }
            if (!isMobilePhone(escaped, 'any', { strictMode: true })) {
                throw "Invalid phone number: ".concat(phone);
            }
            return escaped;
        }, __assign(__assign({}, options), { maxLength: 25, listOf: false }));
    },
    getExample: function () { return "+15555555555"; },
    getType: getTypeString,
};
export var phoneValidatorOptional = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (phone) {
            if (typeof phone !== "string")
                throw new Error("Expecting phone to be string but got ".concat(phone));
            var escaped = escape_phone_number(phone);
            if (escaped === '311')
                return escaped;
            if (SHORT_CODE_REGEX.test(escaped))
                return escaped;
            if (escaped.length < 10)
                throw new Error("Phone number must be at least 10 digits");
            escaped = escaped.startsWith('+') ? escaped
                : escaped.length === 10 ? '+1' + escaped // assume US country code for now
                    : "+" + escaped; // assume country code provided, but missing leading +
            // phone numbers from Gambia, which is not supported by isMobilePhone
            if (escaped.length === 11 && escaped.startsWith('+220') && /[0-9]$/.test(escaped.substring(1))) {
                return escaped;
            }
            if (!isMobilePhone(escaped, 'any', { strictMode: true })) {
                throw "Invalid phone number: ".concat(phone);
            }
            return escaped;
        }, __assign(__assign({}, options), { maxLength: 25, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: function () { return "+15555555555"; },
    getType: getTypeString,
};
// phoneValidator throws on anything unparseable, which is right for API input and wrong for
// integration payloads — a junk phone number from a webhook must not fail the whole request.
// Returns the normalized +1XXXXXXXXXX form, or undefined when the value is missing or unusable.
// Callers that need a string can use `|| ''`; callers that should leave a field unset can test
// for undefined.
export var parse_phone_number = function (phone) {
    if (!phone)
        return undefined;
    try {
        return phoneValidator.validate()(phone);
    }
    catch (err) {
        return undefined;
    }
};
export var fileTypeValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (s) {
            if (typeof s !== 'string')
                throw new Error("fileType must be a string");
            if (!isMimeType(s))
                throw new Error("".concat(s, " is not a valid file type"));
            return s;
        }, __assign(__assign({}, options), { emptyStringOk: true, listOf: false }));
    },
    getExample: function () { return 'text/plain'; },
    getType: getTypeString,
};
export var urlValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (s) {
            if (typeof s !== 'string')
                throw new Error("URL must be a string");
            if (!isURL(s))
                throw new Error("".concat(s, " is not a valid URL"));
            return s;
        }, __assign(__assign({}, options), { listOf: false }));
    },
    getExample: function () { return '"https://www.tellescope.com"'; },
    getType: getTypeString,
};
export var HTTPS_LINK_ERROR_MESSAGE = 'Link must be an https:// URL';
// The address of an embedded frame or document link: trimmed and stored trimmed, then it must be an
// absolute https:// URL (is_https_embed_url). An empty value is allowed.
var validate_https_embed_link = function (s) {
    if (typeof s !== 'string')
        throw new Error(HTTPS_LINK_ERROR_MESSAGE);
    var trimmed = s.trim();
    if (!is_https_embed_url(trimmed))
        throw new Error(HTTPS_LINK_ERROR_MESSAGE);
    return trimmed;
};
export var httpsEmbedLinkValidatorEmptyOkay = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(validate_https_embed_link, __assign(__assign({}, options), { maxLength: 5000, listOf: false, emptyStringOk: true }));
    },
    getExample: function () { return 'https://www.tellescope.com'; },
    getType: getTypeString,
};
export var httpsEmbedLinkValidatorOptional = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(validate_https_embed_link, __assign(__assign({}, options), { maxLength: 5000, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: function () { return 'https://www.tellescope.com'; },
    getType: getTypeString,
};
// requires a SIP URI like sip:agent@pbx.example.com (or sips:), with a user@host portion
var validate_sip_url = function (s) {
    if (typeof s !== 'string')
        throw new Error("SIP URL must be a string");
    var match = /^sips?:(.+)$/i.exec(s.trim());
    if (!match)
        throw new Error("".concat(s, " is not a valid SIP URL (must start with sip: or sips:)"));
    var remainder = match[1];
    var atIndex = remainder.indexOf('@');
    if (atIndex <= 0 || atIndex >= remainder.length - 1) {
        throw new Error("".concat(s, " is not a valid SIP URL (must contain a user@host portion)"));
    }
    return s.trim();
};
export var sipUrlValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(validate_sip_url, __assign(__assign({}, options), { maxLength: 256, listOf: false }));
    },
    getExample: function () { return "sip:agent@pbx.example.com"; },
    getType: getTypeString,
};
export var sipUrlValidatorOptional = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(validate_sip_url, __assign(__assign({}, options), { maxLength: 256, listOf: false, isOptional: true, emptyStringOk: true }));
    },
    getExample: function () { return "sip:agent@pbx.example.com"; },
    getType: getTypeString,
};
export var safeBase64Validator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (sb64) {
            if (typeof sb64 !== 'string')
                throw new Error("Expecting string");
            // https://stackoverflow.com/questions/12930007/how-to-validate-base64-string-using-regex-in-javascript
            // regex with = + and / replaced as get_random_base64_URL_safe 
            if (!/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}..|[A-Za-z0-9_-]{3}.)?$/.test(sb64)) {
                throw "Invalid safe base64";
            }
            return sb64;
        }, __assign(__assign({}, options), { listOf: false }));
    },
    getExample: function () { return '129vjas0fkj1234jgfmnaef'; },
    getType: getTypeString,
};
export var subdomainValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (subdomain) {
            if (typeof subdomain !== 'string')
                throw new Error("Expecting string value");
            subdomain = subdomain.toLowerCase();
            if (subdomain.startsWith('-')) {
                subdomain = subdomain.substring(1);
            }
            while (subdomain.endsWith('-')) {
                subdomain = subdomain.substring(0, subdomain.length - 1);
            }
            subdomain = subdomain.replace(/[^a-zA-Z\d-]/g, '');
            return subdomain;
        }, __assign(__assign({}, options), { maxLength: 50, listOf: false }));
    },
    getExample: function () { return 'example'; },
    getType: getTypeString,
};
// export const fileResponseValidator: EscapeBuilder<FileResponse> = (options={}) => build_validator(
//   (file: any) => {
//     if (!file.secureName) throw new Error("Missing name")
//     return {
//       type: 'file',
//       name: stringValidator({ shouldTruncate: true, maxLength: 250 })(file.name).substring(0, 250),
//       secureName: safeBase64Validator()(file.secureName)
//     }
//   }, 
//   { ...options, isObject: true, listOf: false }
// )
export var fileResponseValidator = objectValidator({
    type: exactMatchValidator(['file']),
    name: stringValidator1000,
    secureName: stringValidator250,
});
export var signatureResponseValidator = objectValidator({
    type: exactMatchValidator(['signature']),
    fullName: stringValidator100,
    signed: booleanValidator,
});
export var labeledFieldsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    field: stringValidator100,
    value: stringValidator5000,
}));
export var linkedAccountAccessEntryValidator = objectValidator({
    userId: mongoIdStringRequired,
    email: emailValidator,
    fname: stringValidatorOptional,
    lname: stringValidatorOptional,
    orgName: stringValidatorOptional,
    status: exactMatchValidator(['pending', 'accepted']),
    createdAt: dateValidator,
    // Optional: admin pre-granted entries (invite_user's linkedAccountAccessFor) are created
    // already-accepted and have no pending window to expire.
    requestExpiresAt: dateValidatorOptional,
});
export var linkedAccountAccessValidator = listValidatorOptionalOrEmptyOk(linkedAccountAccessEntryValidator);
// Quantity for one products/prepare-stripe-checkout line. Deliberately only "is a number": the
// whole-number, at-least-1 and at-most-99 rules are all enforced in resolve_checkout_items /
// validate_checkout_items (api/integrations/payments/stripe_line_items.ts) instead.
//
// Not a style choice - a validator here CANNOT reject quantity: 0. build_validator returns 0 early
// for any isNumber field ("avoid falsey issues later") before the escape function runs, and every
// number validator sets isNumber. Dropping isNumber instead would make 0 fail the generic
// `!fieldValue` check with "missing value", which is wrong and unhelpful. Keeping all four quantity
// rules in one place also keeps their messages consistent with each other.
// The wide bounds are a sanity limit only - they are not the quantity rules. getExample is
// overridden because numberValidatorBuilder examples with its lower bound, which would document
// the quantity of a checkout line as -1000000.
export var stripeCheckoutQuantityValidator = __assign(__assign({}, numberValidatorBuilder({ lower: -1000000, upper: 1000000 })), { getExample: function () { return 1; } });
// The "exactly one of productId / stripePriceId / subscriptionPriceId" rule is NOT enforced here:
// it is enforced in resolve_checkout_items alongside the other cart guards, so every rejection on
// this endpoint carries a { code: 400, message } the caller can act on.
export var stripeCheckoutItemValidator = objectValidator({
    productId: mongoIdStringOptional,
    stripePriceId: stringValidator100Optional,
    subscriptionPriceId: stringValidator100Optional,
    quantity: stripeCheckoutQuantityValidator,
});
export var listOfStripeCheckoutItemsValidatorOptional = listValidator(stripeCheckoutItemValidator, { isOptional: true });
var DEFAULT_ENDUSER_FIELDS = [
    '_id', 'email', 'phone', 'fname', 'lname', 'journeys', 'tags', 'preference'
];
// todo: move preference to FIELD_TYPES with drop-down option in user-facing forms
// const FIELD_TYPES = ['string', 'number', 'email', 'phone', 'multiple_choice', 'file', 'signature']
// const VALIDATE_OPTIONS_FOR_FIELD_TYPES = {
//   'multiple_choice': {
//     choices: listOfStringsValidator({  maxLength: 100, errorMessage: "Multiple choice options must be under 100 characters, and you must have at least one option." }),
//     radio: booleanValidator({ errorMessage: "radio must be a boolean" }),
//     other: booleanValidator({ isOptional: true, errorMessage: "other must be a boolean" }),
//     REQUIRED: ['choices', 'radio'],
//   }
// }
var _FORM_FIELD_TYPES = {
    "Appointment Booking": '',
    email: '',
    file: '',
    files: '',
    multiple_choice: '',
    number: '',
    phone: '',
    signature: '',
    string: '',
    stringLong: '',
    ranking: '',
    rating: '',
    date: '',
    dateString: '',
    "Question Group": '',
    "Table Input": '',
    description: '',
    Address: '',
    Time: '',
    Stripe: '',
    Chargebee: '',
    Dropdown: '',
    "Database Select": '',
    Medications: '',
    "Related Contacts": "",
    'Insurance': '',
    'Bridge Eligibility': '',
    'Candid Eligibility': '',
    'Stedi Eligibility': '',
    Height: '',
    Redirect: '',
    'Hidden Value': '',
    Emotii: '',
    Allergies: "",
    Conditions: "",
    "Rich Text": "",
    Timezone: '',
    "Beluga Patient Preference": '',
    "Pharmacy Search": '',
};
export var FORM_FIELD_TYPES = Object.keys(_FORM_FIELD_TYPES);
export var formFieldTypeValidator = exactMatchValidator(FORM_FIELD_TYPES);
export var FORM_FIELD_VALIDATORS_BY_TYPE = {
    Timezone: stringValidator.validate({ isOptional: true, emptyStringOk: true }),
    'Chargebee': objectAnyFieldsAnyValuesValidator.validate(),
    'Allergies': objectAnyFieldsAnyValuesValidator.validate(),
    'Beluga Patient Preference': listValidator(objectAnyFieldsAnyValuesValidator).validate(),
    'Conditions': objectAnyFieldsAnyValuesValidator.validate(),
    "Emotii": stringValidator.validate({ maxLength: 5000 }),
    "Hidden Value": stringValidator.validate({ maxLength: 5000 }),
    'Appointment Booking': stringValidator.validate({ maxLength: 100, isOptional: true }),
    'Redirect': stringValidator.validate({ maxLength: 100 }),
    'Related Contacts': objectAnyFieldsAnyValuesValidator.validate(),
    'Insurance': objectAnyFieldsAnyValuesValidator.validate(),
    'Bridge Eligibility': objectAnyFieldsAnyValuesValidator.validate(),
    'Candid Eligibility': objectAnyFieldsAnyValuesValidator.validate(),
    'Stedi Eligibility': objectAnyFieldsAnyValuesValidator.validate(),
    'Pharmacy Search': objectAnyFieldsAnyValuesValidator.validate(),
    'Address': objectAnyFieldsAnyValuesValidator.validate(),
    'Database Select': objectAnyFieldsAnyValuesValidator.validate(),
    'Height': objectAnyFieldsAnyValuesValidator.validate(),
    'Time': stringValidator.validate({ maxLength: 100 }),
    'Stripe': stringValidator.validate({ maxLength: 100 }),
    'Medications': listValidator(objectAnyFieldsAnyValuesValidator).validate(),
    Dropdown: listOfStringsValidator.validate({ emptyListOk: true }),
    'description': function (g) { return ''; },
    'Table Input': function (g) { return Array.isArray(g) ? g : []; },
    'Question Group': function (g) { return Array.isArray(g) ? g : []; },
    // need to keep consistent with other validation
    'string': stringValidator.validate({ maxLength: 5000, emptyStringOk: true, errorMessage: "Response must not exceed 5000 characters" }),
    'stringLong': stringValidator.validate({ maxLength: 20000, emptyStringOk: true, errorMessage: "Response must not exceed 20000 characters" }),
    'Rich Text': stringValidator.validate({ maxLength: 25000, emptyStringOk: true, errorMessage: "Response must not exceed 25000 characters" }),
    'number': numberValidator.validate({ errorMessage: "Response must be a number" }),
    'email': emailValidator.validate(),
    'userEmail': emailValidator.validate(),
    'phone': phoneValidator.validate(),
    'phoneNumber': phoneValidator.validate(),
    "date": dateValidator.validate(),
    "dateString": stringValidator100.validate(),
    "ranking": listOfStringsValidator.validate(),
    "rating": numberValidator.validate(),
    // fileInfo: FileResponse
    'file': function (fileInfo, _, isOptional) {
        if (isOptional && (!fileInfo || object_is_empty(fileInfo))) {
            return { type: 'file', secureName: null };
        }
        return fileResponseValidator.validate()(fileInfo);
    },
    'files': function (fs) { return fs; },
    'signature': function (sigInfo, _, isOptional) {
        if (isOptional && (!sigInfo || object_is_empty(sigInfo))) {
            return { type: 'signature', signed: null };
        }
        return signatureResponseValidator.validate()(sigInfo);
    },
    // choiceInfo: { indexes: [], otherText?: string }  
    'multiple_choice': function (choiceInfo, fieldOptions, isOptional) {
        if (isOptional && !choiceInfo)
            return [];
        var indexes = choiceInfo.indexes, otherText = choiceInfo.otherText;
        if (!indexes || indexes.length === undefined) { // no indexes (or empty array) provided
            throw new Error('At least 1 choice is required');
        }
        var parsed = [];
        var choices = fieldOptions.choices || [];
        for (var _i = 0, indexes_1 = indexes; _i < indexes_1.length; _i++) {
            var i = indexes_1[_i];
            if (typeof i !== 'number')
                throw new Error("Choice ".concat(i, " is not a valid index"));
            if (i < 0 || i >= choices.length)
                throw new Error("Choice ".concat(i, " is not a valid index"));
            parsed.push(choices[i]);
        }
        if (otherText && fieldOptions.other === true)
            parsed.push(otherText);
        // todo: add length limit to otherText?
        if (parsed.length === 0)
            throw new Error("No options provided");
        if (parsed.length > 1 && fieldOptions.radio === true)
            throw new Error("Only 1 choice is allowed");
        return parsed;
    },
};
export var fieldsValidator = {
    validate: function (options) {
        if (options === void 0) { options = {}; }
        return build_validator(function (fields) {
            if (!is_object(fields))
                throw new Error("Expecting an object");
            for (var k in fields) {
                if (DEFAULT_ENDUSER_FIELDS.includes(k))
                    throw new Error("key ".concat(k, " conflicts with a built-in field."));
                if (k.startsWith('_'))
                    throw new Error("Fields that start with '_' are not allowed");
                if (is_whitespace(k)) {
                    delete fields[k];
                    continue;
                }
                if (k.length > 256)
                    throw new Error("key ".concat(k, " is greater than 256 characters"));
                var val = fields[k];
                if (typeof val === 'string') {
                    if (val.length > 2000)
                        fields[k] = val.substring(0, 2000);
                    continue;
                }
                else if (typeof val === 'number' || val === null || typeof val === 'boolean') {
                    continue; // nothing to restrict on number type yet
                }
                else if (typeof val === 'object') {
                    if (JSON.stringify(val).length > 25000)
                        throw new Error("object value for key ".concat(k, " exceeds the maximum length of 25000 characters in string representation"));
                    // previous restricted structure for fields object
                    // try {
                    //   if (val.type && typeof val.type === 'string') { // form responses can be stored as custom fields (form responses is simple array)
                    //     FORM_FIELD_VALIDATORS_BY_TYPE[val.type as keyof typeof FORM_FIELD_VALIDATORS_BY_TYPE](val, undefined as never, undefined as never)
                    //     continue
                    //   }
                    //   if (val.length && typeof val.length === 'number') { // array of strings is ok too, (inclusive of multiple-choice responses)
                    //     if (val.find((s: any) => typeof s !== 'string') !== undefined) {
                    //       throw new Error('List must contain only strings')
                    //     }
                    //     continue 
                    //   }
                    //   if (val.value === undefined) throw new Error(`value field is undefined for key ${k}`)
                    //   if (JSON.stringify(val).length > 1024) throw new Error(`object value for key ${k} exceeds the maximum length of 1024 characters in string representation`)
                    //   const escaped = { value: val.value } as Indexable // create new object to omit unrecognized fields
                    //   escaped.title = val.title // optional
                    //   escaped.description = val.description // optional
                    //   fields[k] = escaped
                    // } catch(err) {
                    //   throw new Error(`object value is invalid JSON for key ${k}`)
                    // }
                }
                else {
                    throw new Error("Expecting value to be a string or object but got ".concat(typeof val, " for key ").concat(k));
                }
            }
            return fields;
        }, __assign(__assign({}, options), { maxLength: 100000, isObject: true, listOf: false }));
    },
    getExample: function () { return "{}"; },
    getType: function () { return "{}"; },
};
export var preferenceValidator = exactMatchValidator(['email', 'sms', 'call', 'chat']);
export var updateOptionsValidator = objectValidator({
    replaceObjectFields: booleanValidatorOptional,
    dontSendWebhook: booleanValidatorOptional,
}, { isOptional: true });
export var journeyStatePriorityValidator = exactMatchValidator(["Disengaged", "N/A", "Engaged"]);
export var journeyStateValidator = objectValidator({
    name: stringValidator100,
    priority: journeyStatePriorityValidator,
    description: stringValidatorOptional,
    requiresFollowup: booleanValidatorOptional, // deprecated
});
// deprecated
// export const journeyStateUpdateValidator = objectValidator<JourneyState>({
//   name: stringValidator100({ isOptional: true }),
//   priority: journeyStatePriorityValidator({ isOptional: true }),
//   description: stringValidator({ isOptional: true }),
//   requiresFollowup: booleanValidator({ isOptional: true }),
// })
export var journeyStatesValidator = listValidator(journeyStateValidator);
export var emailEncodingValidator = exactMatchValidator(['', 'base64']);
export var validateIndexable = function (keyValidator, valueValidator) { return function (o) { return build_validator(function (v) {
    if (!is_object(v))
        throw new Error("Expecting an object");
    var validated = {};
    for (var k in v) {
        validated[keyValidator(k)] = valueValidator(v[k]);
    }
    return validated;
}, __assign(__assign({}, o), { isObject: true, listOf: false })); }; };
export var indexableValidator = function (keyValidator, valueValidator) { return ({
    validate: validateIndexable(keyValidator.validate(), valueValidator.validate()),
    getExample: function () { return "{ ".concat(keyValidator.getExample(), ": ").concat(valueValidator.getExample(), " }"); },
    getType: function () { return "{ ".concat(keyValidator.getType(), ": ").concat(valueValidator.getType(), " }"); },
}); };
export var indexableNumberValidator = function (keyValidator, valueValidator) { return ({
    validate: validateIndexable(keyValidator.validate(), valueValidator.validate()),
    getExample: function () { return "{ ".concat(keyValidator.getExample(), ": ").concat(valueValidator.getExample(), " }"); },
    getType: function () { return "{ ".concat(keyValidator.getType(), ": ").concat(valueValidator.getType(), " }"); },
}); };
export var rejectionWithMessage = function (o) { return build_validator(function (v) { throw new Error((o === null || o === void 0 ? void 0 : o.errorMessage) || 'This field is not valid'); }, __assign(__assign({}, o), { isOptional: true, listOf: false })); };
export var numberToDateValidator = indexableNumberValidator(numberValidator, dateValidator);
export var idStringToDateValidator = indexableValidator(mongoIdStringRequired, dateOptionalOrEmptyStringValidator);
// Reusable translations validator for any model's `translations` field. Shape-agnostic:
// { [fieldName]: { [languageCode]: translatedText } }. Field names and language codes are arbitrary
// strings, so the same validator works across models regardless of which fields are translated.
export var fieldTranslationsValidator = indexableValidator(stringValidator100, stringValidator25000);
export var translationsValidator = indexableValidator(stringValidator100, fieldTranslationsValidator);
// todo: move preference to FIELD_TYPES with drop-down option in user-facing forms
var FIELD_TYPES = ['string', 'number', 'email', 'phone', 'multiple_choice', 'file', 'signature'];
var VALIDATE_OPTIONS_FOR_FIELD_TYPES = {
    'multiple_choice': {
        choices: listOfStringsValidator,
        radio: booleanValidator,
        other: booleanValidatorOptional,
        REQUIRED: ['choices', 'radio'],
    }
};
export var RESERVED_INTAKE_FIELDS = ['_id', 'id', 'externalId', 'phoneConsent', 'emailConsent', 'tags', 'journeys', 'updatedAt', 'preference', 'assignedTo', 'lastCommunication'];
export var INTERNAL_NAME_TO_DISPLAY_FIELD = {
    "string": 'Text',
    "stringLong": 'Text Long',
    'file': "File",
    'dateString': "Date",
    'date': "Date & Time",
    'rating': "Rating",
    'ranking': "Ranking",
    "number": 'Number',
    "email": "Email",
    "phone": "Phone Number",
    multiple_choice: "Multiple Choice",
    "signature": "Signature",
};
var isFormField = function (f, fieldOptions) {
    if (fieldOptions === void 0) { fieldOptions = { forUpdate: false }; }
    if (!is_object(f))
        throw new Error("Expecting an object");
    var field = f;
    var forUpdate = fieldOptions.forUpdate;
    if (forUpdate) {
        var isOptional = field.isOptional, type = field.type, title = field.title, description = field.description, intakeField = field.intakeField, options = field.options;
        if (object_is_empty(filter_object({
            isOptional: isOptional,
            type: type,
            title: title,
            description: description,
            intakeField: intakeField,
            options: options
        }, is_defined))) {
            throw "No update provided";
        }
    }
    if (forUpdate === false || field.isOptional !== undefined)
        field.isOptional = !!field.isOptional; // coerce to bool, defaulting to false (required)
    if (!forUpdate && !field.type)
        throw "field.type is required"; // fieldName otherwise given as 'field' in validation for every subfield
    if (field.type)
        exactMatchValidator(FIELD_TYPES).validate(field.type);
    if (!forUpdate && !field.title)
        throw "field.title is required"; // fieldName otherwise given as 'field' in validation for every subfield
    if (field.title) {
        field.title = stringValidator.validate({
            maxLength: 100,
            errorMessage: "field title is required and must not exceed 100 characters"
        })(field.title);
    }
    if (!forUpdate || field.description !== undefined) { // don't overwrite description on update with ''
        field.description = stringValidator.validate({
            isOptional: true,
            maxLength: 500,
            errorMessage: "field description must be under 500 characters"
        })(field.description) || '';
    }
    field.options = field.options || {}; // ensure at least an empty object is provided
    if (VALIDATE_OPTIONS_FOR_FIELD_TYPES[field.type] !== undefined) {
        if (typeof field.options !== 'object')
            throw new Error("Expected options to be an object but got ".concat(typeof field.options));
        var validators = VALIDATE_OPTIONS_FOR_FIELD_TYPES[field.type];
        var requiredOptions = validators.REQUIRED;
        if (requiredOptions.length > Object.keys(field.options).length) {
            for (var _i = 0, requiredOptions_1 = requiredOptions; _i < requiredOptions_1.length; _i++) {
                var k = requiredOptions_1[_i];
                if (field.options[k] === undefined) {
                    throw new Error("Missing required field ".concat(k));
                }
            }
        }
        for (var k in field.options) {
            if (validators[k] === undefined) {
                throw new Error("Got unexpected option ".concat(k, " for field of type ").concat(INTERNAL_NAME_TO_DISPLAY_FIELD[field.type] || 'Text'));
            }
            field.options[k] = validators[k].validate(field.options[k]);
        }
    }
    if (field.intakeField !== undefined) { // allow null to unset intake
        if (RESERVED_INTAKE_FIELDS.includes(field.intakeField)) {
            throw new Error("".concat(field.intakeField, " is reserved for internal use only and cannot be used as an intake field"));
        }
        var intakeTypes = ENDUSER_FIELD_TYPES[field.intakeField];
        if (intakeTypes && !intakeTypes.includes(field.type)) {
            throw new Error("Intake field ".concat(field.intakeField, " requires a form field type of ").concat(intakeTypes.join(', ') || 'Text'));
        }
    }
    return field;
};
export var addressValidator = objectValidator({
    city: stringValidator,
    state: stateValidator,
    lineOne: stringValidator,
    lineTwo: stringValidatorOptional,
    zipCode: stringValidator100,
    zipPlusFour: stringValidator1000Optional,
    title: stringValidator1000Optional,
});
export var addressOptionalValidator = objectValidator({
    city: stringValidatorOptional,
    state: stateValidatorOptional,
    lineOne: stringValidatorOptional,
    lineTwo: stringValidatorOptional,
    zipCode: stringValidator1000Optional,
    zipPlusFour: stringValidator1000Optional,
    title: stringValidator1000Optional,
}, { isOptional: true, emptyOk: true });
var _TELLESCOPE_GENDER = {
    Female: '',
    Male: '',
    Other: '',
    Unknown: '',
};
export var TELLESCOPE_GENDER = Object.keys(_TELLESCOPE_GENDER);
export var tellescopeGenderValidator = exactMatchValidator(TELLESCOPE_GENDER);
export var tellescopeGenderOptionalValidator = exactMatchValidatorOptional(__spreadArray(__spreadArray([], TELLESCOPE_GENDER, true), [''], false));
export var insuranceOptionalValidator = objectValidator({
    memberId: stringValidatorOptional,
    payerId: stringValidatorOptional,
    payerName: stringValidatorOptional,
    cardFront: stringValidatorOptional,
    cardBack: stringValidatorOptional,
    relationship: exactMatchValidatorOptional(INSURANCE_RELATIONSHIPS),
    coverageId: stringValidatorOptional,
    requestId: stringValidatorOptional,
    eligibility: stringValidator100000OptionalEmptyOkay,
    // eligible: booleanValidatorOptional,
    eligibilityRanAt: dateValidatorOptional,
    status: stringValidatorOptional,
    relationshipDetails: objectValidator({
        // address: addressOptionalValidator, // optional for Candid
        fname: stringValidatorOptional,
        lname: stringValidatorOptional,
        gender: tellescopeGenderOptionalValidator,
        dateOfBirth: stringValidatorOptional, // required for Canvas, optional for Candid
    }, { isOptional: true, emptyOk: true }),
    payerType: stringValidatorOptional,
    groupNumber: stringValidatorOptional,
    planName: stringValidatorOptional,
    startDate: stringValidatorOptional,
    authorizationStartDate: stringValidatorOptional,
    authorizationEndDate: stringValidatorOptional,
    track: stringValidatorOptional,
    visitsAuthorized: nonNegNumberValidatorOptional,
    visitsUsed: nonNegNumberValidatorOptional,
    procedureCodes: listOfStringsValidatorOptionalOrEmptyOk,
    diagnosisCodes: listOfStringsValidatorOptionalOrEmptyOk,
    healthieAuthorizationId: stringValidatorOptional,
    healthiePolicyId: stringValidatorOptional,
}, { isOptional: true, emptyOk: true });
export var pharmacyValidator = objectValidator({
    npi: stringValidatorOptional,
    ncpdpId: stringValidator,
    businessName: stringValidator,
    primaryTelephone: stringValidator,
    addressLine1: stringValidatorOptional,
    city: stringValidatorOptional,
    stateProvince: stringValidatorOptional,
    postalCode: stringValidatorOptional,
}, { isOptional: true, emptyOk: true });
// validate optional vs not at endpoint-level
export var formResponseAnswerValidator = orValidator({
    Height: objectValidator({
        type: exactMatchValidator(['Height']),
        value: objectValidator({
            feet: numberValidatorOptional,
            inches: numberValidatorOptional,
        }, { emptyOk: true, isOptional: true }),
    }),
    "Appointment Booking": objectValidator({
        type: exactMatchValidator(['Appointment Booking']),
        value: stringValidatorOptional,
    }),
    "Redirect": objectValidator({
        type: exactMatchValidator(['Redirect']),
        value: stringValidator,
    }),
    "Related Contacts": objectValidator({
        type: exactMatchValidator(['Related Contacts']),
        value: listValidatorOptionalOrEmptyOk(objectAnyFieldsAnyValuesValidator),
    }),
    "Insurance": objectValidator({
        type: exactMatchValidator(['Insurance']),
        value: insuranceOptionalValidator,
    }),
    "Bridge Eligibility": objectValidator({
        type: exactMatchValidator(['Bridge Eligibility']),
        value: objectValidator({
            payerId: stringValidatorOptional,
            status: stringValidatorOptional,
            userIds: listValidatorOptionalOrEmptyOk(mongoIdStringOptional), // Aggregated user IDs who cover the patient
        }, { isOptional: true, emptyOk: true }),
    }),
    "Candid Eligibility": objectValidator({
        type: exactMatchValidator(['Candid Eligibility']),
        value: objectValidator({
            payerId: stringValidatorOptional,
            status: stringValidatorOptional,
            eligibilityStatus: stringValidatorOptional,
            benefits: optionalEmptyObjectValidator,
            planMetadata: optionalEmptyObjectValidator, // Plan metadata from eligibility check
        }, { isOptional: true, emptyOk: true }),
    }),
    "Stedi Eligibility": objectValidator({
        type: exactMatchValidator(['Stedi Eligibility']),
        value: objectValidator({
            payerId: stringValidatorOptional,
            status: stringValidatorOptional,
            eligibilityStatus: stringValidatorOptional,
            benefits: optionalEmptyObjectValidator,
            planMetadata: optionalEmptyObjectValidator, // Plan metadata from eligibility check
        }, { isOptional: true, emptyOk: true }),
    }),
    "Question Group": objectValidator({
        type: exactMatchValidator(['Question Group']),
        value: listValidatorEmptyOk(objectValidator({
            id: mongoIdStringRequired,
        }))
    }),
    "Address": objectValidator({
        type: exactMatchValidator(['Address']),
        value: objectValidator({
            addressLineOne: stringValidator1000Optional,
            addressLineTwo: stringValidator1000Optional,
            city: stringValidator1000Optional,
            state: stateValidatorOptional,
            zipCode: stringValidator1000Optional,
            zipPlusFour: stringValidator1000Optional,
        }, { emptyOk: true, isOptional: true })
    }),
    "Table Input": objectValidator({
        type: exactMatchValidator(['Table Input']),
        value: listValidatorOptionalOrEmptyOk(// optional to support optional Table Input questions
        listValidator(objectValidator({
            label: stringValidator,
            entry: stringValidatorOptionalEmptyOkay,
        })))
    }),
    description: objectValidator({
        type: exactMatchValidator(['description']),
        value: stringValidator25000OptionalEmptyOkay,
    }),
    email: objectValidator({
        type: exactMatchValidator(['email']),
        value: emailValidatorOptional,
    }),
    number: objectValidator({
        type: exactMatchValidator(['number']),
        value: numberValidatorOptional,
    }),
    rating: objectValidator({
        type: exactMatchValidator(['rating']),
        value: numberValidatorOptional,
    }),
    phone: objectValidator({
        type: exactMatchValidator(['phone']),
        value: phoneValidatorOptional,
    }),
    string: objectValidator({
        type: exactMatchValidator(['string']),
        value: stringValidator5000Optional,
    }, {
        inputModifier: (function (o) {
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'number') {
                return __assign(__assign({}, o), { value: o.value.toString() });
            }
            if (Array.isArray(o === null || o === void 0 ? void 0 : o.value) && o.value.length === 1 && typeof (o === null || o === void 0 ? void 0 : o.value[0]) === 'string') {
                return __assign(__assign({}, o), { value: o.value[0] });
            }
            return o;
        })
    }),
    Time: objectValidator({
        type: exactMatchValidator(['Time']),
        value: stringValidator1000Optional,
    }),
    "Hidden Value": objectValidator({
        type: exactMatchValidator(['Hidden Value']),
        value: stringValidator1000Optional,
    }),
    "Emotii": objectValidator({
        type: exactMatchValidator(['Emotii']),
        value: stringValidator1000Optional,
    }),
    Stripe: objectValidator({
        type: exactMatchValidator(['Stripe']),
        value: stringValidator1000Optional,
    }),
    Timezone: objectValidator({
        type: exactMatchValidator(['Timezone']),
        value: stringValidator1000Optional,
    }),
    // need to keep consistent with other validation
    stringLong: objectValidator({
        type: exactMatchValidator(['stringLong']),
        value: stringValidator20000ptional,
    }),
    // Rich Text answers are HTML written by the form filler and rendered as HTML by staff-facing views,
    // exports and PDFs, so they're sanitized here, on write: every client write path (create/update,
    // submit_form_response, save_field_response) goes through this validator, which makes it the one
    // place all of them share. Server-side writers that bypass validation (Formsort, Healthie sync,
    // AI form filling) don't construct 'Rich Text' answers today — any that starts to must pass the
    // value through sanitize_user_html itself.
    "Rich Text": objectValidator({
        type: exactMatchValidator(['Rich Text']),
        value: stringValidator30000RichTextHTML,
    }),
    date: objectValidator({
        type: exactMatchValidator(['date']),
        value: dateValidatorOptional,
    }),
    dateString: objectValidator({
        type: exactMatchValidator(['dateString']),
        value: stringValidator1000Optional,
    }),
    file: objectValidator({
        type: exactMatchValidator(['file']),
        value: objectValidator({
            name: stringValidator5000,
            secureName: stringValidator250,
            type: stringValidator1000Optional,
        }, { emptyOk: false, isOptional: true }),
    }),
    files: objectValidator({
        type: exactMatchValidator(['files']),
        value: listValidatorOptionalOrEmptyOk(objectValidator({
            name: stringValidator5000,
            secureName: stringValidator250,
            type: stringValidator1000Optional,
        }, { emptyOk: false, isOptional: true })),
    }),
    multiple_choice: objectValidator({
        type: exactMatchValidator(['multiple_choice']),
        value: listOfStringsValidatorOptionalOrEmptyOk,
    }, {
        inputModifier: (function (o) {
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'string') {
                return __assign(__assign({}, o), { value: [o.value] });
            }
            return o;
        })
    }),
    Dropdown: objectValidator({
        type: exactMatchValidator(['Dropdown']),
        value: listOfStringsValidatorOptionalOrEmptyOk,
    }, {
        inputModifier: (function (o) {
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'string') {
                return __assign(__assign({}, o), { value: [o.value] });
            }
            return o;
        })
    }),
    ranking: objectValidator({
        type: exactMatchValidator(['ranking']),
        value: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    signature: objectValidator({
        type: exactMatchValidator(['signature']),
        value: objectValidator({
            fullName: stringValidator1000Optional,
            signed: booleanValidatorOptional,
            pdfAttachment: stringValidatorOptional,
            url: stringValidator1000Optional,
            signedPdfSecureName: stringReadonlyValidator, // created/set in backend only
        }, { emptyOk: false, isOptional: true }),
    }),
    "Database Select": objectValidator({
        type: exactMatchValidator(['Database Select']),
        value: listValidatorOptionalOrEmptyOk(objectValidator({
            recordId: stringValidatorOptional,
            databaseId: mongoIdStringOptional,
            text: stringValidator25000,
        }, { emptyOk: false, isOptional: true })),
    }, {
        inputModifier: (function (o) {
            var _a;
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'string') {
                return __assign(__assign({}, o), { value: [{ text: o.value }] });
            }
            if (Array.isArray(o === null || o === void 0 ? void 0 : o.value) && typeof ((_a = o === null || o === void 0 ? void 0 : o.value) === null || _a === void 0 ? void 0 : _a[0]) === 'string') {
                return __assign(__assign({}, o), { value: o.value.map(function (text) { return ({ text: text }); }) });
            }
            return o;
        })
    }),
    "Medications": objectValidator({
        type: exactMatchValidator(['Medications']),
        value: listValidatorOptionalOrEmptyOk(objectValidator({
            displayTerm: stringValidatorOptionalEmptyOkay,
            drugName: stringValidatorOptionalEmptyOkay,
            drugSynonym: stringValidatorOptionalEmptyOkay,
            otherDrug: stringValidatorOptionalEmptyOkay,
            NDCs: listOfStringsValidatorOptionalOrEmptyOk,
            rxNormCode: stringValidatorOptionalEmptyOkay,
            fdbCode: stringValidatorOptionalEmptyOkay,
            reasonForTaking: stringValidatorOptionalEmptyOkay,
            dosage: objectValidator({
                description: stringValidatorOptionalEmptyOkay,
                value: stringValidatorOptionalEmptyOkay,
                unit: stringValidatorOptionalEmptyOkay,
                quantity: stringValidatorOptionalEmptyOkay,
                frequency: stringValidatorOptionalEmptyOkay,
                frequencyDescriptor: stringValidatorOptionalEmptyOkay,
            }, { emptyOk: true, isOptional: true }),
        }, { emptyOk: false, isOptional: true })),
    }),
    "Allergies": objectValidator({
        type: exactMatchValidator(['Allergies']),
        value: listValidatorOptionalOrEmptyOk(objectValidator({
            code: stringValidator100,
            display: stringValidator,
            system: stringValidatorOptional,
            note: stringValidatorOptional,
            severity: stringValidatorOptional,
        })),
    }),
    "Conditions": objectValidator({
        type: exactMatchValidator(['Conditions']),
        value: listValidatorOptionalOrEmptyOk(objectValidator({
            code: stringValidator100,
            display: stringValidator,
            system: stringValidator1000,
        })),
    }),
    Chargebee: objectValidator({
        type: exactMatchValidator(['Chargebee']),
        value: objectValidator({
            url: stringValidatorOptional
        }, { emptyOk: true, isOptional: true })
    }),
    "Beluga Patient Preference": objectValidator({
        type: exactMatchValidator(['Beluga Patient Preference']),
        value: listValidatorOptionalOrEmptyOk(objectAnyFieldsAnyValuesValidator)
    }),
    "Pharmacy Search": objectValidator({
        type: exactMatchValidator(['Pharmacy Search']),
        value: pharmacyValidator
    })
});
export var mmddyyyyRegex = /^\d{2}-\d{2}-\d{4}$/;
export var photonDisabledForEnduser = function (enduser) { return !(enduser.fname && enduser.lname && enduser.gender && enduser.phone
    && enduser.dateOfBirth && mmddyyyyRegex.test(enduser.dateOfBirth)); };
export var fullscriptDisabledForEnduser = function (enduser) { return !(enduser.fname && enduser.lname && enduser.email); };
export var canvasCodingValidator = objectValidator({
    code: stringValidator,
    display: stringValidator,
    system: stringValidator,
}, {});
export var canvasCodingValidatorOptional = objectValidator({
    code: stringValidatorOptional,
    display: stringValidatorOptional,
    system: stringValidatorOptional,
}, {});
export var formResponseValidator = objectValidator({
    fieldId: stringValidatorOptionalEmptyOkay,
    fieldTitle: stringValidator5000EmptyOkay,
    fieldDescription: stringValidator5000Optional,
    fieldHtmlDescription: stringValidator25000OptionalEmptyOkay,
    answer: formResponseAnswerValidator,
    answerIsHTML: booleanValidatorOptional,
    externalId: stringValidatorOptional,
    sharedWithEnduser: booleanValidatorOptional,
    isCalledOut: booleanValidatorOptional,
    isHighlightedOnTimeline: booleanValidatorOptional,
    computedValueKey: stringValidatorOptional,
    disabled: booleanValidatorOptional,
    intakeField: stringValidatorOptionalEmptyOkay,
    // OpenLoop Partners API, answer-level mapping - see FormResponseValue
    // Optional, not canvasCodingValidator: an ingested coding may arrive with only a code, and the
    // ingestion endpoint stores '' for the rest - which the all-required variant rejects, hard-failing any
    // later validated write that carries the stored answers back.
    openLoopCodings: listValidatorOptionalOrEmptyOk(canvasCodingValidatorOptional),
    openLoopValueType: exactMatchValidatorOptional(['integer', 'decimal']),
});
export var formResponsesValidator = listValidator(formResponseValidator);
export var intakePhoneValidator = exactMatchValidator(['optional', 'required', 'hidden']);
export var intakeDateOfBirthValidator = exactMatchValidator(['optional', 'required', 'hidden']);
export var formFieldValidator = function (options, fieldOptions) {
    if (options === void 0) { options = {}; }
    if (fieldOptions === void 0) { fieldOptions = { forUpdate: false }; }
    return build_validator(function (v) { return isFormField(v, fieldOptions); }, __assign(__assign({}, options), { isObject: true, listOf: false }));
};
export var listOfFormFieldsValidator = function (options, fieldOptions) {
    if (options === void 0) { options = {}; }
    if (fieldOptions === void 0) { fieldOptions = { forUpdate: false }; }
    return build_validator(function (v) { return isFormField(v, fieldOptions); }, __assign(__assign({}, options), { isObject: true, listOf: true, emptyListOk: true }));
};
// // to ensure all topics in type have coverage at compile-time
// const _CHAT_ROOM_TOPICS: { [K in ChatRoomTopic]: any } = {
//   task: '',
//   enduser: '',
// }
// export const CHAT_ROOM_TOPICS = Object.keys(_CHAT_ROOM_TOPICS) as ChatRoomTopic[]
// export const chatRoomTopicValidator = exactMatchValidator<ChatRoomTopic>(CHAT_ROOM_TOPICS)
// to ensure all topics in type have coverage at compile-time
var _CHAT_ROOM_TYPES = {
    internal: '',
    external: '',
    'Group Chat': '',
};
export var CHAT_ROOM_TYPES = Object.keys(_CHAT_ROOM_TYPES);
export var chatRoomTypeValidator = exactMatchValidator(CHAT_ROOM_TYPES);
var _ACCOUNT_TYPES = {
    Business: '',
};
export var ACCOUNT_TYPES = Object.keys(_ACCOUNT_TYPES);
export var accountTypeValidator = exactMatchValidator(ACCOUNT_TYPES);
var _MESSAGE_TEMPLATE_TYPES = {
    enduser: '',
    team: '',
    Reply: '',
};
export var MESSAGE_TEMPLATE_TYPES = Object.keys(_MESSAGE_TEMPLATE_TYPES);
export var messageTemplateTypeValidator = exactMatchValidator(MESSAGE_TEMPLATE_TYPES);
var _MEETING_STATUSES = {
    ended: '',
    live: '',
    scheduled: '',
};
export var MEETING_STATUSES = Object.keys(_MEETING_STATUSES);
export var meetingStatusValidator = exactMatchValidator(MEETING_STATUSES);
var _CUD = {
    create: '',
    update: '',
    delete: '',
};
export var CUD = Object.keys(_CUD);
export var CUDStringValidator = exactMatchValidator(CUD);
export var CUDValidator = objectValidator({
    create: booleanValidatorOptional,
    update: booleanValidatorOptional,
    delete: booleanValidatorOptional,
}, { isOptional: true });
var _UNIT_OF_TIME = {
    Days: '',
    Hours: '',
    Minutes: '',
    Seconds: '',
};
export var UNITS_OF_TIME = Object.keys(_UNIT_OF_TIME);
export var UnitOfTimeValidator = exactMatchValidator(UNITS_OF_TIME);
var WebhookSubscriptionValidatorObject = {};
for (var model in WEBHOOK_MODELS) {
    WebhookSubscriptionValidatorObject[model] = CUDValidator;
}
export var WebhookSubscriptionValidator = objectValidator(WebhookSubscriptionValidatorObject, { throwOnUnrecognizedField: true });
export var sessionTypeValidator = exactMatchValidator(['user', 'enduser']);
export var sessionTypeOrAnyoneValidatorOptional = exactMatchValidatorOptional(['user', 'enduser', 'Anyone']);
export var listOfDisplayNameInfo = listValidator(objectValidator({
    fname: nameValidator,
    lname: nameValidator,
    id: listOfMongoIdStringValidator,
}));
export var attendeeInfoValidator = objectValidator({
    AttendeeId: stringValidator,
    ExternalUserId: mongoIdStringRequired,
    JoinToken: stringValidator,
});
export var attendeeValidator = objectValidator({
    type: sessionTypeValidator,
    id: mongoIdStringRequired,
    info: attendeeInfoValidator,
});
export var listOfAttendeesValidator = listValidator(attendeeValidator);
export var videoCallParticipantEventValidator = objectValidator({
    id: stringValidator250,
    type: exactMatchValidator(['connected', 'disconnected']),
    timestamp: dateValidator,
    meetingId: mongoIdStringRequired,
    participantSid: stringValidatorOptional,
    durationSeconds: nonNegNumberValidatorOptional,
});
export var listOfVideoCallParticipantEventsValidator = listValidator(videoCallParticipantEventValidator);
export var meetingInfoValidator = objectValidator({
    Meeting: objectAnyFieldsAnyValuesValidator,
});
export var userIdentityValidator = objectValidator({
    type: sessionTypeValidator,
    id: mongoIdStringRequired,
});
export var listOfUserIndentitiesValidator = listValidatorEmptyOk(userIdentityValidator);
export var calendarEventAttendeeValidator = objectValidator({
    type: sessionTypeValidator,
    id: mongoIdStringRequired,
    joinLinkToken: stringValidatorOptionalEmptyOkay,
});
export var calendarEventAttendeesValidator = listValidator(calendarEventAttendeeValidator);
export var chatAttachmentValidator = objectValidator({
    type: stringValidator100,
    name: stringValidatorOptional,
    secureName: stringValidator250,
});
export var listOfChatAttachmentsValidator = listValidatorEmptyOk(chatAttachmentValidator);
export var genericAttachmentValidator = objectValidator({
    displayName: stringValidator1000,
    fileId: mongoIdStringRequired,
    type: stringValidatorOptional,
    secureName: stringValidator250,
});
export var listOfGenericAttachmentsValidator = listValidatorEmptyOk(genericAttachmentValidator);
export var meetingsListValidator = listValidator(objectValidator({
    id: mongoIdStringRequired,
    updatedAt: stringValidator,
    status: meetingStatusValidator,
}));
export var userDisplayInfoValidator = objectValidator({
    id: mongoIdStringRequired,
    createdAt: dateValidator,
    avatar: stringValidator,
    fname: nameValidator,
    lname: nameValidator,
    lastActive: dateValidator,
    lastLogout: dateValidator,
    email: emailValidator,
});
export var meetingDisplayInfoValidator = indexableValidator(mongoIdStringRequired, userDisplayInfoValidator);
export var chatRoomUserInfoValidator = objectAnyFieldsValidator(objectValidator({
    unreadCount: nonNegNumberValidator,
    markedUnread: booleanValidatorOptional,
}));
var _LIST_QUERY_QUALIFIERS = {
    "One Of": '',
    "All Of": "",
};
export var LIST_QUERY_QUALIFIERS = Object.keys(_LIST_QUERY_QUALIFIERS);
export var listQueryQualifiersValidator = exactMatchValidator(LIST_QUERY_QUALIFIERS);
export var listOfStringsWithQualifierValidator = objectValidator({
    qualifier: listQueryQualifiersValidator,
    values: listOfStringsValidator,
});
export var listOfStringsWithQualifierValidatorOptional = objectValidator({
    qualifier: listQueryQualifiersValidator,
    values: listOfStringsValidator,
}, { isOptional: true });
export var listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay = objectValidator({
    qualifier: listQueryQualifiersValidator,
    values: listOfStringsValidatorEmptyOk,
}, { isOptional: true });
var _AUTOMATION_ENDUSER_STATUS = {
    active: '',
    finished: '',
    cancelled: '',
    error: '',
};
export var AUTOMATION_ENDUSER_STATUS = Object.keys(_AUTOMATION_ENDUSER_STATUS);
export var automatedActionStatusValidator = exactMatchValidator(AUTOMATION_ENDUSER_STATUS);
var _AUTOMATION_EVENTS = {
    formResponse: '',
    formResponses: '',
    afterAction: '',
    onJourneyStart: '',
    formUnsubmitted: '',
    formsUnsubmitted: '',
    ticketCompleted: '',
    waitForTrigger: '',
    onCallOutcome: '',
    onAIDecision: '',
    onAIConversationOutcome: '',
    onError: '',
};
export var AUTOMATION_EVENTS = Object.keys(_AUTOMATION_EVENTS);
export var automationEventTypeValidator = exactMatchValidator(AUTOMATION_EVENTS);
var _AUTOMATION_ACTIONS = {
    createTicket: '',
    createCarePlan: '',
    completeCarePlan: '',
    sendEmail: '',
    sendSMS: '',
    sendChat: '',
    pushFormsToPortal: '',
    sendForm: '',
    sendWebhook: '',
    setEnduserStatus: '',
    setEnduserFields: '',
    shareContent: '',
    notifyTeam: '',
    addEnduserTags: '',
    removeEnduserTags: '',
    addListItem: '',
    removeListItem: '',
    updateListItem: '',
    addToJourney: '',
    removeFromJourney: '',
    removeFromAllJourneys: '',
    iterableSendEmail: '',
    iterableCustomEvent: '',
    zendeskCreateTicket: '',
    zusSync: '',
    zusPull: '',
    zusSubscribe: '',
    pagerDutyCreateIncident: '',
    smartMeterPlaceOrder: '',
    belugaAutoRx: '',
    belugaUpdateVisit: '',
    belugaTriggerRefill: '',
    mdiTriggerRefill: '',
    healthieSync: '',
    healthieAddToCourse: '',
    healthieSendChat: '',
    healthiePushForms: '',
    completeTickets: '',
    changeContactType: '',
    activeCampaignSync: '',
    activeCampaignAddToLists: '',
    switchToRelatedContact: '',
    canvasSync: '',
    canvasCreateNote: '',
    canvasAddToGroup: '',
    elationSync: '',
    developHealthMedEligibility: '',
    cancelFutureAppointments: '',
    customerIOIdentify: '',
    customerIOTrack: '',
    addAccessTags: '',
    removeAccessTags: '',
    cancelCurrentEvent: '',
    confirmCurrentEvent: '',
    athenaSync: '',
    outboundCall: '',
    assignCareTeam: '',
    removeCareTeam: '',
    callUser: '',
    stripeChargeCardOnFile: '',
    stripeCancelSubscription: '',
    chargebeeChargeCardOnFile: '',
    metriportSync: '',
    metriportPushFormResponse: '',
    aiDecision: '',
    generateEnduserSummary: '',
    generateSuggestedReply: '',
    createNote: '',
    startAIConversation: '',
    assignInboxItem: '',
    createScriptSureDraft: '',
    pushVITLPatient: '',
};
export var AUTOMATION_ACTIONS = Object.keys(_AUTOMATION_ACTIONS);
export var automationActionTypeValidator = exactMatchValidator(AUTOMATION_ACTIONS);
var _COMMUNICATIONS_CHANNELS = {
    Email: '',
    SMS: '',
    Chat: '',
};
export var COMMUNICATIONS_CHANNELS = Object.keys(_COMMUNICATIONS_CHANNELS);
export var communicationsChannelValidator = exactMatchValidator(COMMUNICATIONS_CHANNELS);
export var communicationsChannelValidatorOptional = exactMatchValidatorOptional(COMMUNICATIONS_CHANNELS);
var _MESSAGE_TEMPLATE_MODES = {
    richtext: '',
    html: '',
};
export var MESSAGE_TEMPLATE_MODES = Object.keys(_MESSAGE_TEMPLATE_MODES);
export var messageTemplateModeValidator = exactMatchValidator(MESSAGE_TEMPLATE_MODES);
var sharedReminderValidators = {
    msBeforeStartTime: numberValidator,
    didRemind: booleanValidatorOptional,
    dontSendIfPassed: booleanValidatorOptional,
    dontSendIfJoined: booleanValidatorOptional,
    skipEnduserIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
};
export var calendarEventReminderValidator = orValidator({
    webhook: objectValidator(__assign({ info: objectValidator({}, { emptyOk: true, isOptional: true }), type: exactMatchValidator(['webhook']) }, sharedReminderValidators)),
    'add-to-journey': objectValidator(__assign({ info: objectValidator({
            journeyId: mongoIdStringRequired,
            firstAttendeeOnly: booleanValidatorOptional,
        }), type: exactMatchValidator(['add-to-journey']) }, sharedReminderValidators)),
    'Remove From Journey': objectValidator(__assign({ info: objectValidator({
            journeyId: mongoIdStringRequired,
        }), type: exactMatchValidator(['Remove From Journey']) }, sharedReminderValidators)),
    "enduser-notification": objectValidator(__assign({ info: objectValidator({
            templateId: mongoIdStringOptional,
            channel: communicationsChannelValidatorOptional,
            useTemplateForSMS: booleanValidatorOptional,
        }, { emptyOk: true }), type: exactMatchValidator(['enduser-notification']) }, sharedReminderValidators)),
    "user-notification": objectValidator(__assign({ info: objectValidator({
            templateId: mongoIdStringOptional,
            channel: communicationsChannelValidatorOptional,
            useTemplateForSMS: booleanValidatorOptional,
        }, { emptyOk: true }), type: exactMatchValidator(['user-notification']) }, sharedReminderValidators)),
    "create-ticket": objectValidator(__assign({ info: objectValidator({
            title: stringValidator1000Optional,
        }, { emptyOk: true }), type: exactMatchValidator(['create-ticket']) }, sharedReminderValidators)),
});
export var listOfCalendarEventRemindersValidator = listValidatorEmptyOk(calendarEventReminderValidator);
export var cancelConditionValidator = orValidator({
    formResponse: objectValidator({
        type: exactMatchValidator(['formResponse']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    formResponses: objectValidator({
        type: exactMatchValidator(['formResponses']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
            unsubmittedFormCount: numberValidator,
        }, { emptyOk: false }),
    }),
});
export var cancelConditionsValidator = listOfObjectsValidator({
    type: exactMatchValidator(['formResponse']),
    info: objectValidator({
        automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
});
export var cancelConditionsValidatorOptional = listValidatorOptionalOrEmptyOk(objectValidator({
    type: exactMatchValidator(['formResponse']),
    info: objectValidator({
        automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
}));
export var coldTransfersValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    transferredAt: dateValidator,
    userId: mongoIdStringRequired,
}, { emptyOk: false }));
var delayValidation = {
    automationStepId: mongoIdStringRequired,
    delayInMS: nonNegNumberValidator,
    delay: nonNegNumberValidator,
    unit: UnitOfTimeValidator,
    cancelConditions: cancelConditionsValidatorOptional,
    officeHoursOnly: booleanValidatorOptional,
    useEnduserTimezone: booleanValidatorOptional,
    abTestCondition: stringValidatorOptionalEmptyOkay,
};
export var automationEventValidator = orValidator({
    formResponse: objectValidator({
        type: exactMatchValidator(['formResponse']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    formResponses: objectValidator({
        type: exactMatchValidator(['formResponses']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    afterAction: objectValidator({
        type: exactMatchValidator(['afterAction']),
        info: objectValidator(__assign(__assign({}, delayValidation), { formCondition: objectValidator({
                formId: mongoIdStringRequired,
                formFieldId: mongoIdStringRequired,
                before: booleanValidatorOptional,
            }, { isOptional: true, emptyOk: true, }), fieldCondition: objectValidator({
                field: stringValidator,
                before: booleanValidatorOptional,
            }, { isOptional: true, emptyOk: true, }), eventCondition: objectValidator({
                before: booleanValidatorOptional,
            }, { isOptional: true, emptyOk: true }), dayOfMonthCondition: objectValidator({
                dayOfMonth: numberValidatorMin1Max31,
                hour: numberValidatorMin0Max23Optional,
                minute: numberValidatorMin0Max59Optional,
            }, { isOptional: true, emptyOk: true }), skipIfDelayPassed: booleanValidatorOptional }), { emptyOk: false }),
    }),
    formUnsubmitted: objectValidator({
        type: exactMatchValidator(['formUnsubmitted']),
        info: objectValidator(__assign(__assign({}, delayValidation), { automationStepId: mongoIdStringRequired }), { emptyOk: false }),
    }),
    formsUnsubmitted: objectValidator({
        type: exactMatchValidator(['formsUnsubmitted']),
        info: objectValidator(__assign(__assign({}, delayValidation), { automationStepId: mongoIdStringRequired }), { emptyOk: false }),
    }),
    onJourneyStart: objectValidator({
        type: exactMatchValidator(['onJourneyStart']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    ticketCompleted: objectValidator({
        type: exactMatchValidator(['ticketCompleted']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
            closedForReason: stringValidatorOptional,
        }, { emptyOk: false }),
    }),
    waitForTrigger: objectValidator({
        type: exactMatchValidator(['waitForTrigger']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
            triggerId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    onCallOutcome: objectValidator({
        type: exactMatchValidator(['onCallOutcome']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
            outcome: stringValidator,
        }, { emptyOk: false }),
    }),
    onAIDecision: objectValidator({
        type: exactMatchValidator(['onAIDecision']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
            outcomes: listOfStringsValidator,
        }, { emptyOk: false }),
    }),
    onAIConversationOutcome: objectValidator({
        type: exactMatchValidator(['onAIConversationOutcome']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
            outcome: stringValidator,
        }, { emptyOk: false }),
    }),
    onError: objectValidator({
        type: exactMatchValidator(['onError']),
        info: objectValidator({
            automationStepId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
});
export var automationEventsValidator = listValidatorEmptyOk(automationEventValidator);
export var automationConditionValidator = orValidator({
    atJourneyState: objectValidator({
        type: exactMatchValidator(['atJourneyState']),
        info: objectValidator({ state: stringValidator100, journeyId: mongoIdStringRequired }, { emptyOk: false }),
    }),
});
export var listOfAutomationConditionsValidator = listValidatorEmptyOk(automationConditionValidator);
export var ticketReminderValidator = objectValidator({
    msBeforeDueDate: numberValidator,
    didRemind: booleanValidatorOptional,
    queueId: mongoIdStringOptional,
});
export var ticketActionValidator = orValidator({
    "Complete Form": objectValidator({
        type: exactMatchValidator(['Complete Form']),
        info: objectValidator({
            formId: mongoIdStringRequired,
            formResponseId: mongoIdStringOptional,
            bulkForEvent: booleanValidatorOptional, // for bulk SMS to all event attendees
        }, { emptyOk: false }),
        completedAt: dateOptionalOrEmptyStringValidator,
        optional: booleanValidatorOptional,
    }),
    "Create Prescription": objectValidator({
        type: exactMatchValidator(['Create Prescription']),
        info: objectValidator({}, { emptyOk: true, isOptional: true }),
        completedAt: dateOptionalOrEmptyStringValidator,
        optional: booleanValidatorOptional,
    }),
    "Send SMS": objectValidator({
        type: exactMatchValidator(['Send SMS']),
        info: objectValidator({
            templateId: mongoIdStringRequired,
            smsId: mongoIdStringOptional,
            bulkForEvent: booleanValidatorOptional, // for bulk SMS to all event attendees
        }, { emptyOk: false }),
        completedAt: dateOptionalOrEmptyStringValidator,
        optional: booleanValidatorOptional,
    }),
    "Send Email": objectValidator({
        type: exactMatchValidator(['Send Email']),
        info: objectValidator({
            templateId: mongoIdStringRequired,
            emailId: mongoIdStringOptional,
        }, { emptyOk: false }),
        completedAt: dateOptionalOrEmptyStringValidator,
        optional: booleanValidatorOptional,
    }),
    "Send Chat": objectValidator({
        type: exactMatchValidator(['Send Chat']),
        info: objectValidator({
            templateId: mongoIdStringRequired,
            chatId: mongoIdStringOptional,
            chatRoomId: mongoIdStringOptional,
            enableChatReply: booleanValidatorOptional,
        }, { emptyOk: false }),
        completedAt: dateOptionalOrEmptyStringValidator,
        optional: booleanValidatorOptional,
    }),
});
export var ticketActionsValidator = listValidatorOptionalOrEmptyOk(ticketActionValidator);
export var senderAssignmentStrategyValidatorOptional = orValidator({
    'Care Team Primary': objectValidator({
        type: exactMatchValidator(['Care Team Primary']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    'Default': objectValidator({
        type: exactMatchValidator(['Default']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    'Care Team': objectValidator({
        type: exactMatchValidator(['Care Team']),
        info: objectValidator({
            tags: listOfStringsWithQualifierValidatorOptional,
        }, { emptyOk: true }),
    }),
}, { isOptional: true });
export var smartMeterLinesValidator = listValidator(objectValidator({
    quantity: nonNegNumberValidator,
    sku: stringValidator,
}));
export var automationForMessageValidator = objectValidator({
    senderId: mongoIdStringRequired,
    templateId: mongoIdStringRequired,
    assignment: senderAssignmentStrategyValidatorOptional,
    sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
    hiddenFromTimeline: booleanValidatorOptional,
}, { emptyOk: false });
export var developHealthDrugsValidator = listValidator(objectValidator({
    name: stringValidator,
    dosage: stringValidator,
    quantity: numberValidator,
}));
export var developHealthDiagnosesValidator = listValidatorEmptyOk(objectValidator({
    code: stringValidator,
}));
export var developHealthMockResultValidator = objectValidator({
    status: stringValidator,
    case: stringValidator,
}, { emptyOk: true, isOptional: true });
var sharedAutomationActionValidators = {
    continueOnError: booleanValidatorOptional,
    isBrandedWebhook: booleanValidatorOptional,
};
var sendWebhookInfoValidator = objectValidator({
    message: stringValidator5000Optional,
    url: stringValidator20000ptional,
    fields: labeledFieldsValidator,
    secret: stringValidatorOptional,
    method: stringValidatorOptional,
    headers: labeledFieldsValidator,
    rawJSONBody: stringValidator25000OptionalEmptyOkay,
}, { emptyOk: false });
export var AI_SUMMARY_DATA_SOURCES = [
    'enduser_observations', 'form_responses', 'chats', 'phone_calls',
    'calendar_events', 'tickets', 'sms_messages', 'group_mms_conversations', 'emails',
    'enduser_orders', 'enduser_medications', 'purchases',
    'managed_content_records', 'templates', // org-wide reference sources, selected by ids
];
export var aiSummaryDataSourceTypeValidator = exactMatchValidator(AI_SUMMARY_DATA_SOURCES);
export var aiSummaryDataSourceConfigValidator = objectValidator({
    type: aiSummaryDataSourceTypeValidator,
    limit: nonNegNumberValidatorOptional,
    lookbackMS: nonNegNumberValidatorOptional,
    filter: objectAnyFieldsAnyValuesValidator,
    ids: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    label: stringValidator100Optional,
});
export var selectableAIModelValidator = exactMatchValidatorOptional(__spreadArray([], SELECTABLE_AI_MODELS, true));
export var aiSummaryConfigurationValidator = objectValidator({
    enabled: booleanValidatorOptional,
    prompt: stringValidator5000OptionalEmptyOkay,
    dataSources: listValidatorOptionalOrEmptyOk(aiSummaryDataSourceConfigValidator),
    maxOutputTokens: nonNegNumberValidatorOptional,
    includeProfileFields: booleanValidatorOptional,
    model: selectableAIModelValidator,
}, { isOptional: true, emptyOk: true });
export var AIDecisionSourceValidator = objectValidator({
    limit: numberValidator,
    type: stringValidator,
});
export var AIMessageInputValidator = objectValidator({
    role: exactMatchValidator(['user', 'assistant']),
    text: stringValidator100000,
}, { emptyOk: false });
/***************************************************************************************************
 * ai_conversations.agent_message — Anthropic Messages API request shapes.
 *
 * Hand-rolled rather than composed from objectValidator / orValidator, for two reasons:
 *  - orValidator's rejection message JSON-dumps the value it could not match, and objectValidator's
 *    length check dumps the JSON it rejected. A transcript is PHI: it must never travel back inside
 *    a 400, so every throw below names the offending block by position and nothing else.
 *  - objectValidator silently DROPS fields it does not recognise. A `thinking` block whose
 *    `signature` was dropped is rejected by the model on the NEXT turn, far from the cause. Here
 *    every field is whitelisted explicitly and an unrecognised one is an error, not a silent strip.
 *
 * SHAPE ONLY. The cross-field rules — tool_use/tool_result pairing, the total character cap, the
 * cache_control marker budget, tools being present when the transcript uses them — live in
 * validateAgentRequest (packages/private/api/api/modules/bedrock.ts), which is a pure function so
 * those messages are unit-testable without this framework and without a Bedrock client.
 ***************************************************************************************************/
/** Per-string ceiling for any single block (text, thinking, a tool_result's text). */
export var AGENT_MAX_BLOCK_CHARS = 100000;
/** Whole-request ceiling, summed over messages + system + tools. */
export var AGENT_MAX_REQUEST_CHARS = 1000000;
/** Transcript length ceiling for one request. */
export var AGENT_MAX_MESSAGES = 1000;
/** Anthropic allows at most 4 prompt-caching breakpoints per request. */
export var AGENT_MAX_CACHE_CONTROL_MARKERS = 4;
/** `maxTokens` default and flat ceiling. The ceiling is checked BEFORE thinking headroom is added,
 *  so a 400 never depends on which model the request resolves to. */
export var AGENT_DEFAULT_MAX_TOKENS = 10000;
export var AGENT_MAX_MAX_TOKENS = 64000;
/** An ai_conversation stops accepting agent_message turns at this many stored entries. */
export var AI_CONVERSATION_MAX_STORED_MESSAGES = 1000;
/***************************************************************************************************
 * agent_message attachments (document / image blocks)
 *
 * A caller references a Tellescope `files` record by id; the server resolves it, reads the object
 * from S3 and substitutes the base64 source immediately before InvokeModel. These are the limits
 * that bound that work — the SHAPE of the block is checked here, the per-record rules (the file
 * exists in this tenant, is confirmed, is of a supported media type, fits the byte and page caps)
 * are enforced in bedrock.ts where the record and the object are available.
 ***************************************************************************************************/
/** Block types that carry a file reference rather than text. */
export var AGENT_ATTACHMENT_BLOCK_TYPES = ['document', 'image'];
/** At most this many attachment blocks in one request, across the whole transcript. */
export var AGENT_MAX_ATTACHMENTS = 5;
/** Per-file ceiling, enforced from S3's ContentLength before any bytes are buffered. */
export var AGENT_MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
/** A PDF with more pages than this is refused rather than sent (it would blow the context window). */
export var AGENT_MAX_PDF_PAGES = 100;
/** The media types each block type accepts. A `files` record whose `type` is absent — which an
 *  integration-synced file can be — matches neither and is refused. */
export var AGENT_DOCUMENT_MEDIA_TYPES = ['application/pdf'];
export var AGENT_IMAGE_MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
/** Deliberate OVER-estimates, used only for the pre-call write-ahead ceiling (never for billing,
 *  which always uses the usage metadata Bedrock returns). A page of PDF is in practice well under
 *  3000 tokens and an image well under 2000; erring high keeps the fail-closed ledger honest. */
export var ATTACHMENT_TOKENS_PER_PDF_PAGE = 3000;
export var ATTACHMENT_TOKENS_PER_IMAGE = 2000;
/** Keys that must never reach a Mongo document (operator/path syntax, prototype pollution). */
var UNSAFE_JSON_KEYS = ['__proto__', 'constructor', 'prototype'];
/** Nesting ceiling for a tool's JSON Schema and for the arguments a model produces. */
var AGENT_MAX_JSON_DEPTH = 20;
var agent_plain_object = function (value, label) {
    if (!is_object(value) || Array.isArray(value))
        throw new Error("".concat(label, " must be an object"));
    return value;
};
var agent_string = function (value, label, max) {
    if (max === void 0) { max = AGENT_MAX_BLOCK_CHARS; }
    if (typeof value !== 'string')
        throw new Error("".concat(label, " must be a string"));
    if (value.length > max)
        throw new Error("".concat(label, " exceeds the ").concat(max, " character limit"));
    return value;
};
var agent_boolean = function (value, label) {
    if (typeof value !== 'boolean')
        throw new Error("".concat(label, " must be a boolean"));
    return value;
};
var agent_no_unrecognized_fields = function (value, allowed, label) {
    var unrecognized = Object.keys(value).filter(function (k) { return !allowed.includes(k); });
    if (unrecognized.length) {
        throw new Error("".concat(label, " has unsupported field(s) [").concat(unrecognized.join(', '), "]"));
    }
};
/**
 * Bounded structural check for free-form JSON (a tool's `input_schema`, a tool_use's `input`).
 * `restrictKeys` is on only for values that get PERSISTED into the ai_conversations ledger: Mongo
 * treats `$`-prefixed and dotted keys as operators/paths, and `__proto__` is a pollution vector.
 * A tool's `input_schema` is never persisted and legitimately uses `$schema` / `$ref` / `$defs`,
 * so it is checked for depth alone.
 */
var agent_json_value = function (value, label, restrictKeys, depth) {
    if (depth === void 0) { depth = 0; }
    if (depth > AGENT_MAX_JSON_DEPTH)
        throw new Error("".concat(label, " is nested more than ").concat(AGENT_MAX_JSON_DEPTH, " levels deep"));
    if (value === null)
        return null;
    if (Array.isArray(value))
        return value.map(function (v) { return agent_json_value(v, label, restrictKeys, depth + 1); });
    if (is_object(value)) {
        var validated = {};
        for (var key in value) {
            if (restrictKeys && (key.startsWith('$') || key.includes('.') || UNSAFE_JSON_KEYS.includes(key))) {
                throw new Error("".concat(label, " has an unsupported key \"").concat(key, "\""));
            }
            validated[key] = agent_json_value(value[key], label, restrictKeys, depth + 1);
        }
        return validated;
    }
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean')
        return value;
    throw new Error("".concat(label, " contains a value that is not valid JSON"));
};
var agent_cache_control = function (value, label) {
    if (value === undefined)
        return undefined;
    var object = agent_plain_object(value, label);
    agent_no_unrecognized_fields(object, ['type'], label);
    // `ttl` is deliberately NOT accepted: the 1h cache is billed at a different write rate than the
    // 1.25x the credit ledger charges (CACHE_WRITE_PRICE_MULTIPLIER), so accepting it would
    // under-charge. Adding it needs a pricing decision, not a validator change.
    if (object.type !== 'ephemeral')
        throw new Error("".concat(label, ".type must be \"ephemeral\""));
    return { type: 'ephemeral' };
};
var agent_text_block = function (value, label) {
    var object = agent_plain_object(value, label);
    agent_no_unrecognized_fields(object, ['type', 'text', 'cache_control'], label);
    var cache_control = agent_cache_control(object.cache_control, "".concat(label, ".cache_control"));
    return __assign({ type: 'text', text: agent_string(object.text, "".concat(label, ".text")) }, (cache_control ? { cache_control: cache_control } : {}));
};
/** The content blocks this proxy forwards. Anything else (server_tool_use, web_search_tool_result,
 *  …) is rejected rather than passed through — an unknown block is a shape we neither bill nor
 *  audit. `document` / `image` are accepted as a FILE REFERENCE only (agent_attachment_block); an
 *  inline `source` is not accepted, so file bytes never travel in a request body. */
export var AGENT_SUPPORTED_BLOCK_TYPES = __spreadArray([
    'text', 'thinking', 'redacted_thinking', 'tool_use', 'tool_result'
], AGENT_ATTACHMENT_BLOCK_TYPES, true);
/**
 * `{ type: 'document' | 'image', fileId, cache_control? }` and nothing else.
 *
 * `source` is deliberately NOT accepted: accepting inline base64 would put file bytes inside
 * AGENT_MAX_REQUEST_CHARS and inside the ai_conversations ledger, which is exactly what
 * referencing by id avoids. Rejecting it by the unrecognised-field rule also means a client that
 * copied an Anthropic example gets a message naming the field rather than a silent strip.
 */
var agent_attachment_block = function (value, label) {
    agent_no_unrecognized_fields(value, ['type', 'fileId', 'cache_control'], label);
    var cache_control = agent_cache_control(value.cache_control, "".concat(label, ".cache_control"));
    if (typeof value.fileId !== 'string' || !isMongoId(value.fileId)) {
        throw new Error("".concat(label, ".fileId must be the id of a Tellescope file"));
    }
    return __assign({ type: value.type, fileId: value.fileId }, (cache_control ? { cache_control: cache_control } : {}));
};
/**
 * A block inside a `tool_result`'s content list. Text only — an attachment is answered for by the
 * client, so it belongs in the user's own message, not inside a tool's result. Named explicitly
 * rather than falling through agent_text_block's unrecognised-field rule so the 400 says why.
 */
var agent_tool_result_block = function (value, label) {
    if (is_object(value) && AGENT_ATTACHMENT_BLOCK_TYPES.includes(value.type)) {
        throw new Error("".concat(label, " is a ").concat(value.type, " attachment;")
            + " attachments are only allowed as blocks of a user message, not inside a tool_result");
    }
    return agent_text_block(value, label);
};
var agent_content_block = function (value, label) {
    var object = agent_plain_object(value, label);
    var type = object.type;
    if (typeof type !== 'string' || !AGENT_SUPPORTED_BLOCK_TYPES.includes(type)) {
        throw new Error("".concat(label, ".type ").concat(typeof type === 'string' ? "\"".concat(type, "\" is not supported") : 'is missing')
            + " (supported: ".concat(AGENT_SUPPORTED_BLOCK_TYPES.join(', '), ")"));
    }
    if (type === 'text')
        return agent_text_block(object, label);
    if (AGENT_ATTACHMENT_BLOCK_TYPES.includes(type))
        return agent_attachment_block(object, label);
    if (type === 'thinking') {
        agent_no_unrecognized_fields(object, ['type', 'thinking', 'signature'], label);
        return {
            type: 'thinking',
            thinking: agent_string(object.thinking, "".concat(label, ".thinking")),
            // round-tripped verbatim: the model rejects the next turn if the signature is altered/absent
            signature: agent_string(object.signature, "".concat(label, ".signature")),
        };
    }
    if (type === 'redacted_thinking') {
        agent_no_unrecognized_fields(object, ['type', 'data'], label);
        return { type: 'redacted_thinking', data: agent_string(object.data, "".concat(label, ".data")) };
    }
    if (type === 'tool_use') {
        agent_no_unrecognized_fields(object, ['type', 'id', 'name', 'input', 'cache_control'], label);
        var cache_control_1 = agent_cache_control(object.cache_control, "".concat(label, ".cache_control"));
        return __assign({ type: 'tool_use', id: agent_string(object.id, "".concat(label, ".id"), 200), name: agent_string(object.name, "".concat(label, ".name"), 200), input: agent_json_value(agent_plain_object(object.input, "".concat(label, ".input")), "".concat(label, ".input"), true) }, (cache_control_1 ? { cache_control: cache_control_1 } : {}));
    }
    // tool_result
    agent_no_unrecognized_fields(object, ['type', 'tool_use_id', 'content', 'is_error', 'cache_control'], label);
    var cache_control = agent_cache_control(object.cache_control, "".concat(label, ".cache_control"));
    var content = (object.content === undefined ? undefined
        : typeof object.content === 'string' ? agent_string(object.content, "".concat(label, ".content"))
            : Array.isArray(object.content)
                ? object.content.map(function (block, i) { return agent_tool_result_block(block, "".concat(label, ".content[").concat(i, "]")); })
                : (function () { throw new Error("".concat(label, ".content must be a string or a list of text blocks")); })());
    return __assign(__assign(__assign({ type: 'tool_result', tool_use_id: agent_string(object.tool_use_id, "".concat(label, ".tool_use_id"), 200) }, (content !== undefined ? { content: content } : {})), (object.is_error !== undefined ? { is_error: agent_boolean(object.is_error, "".concat(label, ".is_error")) } : {})), (cache_control ? { cache_control: cache_control } : {}));
};
var agent_messages = function (value) {
    if (!Array.isArray(value))
        throw new Error('messages must be a list of { role, content } objects');
    if (value.length > AGENT_MAX_MESSAGES) {
        throw new Error("messages has ".concat(value.length, " entries, more than the ").concat(AGENT_MAX_MESSAGES, " allowed in one request"));
    }
    // Cheap guard taken BEFORE the per-block walk so a hostile body is not walked at all, and so
    // build_validator's own length check (which would dump the JSON into the error) is unreachable.
    if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
        throw new Error("messages exceeds the ".concat(AGENT_MAX_REQUEST_CHARS, " character limit"));
    }
    return value.map(function (message, i) {
        var label = "messages[".concat(i, "]");
        var object = agent_plain_object(message, label);
        agent_no_unrecognized_fields(object, ['role', 'content'], label);
        if (object.role !== 'user' && object.role !== 'assistant') {
            throw new Error("".concat(label, ".role must be \"user\" or \"assistant\""));
        }
        if (!Array.isArray(object.content))
            throw new Error("".concat(label, ".content must be a list of content blocks"));
        return {
            role: object.role,
            content: object.content.map(function (block, j) { return agent_content_block(block, "".concat(label, ".content[").concat(j, "]")); }),
        };
    });
};
export var agentMessagesValidator = {
    // listOf stays false: build_validator's list handling drops falsy entries and reports index-less
    // errors, and an EMPTY transcript must reach validateAgentRequest, which names it in the 400.
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(agent_messages, __assign(__assign({}, o), { isObject: true, listOf: false, maxLength: AGENT_MAX_REQUEST_CHARS }));
    },
    getExample: function () { return [{ role: 'user', content: [{ type: 'text', text: 'Hello' }] }]; },
    getType: function () { return [{ role: 'user | assistant', content: [{ type: 'text', text: 'string' }] }]; },
};
/** `system` is a plain string or a list of text blocks (the list form is what carries cache_control). */
export var agentSystemValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (value) {
            if (typeof value === 'string')
                return agent_string(value, 'system', AGENT_MAX_REQUEST_CHARS);
            if (!Array.isArray(value))
                throw new Error('system must be a string or a list of text blocks');
            if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
                throw new Error("system exceeds the ".concat(AGENT_MAX_REQUEST_CHARS, " character limit"));
            }
            return value.map(function (block, i) { return agent_text_block(block, "system[".concat(i, "]")); });
        }, __assign(__assign({}, o), { isObject: false, listOf: false, isOptional: true, maxLength: AGENT_MAX_REQUEST_CHARS }));
    },
    getExample: function () { return [{ type: 'text', text: 'You are a helpful assistant' }]; },
    getType: function () { return 'string | [{ type: "text", text: string }]'; },
};
export var agentToolsValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (value) {
            if (!Array.isArray(value))
                throw new Error('tools must be a list of tool definitions');
            if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
                throw new Error("tools exceeds the ".concat(AGENT_MAX_REQUEST_CHARS, " character limit"));
            }
            return value.map(function (tool, i) {
                var label = "tools[".concat(i, "]");
                var object = agent_plain_object(tool, label);
                agent_no_unrecognized_fields(object, ['name', 'description', 'input_schema', 'cache_control'], label);
                var cache_control = agent_cache_control(object.cache_control, "".concat(label, ".cache_control"));
                return __assign(__assign(__assign({ name: agent_string(object.name, "".concat(label, ".name"), 200) }, (object.description !== undefined
                    ? { description: agent_string(object.description, "".concat(label, ".description")) }
                    : {})), { 
                    // not persisted, so `$schema` / `$ref` / `$defs` stay legal — depth-checked only
                    input_schema: agent_json_value(agent_plain_object(object.input_schema, "".concat(label, ".input_schema")), "".concat(label, ".input_schema"), false) }), (cache_control ? { cache_control: cache_control } : {}));
            });
        }, __assign(__assign({}, o), { isObject: true, listOf: false, isOptional: true, maxLength: AGENT_MAX_REQUEST_CHARS }));
    },
    getExample: function () { return [{ name: 'get_patient', description: 'Look up a patient', input_schema: { type: 'object' } }]; },
    getType: function () { return [{ name: 'string', description: 'string', input_schema: '{ ... }' }]; },
};
export var agentToolChoiceValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (value) {
            var object = agent_plain_object(value, 'tool_choice');
            agent_no_unrecognized_fields(object, ['type', 'name', 'disable_parallel_tool_use'], 'tool_choice');
            if (!['auto', 'any', 'tool', 'none'].includes(object.type)) {
                throw new Error('tool_choice.type must be one of auto, any, tool, none');
            }
            if (object.type === 'tool' && typeof object.name !== 'string') {
                throw new Error('tool_choice.name is required when tool_choice.type is "tool"');
            }
            return __assign(__assign({ type: object.type }, (object.name !== undefined ? { name: agent_string(object.name, 'tool_choice.name', 200) } : {})), (object.disable_parallel_tool_use !== undefined
                ? { disable_parallel_tool_use: agent_boolean(object.disable_parallel_tool_use, 'tool_choice.disable_parallel_tool_use') }
                : {}));
        }, __assign(__assign({}, o), { isObject: true, listOf: false, isOptional: true }));
    },
    getExample: function () { return ({ type: 'auto' }); },
    getType: function () { return ({ type: 'auto | any | tool | none', name: 'string' }); },
};
// capabilities granted to an AI agent (phone tree 'AI Agent' node or 'startAIConversation' journey
// action) — extensible like phoneTreeActionValidator (one branch per tool type). Defined ABOVE
// automationActionValidator, which references it (const TDZ — declaration order matters at module load).
export var phoneTreeAgentToolValidator = orValidator({
    "Submit Form": objectValidator({
        type: exactMatchValidator(['Submit Form']),
        info: objectValidator({
            formId: mongoIdStringRequired,
            useWhen: stringValidator1000Optional,
        }),
    }),
    "Book Appointment": objectValidator({
        type: exactMatchValidator(['Book Appointment']),
        info: objectValidator({
            appointmentBookingPageId: mongoIdStringRequired,
            useWhen: stringValidator1000Optional,
        }),
    }),
});
/**
 * The enduser list-of-objects fields automations may read and write, and the sub-fields of each that
 * they may match on and write.
 *
 * This is the ONLY place a sub-field of a list entry is named. The action validators, the save-time
 * check (list_item_mutation_error), the Mongo operations in handle_actions_for_triggers_inner, the
 * `Field Equals` / `Fields Changed` expansion in handle_field_update_triggers and the trigger editor
 * are all driven by it, so adding a list field here is a registry entry rather than a change in any
 * of them.
 *
 * Enforced when a trigger is SAVED rather than skipped at fire time: the alternative leaves a trigger
 * that looks configured in the editor and silently never does anything. It is re-applied at fire time
 * as well, so no stored key can reach a Mongo path.
 *
 * The one thing a new entry may still need is an editor in the webapp (list_mutation_actions.tsx):
 * without one, each sub-field gets a plain text box, which is right for a free-text sub-field and
 * wrong for one backed by a registry the way `programs` is.
 */
export var ENDUSER_LIST_FIELD_CONFIG = {
    programs: { matchKeys: ['name'], valueKeys: ['status'], label: 'Programs' },
};
export var ENDUSER_LIST_FIELDS = Object.keys(ENDUSER_LIST_FIELD_CONFIG);
/**
 * Every action type that carries a ListItemMutation: the three TRIGGER actions (the spaced,
 * title-cased keys) and their three JOURNEY STEP twins (the camelCase keys).
 *
 * The two families differ only in where they run and what the resulting write cascades into — the
 * info they carry, what makes them saveable and the Mongo work they do are shared, so everything
 * keyed off this list treats them alike.
 */
export var LIST_MUTATION_ACTION_TYPES = [
    'Add List Item', 'Remove List Item', 'Update List Item',
    'addListItem', 'removeListItem', 'updateListItem',
];
/**
 * What to call each action in a message a PERSON reads.
 *
 * A journey step's action type is a camelCase key, which is an implementation detail: the editor's
 * dropdown says "Add List Item", so its blocking error must too. Mapping here (rather than printing
 * `type`) is what keeps the trigger and journey versions of a rejection identically worded.
 */
export var LIST_MUTATION_ACTION_DISPLAY_NAMES = {
    'Add List Item': 'Add List Item',
    'Remove List Item': 'Remove List Item',
    'Update List Item': 'Update List Item',
    addListItem: 'Add List Item',
    removeListItem: 'Remove List Item',
    updateListItem: 'Update List Item',
};
export var LIST_MUTATION_ACTION_KINDS = {
    'Add List Item': 'add',
    'Remove List Item': 'remove',
    'Update List Item': 'update',
    addListItem: 'add',
    removeListItem: 'remove',
    updateListItem: 'update',
};
export var is_list_mutation_action = function (action) { return (LIST_MUTATION_ACTION_TYPES.includes(action === null || action === void 0 ? void 0 : action.type)); };
/**
 * The blocking error for a list-item mutation action, or '' when it is saveable.
 *
 * Shared by the API (as an automation_triggers constraint) and by the trigger editor, so the two
 * reject the same actions with the same wording. It exists as a separate check because the field and
 * its sub-fields validate TOGETHER: `objectValidator` sees one key at a time and cannot tell whether
 * `status` is a sub-field `field` actually has.
 *
 * Keeping unrecognized keys out here is also what keeps `$`-prefixed and dotted keys out of the Mongo
 * paths that handle_actions_for_triggers_inner builds from them.
 */
export var list_item_mutation_error = function (action) {
    var _a, _b, _c, _d;
    if (!is_list_mutation_action(action))
        return '';
    // the action is named to the person as the editor's dropdown names it, never by its raw `type`:
    // a journey step's type is the camelCase `addListItem`, which means nothing to whoever is reading
    var type = LIST_MUTATION_ACTION_DISPLAY_NAMES[action.type];
    var kind = LIST_MUTATION_ACTION_KINDS[action.type];
    var field = (_a = action.info) === null || _a === void 0 ? void 0 : _a.field;
    // hasOwnProperty: a field of "constructor" or "toString" finds a function on the prototype, which a
    // truthiness check would accept as a configured list field
    var config = Object.prototype.hasOwnProperty.call(ENDUSER_LIST_FIELD_CONFIG, field)
        ? ENDUSER_LIST_FIELD_CONFIG[field]
        : undefined;
    if (!config) {
        return "The \"".concat(type, "\" action does not support the field \"").concat(field !== null && field !== void 0 ? field : '', "\"");
    }
    var match = (_b = action.info) === null || _b === void 0 ? void 0 : _b.match;
    if (!match || typeof match !== 'object' || Object.keys(match).length === 0) {
        return "The \"".concat(type, "\" action must match on ").concat(config.matchKeys.join(' and '));
    }
    for (var key in match) {
        if (!config.matchKeys.includes(key)) {
            return "The \"".concat(type, "\" action cannot match \"").concat(field, "\" on \"").concat(key, "\"");
        }
        // deliberately not trimmed: a value of only spaces is a real (if unwise) one elsewhere in the
        // product, and matching is exact, so trimming here would match something other than what was saved
        if (typeof match[key] !== 'string' || match[key] === '') {
            return "Select a ".concat(field, " ").concat(key, " for the \"").concat(type, "\" action");
        }
    }
    // Remove List Item matches on `match` alone and removes every entry carrying it, whatever else
    // those entries hold — its type carries no `values` at all
    if (kind === 'remove')
        return '';
    var values = (_d = (_c = action.info) === null || _c === void 0 ? void 0 : _c.values) !== null && _d !== void 0 ? _d : {};
    if (typeof values !== 'object') {
        return "The \"".concat(type, "\" action has an invalid value to set");
    }
    for (var key in values) {
        if (!config.valueKeys.includes(key)) {
            return "The \"".concat(type, "\" action cannot set \"").concat(key, "\" on \"").concat(field, "\"");
        }
    }
    // an Update that sets nothing would match entries and write nothing, every time it fires
    if (kind === 'update' && Object.keys(values).length === 0) {
        return "The \"".concat(type, "\" action must set at least one of ").concat(config.valueKeys.join(', '));
    }
    return '';
};
// a match value is required and matched exactly; a value may be '' , which CLEARS that sub-field
var listItemMutationMatchValidator = objectAnyFieldsValidator(stringValidator100);
var listItemMutationValuesValidator = objectAnyFieldsValidator(stringValidator100Optional);
export var automationActionValidator = orValidator({
    developHealthMedEligibility: objectValidator(__assign({ type: exactMatchValidator(['developHealthMedEligibility']), info: objectValidator({
            drugs: developHealthDrugsValidator,
            diagnoses: developHealthDiagnosesValidator,
            mock_result: developHealthMockResultValidator,
            providerUserId: mongoIdStringRequired,
        }, { emptyOk: false }) }, sharedAutomationActionValidators)),
    setEnduserStatus: objectValidator(__assign({ type: exactMatchValidator(['setEnduserStatus']), info: objectValidator({ status: stringValidator250 }, { emptyOk: false }) }, sharedAutomationActionValidators)),
    sendEmail: objectValidator(__assign({ type: exactMatchValidator(['sendEmail']), info: objectValidator({
            senderId: mongoIdStringRequired,
            templateId: mongoIdStringRequired,
            assignment: senderAssignmentStrategyValidatorOptional,
            fromEmailOverride: emailValidatorOptional,
            sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
            ccRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
            hiddenFromTimeline: booleanValidatorOptional,
            customEmailField: stringValidatorOptional,
        }, { emptyOk: false }) }, sharedAutomationActionValidators)),
    sendSMS: objectValidator(__assign({ type: exactMatchValidator(['sendSMS']), info: objectValidator({
            senderId: mongoIdStringRequired,
            templateId: mongoIdStringRequired,
            assignment: senderAssignmentStrategyValidatorOptional,
            phoneNumberOverride: phoneValidatorOptional,
            sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
            hiddenFromTimeline: booleanValidatorOptional,
        }, { emptyOk: false }) }, sharedAutomationActionValidators)),
    notifyTeam: objectValidator(__assign({ type: exactMatchValidator(['notifyTeam']), info: objectValidator({
            templateId: mongoIdStringRequired,
            forAssigned: booleanValidatorOptional,
            roles: listOfStringsValidatorOptionalOrEmptyOk,
            tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
            dontSendEmail: booleanValidatorOptional,
            sendSMS: booleanValidatorOptional,
            smsTemplateId: mongoIdStringOptional,
        }, { emptyOk: false }) }, sharedAutomationActionValidators)),
    sendForm: objectValidator(__assign({ type: exactMatchValidator(['sendForm']), info: objectValidator({
            senderId: mongoIdStringRequired,
            formId: mongoIdStringRequired,
            channel: communicationsChannelValidatorOptional,
            assignment: senderAssignmentStrategyValidatorOptional,
        }, { emptyOk: false }) }, sharedAutomationActionValidators)),
    shareContent: objectValidator(__assign({ type: exactMatchValidator(['shareContent']), info: objectValidator({
            managedContentRecordIds: listOfMongoIdStringValidator,
        }, { emptyOk: false }) }, sharedAutomationActionValidators)),
    createTicket: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['createTicket']), info: objectValidator({
            title: stringValidator1000,
            description: stringValidatorOptionalEmptyOkay,
            assignmentStrategy: orValidator({
                'care-team-random': objectValidator({
                    type: exactMatchValidator(['care-team-random']),
                    info: objectValidator({}, { emptyOk: true }),
                }),
                'care-team-primary': objectValidator({
                    type: exactMatchValidator(['care-team-primary']),
                    info: objectValidator({}, { emptyOk: true }),
                }),
                'previous-owner': objectValidator({
                    type: exactMatchValidator(['previous-owner']),
                    info: objectValidator({}, { emptyOk: true }),
                }),
                'by-tags': objectValidator({
                    type: exactMatchValidator(['by-tags']),
                    info: listOfStringsWithQualifierValidator,
                }),
                'queue': objectValidator({
                    type: exactMatchValidator(['queue']),
                    info: objectValidator({
                        queueId: mongoIdStringRequired,
                        tags: listOfStringsWithQualifierValidatorOptional,
                    }),
                }),
                'Recently-Booked Appointment Host': objectValidator({
                    type: exactMatchValidator(['Recently-Booked Appointment Host']),
                    info: objectValidator({}, { emptyOk: true }),
                }),
                'Form Submitter for Journey Trigger': objectValidator({
                    type: exactMatchValidator(['Form Submitter for Journey Trigger']),
                    info: objectValidator({}, { emptyOk: true }),
                }),
                'default': objectValidator({
                    type: exactMatchValidator(['default']),
                    info: objectValidator({}, { emptyOk: true }),
                }),
            }),
            closeReasons: listOfStringsValidatorOptionalOrEmptyOk,
            restrictByState: booleanValidatorOptional,
            restrictByCareTeam: booleanValidatorOptional,
            defaultAssignee: mongoIdStringRequired,
            forCarePlan: booleanValidatorOptional,
            hiddenFromTickets: booleanValidatorOptional,
            htmlDescription: stringValidator100000OptionalEmptyOkay,
            actions: ticketActionsValidator,
            dueDateOffsetInMS: numberValidatorOptional,
            skipDaysOfWeekForDueDate: listOfNumbersValidatorUniqueOptionalOrEmptyOkay,
            closeOnFinishedActions: booleanValidatorOptional,
            requireConfirmation: booleanValidatorOptional,
            reminders: listValidatorOptionalOrEmptyOk(ticketReminderValidator),
            priority: numberValidatorOptional,
            preserveContext: booleanValidatorOptional,
            tags: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
            contextFormIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            contextEnduserFields: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
            contextContentIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            disableEditTitle: booleanValidatorOptional,
            skipCareTeamAssignment: booleanValidatorOptional,
        }, { emptyOk: false }) })),
    sendWebhook: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['sendWebhook']), info: sendWebhookInfoValidator })),
    setEnduserFields: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['setEnduserFields']), info: objectValidator({
            fields: listValidator(objectValidator({
                name: stringValidator,
                type: stringValidator,
                value: stringValidatorOptionalEmptyOkay,
                increment: numberValidatorOptional,
                dateDifferenceOptions: objectValidator({
                    date1: stringValidator,
                    date2: stringValidator,
                }, { isOptional: true }),
            }))
        }, { emptyOk: false }) })),
    addEnduserTags: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['addEnduserTags']), info: objectValidator({
            tags: listOfStringsValidator,
            replaceExisting: booleanValidatorOptional,
        }, { emptyOk: false }) })),
    removeEnduserTags: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['removeEnduserTags']), info: objectValidator({
            tags: listOfStringsValidator,
        }, { emptyOk: false }) })),
    // The journey-step twins of the Add / Remove / Update List Item TRIGGER actions: same info shape,
    // same save-time check (list_item_mutation_error, applied as an automation_steps relationship
    // constraint), same Mongo work (apply_list_item_mutation). Unlike the trigger validators these
    // spread sharedAutomationActionValidators, which every journey action carries.
    addListItem: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['addListItem']), info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
            values: listItemMutationValuesValidator,
        }, { emptyOk: false }) })),
    // no `values`: the action removes EVERY entry matching, whatever else those entries hold
    removeListItem: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['removeListItem']), info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
        }, { emptyOk: false }) })),
    updateListItem: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['updateListItem']), info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
            values: listItemMutationValuesValidator,
        }, { emptyOk: false }) })),
    addAccessTags: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['addAccessTags']), info: objectValidator({
            tags: listOfStringsValidator,
            replaceExisting: booleanValidatorOptional,
        }, { emptyOk: false }) })),
    removeAccessTags: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['removeAccessTags']), info: objectValidator({
            tags: listOfStringsValidator,
        }, { emptyOk: false }) })),
    addToJourney: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['addToJourney']), info: objectValidator({
            journeyId: mongoIdStringRequired,
        }, { emptyOk: false }) })),
    removeFromJourney: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['removeFromJourney']), info: objectValidator({
            journeyId: mongoIdStringRequired,
        }, { emptyOk: false }) })),
    removeFromAllJourneys: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['removeFromAllJourneys']), info: objectValidator({}, { emptyOk: true, isOptional: true }) })),
    iterableSendEmail: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['iterableSendEmail']), info: objectValidator({
            campaignId: stringValidator,
        }, { emptyOk: false }) })),
    iterableCustomEvent: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['iterableCustomEvent']), info: objectValidator({
            eventName: stringValidator,
            description: stringValidator,
            dataFieldsMapping: listValidatorOptionalOrEmptyOk(objectValidator({
                iterable: stringValidator,
                tellescope: stringValidator,
            })),
            environment: stringValidatorOptional,
            customEmailField: stringValidatorOptional,
        }, { emptyOk: false }) })),
    zendeskCreateTicket: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['zendeskCreateTicket']), info: objectValidator({
            templateId: mongoIdStringRequired,
            defaultSenderId: mongoIdStringRequired,
            isInternalNote: booleanValidatorOptional,
        }, { emptyOk: false }) })),
    createCarePlan: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['createCarePlan']), info: objectValidator({
            title: stringValidator1000,
            htmlDescription: stringValidator100000EmptyOkay,
            hideRemainingTicketsProgress: booleanValidatorOptional,
            highlightedEnduserFields: listOfStringsValidatorOptionalOrEmptyOk,
            closeAutomaticallyByTicket: booleanValidatorOptional,
        }, { emptyOk: false }) })),
    completeCarePlan: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['completeCarePlan']), info: objectValidator({}, { emptyOk: true }) })),
    metriportSync: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['metriportSync']), info: objectValidator({
            facilityId: stringValidator1000,
            integrationTitle: stringValidatorOptionalEmptyOkay,
        }, { emptyOk: true }) })),
    metriportPushFormResponse: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['metriportPushFormResponse']), info: objectValidator({
            formId: mongoIdStringOptional,
            integrationTitle: stringValidatorOptionalEmptyOkay,
        }, { emptyOk: true }) })),
    zusSync: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['zusSync']), info: objectValidator({}, { emptyOk: true }) })),
    zusPull: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['zusPull']), info: objectValidator({}, { emptyOk: true }) })),
    zusSubscribe: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['zusSubscribe']), info: objectValidator({
            practitionerId: stringValidator,
            packageIds: listOfStringsValidator,
        }) })),
    pagerDutyCreateIncident: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['pagerDutyCreateIncident']), info: objectValidator({
            title: stringValidator,
            type: stringValidator,
            serviceId: stringValidator,
        }) })),
    smartMeterPlaceOrder: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['smartMeterPlaceOrder']), info: objectValidator({
            lines: smartMeterLinesValidator,
            shipping: stringValidator100,
        }) })),
    belugaAutoRx: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['belugaAutoRx']), info: objectValidator({
            formId: mongoIdStringRequired,
            patientPreference: objectValidator({
                name: stringValidatorOptional,
                strength: stringValidatorOptional,
                refills: stringValidatorOptional,
                quantity: stringValidatorOptional,
                medId: stringValidatorOptional,
            }, { isOptional: true, emptyOk: true }),
            pharmacyId: stringValidatorOptional,
            useOrganizationMapping: booleanValidatorOptional,
            customFieldName: stringValidatorOptional,
        }) })),
    belugaUpdateVisit: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['belugaUpdateVisit']), info: objectValidator({
            formId: mongoIdStringRequired,
            patientPreferences: listValidatorOptionalOrEmptyOk(objectValidator({
                name: stringValidatorOptional,
                strength: stringValidatorOptional,
                refills: stringValidatorOptional,
                quantity: stringValidatorOptional,
                daysSupply: stringValidatorOptional,
                medId: stringValidatorOptional,
            })),
            pharmacyId: stringValidatorOptional,
            useOrganizationMapping: booleanValidatorOptional,
            customFieldName: stringValidatorOptional,
        }) })),
    belugaTriggerRefill: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['belugaTriggerRefill']), info: objectValidator({
            formId: mongoIdStringRequired,
            patientPreferences: listValidatorOptionalOrEmptyOk(objectValidator({
                medId: stringValidatorOptional,
            })),
            useOrganizationMapping: booleanValidatorOptional,
            customFieldName: stringValidatorOptional,
        }) })),
    mdiTriggerRefill: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['mdiTriggerRefill']), info: objectValidator({
            onlySubmitWhenDue: booleanValidatorOptional,
        }) })),
    sendChat: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['sendChat']), info: objectValidator({
            templateId: mongoIdStringRequired,
            identifier: stringValidator100,
            includeCareTeam: booleanValidatorOptional,
            careTeamTags: listOfStringsWithQualifierValidatorOptional,
            userIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
        }) })),
    healthieSync: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['healthieSync']), info: objectValidator({}, { emptyOk: true }) })),
    elationSync: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['elationSync']), info: objectValidator({}, { emptyOk: true }) })),
    athenaSync: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['athenaSync']), info: objectValidator({ departmentid: stringValidator100 }, { emptyOk: true }) })),
    canvasSync: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['canvasSync']), info: objectValidator({}, { emptyOk: true }) })),
    canvasCreateNote: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['canvasCreateNote']), info: objectValidator({
            formIds: listOfMongoIdStringValidator,
            matchCareTeamTagsForCanvasPractitionerResolution: listOfStringsWithQualifierValidator,
            noteCoding: canvasCodingValidator,
            syncAllFormResponses: booleanValidatorOptional,
        }) })),
    canvasAddToGroup: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['canvasAddToGroup']), info: objectValidator({
            groupId: stringValidator100,
        }) })),
    healthieAddToCourse: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['healthieAddToCourse']), info: objectValidator({ courseId: stringValidator100 }) })),
    healthieSendChat: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['healthieSendChat']), info: objectValidator({
            templateId: mongoIdStringRequired,
            identifier: stringValidator100,
            includeCareTeam: booleanValidatorOptional,
        }) })),
    healthiePushForms: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['healthiePushForms']), info: objectValidator({
            formIds: listOfMongoIdStringValidator,
        }) })),
    completeTickets: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['completeTickets']), info: objectValidator({
            journeyIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }) })),
    changeContactType: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['changeContactType']), info: objectValidator({
            type: stringValidatorOptional, // can be empty string for default contact type or id for others
        }) })),
    activeCampaignSync: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['activeCampaignSync']), info: objectValidator({}, { emptyOk: true }) })),
    activeCampaignAddToLists: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['activeCampaignAddToLists']), info: objectValidator({
            listIds: listOfStringsValidator,
        }) })),
    switchToRelatedContact: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['switchToRelatedContact']), info: objectValidator({
            type: stringValidator100,
            otherTypes: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
        }, {}) })),
    pushFormsToPortal: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['pushFormsToPortal']), info: objectValidator({
            formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            formGroupIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { emptyOk: false }) })),
    cancelFutureAppointments: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['cancelFutureAppointments']), info: objectValidator({}, { emptyOk: true }) })),
    customerIOIdentify: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['customerIOIdentify']), info: objectValidator({}, { emptyOk: true }) })),
    customerIOTrack: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['customerIOTrack']), info: objectValidator({
            event: stringValidator,
            trackProperties: listOfStringsValidatorOptionalOrEmptyOk,
        }, { emptyOk: false }) })),
    cancelCurrentEvent: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['cancelCurrentEvent']), info: objectValidator({}, { emptyOk: true, isOptional: true }) })),
    confirmCurrentEvent: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['confirmCurrentEvent']), info: objectValidator({}, { emptyOk: true, isOptional: true }) })),
    outboundCall: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['outboundCall']), info: objectValidator({
            treeId: mongoIdStringRequired,
        }, { emptyOk: false }) })),
    assignCareTeam: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['assignCareTeam']), info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
            limitToOneUser: booleanValidatorOptional,
            setAsPrimary: booleanValidatorOptional,
            restrictByState: booleanValidatorOptional,
        }, { emptyOk: false }) // at least tags is required
     })),
    removeCareTeam: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['removeCareTeam']), info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
        }, { emptyOk: false }) // at least tags is required
     })),
    callUser: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['callUser']), info: objectValidator({
            message: stringValidator25000,
            routeBy: exactMatchValidator(['Appointment Host', 'Match Users']),
            restrictToCareTeam: booleanValidatorOptional,
            tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
            limit: numberValidatorOptional,
        }, { emptyOk: false }) })),
    stripeChargeCardOnFile: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['stripeChargeCardOnFile']), info: objectValidator({
            stripeKey: stringValidatorOptionalEmptyOkay,
            priceIds: listOfStringsValidatorEmptyOk,
            productIds: listOfStringsValidatorOptionalOrEmptyOk,
            subscriptionPriceId: stringValidatorOptionalEmptyOkay,
        }, { emptyOk: false }) // at least tags is required
     })),
    stripeCancelSubscription: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['stripeCancelSubscription']), info: objectValidator({
            stripeKey: stringValidatorOptionalEmptyOkay,
            metadataKey: stringValidator100,
            metadataValue: stringValidator100,
            cancelImmediately: booleanValidatorOptional,
        }, { emptyOk: false }) })),
    chargebeeChargeCardOnFile: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['chargebeeChargeCardOnFile']), info: objectValidator({
            chargebeeEnvironment: stringValidator,
            chargeType: exactMatchValidator(['One-Time', 'Subscription']),
            itemPriceId: stringValidator,
            quantity: numberValidatorMin1Max100Optional,
            couponIds: listOfStringsValidatorOptionalOrEmptyOk,
        }, { emptyOk: false }) })),
    aiDecision: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['aiDecision']), info: objectValidator({
            outcomes: listOfStringsValidator,
            prompt: stringValidator5000OptionalEmptyOkay,
            sources: listValidatorOptionalOrEmptyOk(AIDecisionSourceValidator),
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // new shared config (optional)
        }, { emptyOk: false }) // at least outcomes is required
     })),
    generateEnduserSummary: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['generateEnduserSummary']), info: objectValidator({
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // optional shared config
        }, { emptyOk: true }) // config is optional; an empty info is valid
     })),
    generateSuggestedReply: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['generateSuggestedReply']), info: objectValidator({
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // optional shared config
        }, { emptyOk: true }) // config is optional; an empty info is valid
     })),
    createNote: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['createNote']), info: objectValidator({
            title: stringValidator250,
            text: stringValidator5000OptionalEmptyOkay,
            tags: listOfStringsValidatorOptionalOrEmptyOk,
            hiddenFromTimeline: booleanValidatorOptional,
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // when enabled, text is AI-generated
        }, { emptyOk: false }) // title is required
     })),
    startAIConversation: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['startAIConversation']), info: objectValidator({
            channel: exactMatchValidator(['SMS']),
            senderId: mongoIdStringRequired,
            fromNumber: phoneValidatorOptional,
            initialMessage: SMSMessageValidator,
            prompt: stringValidator5000,
            outcomes: listValidator(objectValidator({
                value: stringValidator250,
                description: stringValidator1000,
            })),
            tools: listValidatorOptionalOrEmptyOk(phoneTreeAgentToolValidator),
            model: selectableAIModelValidator,
            maxTokensPerTurn: numberValidatorOptional,
            maxTurns: numberValidatorOptional,
            maxCreditsPerCall: numberValidatorOptional,
            inactivityTimeoutHours: numberValidatorOptional,
        }, { emptyOk: false }) })),
    assignInboxItem: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['assignInboxItem']), info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
            limit: nonNegNumberValidator,
        }, { emptyOk: false }) // at least tags is required
     })),
    createScriptSureDraft: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['createScriptSureDraft']), info: objectValidator({
            prescriptionRouteId: mongoIdStringOptional,
            matchMedicationTitle: stringValidatorOptional,
            matchEnduserState: booleanValidatorOptional,
        }, { emptyOk: false }) })),
    pushVITLPatient: objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(['pushVITLPatient']), info: objectValidator({}, { emptyOk: true }) })),
    "Puppeteer: Start Agent": objectValidator(__assign(__assign({}, sharedAutomationActionValidators), { type: exactMatchValidator(["Puppeteer: Start Agent"]), info: sendWebhookInfoValidator })),
});
export var journeyContextValidator = objectValidator({
    calendarEventId: mongoIdStringOptional,
    formResponseId: mongoIdStringOptional,
    purchaseId: mongoIdStringOptional,
    templateId: mongoIdStringOptional,
    orderId: mongoIdStringOptional,
    observationId: mongoIdStringOptional,
    phoneCallId: mongoIdStringOptional,
    smsId: mongoIdStringOptional,
    chatId: mongoIdStringOptional,
    emailId: mongoIdStringOptional,
    formGroupId: mongoIdStringOptional,
    publicIdentifier: stringValidatorOptional,
    databaseRecordId: mongoIdStringOptional,
    databaseRecordCreator: mongoIdStringOptional,
    eligibilityResultId: mongoIdStringOptional,
    fileId: mongoIdStringOptional,
    chatRoomId: mongoIdStringOptional,
    twilioNumber: stringValidatorOptionalEmptyOkay,
    ticketThreadId: mongoIdStringOptional,
    ticketThreadCommentId: mongoIdStringOptional,
    medicationId: mongoIdStringOptional,
    faxLogId: mongoIdStringOptional,
    // Stripe subscription cancellation snapshot — a Stripe id (sub_...), not a Mongo id, and a
    // millisecond timestamp. nonNegNumber's upper bound is year 2286, which covers any cancel date.
    stripeSubscriptionId: stringValidator100Optional,
    stripeSubscriptionCancelAt: nonNegNumberValidatorOptional,
    stripeSubscriptionCancelAtPeriodEnd: booleanValidatorOptional,
});
export var relatedRecordValidator = objectValidator({
    type: stringValidator100,
    id: stringValidator100,
    creator: mongoIdStringOptional,
    environment: stringValidatorOptional,
});
export var listOfRelatedRecordsValidator = listValidatorEmptyOk(relatedRecordValidator);
export var relatedRecordsValidatorOptional = listValidatorOptionalOrEmptyOk(relatedRecordValidator);
export var minimumShouldMatchValidatorOptional = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        o.isNumber = true;
        return build_validator(function (value) {
            var number = Number(value);
            if (!Number.isInteger(number) || number < 0 || number > 100) {
                throw new Error(o.errorMessage || "Expecting an integer from 0 to 100");
            }
            return number;
        }, __assign(__assign({}, optionsWithDefaults(__assign({ isOptional: true }, o))), { listOf: false }));
    },
    getExample: function () { return 1; },
    getType: getTypeNumber,
};
export var searchOptionsValidator = objectValidator({
    query: stringValidator100,
    minSearchScore: nonNegNumberValidatorOptional,
    minimumShouldMatch: minimumShouldMatchValidatorOptional,
});
export var notificationPreferenceValidator = objectValidator({
    email: booleanValidatorOptional,
    browser: booleanValidatorOptional,
});
export var notificationPreferencesValidator = objectAnyFieldsValidator(notificationPreferenceValidator);
// keys: <=250 chars; values: boolean OR string <=250 chars.
// boolean listed FIRST in orValidator so real booleans aren't coerced to strings.
// isOptional is required on the orValidator: without it, orValidator's outer
// build_validator falsy-guard (validation.ts:527) rejects a `false` value as
// "missing value" before the inner boolean branch ever runs (a `true` value is
// truthy and slips through, so the bug only manifests for `false`).
// Named userPortalSettingsValidator to avoid collision with the existing
// (organization) portalSettingsValidator below.
export var userPortalSettingsValidator = indexableValidator(stringValidator250, orValidator({ boolean: booleanValidator, string: stringValidator250 }, { isOptional: true }));
// User.preferences: generic bag for frontend-only per-user settings. Same shape as
// User.portalSettings, but redacted from endusers (see the users block in schema.ts).
export var userPreferencesValidator = userPortalSettingsValidator;
// A list branch that rejects the WHOLE value when any element is not a string, before
// build_validator's list handling gets to hide the problem. That filter is
// `values.filter(a => !!a || (a === 0 && isNumber))`, which silently DROPS falsey elements: without
// this guard `[0]` stored `[]` and `['a', 0, 'b']` stored `['a', 'b']`.
// (An empty-string element is still dropped by the same filter — `['a', '']` stores `['a']` — which
// is what every other list validator in this file does and is harmless for a settings list.)
var strictStringListValidator = function (elementValidator) { return ({
    validate: (function (o) {
        if (o === void 0) { o = {}; }
        var escape = listValidatorOptionalOrEmptyOk(elementValidator).validate(o);
        return function (value) {
            if (!Array.isArray(value))
                throw new Error("Expecting a list of strings");
            if (value.some(function (v) { return typeof v !== 'string'; }))
                throw new Error("Expecting a list of strings");
            return escape(value);
        };
    }),
    getExample: function () { return [elementValidator.getExample()]; },
    getType: function () { return [elementValidator.getExample()]; },
}); };
// numberValidator coerces with Number(), so as the last branch of an orValidator it claims whatever
// no earlier branch wanted and invents a value for it: `Number([1])` is 1, `Number(['x'.repeat(251)])`
// is NaN but `Number(['0'.repeat(251)])` is 0. Requiring an actual number keeps the coercion from
// rescuing a value that every other branch rejected. Numeric strings are unaffected: the string
// branch runs first and stores them as strings.
var strictNumberValidator = __assign(__assign({}, numberValidator), { validate: (function (o) {
        if (o === void 0) { o = {}; }
        var escape = numberValidator.validate(o);
        return function (value) {
            if (typeof value !== 'number')
                throw new Error("Expecting a number");
            return escape(value);
        };
    }) });
// FormField.settings: open, string-keyed bag of per-field settings. Key-generic by design — no
// per-key rules — so a form frontend can add keys without a schema release. Same shape as
// userPortalSettingsValidator, widened to numbers and string lists.
//
// Two things here are load-bearing, and dropping either rejects legitimate values as 'missing value':
//   - `isOptional` on the orValidator, so the outer build_validator lets `false`, `0` and `''`
//     through to the branches instead of failing them as missing.
//   - an empty-ok list validator, so `[]` is accepted rather than "list is empty".
//
// A branch that throws falls through to the next one, so every branch has to reject what it is not
// rather than coerce it, or it claims values meant for nobody. escapeString throws on non-strings;
// the two strict* validators above are why the list and number branches now do the same.
//
// booleanValidator is the one exception, inherited from userPortalSettingsValidator: it coerces the
// STRINGS 'true' and 'false', which is why branch ORDER is load-bearing and boolean must stay ahead
// of string. Those two words are therefore the only values that do not read back as their own type.
// Harmless for every key here; worth knowing before adding a key whose string values could be
// either word.
export var formFieldSettingsValidator = indexableValidator(stringValidator250, orValidator({
    boolean: booleanValidator,
    string: stringValidator250,
    // stringValidator250 per element, deliberately, so the 250-char cap is the same whether a value
    // arrives as a string or as one element of a list. The off-the-shelf
    // listOfStringsValidatorOptionalOrEmptyOk validates elements with the plain stringValidator
    // (1000 chars), which would make the cap depend on the shape rather than the value — and this
    // document is served to every enduser through info_for_access_code.
    stringList: strictStringListValidator(stringValidator250),
    number: strictNumberValidator,
}, { isOptional: true }));
export var FHIRObservationCategoryValidator = exactMatchValidator(['vital-signs', 'laboratory']);
var _FHIR_OBSERVATION_STATUS_CODES = {
    "entered-in-error": '',
    amended: '',
    cancelled: '',
    corrected: '',
    final: '',
    preliminary: '',
    registered: '',
    unknown: '',
};
export var FHIR_OBSERVATION_STATUS_CODES = Object.keys(_FHIR_OBSERVATION_STATUS_CODES);
export var FHIRObservationStatusCodeValidator = exactMatchValidator(FHIR_OBSERVATION_STATUS_CODES);
export var FHIRObservationValueValidator = objectValidator({
    unit: stringValidator,
    value: numberValidator,
});
export var observationComponentsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    code: objectValidator({
        text: stringValidator,
        coding: listValidatorOptionalOrEmptyOk(objectValidator({
            system: stringValidator,
            code: stringValidator,
            display: stringValidatorOptional,
        })),
    }, { emptyOk: false }),
    valueQuantity: FHIRObservationValueValidator,
}));
export var previousFormFieldValidator = orValidator({
    root: objectValidator({
        type: exactMatchValidator(['root']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    "after": objectValidator({
        type: exactMatchValidator(['after']),
        info: objectValidator({ fieldId: mongoIdStringRequired }, { emptyOk: false }),
    }),
    "previousEquals": objectValidator({
        type: exactMatchValidator(['previousEquals']),
        info: objectValidator({
            fieldId: mongoIdStringRequired,
            equals: stringValidator250,
        }, { emptyOk: false }),
    }),
    "compoundLogic": objectValidator({
        type: exactMatchValidator(['compoundLogic']),
        info: objectValidator({
            fieldId: mongoIdStringRequired,
            priority: numberValidator,
            label: stringValidatorOptionalEmptyOkay,
            condition: compoundFilterValidator,
        }, { emptyOk: false }),
    }),
});
export var previousFormFieldsValidator = listValidatorEmptyOk(previousFormFieldValidator);
export var portalSettingsValidator = objectValidator({
    authentication: objectValidator({
        landingTitle: stringValidator1000Optional,
        landingGraphic: stringValidator1000Optional,
        landingLogo: stringValidator1000Optional,
        loginDescription: stringValidator1000Optional,
        loginGraphic: stringValidator1000Optional,
        loginTitle: stringValidator1000Optional,
        loginBottomHTML: stringValidator5000OptionalEmptyOkay,
        registerDescription: stringValidator1000Optional,
        registerGraphic: stringValidator1000Optional,
        registerTitle: stringValidator1000Optional,
        hideRegister: booleanValidatorOptional,
        dontPromptSetPassword: booleanValidatorOptional,
        requireOTP: booleanValidatorOptional,
        requireOTPAfterPassword: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true, }),
    communication: objectValidator({
        allowEnduserInitiatedChat: booleanValidatorOptional,
        allowChatCareTeamSelection: booleanValidatorOptional,
        sendEmailNotificationsToEnduser: booleanValidatorOptional,
        sendSMSNotificationsToEnduser: booleanValidatorOptional,
        enduserInitiatedChatDefaultSubject: stringValidator5000OptionalEmptyOkay,
        showFloatingChatIcon: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    orders: objectValidator({
        customOrderTrackingURL: stringValidatorOptionalEmptyOkay,
    }, { isOptional: true, emptyOk: true }),
    documents: objectValidator({
        hideMissingAnswers: booleanValidatorOptional,
        availableFormsTitle: stringValidatorOptionalEmptyOkay,
        outstandingFormsTitle: stringValidatorOptionalEmptyOkay,
        hidePinnedFormStartsFromOutstandingBanner: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true }),
    hideSettingsPage: booleanValidatorOptional,
});
export var customPoliciesValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    title: stringValidator1000,
    url: stringValidator1000,
}));
export var organizationThemeValidator = objectValidator({
    logoURL: stringValidatorOptional,
    themeColor: stringValidatorOptional,
    themeColorSecondary: stringValidatorOptional,
    name: stringValidator250,
    subdomain: stringValidator250,
    businessId: mongoIdStringRequired,
    faviconURL: stringValidator250,
    customPortalURL: stringValidator250,
    portalSettings: portalSettingsValidator,
    organizationIds: listOfStringsValidatorOptionalOrEmptyOk,
    customPrivacyPolicy: stringValidatorOptional,
    customTermsOfService: stringValidatorOptional,
    customPoliciesVersion: stringValidatorOptional,
    requireCustomTermsOnMagicLink: booleanValidatorOptional,
    customPolicies: customPoliciesValidator,
    hasConnectedVital: booleanValidatorOptional,
    brandId: mongoIdStringOptional,
    portalV2SchemaURL: stringValidatorOptional,
    disablePublicRegistration: booleanValidatorOptional,
    disablePhoneLogin: booleanValidatorOptional,
});
var _MANAGED_CONTENT_RECORD_TYPES = {
    Article: '',
    PDF: '',
    Video: '',
};
export var MANAGED_CONTENT_RECORD_TYPES = Object.keys(_MANAGED_CONTENT_RECORD_TYPES);
export var managedContentRecordTypeValidator = exactMatchValidator(MANAGED_CONTENT_RECORD_TYPES);
var _MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES = {
    'All': '',
    'By Tags': '',
    Manual: '',
    Individual: '',
};
export var MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES = Object.keys(_MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES);
export var managedContentRecordAssignmentTypeValidator = exactMatchValidator(MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES);
export var passwordValidator = {
    getExample: getExampleString,
    getType: getTypeString,
    validate: (function (o) { return build_validator(function (password) {
        var _a, _b, _c, _d, _e, _f, _g, _h;
        if (typeof password !== 'string') {
            throw new Error("Password must be a string");
        }
        if (password.length < 8) {
            throw new Error("Password must be at least 8 characters long");
        }
        if (((_b = (_a = password.match(/[a-z]/g)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) < 1 // 1 lowercase
            || (((_d = (_c = password.match(/[A-Z]/g)) === null || _c === void 0 ? void 0 : _c.length) !== null && _d !== void 0 ? _d : 0) < 1 // 1 uppercase
                && ((_f = (_e = password.match(/[0-9]/g)) === null || _e === void 0 ? void 0 : _e.length) !== null && _f !== void 0 ? _f : 0) < 1 // 1 number
                && ((_h = (_g = password.match(/[^a-zA-Z0-9]/g)) === null || _g === void 0 ? void 0 : _g.length) !== null && _h !== void 0 ? _h : 0) < 1 // 1 special character
            )) {
            console.error('bad password regex');
            throw new Error('Password must included 1 uppercase letter, 1 number, or 1 symbol');
        }
        return password;
    }, __assign(__assign({}, o), { listOf: false, emptyStringOk: false })); }),
};
export var flowchartUIValidator = objectValidator({
    x: numberValidator,
    y: numberValidator,
}, { emptyOk: true });
export var integrationAuthenticationsValidator = objectValidator({
    type: exactMatchValidator(['oauth2', 'apiKey']),
    info: objectValidator({
        access_token: stringValidator250,
        refresh_token: stringValidator250,
        scope: stringValidator25000EmptyOkay,
        expiry_date: nonNegNumberValidator,
        token_type: exactMatchValidator(['Bearer']),
        external_id: stringValidatorOptional,
        state: stringValidatorOptional,
        email: emailValidatorOptional,
    }),
});
var _TABLE_INPUT_TYPES = {
    Date: '',
    Text: '',
    Select: '',
    Database: '',
};
export var TABLE_INPUT_TYPES = Object.keys(_TABLE_INPUT_TYPES);
export var tableInputTypesValidator = exactMatchValidator(TABLE_INPUT_TYPES);
export var tableInputChoiceValidator = orValidator({
    Text: objectValidator({
        type: exactMatchValidator(['Text']),
        label: stringValidator1000,
        info: optionalEmptyObjectValidator,
    }),
    Date: objectValidator({
        type: exactMatchValidator(['Date']),
        label: stringValidator1000,
        info: optionalEmptyObjectValidator,
    }),
    Select: objectValidator({
        type: exactMatchValidator(['Select']),
        label: stringValidator1000,
        info: objectValidator({
            choices: listOfStringsValidator,
        }),
    }),
    Database: objectValidator({
        type: exactMatchValidator(['Database']),
        label: stringValidator1000,
        info: objectValidator({
            databaseId: mongoIdStringRequired,
            databaseLabel: stringValidator1000,
        }),
    }),
});
export var formFieldFeedbackValidator = objectValidator({
    ifEquals: stringValidator,
    display: stringValidator,
});
export var formFieldOptionDetailsValidator = objectValidator({
    option: stringValidator,
    description: stringValidator5000Optional,
    showCondition: compoundFilterValidator,
});
export var formFieldOptionsValidator = objectValidator({
    default: stringValidatorOptional,
    bookingPageId: stringValidatorOptional,
    tableChoices: listValidatorOptionalOrEmptyOk(tableInputChoiceValidator),
    choices: listOfStringsValidatorOptionalOrEmptyOk,
    optionDetails: listValidatorOptionalOrEmptyOk(formFieldOptionDetailsValidator),
    radioChoices: listOfStringsValidatorOptionalOrEmptyOk,
    canvasCodings: listValidatorOptionalOrEmptyOk(canvasCodingValidator),
    openLoopValueType: exactMatchValidatorOptional(['integer', 'decimal']),
    from: numberValidatorOptional,
    to: numberValidatorOptional,
    other: booleanValidatorOptional,
    radio: booleanValidatorOptional,
    pdfAttachment: stringValidator5000Optional,
    subFields: listValidatorOptionalOrEmptyOk(objectValidator({
        id: mongoIdStringRequired,
    })),
    validFileTypes: listOfStringsValidatorOptionalOrEmptyOk,
    maxFileSize: numberValidatorOptional,
    hideFromPortal: booleanValidatorOptional,
    productIds: listOfStringsValidatorOptionalOrEmptyOk,
    chargeImmediately: booleanValidatorOptional,
    saveCardOnFile: booleanValidatorOptional,
    signatureUrl: httpsEmbedLinkValidatorOptional,
    maxLength: numberValidatorOptional,
    minLength: numberValidatorOptional,
    repeat: booleanValidatorOptional,
    databaseId: mongoIdStringOptional,
    databaseLabel: stringValidatorOptionalEmptyOkay,
    databaseLabels: listOfStringsValidatorOptionalOrEmptyOk,
    filterByEnduserState: booleanValidatorOptional,
    databaseFilter: objectValidator({
        databaseLabel: stringValidator1000Optional,
        fieldId: mongoIdStringOptional,
    }, { isOptional: true, emptyOk: true }),
    useDatePicker: booleanValidatorOptional,
    sharedIntakeFields: listOfStringsValidatorOptionalOrEmptyOk,
    hiddenDefaultFields: listOfStringsValidatorOptionalOrEmptyOk,
    copyResponse: booleanValidatorOptional,
    disableGoBack: booleanValidatorOptional,
    disableNext: booleanValidatorOptional,
    canvasConsentCategory: objectValidator({
        code: stringValidator,
        display: stringValidator,
        system: stringValidator,
    }, { isOptional: true, emptyOk: true }),
    canvasDocumentCoding: objectValidator({
        code: stringValidator,
        system: stringValidator,
    }, { isOptional: true, emptyOk: true }),
    canvasDocumentType: objectValidator({
        code: stringValidator,
        system: stringValidator,
        display: stringValidator,
    }, { isOptional: true, emptyOk: true }),
    canvasDocumentComment: stringValidatorOptional,
    canvasReviewMode: stringValidatorOptional,
    customPriceMessage: stringValidatorOptional,
    billingProvider: stringValidatorOptional,
    addressFields: listOfStringsValidatorOptionalOrEmptyOk,
    validStates: listOfStringsValidatorOptionalOrEmptyOk,
    autoAdvance: booleanValidatorOptional,
    autoSubmit: booleanValidatorOptional,
    userTags: listOfStringsValidatorOptionalOrEmptyOk,
    userFilterTags: listOfStringsValidatorOptionalOrEmptyOk,
    prefillSignature: booleanValidatorOptional,
    prefillCurrentDate: booleanValidatorOptional,
    requirePredefinedInsurer: booleanValidatorOptional,
    bridgeServiceTypeIds: listOfStringsValidatorOptionalOrEmptyOk,
    bridgeEligibilityType: exactMatchValidatorOptional(['Soft', 'Hard']),
    useBridgeEligibilityResult: booleanValidatorOptional,
    candidServiceCode: stringValidatorOptional,
    candidNPI: stringValidatorOptional,
    stediServiceCode: stringValidatorOptional,
    stediNPI: stringValidatorOptional,
    includeGroupNumber: booleanValidatorOptional,
    holdAppointmentMinutes: numberValidatorOptional,
    rangeStepSize: numberValidatorOptional,
    redirectFormId: mongoIdStringOptional,
    redirectFormGroupId: mongoIdStringOptional,
    redirectExternalUrl: stringValidatorOptional,
    customTypeId: mongoIdStringOptional,
    groupPadding: numberValidatorOptional,
    saveIntakeOnPartial: booleanValidatorOptional,
    max: numberValidatorOptional,
    min: numberValidatorOptional,
    minDateOffsetMs: numberValidatorOptional,
    maxDateOffsetMs: numberValidatorOptional,
    stripeKey: stringValidatorOptionalEmptyOkay,
    stripeProductSelectionMode: booleanValidatorOptional,
    productConditions: listValidatorOptionalOrEmptyOk(objectValidator({
        productId: mongoIdStringRequired,
        showCondition: compoundFilterValidator,
    })),
    stripeCouponCodes: listOfStringsValidatorOptionalOrEmptyOk,
    useStripeEmbeddedCheckout: booleanValidatorOptional,
    dataSource: stringValidatorOptionalEmptyOkay,
    esignatureTermsCompanyName: stringValidatorOptionalEmptyOkay,
    observationCode: stringValidatorOptionalEmptyOkay,
    observationDisplay: stringValidatorOptionalEmptyOkay,
    observationUnit: stringValidatorOptionalEmptyOkay,
    // empty must round-trip, so clearing the Vitals chart unit select persists as "off"
    vitalUnit: stringValidatorOptionalEmptyOkay,
    autoUploadFiles: booleanValidatorOptional,
    chargebeeEnvironment: stringValidatorOptional,
    chargebeeBusinessEntityId: stringValidatorOptional,
    chargebeePlanId: stringValidatorOptional,
    chargebeeItemId: stringValidatorOptional,
    chargebeeCollectPaymentMethodOnly: booleanValidatorOptional,
    chargebeeCouponIds: listOfStringsValidatorOptionalOrEmptyOk,
    relatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
    elationHistoryType: stringValidatorOptional,
    elationIsAllergy: booleanValidatorOptional,
    elationAppendToNote: booleanValidatorOptional,
    elationAppendToNotePrefix: stringValidatorOptionalEmptyOkay,
    allowAddToDatabase: booleanValidatorOptional,
    historicalDataSources: listValidatorOptionalOrEmptyOk(objectValidator({
        type: exactMatchValidator(['Observations', 'Medications']),
        limit: numberValidatorOptional,
        filter: objectAnyFieldsAnyValuesValidator,
    })),
});
export var blockStyleValidator = objectValidator({
    width: numberValidatorOptional,
    height: numberValidatorOptional,
    backgroundColor: stringValidatorOptional,
    borderColor: stringValidatorOptional,
    borderWidth: numberValidatorOptional,
    textColor: stringValidatorOptional,
}, { isOptional: true, emptyOk: true });
var blockUnionValidator = orValidator({
    h1: objectValidator({
        type: exactMatchValidator(['h1']),
        info: objectValidator({
            text: stringValidator5000EmptyOkay,
        }),
        style: blockStyleValidator,
    }),
    h2: objectValidator({
        type: exactMatchValidator(['h2']),
        info: objectValidator({
            text: stringValidator5000EmptyOkay,
        }),
        style: blockStyleValidator,
    }),
    html: objectValidator({
        type: exactMatchValidator(['html']),
        info: objectValidator({
            html: stringValidator25000EmptyOkay,
        }),
        style: blockStyleValidator,
    }),
    'raw-html': objectValidator({
        type: exactMatchValidator(['raw-html']),
        info: objectValidator({
            html: stringValidator25000EmptyOkay,
        }),
        style: blockStyleValidator,
    }),
    image: objectValidator({
        type: exactMatchValidator(['image']),
        info: objectValidator({
            link: httpsEmbedLinkValidatorEmptyOkay,
            name: stringValidatorOptional,
            alt: stringValidatorOptional,
            height: numberValidatorOptional,
            maxHeight: numberValidatorOptional,
            width: numberValidatorOptional,
            maxWidth: numberValidatorOptional,
        }),
        style: blockStyleValidator,
    }),
    pdf: objectValidator({
        type: exactMatchValidator(['pdf']),
        info: objectValidator({
            link: httpsEmbedLinkValidatorEmptyOkay,
            name: stringValidatorOptional,
            alt: stringValidatorOptional,
            height: numberValidatorOptional,
            maxHeight: numberValidatorOptional,
            width: numberValidatorOptional,
            maxWidth: numberValidatorOptional,
        }),
        style: blockStyleValidator,
    }),
    youtube: objectValidator({
        type: exactMatchValidator(['youtube']),
        info: objectValidator({
            link: httpsEmbedLinkValidatorEmptyOkay,
            name: stringValidatorOptional,
            alt: stringValidatorOptional,
            height: numberValidatorOptional,
            maxHeight: numberValidatorOptional,
            width: numberValidatorOptional,
            maxWidth: numberValidatorOptional,
        }),
        style: blockStyleValidator,
    }),
    iframe: objectValidator({
        type: exactMatchValidator(['iframe']),
        info: objectValidator({
            link: httpsEmbedLinkValidatorEmptyOkay,
            name: stringValidatorOptional,
            alt: stringValidatorOptional,
            height: numberValidatorOptional,
            maxHeight: numberValidatorOptional,
            width: numberValidatorOptional,
            maxWidth: numberValidatorOptional,
        }),
        style: blockStyleValidator,
    }),
    "content-link": objectValidator({
        type: exactMatchValidator(["content-link"]),
        info: objectValidator({
            recordId: mongoIdStringRequired,
        }),
        style: blockStyleValidator,
    }),
});
// Block types whose `info.link` is the address of an embedded frame or document
var HTTPS_LINK_BLOCK_TYPES = ['image', 'pdf', 'youtube', 'iframe'];
// blockUnionValidator tries each block shape and reports only a generic mismatch, so the link rule is
// checked first here, where its own message can reach the caller.
export var blockValidator = __assign(__assign({}, blockUnionValidator), { validate: (function (o) {
        var validate_block = blockUnionValidator.validate(o);
        return function (value) {
            var block = value;
            if (is_object(block) && HTTPS_LINK_BLOCK_TYPES.includes(block.type)
                && is_object(block.info) && typeof block.info.link === 'string') {
                httpsEmbedLinkValidatorEmptyOkay.validate()(block.info.link);
            }
            return validate_block(value);
        };
    }) });
var _BLOCK_TYPES = {
    h1: '',
    h2: '',
    html: '',
    'raw-html': '',
    image: '',
    pdf: '',
    youtube: '',
    iframe: '',
    "content-link": '',
};
export var BLOCK_TYPES = Object.keys(_BLOCK_TYPES);
export var blockTypeValidator = exactMatchValidator(BLOCK_TYPES);
export var is_block_type = function (type) { return BLOCK_TYPES.includes(type); };
export var blocksValidator = listValidatorEmptyOk(blockValidator);
var _DATABASE_RECORD_FIELD_TYPES = {
    Text: '',
    "Text Long": '',
    "Text List": '',
    Number: '',
    Address: '',
    'Multiple Select': '',
    Email: '',
    Phone: '',
    Date: '',
    Dropdown: '',
    Timestamp: '',
};
export var DATABASE_RECORD_FIELD_TYPES = Object.keys(_DATABASE_RECORD_FIELD_TYPES);
export var databaseRecordFieldTypeValidator = exactMatchValidator(DATABASE_RECORD_FIELD_TYPES);
export var is_database_record_field_type = function (type) { return DATABASE_RECORD_FIELD_TYPES.includes(type); };
export var databaseFieldValidator = orValidator({
    Text: objectValidator({
        type: exactMatchValidator(['Text']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    Email: objectValidator({
        type: exactMatchValidator(['Email']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    Phone: objectValidator({
        type: exactMatchValidator(['Phone']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Text Long': objectValidator({
        type: exactMatchValidator(['Text Long']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Text List': objectValidator({
        type: exactMatchValidator(['Text List']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Number': objectValidator({
        type: exactMatchValidator(['Number']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Address': objectValidator({
        type: exactMatchValidator(['Address']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Multiple Select': objectValidator({
        type: exactMatchValidator(['Multiple Select']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
            options: listOfStringsValidatorEmptyOk,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Dropdown': objectValidator({
        type: exactMatchValidator(['Dropdown']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
            options: listOfStringsValidatorEmptyOk,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Timestamp': objectValidator({
        type: exactMatchValidator(['Timestamp']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
    'Date': objectValidator({
        type: exactMatchValidator(['Date']),
        label: stringValidator250,
        showConditions: optionalAnyObjectValidator,
        hideFromTable: booleanValidatorOptional,
        wrap: stringValidatorOptional,
        required: booleanValidatorOptional,
        trimStrings: booleanValidatorOptional,
        options: objectValidator({
            width: stringValidatorOptionalEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
    }),
});
export var databaseFieldsValidator = listValidator(databaseFieldValidator);
export var databaseRecordValueValidator = orValidator({
    Text: objectValidator({
        type: exactMatchValidator(['Text']),
        value: stringValidator5000OptionalEmptyOkay,
        label: stringValidator250,
    }),
    Phone: objectValidator({
        type: exactMatchValidator(['Phone']),
        value: phoneValidatorOptional,
        label: stringValidator250,
    }),
    Email: objectValidator({
        type: exactMatchValidator(['Email']),
        value: emailValidatorOptional,
        label: stringValidator250,
    }),
    'Text Long': objectValidator({
        type: exactMatchValidator(['Text Long']),
        value: stringValidator5000OptionalEmptyOkay,
        label: stringValidator250,
    }),
    'Text List': objectValidator({
        type: exactMatchValidator(['Text List']),
        value: listOfStringsValidatorOptionalOrEmptyOk,
        label: stringValidator250,
    }),
    'Number': objectValidator({
        type: exactMatchValidator(['Number']),
        value: numberValidatorOptional,
        label: stringValidator250,
    }),
    'Address': objectValidator({
        type: exactMatchValidator(['Address']),
        value: addressOptionalValidator,
        label: stringValidator250,
    }),
    'Multiple Select': objectValidator({
        type: exactMatchValidator(['Multiple Select']),
        value: listOfStringsValidatorOptionalOrEmptyOk,
        label: stringValidator250,
    }),
    'Dropdown': objectValidator({
        type: exactMatchValidator(['Dropdown']),
        value: stringValidatorOptional,
        label: stringValidator250,
    }),
    'Date': objectValidator({
        type: exactMatchValidator(['Date']),
        value: stringValidatorOptional,
        label: stringValidator250,
    }),
    'Timestamp': objectValidator({
        type: exactMatchValidator(['Timestamp']),
        value: stringValidatorOptional,
        label: stringValidator250,
    }),
});
export var databaseRecordValuesValidator = listValidator(databaseRecordValueValidator);
export var organizationAccessValidator = objectValidator({
    create: booleanValidatorOptional,
    update: booleanValidatorOptional,
    read: booleanValidatorOptional,
    delete: booleanValidatorOptional,
});
var _PORTAL_PAGES = {
    "Care Plan": true,
    "Appointment Booking": true,
    Documents: true,
    Education: true,
    Home: true,
    Community: true,
    Communications: true,
    "My Events": true,
    Orders: true,
    Vitals: true,
};
export var PORTAL_PAGES = Object.keys(_PORTAL_PAGES);
export var portalPageValidator = exactMatchValidator(PORTAL_PAGES);
var _FORM_TYPES = {
    note: true,
    enduserFacing: true,
};
export var FORM_TYPES = Object.keys(_FORM_TYPES);
export var formTypeValidator = exactMatchValidator(FORM_TYPES);
export var portalBlockValidator = orValidator({
    carePlan: objectValidator({
        type: exactMatchValidator(['carePlan']),
        info: objectValidator({}, { emptyOk: true })
    }),
    education: objectValidator({
        type: exactMatchValidator(['education']),
        info: objectValidator({}, { emptyOk: true })
    }),
    Events: objectValidator({
        type: exactMatchValidator(['Events']),
        info: objectValidator({}, { emptyOk: true })
    }),
    careTeam: objectValidator({
        type: exactMatchValidator(['careTeam']),
        info: objectValidator({
            title: stringValidator,
            roles: listOfStringsValidatorOptionalOrEmptyOk,
            showAll: booleanValidatorOptional,
            hideContactButton: booleanValidatorOptional,
            // members: listValidatorEmptyOk(
            //   objectValidator<CareTeamMemberPortalCustomizationInfo>({
            //     title: stringValidator(),
            //     role: stringValidator({ isOptional: true }),
            //   })()
            // )()
        })
    }),
    text: objectValidator({
        type: exactMatchValidator(['text']),
        info: objectValidator({
            text: stringValidator5000,
        })
    }),
    chat: objectValidator({
        type: exactMatchValidator(['chat']),
        info: objectValidator({}, { emptyOk: true })
    }),
    "Manage Subscription Button": objectValidator({
        type: exactMatchValidator(['Manage Subscription Button']),
        info: objectValidator({}, { emptyOk: true })
    }),
    "Orders": objectValidator({
        type: exactMatchValidator(['Orders']),
        info: objectValidator({}, { emptyOk: true })
    }),
    HTML: objectValidator({
        type: exactMatchValidator(['HTML']),
        info: objectValidator({
            html: stringValidator25000,
        })
    }),
    pinnedForms: objectValidator({
        type: exactMatchValidator(['pinnedForms']),
        info: objectValidator({
            title: stringValidatorOptional,
            formIds: listOfMongoIdStringValidatorEmptyOk,
        })
    }),
    "Appointment Booking Pages": objectValidator({
        type: exactMatchValidator(['Appointment Booking Pages']),
        info: objectValidator({}, { emptyOk: true })
    }),
});
export var portalBlocksValidator = listValidatorEmptyOk(portalBlockValidator);
var _PORTAL_BLOCK_TYPES = {
    carePlan: '',
    careTeam: '',
    education: '',
    text: '',
    Events: '',
    chat: '',
    "Manage Subscription Button": '',
    Orders: '',
    HTML: '',
    pinnedForms: '',
    "Appointment Booking Pages": '',
};
export var PORTAL_BLOCK_TYPES = Object.keys(_PORTAL_BLOCK_TYPES);
export var portalTypeValidator = exactMatchValidator(PORTAL_BLOCK_TYPES);
export var enduserTaskForEventValidator = objectValidator({
    id: mongoIdStringRequired,
    enduserId: mongoIdStringRequired,
});
export var enduserTasksForEventValidator = listValidatorEmptyOk(enduserTaskForEventValidator);
export var enduserFormResponseForEventValidator = objectValidator({
    enduserId: mongoIdStringRequired,
    formId: mongoIdStringRequired,
    accessCode: stringValidator1000,
});
export var enduserFormResponsesForEventValidator = listValidatorEmptyOk(enduserFormResponseForEventValidator);
export var genericUnitWithQuantityValidator = objectValidator({
    value: numberOrStringValidatorEmptyOkay,
    unit: stringValidator1000,
});
export var stateCredentialValidator = objectValidator({
    expiresAt: dateValidatorOptional,
    licenseId: stringValidatorOptionalEmptyOkay,
    state: stateValidator,
});
export var stateCredentialsValidator = listValidatorEmptyOk(stateCredentialValidator);
export var baseAvailabilityBlockValidator = objectValidator({
    durationInMinutes: nonNegNumberValidator,
    startTimeInMS: nonNegNumberValidator,
    userId: mongoIdStringRequired,
    externalId: stringValidatorOptionalEmptyOkay,
    priority: numberValidatorOptional,
});
export var baseAvailabilityBlocksValidator = listValidatorEmptyOk(baseAvailabilityBlockValidator);
var monthlyOccurrenceValidator = {
    validate: function (o) {
        if (o === void 0) { o = {}; }
        return build_validator(function (value) {
            if (![1, 2, 3, 4, 5].includes(value)) {
                throw new Error("Value must be one of 1, 2, 3, 4, 5");
            }
            return value;
        }, __assign(__assign({}, o), { listOf: false }));
    },
    getExample: function () { return 1; },
    getType: getTypeString,
};
export var monthlyRestrictionValidator = objectValidator({
    occurrences: listValidator(monthlyOccurrenceValidator),
});
export var monthlyRestrictionOptionalValidator = objectValidator({
    occurrences: listValidator(monthlyOccurrenceValidator),
}, { isOptional: true, emptyOk: true });
export var weeklyAvailabilityValidator = objectValidator({
    dayOfWeekStartingSundayIndexedByZero: nonNegNumberValidator,
    endTimeInMinutes: nonNegNumberValidator,
    startTimeInMinutes: nonNegNumberValidator,
    locationId: mongoIdStringOptional,
    locationIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    active: dateRangeOptionalValidator,
    validTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    intervalInMinutes: numberValidatorOptional,
    priority: numberValidatorOptional,
    bufferStartMinutes: numberValidatorOptional,
    monthlyRestriction: monthlyRestrictionOptionalValidator,
});
export var weeklyAvailabilitiesValidator = listValidatorEmptyOk(weeklyAvailabilityValidator);
export var calendarEventLimitValidator = objectValidator({
    templateId: mongoIdStringRequired,
    otherTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    period: nonNegNumberValidator,
    limit: nonNegNumberValidator,
});
export var calendarEventLimitsValidator = listValidatorEmptyOk(calendarEventLimitValidator);
export var timezoneValidator = exactMatchValidator(Object.keys(TIMEZONE_MAP));
export var timezoneValidatorOptional = exactMatchValidator(Object.keys(TIMEZONE_MAP), { isOptional: true });
export var accessValidator = exactMatchValidator([
    ALL_ACCESS, DEFAULT_ACCESS, ASSIGNED_ACCESS, NO_ACCESS,
]);
var _CUSTOM_ENDUSER_FIELD_TYPES = {
    "Select": true,
    "Multiple Select": true,
    "Text": true,
    "Multiple Text": true,
    "Date": true,
    "Auto Detect": true,
    Table: true,
    File: true,
    Number: true,
    Checkbox: true,
    "Database Select": true,
};
export var CUSTOM_ENDUSER_FIELD_TYPES = Object.keys(_CUSTOM_ENDUSER_FIELD_TYPES);
export var customEnduserFieldTypeValidator = exactMatchValidator(CUSTOM_ENDUSER_FIELD_TYPES);
var _AVAILABILITY_BLOCK_ENTITIES = {
    organization: true,
    user: true,
};
export var AVAILABILITY_BLOCK_ENTITIES = Object.keys(_AVAILABILITY_BLOCK_ENTITIES);
export var availabilityEntitiesValidator = exactMatchValidator(AVAILABILITY_BLOCK_ENTITIES);
export var indexUpdateValidator = objectValidator({
    id: mongoIdStringRequired,
    index: nonNegNumberValidator,
});
export var indexUpdatesValidator = listValidator(indexUpdateValidator);
export var customEnduserFieldValidator = orValidator({
    Select: objectValidator({
        type: exactMatchValidator(['Select']),
        info: objectValidator({
            options: listOfStringsValidator,
            other: booleanValidatorOptional,
        }),
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    "Multiple Select": objectValidator({
        type: exactMatchValidator(['Multiple Select']),
        info: objectValidator({
            options: listOfStringsValidator,
        }),
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    Text: objectValidator({
        type: exactMatchValidator(['Text']),
        info: optionalEmptyObjectValidator,
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    Number: objectValidator({
        type: exactMatchValidator(['Number']),
        info: optionalEmptyObjectValidator,
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    File: objectValidator({
        type: exactMatchValidator(['File']),
        info: optionalEmptyObjectValidator,
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    "Multiple Text": objectValidator({
        type: exactMatchValidator(["Multiple Text"]),
        info: optionalEmptyObjectValidator,
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    Date: objectValidator({
        type: exactMatchValidator(['Date']),
        info: optionalEmptyObjectValidator,
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    "Auto Detect": objectValidator({
        type: exactMatchValidator(["Auto Detect"]),
        info: optionalEmptyObjectValidator,
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    "Table": objectValidator({
        type: exactMatchValidator(["Table"]),
        info: objectValidator({
            columns: listValidator(tableInputChoiceValidator),
        }),
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    "Checkbox": objectValidator({
        type: exactMatchValidator(["Checkbox"]),
        info: optionalEmptyObjectValidator,
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
    "Database Select": objectValidator({
        type: exactMatchValidator(["Database Select"]),
        info: objectValidator({
            databaseId: mongoIdStringRequired,
            columns: listOfStringsValidator,
        }),
        field: stringValidator,
        required: booleanValidatorOptional,
        hiddenFromProfile: booleanValidatorOptional,
        requireConfirmation: booleanValidatorOptional,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
    }),
});
export var customEnduserFieldsValidatorOptionalOrEmpty = listValidatorOptionalOrEmptyOk(customEnduserFieldValidator);
export var buildInFieldsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    field: stringValidator100,
    label: stringValidator100,
    hidden: booleanValidatorOptional,
    required: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
}));
export var customDashboardViewValidator = (objectValidator({
    blocks: listValidatorOptionalOrEmptyOk(objectValidator({
        // any bounded string, so new block types don't require backend changes
        // (unrecognized types render as empty blocks client-side, same posture as customDashboardBlockValidator)
        type: stringValidator100,
        info: objectAnyFieldsAnyValuesValidator,
    }))
}, { isOptional: true, emptyOk: true }));
export var organizationSettingsValidator = objectValidator({
    endusers: objectValidator({
        disableMultipleChatRooms: booleanValidatorOptional,
        disableCalendarEventAutoAssignment: booleanValidatorOptional,
        disableAdhocFields: booleanValidatorOptional,
        autoReplyEnabled: booleanValidatorOptional,
        recordCalls: booleanValidatorOptional,
        transcribeCalls: booleanValidatorOptional,
        transcribeVoicemails: booleanValidatorOptional,
        copyCallRecordingsToFiles: booleanValidatorOptional,
        deleteTwilioRecordingsAfterCopy: booleanValidatorOptional,
        summarizeCallRecordings: booleanValidatorOptional,
        summarizeCallRecordingsPrompt: stringValidatorOptionalEmptyOkay,
        summarizeCallRecordingsMaxTokens: numberValidatorOptional,
        showFreeNote: booleanValidatorOptional,
        autoSaveFreeNote: booleanValidatorOptional,
        canDeleteFreeNote: booleanValidatorOptional,
        customFields: customEnduserFieldsValidatorOptionalOrEmpty,
        builtinFields: buildInFieldsValidator,
        tags: listOfStringsValidatorOptionalOrEmptyOk,
        transcribeCallInboundPlayback: stringValidatorOptionalEmptyOkay,
        sendSMSOnZoomStart: booleanValidatorOptional,
        enableGroupMMS: booleanValidatorOptional,
        enableAccessTags: booleanValidatorOptional,
        flaggedFileText: stringValidatorOptional,
        defaultPhoneNumber: stringValidatorOptional,
        showBulkFormInput: booleanValidatorOptional,
        autofillSignature: booleanValidatorOptional,
        showFullVitalsTab: booleanValidatorOptional,
        canMoveCalls: booleanValidatorOptional,
        canMoveSMS: booleanValidatorOptional,
        showDeleteCallRecordingOnTimeline: booleanValidatorOptional,
        inboxRepliesMarkRead: booleanValidatorOptional,
        recordCallAudioPlayback: stringValidatorOptional,
        dontRecordCallsToPhone: listOfStringsValidatorOptionalOrEmptyOk,
        disableAutoreplyForCustomEntities: booleanValidatorOptional,
        alwaysShowInsurance: booleanValidatorOptional,
        defaultToOutboundConferenceCall: booleanValidatorOptional,
        sharedInboxReadStatus: booleanValidatorOptional,
        dontMarkReadForAssigned: booleanValidatorOptional,
        matchEmailAndNames: booleanValidatorOptional,
        caseInsensitiveMatching: booleanValidatorOptional,
        disablePublicRegistration: booleanValidatorOptional,
        disablePublicFormStarts: booleanValidatorOptional,
        disablePublicBookingStarts: booleanValidatorOptional,
        disablePhoneLogin: booleanValidatorOptional,
        disablePortalLogin: booleanValidatorOptional,
        hideNotesFromComposeForm: booleanValidatorOptional,
        showSalesforceId: booleanValidatorOptional,
        loopQueueCallSound: booleanValidatorOptional,
        showOrdersInSidebar: booleanValidatorOptional,
        showDiagnoses: booleanValidatorOptional,
        requireObservationInvalidationReason: booleanValidatorOptional,
        showDeviceOrders: booleanValidatorOptional,
        showPrograms: booleanValidatorOptional,
        defaultHideFilesFromPortal: booleanValidatorOptional,
        hideUnorderedFullscriptMeds: booleanValidatorOptional,
        detailField: stringValidatorOptional,
        showDownloadCallRecordings: booleanValidatorOptional,
        launchDosespotWebhookURL: stringValidatorOptionalEmptyOkay,
        reverseTimeline: booleanValidatorOptional,
        delayedReadingIntervalInMS: numberValidatorOptional,
        createChatRoomWithBlankUserIds: booleanValidatorOptional,
        showAlternateEmailsEditor: booleanValidatorOptional,
        excludeCareTeamFromSearch: booleanValidatorOptional,
        showVideoCallsOnTimeline: booleanValidatorOptional,
        allowOverrideEmailUniqueness: booleanValidatorOptional,
        endPhoneCallWhenVideoJoined: booleanValidatorOptional,
    }, { isOptional: true }),
    tickets: objectValidator({
        defaultJourneyDueDateOffsetInMS: numberValidatorOptional,
        disableSnooze: booleanValidatorOptional,
        showCommunications: booleanValidatorOptional,
        showJourneys: booleanValidatorOptional,
        showMedications: booleanValidatorOptional,
        showObservations: booleanValidatorOptional,
        requireDueDate: booleanValidatorOptional,
        allowArchival: booleanValidatorOptional,
        returnToTicketsList: booleanValidatorOptional,
        dontAddToCareTeamOnTicketAssignment: booleanValidatorOptional,
    }, { isOptional: true }),
    calendar: objectValidator({
        dayStart: objectValidator({
            hour: numberValidator,
            minute: numberValidatorOptional,
            // timezone: timezoneValidator, // weird stuff happens at the boundaries with timezones, leave out for now
        }, { isOptional: true }),
        dayEnd: objectValidator({
            hour: numberValidator,
            minute: numberValidatorOptional,
            // timezone: timezoneValidator, // weird stuff happens at the boundaries with timezones, leave out for now
        }, { isOptional: true }),
        bookingStartOffset: objectValidator({
            month: numberValidatorOptional,
            day: numberValidatorOptional,
            hour: numberValidatorOptional,
        }, { isOptional: true }),
        bookingEndOffset: objectValidator({
            month: numberValidatorOptional,
            day: numberValidatorOptional,
            hour: numberValidatorOptional,
        }, { isOptional: true }),
        templateRequired: booleanValidatorOptional,
        locationRequired: booleanValidatorOptional,
        cancelReasons: listOfStringsValidatorOptionalOrEmptyOk,
        copyRemindersByDefault: booleanValidatorOptional,
        showMakeRecurringOnProfile: booleanValidatorOptional,
        hideProviderTab: booleanValidatorOptional,
    }, { isOptional: true }),
    dashboard: objectValidator({
        view: customDashboardViewValidator,
    }, { isOptional: true, emptyOk: true, }),
    users: objectValidator({
        sessionDurationInHours: numberValidatorOptional,
        enableResourceAccessTags: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true, }),
    integrations: objectValidator({
        vitalLabOrderPhysicianOptional: booleanValidatorOptional,
        syncLabResultObservations: booleanValidatorOptional,
        athenaAppointmentSyncJITSeconds: numberValidatorOptional,
    }, { isOptional: true, emptyOk: true, }),
    interface: objectValidator({
        dontPersistSearches: booleanValidatorOptional,
        showEndusersV2: booleanValidatorOptional,
        showInboxV2: booleanValidatorOptional,
        showDialerInTopbar: booleanValidatorOptional,
    }, { isOptional: true, emptyOk: true, }),
    timeTracking: objectValidator({
        enabled: booleanValidatorOptional,
        setAppointmentDurationOnTimeTrackClose: booleanValidatorOptional,
        inactivityThresholdInSeconds: numberValidatorOptional,
    }, { isOptional: true, emptyOk: true, }),
});
export var calendarEventPortalSettingsValidator = objectValidator({
    hideUsers: booleanValidatorOptional,
});
export var vitalComparisonValidator = orValidator({
    "Less Than": objectValidator({
        type: exactMatchValidator(['Less Than']),
        value: numberValidator,
    }),
    "Greater Than": objectValidator({
        type: exactMatchValidator(['Greater Than']),
        value: numberValidator,
    }),
    "Between": objectValidator({
        type: exactMatchValidator(['Between']),
        value: objectValidator({
            lower: numberValidator,
            upper: numberValidator,
        }),
    }),
});
export var vitalConfigurationRangeValidator = objectValidator({
    classification: stringValidator100,
    trendIntervalInMS: numberValidatorOptional,
    comparison: vitalComparisonValidator,
    deviationFromProfileWeight: booleanValidatorOptional,
    autoReview: booleanValidatorOptional,
    autoReviewConditions: optionalAnyObjectValidator,
});
export var vitalConfigurationRangesValidator = listValidator(vitalConfigurationRangeValidator);
var _AUTOMATION_TRIGGER_EVENT_TYPES = {
    "Form Submitted": true,
    "Form Unsubmitted": true,
    "Form Started": true,
    "Purchase Made": true,
    "Refund Issued": true,
    "Subscription Ended": true,
    "Subscription Payment Failed": true,
    "Subscription Paused": true,
    "Subscription Resumed": true,
    "Subscription Cancellation Scheduled": true,
    "Stripe: Payment Intent Failed": true,
    "Appointment No-Showed": true,
    "Appointment Created": true,
    "Appointment Cancelled": true,
    "Appointment Completed": true,
    "Appointment Rescheduled": true,
    "Field Equals": true,
    "Fields Changed": true,
    "Tag Added": true,
    "Contact Created": true,
    "No Recent Appointment": true,
    "Medication Added": true,
    "On Birthday": true,
    "Has Not Engaged": true,
    "Vital Count": true,
    'Vital Update': true,
    "SMS Reply": true,
    "Order Status Equals": true,
    "Missed Call": true,
    "Order Created": true,
    "Problem Created": true,
    "Message Delivery Failure": true,
    "Incoming Message": true,
    "Outbound Chat Sent": true,
    "Pregnancy Ended": true,
    "Form Group Completed": true,
    "Form Group Incomplete": true,
    "Left Voicemail": true,
    "Message Opened": true,
    "Message Link Clicked": true,
    "Healthie Note Locked": true,
    "Healthie Form Answer Group Created": true,
    "Database Entry Added": true,
    "Eligibility Result Received": true,
    "File Added": true,
    "Incoming Fax": true,
    "Beluga Visit Sync Failed": true,
};
export var AUTOMATION_TRIGGER_EVENT_TYPES = Object.keys(_AUTOMATION_TRIGGER_EVENT_TYPES);
// Deprecated event types - not available for new triggers
export var DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES = [
    'Form Unsubmitted'
];
// Active event types for UI when creating new triggers
export var ACTIVE_AUTOMATION_TRIGGER_EVENT_TYPES = AUTOMATION_TRIGGER_EVENT_TYPES.filter(function (t) { return !DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES.includes(t); });
export var automationTriggerEventValidator = orValidator({
    "Form Submitted": objectValidator({
        type: exactMatchValidator(['Form Submitted']),
        info: objectValidator({
            formId: mongoIdStringRequired,
            otherFormIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            publicIdentifier: stringValidatorOptionalEmptyOkay,
            submitterType: sessionTypeOrAnyoneValidatorOptional,
            hasExpiredEvent: booleanValidatorOptional,
            conditionsByFormId: compoundFilterValidator,
        }),
        conditions: orValidator({
            // both arms must carry the $JS guard: orValidator returns the first arm that does not
            // throw, so an unguarded permissive arm here would accept the payload before `included` is tried
            optional: with_js_expression_check(optionalAnyObjectValidator),
            included: compoundFilterValidator,
        }, { isOptional: true }),
    }),
    "Form Unsubmitted": objectValidator({
        type: exactMatchValidator(['Form Unsubmitted']),
        info: objectValidator({
            formId: mongoIdStringRequired,
            intervalInMS: nonNegNumberValidator,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Form Started": objectValidator({
        type: exactMatchValidator(['Form Started']),
        info: objectValidator({
            formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            sources: listValidatorOptionalOrEmptyOk(exactMatchValidator(['Public Form', 'Formsort'])),
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Field Equals": objectValidator({
        type: exactMatchValidator(['Field Equals']),
        info: objectValidator({
            field: stringValidator1000,
            value: stringValidator1000,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Fields Changed": objectValidator({
        type: exactMatchValidator(['Fields Changed']),
        info: objectValidator({
            fields: listOfStringsValidator,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Contact Created": objectValidator({
        type: exactMatchValidator(['Contact Created']),
        info: objectValidator({
            entityTypes: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "No Recent Appointment": objectValidator({
        type: exactMatchValidator(['No Recent Appointment']),
        info: objectValidator({
            intervalInMS: nonNegNumberValidator,
            templateIds: listOfStringsValidatorOptionalOrEmptyOk,
            titles: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Purchase Made": objectValidator({
        type: exactMatchValidator(['Purchase Made']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            titlePartialMatches: listOfStringsValidatorOptionalOrEmptyOk,
            couponCodes: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Refund Issued": objectValidator({
        type: exactMatchValidator(['Refund Issued']),
        info: optionalEmptyObjectValidator,
        conditions: optionalEmptyObjectValidator,
    }),
    "Subscription Ended": objectValidator({
        type: exactMatchValidator(['Subscription Ended']),
        info: objectValidator({
            productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Subscription Payment Failed": objectValidator({
        type: exactMatchValidator(['Subscription Payment Failed']),
        // isOptional/emptyOk keeps an omitted or empty info valid, as it was under
        // optionalEmptyObjectValidator (which hardcodes isOptional, unlike a bare objectValidator)
        info: objectValidator({
            productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Subscription Paused": objectValidator({
        type: exactMatchValidator(['Subscription Paused']),
        // isOptional/emptyOk so that an omitted or empty info stays valid, matching every other
        // productIds-only event (a bare objectValidator would require info to be present)
        info: objectValidator({
            productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Subscription Resumed": objectValidator({
        type: exactMatchValidator(['Subscription Resumed']),
        info: objectValidator({
            productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Subscription Cancellation Scheduled": objectValidator({
        type: exactMatchValidator(['Subscription Cancellation Scheduled']),
        // isOptional/emptyOk so that an omitted or empty info stays valid, matching Subscription Paused
        // and every other productIds-only event (a bare objectValidator would require info to be present)
        info: objectValidator({
            productIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Stripe: Payment Intent Failed": objectValidator({
        type: exactMatchValidator(['Stripe: Payment Intent Failed']),
        info: optionalEmptyObjectValidator,
        conditions: optionalEmptyObjectValidator,
    }),
    "Message Delivery Failure": objectValidator({
        type: exactMatchValidator(['Message Delivery Failure']),
        info: optionalEmptyObjectValidator,
        conditions: optionalEmptyObjectValidator,
    }),
    "Incoming Message": objectValidator({
        type: exactMatchValidator(['Incoming Message']),
        info: objectValidator({
            noCareTeam: booleanValidatorOptional,
            destinations: listOfStringsValidatorOptionalOrEmptyOk,
            channels: listOfStringsValidatorOptionalOrEmptyOk,
            keywords: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Outbound Chat Sent": objectValidator({
        type: exactMatchValidator(['Outbound Chat Sent']),
        info: optionalEmptyObjectValidator,
        conditions: optionalEmptyObjectValidator,
    }),
    "Appointment No-Showed": objectValidator({
        type: exactMatchValidator(['Appointment No-Showed']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Appointment Created": objectValidator({
        type: exactMatchValidator(['Appointment Created']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            excludeTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Appointment Completed": objectValidator({
        type: exactMatchValidator(['Appointment Completed']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Appointment Cancelled": objectValidator({
        type: exactMatchValidator(['Appointment Cancelled']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            by: exactMatchValidatorOptional(['', 'enduser', 'user']),
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            excludeTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            excludeCancelUpcomingEventsJourney: booleanValidatorOptional,
            cancelReasons: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Appointment Rescheduled": objectValidator({
        type: exactMatchValidator(['Appointment Rescheduled']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            detectManualReschedules: booleanValidatorOptional,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Medication Added": objectValidator({
        type: exactMatchValidator(['Medication Added']),
        info: objectValidator({
            titles: listOfStringsValidatorEmptyOk,
            protocols: listOfStringsValidatorEmptyOk,
            titleCondition: optionalAnyObjectValidator,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "On Birthday": objectValidator({
        type: exactMatchValidator(['On Birthday']),
        info: objectValidator({
            minutes: nonNegNumberValidator,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Has Not Engaged": objectValidator({
        type: exactMatchValidator(['Has Not Engaged']),
        info: objectValidator({
            intervalInMS: nonNegNumberValidator,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Vital Count": objectValidator({
        type: exactMatchValidator(['Vital Count']),
        info: objectValidator({
            minutes: nonNegNumberValidator,
            units: listOfStringsValidatorEmptyOk,
            comparison: vitalComparisonValidator,
            periodInMS: numberValidator,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Vital Update": objectValidator({
        type: exactMatchValidator(['Vital Update']),
        info: objectValidator({
            configurationIds: listOfMongoIdStringValidator,
            classifications: listOfStringsValidator,
            ignoreDelayedReadings: booleanValidatorOptional,
            programs: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "SMS Reply": objectValidator({
        type: exactMatchValidator(['SMS Reply']),
        info: objectValidator({
            templateIds: listOfMongoIdStringValidator,
            replyKeywords: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Order Status Equals": objectValidator({
        type: exactMatchValidator(['Order Status Equals']),
        info: objectValidator({
            source: stringValidator100,
            status: stringValidator100Optional,
            fills: listOfStringsValidatorOptionalOrEmptyOk,
            skus: listOfStringsValidatorOptionalOrEmptyOk,
            skuPartials: listOfStringsValidatorOptionalOrEmptyOk,
            titlePartials: listOfStringsValidatorOptionalOrEmptyOk,
            titlePartialsAnd: listOfStringsValidatorOptionalOrEmptyOk,
            protocols: listOfStringsValidatorOptionalOrEmptyOk,
            frequencies: listOfStringsValidatorOptionalOrEmptyOk,
            programs: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Missed Call": objectValidator({
        type: exactMatchValidator(['Missed Call']),
        info: objectValidator({
            inputs: listOfStringsValidatorOptionalOrEmptyOk,
            phoneNumbers: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Left Voicemail": objectValidator({
        type: exactMatchValidator(['Left Voicemail']),
        info: objectValidator({
            inputs: listOfStringsValidatorOptionalOrEmptyOk,
            phoneNumbers: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Order Created": objectValidator({
        type: exactMatchValidator(['Order Created']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            titlePartials: listOfStringsValidatorOptionalOrEmptyOk,
            titlePartialsIgnoreCase: listOfStringsValidatorOptionalOrEmptyOk,
            fills: listOfStringsValidatorOptionalOrEmptyOk,
            partialFrequency: stringValidatorOptional,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Problem Created": objectValidator({
        type: exactMatchValidator(['Problem Created']),
        info: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            titlePartials: listOfStringsValidatorOptionalOrEmptyOk,
            titlePartialsIgnoreCase: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Pregnancy Ended": objectValidator({
        type: exactMatchValidator(['Pregnancy Ended']),
        info: objectValidator({
            reason: stringValidatorOptional,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Form Group Completed": objectValidator({
        type: exactMatchValidator(['Form Group Completed']),
        info: objectValidator({
            groupId: mongoIdStringRequired,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Form Group Incomplete": objectValidator({
        type: exactMatchValidator(['Form Group Incomplete']),
        info: objectValidator({
            groupId: mongoIdStringRequired,
            intervalInMS: nonNegNumberValidator,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Message Opened": objectValidator({
        type: exactMatchValidator(['Message Opened']),
        info: objectValidator({
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Message Link Clicked": objectValidator({
        type: exactMatchValidator(['Message Link Clicked']),
        info: objectValidator({
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Healthie Note Locked": objectValidator({
        type: exactMatchValidator(['Healthie Note Locked']),
        info: objectValidator({
            healthieFormIds: listOfStringsValidatorOptionalOrEmptyOk,
            answersCondition: objectAnyFieldsAnyValuesValidator,
        }, { emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Healthie Form Answer Group Created": objectValidator({
        type: exactMatchValidator(['Healthie Form Answer Group Created']),
        info: objectValidator({
            healthieFormIds: listOfStringsValidatorOptionalOrEmptyOk,
            answersCondition: objectAnyFieldsAnyValuesValidator,
        }, { emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Database Entry Added": objectValidator({
        type: exactMatchValidator(['Database Entry Added']),
        info: objectValidator({
            databaseId: mongoIdStringRequired,
        }, { emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Eligibility Result Received": objectValidator({
        type: exactMatchValidator(['Eligibility Result Received']),
        info: objectValidator({
            source: stringValidator100,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "File Added": objectValidator({
        type: exactMatchValidator(['File Added']),
        info: objectValidator({
            source: stringValidator100,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Tag Added": objectValidator({
        type: exactMatchValidator(['Tag Added']),
        info: objectValidator({
            tag: stringValidator100,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Incoming Fax": objectValidator({
        type: exactMatchValidator(['Incoming Fax']),
        info: objectValidator({
            senderFaxNumbers: listOfStringsValidatorOptionalOrEmptyOk,
        }),
        conditions: optionalEmptyObjectValidator,
    }),
    "Beluga Visit Sync Failed": objectValidator({
        type: exactMatchValidator(['Beluga Visit Sync Failed']),
        info: objectValidator({
            formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { emptyOk: true }),
        conditions: optionalEmptyObjectValidator,
    }),
});
var _AUTOMATION_TRIGGER_ACTION_TYPES = {
    "Add To Journey": true,
    "Remove From Journey": true,
    "Move To Step": true,
    "Set Fields": true,
    "Add Tags": true,
    "Remove Tags": true,
    "Add Access Tags": true,
    "Add List Item": true,
    "Remove List Item": true,
    "Update List Item": true,
    "Assign Care Team": true,
    "Remove Care Team": true,
    "Remove From All Journeys": true,
    "Canvas: Add Patient": true,
    "Zus: Delete Enrollment": true,
    "Require Form Followups": true,
    "Add to Waitlist": true,
    "Grant Access From Waitlist": true,
    "Reply to Chat": true,
    "Create User Notifications": true,
    "Assign to Incoming Message": true,
    "Zendesk: Update Ticket Assignee": true,
    "Review Vital Reading": true,
};
export var AUTOMATION_TRIGGER_ACTION_TYPES = Object.keys(_AUTOMATION_TRIGGER_ACTION_TYPES);
/**
 * Actions that act on a record only certain events put into journeyContext, so they are meaningless
 * (and silently do nothing) paired with any other event.
 *
 * Declared once here so the API constraint (schema.ts, automation_triggers.constraints.relationship)
 * and the trigger editor's validate callback enforce and describe the same rule.
 */
export var AUTOMATION_TRIGGER_ACTION_EVENT_RESTRICTIONS = {
    // needs journeyContext.observationId, which only the Vital Update event supplies
    "Review Vital Reading": ['Vital Update'],
};
export var automationTriggerActionValidator = orValidator({
    "Add To Journey": objectValidator({
        type: exactMatchValidator(['Add To Journey']),
        info: objectValidator({
            journeyId: mongoIdStringRequired,
            doNotRestart: booleanValidatorOptional,
        }),
    }),
    "Remove From Journey": objectValidator({
        type: exactMatchValidator(['Remove From Journey']),
        info: objectValidator({
            journeyId: mongoIdStringRequired,
        }),
    }),
    "Move To Step": objectValidator({
        type: exactMatchValidator(['Move To Step']),
        info: optionalEmptyObjectValidator,
    }),
    "Add Tags": objectValidator({
        type: exactMatchValidator(['Add Tags']),
        info: objectValidator({
            tags: listOfStringsValidator,
            replaceExisting: booleanValidatorOptional,
        }),
    }),
    "Remove Tags": objectValidator({
        type: exactMatchValidator(['Remove Tags']),
        info: objectValidator({
            tags: listOfStringsValidator,
        }),
    }),
    // `match` holds match keys, never values to set: there is deliberately no rename action, since a
    // rename would migrate no condition, saved filter or trigger that matches the old value exactly.
    // WHICH sub-fields either map may carry is checked by list_item_mutation_error, which sees `field`
    // and its sub-fields together — an object validator sees one key at a time.
    "Add List Item": objectValidator({
        type: exactMatchValidator(['Add List Item']),
        info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
            values: listItemMutationValuesValidator,
        }),
    }),
    "Remove List Item": objectValidator({
        type: exactMatchValidator(['Remove List Item']),
        info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
        }),
    }),
    "Update List Item": objectValidator({
        type: exactMatchValidator(['Update List Item']),
        info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
            values: listItemMutationValuesValidator,
        }),
    }),
    "Add Access Tags": objectValidator({
        type: exactMatchValidator(['Add Access Tags']),
        info: objectValidator({
            tags: listOfStringsValidator,
        }),
    }),
    "Assign Care Team": objectValidator({
        type: exactMatchValidator(['Assign Care Team']),
        info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
            limitToOneUser: booleanValidatorOptional,
            setAsPrimary: booleanValidatorOptional,
            restrictByState: booleanValidatorOptional,
        }),
    }),
    "Remove Care Team": objectValidator({
        type: exactMatchValidator(['Remove Care Team']),
        info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
        }),
    }),
    "Set Fields": objectValidator({
        type: exactMatchValidator(['Set Fields']),
        info: objectValidator({
            fields: listValidator(objectValidator({
                name: stringValidator,
                type: stringValidator,
                value: stringValidatorOptionalEmptyOkay,
                increment: numberValidatorOptional,
                dateDifferenceOptions: objectValidator({
                    date1: stringValidator,
                    date2: stringValidator,
                }, { isOptional: true }),
            }))
        }),
    }),
    "Remove From All Journeys": objectValidator({
        type: exactMatchValidator(['Remove From All Journeys']),
        info: optionalEmptyObjectValidator,
    }),
    "Canvas: Add Patient": objectValidator({
        type: exactMatchValidator(['Canvas: Add Patient']),
        info: optionalEmptyObjectValidator,
    }),
    "Zus: Delete Enrollment": objectValidator({
        type: exactMatchValidator(['Zus: Delete Enrollment']),
        info: objectValidator({
            packageId: stringValidator100,
        }),
    }),
    "Require Form Followups": objectValidator({
        type: exactMatchValidator(['Require Form Followups']),
        info: objectValidator({
            formIds: listOfUniqueStringsValidatorEmptyOk,
        }),
    }),
    "Add to Waitlist": objectValidator({
        type: exactMatchValidator(['Add to Waitlist']),
        info: objectValidator({
            waitlistId: mongoIdStringRequired,
        }),
    }),
    "Grant Access From Waitlist": objectValidator({
        type: exactMatchValidator(['Grant Access From Waitlist']),
        info: objectValidator({
            waitlistId: mongoIdStringRequired,
            count: numberValidator,
        }),
    }),
    "Reply to Chat": objectValidator({
        type: exactMatchValidator(['Reply to Chat']),
        info: objectValidator({
            message: stringValidator,
        }),
    }),
    "Create User Notifications": objectValidator({
        type: exactMatchValidator(['Create User Notifications']),
        info: objectValidator({
            message: stringValidator,
            notificationType: stringValidator,
            careTeamOnly: booleanValidatorOptional,
            tags: listOfStringsWithQualifierValidatorOptional,
            maxUsers: numberValidatorOptional,
        }),
    }),
    "Assign to Incoming Message": objectValidator({
        type: exactMatchValidator(['Assign to Incoming Message']),
        info: objectValidator({
            careTeamOnly: booleanValidatorOptional,
            tags: listOfStringsWithQualifierValidatorOptional,
            maxUsers: numberValidatorOptional,
        }),
    }),
    "Zendesk: Update Ticket Assignee": objectValidator({
        type: exactMatchValidator(['Zendesk: Update Ticket Assignee']),
        info: objectValidator({}),
    }),
    "Review Vital Reading": objectValidator({
        type: exactMatchValidator(['Review Vital Reading']),
        info: optionalEmptyObjectValidator,
    }),
});
var _AUTOMATION_TRIGGER_STATUSES = {
    Active: true,
    Inactive: true,
};
export var AUTOMATION_TRIGGER_STATUSES = Object.keys(_AUTOMATION_TRIGGER_STATUSES);
export var automatioNTriggerStatusValidator = exactMatchValidator(AUTOMATION_TRIGGER_STATUSES);
var _EMBEDDING_TYPES = {
    "text-embedding-ada-002": true,
};
export var EMBEDDING_TYPES = Object.keys(_EMBEDDING_TYPES);
export var embeddingTypeValidator = exactMatchValidator(EMBEDDING_TYPES);
export var superbillPatientInfoValidator = objectValidator({
    dateOfBirth: stringValidator,
    name: stringValidator,
    phone: stringValidator,
});
export var superbillProviderInfoValidator = objectValidator({
    address: addressValidator,
    email: emailValidator,
    officeName: stringValidator1000,
    phone: stringValidator,
    placeOfServiceCode: stringValidatorOptionalEmptyOkay,
    providerLicense: stringValidator,
    providerName: stringValidator,
    providerNPI: stringValidator,
    taxId: stringValidator,
});
export var billingCodeValidator = objectValidator({
    code: numberOrStringValidatorOptional,
    label: stringValidator,
});
export var billingCodeValidatorOptional = objectValidator({
    code: numberValidatorOptional,
    label: stringValidatorOptional,
}, { emptyOk: true, isOptional: true });
var superbillLineItemValidator = objectValidator({
    billingCode: billingCodeValidator,
    quantity: numberValidator,
    cost: objectValidator({
        amount: numberValidator,
        currency: stringValidator,
    }),
    discount: numberValidatorOptional,
    diagnosisCodes: listOfStringsValidatorOptionalOrEmptyOk,
});
export var superbillLineItemsValidator = listValidator(superbillLineItemValidator);
var ticketSnoozeValidator = objectValidator({
    at: dateValidator,
    until: dateValidator,
    reason: stringValidatorOptional,
});
export var ticketSnoozesValidator = listValidatorOptionalOrEmptyOk(ticketSnoozeValidator);
// for each model name, this should be optional, but when a model name is provided, all CRUD fields should be required
// if this changes (e.g. CRUD fields are made optional), must merge better in authentication.ts in API
export var accessPermissionValidator = objectValidator({
    create: accessValidator,
    delete: accessValidator,
    read: accessValidator,
    update: accessValidator,
    showInSidebar: booleanValidatorOptional,
}, { isOptional: true });
export var accessPermissionsValidator = objectValidator({
    enduser_custom_types: accessPermissionValidator,
    superbill_providers: accessPermissionValidator,
    superbills: accessPermissionValidator,
    availability_blocks: accessPermissionValidator,
    analytics_frames: accessPermissionValidator,
    endusers: accessPermissionValidator,
    enduser_status_updates: accessPermissionValidator,
    engagement_events: accessPermissionValidator,
    journeys: accessPermissionValidator,
    api_keys: accessPermissionValidator,
    emails: accessPermissionValidator,
    sms_messages: accessPermissionValidator,
    chat_rooms: accessPermissionValidator,
    chats: accessPermissionValidator,
    users: accessPermissionValidator,
    templates: accessPermissionValidator,
    files: accessPermissionValidator,
    tickets: accessPermissionValidator,
    ticket_templates: accessPermissionValidator,
    meetings: accessPermissionValidator,
    notes: accessPermissionValidator,
    forms: accessPermissionValidator,
    form_fields: accessPermissionValidator,
    form_responses: accessPermissionValidator,
    calendar_events: accessPermissionValidator,
    calendar_event_templates: accessPermissionValidator,
    calendar_event_RSVPs: accessPermissionValidator,
    automation_steps: accessPermissionValidator,
    automated_actions: accessPermissionValidator,
    webhooks: accessPermissionValidator,
    user_logs: accessPermissionValidator,
    user_notifications: accessPermissionValidator,
    enduser_observations: accessPermissionValidator,
    managed_content_records: accessPermissionValidator,
    managed_content_record_assignments: accessPermissionValidator,
    forums: accessPermissionValidator,
    forum_posts: accessPermissionValidator,
    post_likes: accessPermissionValidator,
    comment_likes: accessPermissionValidator,
    post_comments: accessPermissionValidator,
    organizations: accessPermissionValidator,
    integrations: accessPermissionValidator,
    databases: accessPermissionValidator,
    database_records: accessPermissionValidator,
    portal_customizations: accessPermissionValidator,
    care_plans: accessPermissionValidator,
    enduser_tasks: accessPermissionValidator,
    role_based_access_permissions: accessPermissionValidator,
    appointment_booking_pages: accessPermissionValidator,
    appointment_locations: accessPermissionValidator,
    products: accessPermissionValidator,
    purchase_credits: accessPermissionValidator,
    purchases: accessPermissionValidator,
    phone_calls: accessPermissionValidator,
    background_errors: accessPermissionValidator,
    enduser_views: accessPermissionValidator,
    automation_triggers: accessPermissionValidator,
    enduser_profile_views: accessPermissionValidator,
    custom_dashboards: accessPermissionValidator,
    enduser_medications: accessPermissionValidator,
    phone_trees: accessPermissionValidator,
    table_views: accessPermissionValidator,
    email_sync_denials: accessPermissionValidator,
    ticket_thread_comments: accessPermissionValidator,
    ticket_threads: accessPermissionValidator,
    configurations: accessPermissionValidator,
    time_tracks: accessPermissionValidator,
    ticket_queues: accessPermissionValidator,
    group_mms_conversations: accessPermissionValidator,
    enduser_orders: accessPermissionValidator,
    enduser_encounters: accessPermissionValidator,
    vital_configurations: accessPermissionValidator,
    blocked_phones: accessPermissionValidator,
    prescription_routes: accessPermissionValidator,
    enduser_problems: accessPermissionValidator,
    flowchart_notes: accessPermissionValidator,
    webhook_logs: accessPermissionValidator,
    form_groups: accessPermissionValidator,
    portal_brandings: accessPermissionValidator,
    message_template_snippets: accessPermissionValidator,
    fax_logs: accessPermissionValidator,
    call_hold_queues: accessPermissionValidator,
    suggested_contacts: accessPermissionValidator,
    diagnosis_codes: accessPermissionValidator,
    allergy_codes: accessPermissionValidator,
    integration_logs: accessPermissionValidator,
    organization_payments: accessPermissionValidator,
    enduser_eligibility_results: accessPermissionValidator,
    waitlists: accessPermissionValidator,
    ai_conversations: accessPermissionValidator,
    inbox_threads: accessPermissionValidator,
    ai_documents: accessPermissionValidator,
    ai_document_versions: accessPermissionValidator,
    // deprecated but for backwards compatibility
    apiKeys: accessPermissionValidator,
});
export var organizationLimitsValidator = objectValidator({
    ai_conversations: accessPermissionValidator,
    suggested_contacts: accessPermissionValidator,
    message_template_snippets: accessPermissionValidator,
    webhook_logs: accessPermissionValidator,
    enduser_problems: accessPermissionValidator,
    prescription_routes: accessPermissionValidator,
    group_mms_conversations: accessPermissionValidator,
    enduser_custom_types: numberValidatorOptional,
    superbill_providers: numberValidatorOptional,
    superbills: numberValidatorOptional,
    automation_triggers: numberValidatorOptional,
    background_errors: numberValidatorOptional,
    enduser_views: numberValidatorOptional,
    availability_blocks: numberValidatorOptional,
    analytics_frames: numberValidatorOptional,
    endusers: numberValidatorOptional,
    enduser_status_updates: numberValidatorOptional,
    engagement_events: numberValidatorOptional,
    journeys: numberValidatorOptional,
    api_keys: numberValidatorOptional,
    emails: numberValidatorOptional,
    sms_messages: numberValidatorOptional,
    chat_rooms: numberValidatorOptional,
    chats: numberValidatorOptional,
    users: numberValidatorOptional,
    templates: numberValidatorOptional,
    files: numberValidatorOptional,
    tickets: numberValidatorOptional,
    ticket_templates: numberValidatorOptional,
    meetings: numberValidatorOptional,
    notes: numberValidatorOptional,
    forms: numberValidatorOptional,
    form_fields: numberValidatorOptional,
    form_responses: numberValidatorOptional,
    calendar_events: numberValidatorOptional,
    calendar_event_templates: numberValidatorOptional,
    calendar_event_RSVPs: numberValidatorOptional,
    automation_steps: numberValidatorOptional,
    automated_actions: numberValidatorOptional,
    webhooks: numberValidatorOptional,
    user_logs: numberValidatorOptional,
    user_notifications: numberValidatorOptional,
    enduser_observations: numberValidatorOptional,
    managed_content_records: numberValidatorOptional,
    managed_content_record_assignments: numberValidatorOptional,
    forums: numberValidatorOptional,
    forum_posts: numberValidatorOptional,
    post_likes: numberValidatorOptional,
    comment_likes: numberValidatorOptional,
    post_comments: numberValidatorOptional,
    organizations: numberValidatorOptional,
    integrations: numberValidatorOptional,
    databases: numberValidatorOptional,
    database_records: numberValidatorOptional,
    portal_customizations: numberValidatorOptional,
    care_plans: numberValidatorOptional,
    enduser_tasks: numberValidatorOptional,
    role_based_access_permissions: numberValidatorOptional,
    appointment_booking_pages: numberValidatorOptional,
    appointment_locations: numberValidatorOptional,
    products: numberValidatorOptional,
    purchase_credits: numberValidatorOptional,
    purchases: numberValidatorOptional,
    phone_calls: numberValidatorOptional,
    enduser_profile_views: numberValidatorOptional,
    custom_dashboards: numberValidatorOptional,
    enduser_medications: numberValidatorOptional,
    phone_trees: numberValidatorOptional,
    table_views: numberValidatorOptional,
    email_sync_denials: numberValidatorOptional,
    ticket_threads: numberValidatorOptional,
    ticket_thread_comments: numberValidatorOptional,
    configurations: numberValidatorOptional,
    time_tracks: numberValidatorOptional,
    ticket_queues: numberValidatorOptional,
    enduser_orders: numberValidatorOptional,
    enduser_encounters: numberValidatorOptional,
    vital_configurations: numberValidatorOptional,
    blocked_phones: numberValidatorOptional,
    flowchart_notes: numberValidatorOptional,
    form_groups: numberValidatorOptional,
    portal_brandings: numberValidatorOptional,
    fax_logs: numberValidatorOptional,
    call_hold_queues: numberValidatorOptional,
    diagnosis_codes: numberValidatorOptional,
    allergy_codes: numberValidatorOptional,
    integration_logs: numberValidatorOptional,
    organization_payments: numberValidatorOptional,
    enduser_eligibility_results: numberValidatorOptional,
    waitlists: numberValidatorOptional,
    inbox_threads: numberValidatorOptional,
    ai_documents: numberValidatorOptional,
    ai_document_versions: numberValidatorOptional,
}, { emptyOk: true });
var _LOGIN_FLOW_RESULTS = {
    // "continue-set-password": true, // something we may turn on later / as requested
    "continue-with-password": true,
    "sent-email": true,
    "sent-sms": true,
    "requires-dob": true,
};
export var LOGIN_FLOW_RESULTS = Object.keys(_LOGIN_FLOW_RESULTS);
export var loginFlowResultValidator = exactMatchValidator(LOGIN_FLOW_RESULTS);
export var appointmentTermsValidator = listValidatorEmptyOk(objectValidator({
    link: stringValidator5000,
    title: stringValidator1000,
}));
var _CURRENCIES = {
    USD: '',
};
export var CURRENCIES = Object.keys(_CURRENCIES);
export var currencyValidator = exactMatchValidator(CURRENCIES);
var _PAYMENT_PROCESSORS = {
    Stripe: '',
    Square: '',
};
export var PAYMENT_PROCESSORS = Object.keys(_PAYMENT_PROCESSORS);
export var paymentProcessorValidator = exactMatchValidator(PAYMENT_PROCESSORS);
export var costValidator = objectValidator({
    amount: nonNegNumberValidator,
    currency: currencyValidator,
});
export var purchaseCreditValueValidator = orValidator({
    Credit: objectValidator({
        type: exactMatchValidator(['Credit']),
        info: objectValidator({
            amount: numberValidator,
            currency: currencyValidator,
        }),
    }),
    // Voucher: objectValidator<PurchaseCreditInfoForType['Voucher']>({
    //   type: exactMatchValidator(['Voucher']),
    //   info: objectValidator<PurchaseCreditInfoForType['Voucher']['info']>({}),
    // }), 
});
export var integrationTitleValidator = exactMatchValidator([
    SQUARE_INTEGRATIONS_TITLE,
    OUTLOOK_INTEGRATIONS_TITLE,
    ZOHO_TITLE,
    ZOOM_TITLE,
    ZENDESK_INTEGRATIONS_TITLE,
    FULLSCRIPT_INTEGRATIONS_TITLE,
    ZUS_TITLE,
    CANVAS_TITLE,
    CANDID_TITLE,
    GOGO_MEDS_TITLE,
    PAGER_DUTY_TITLE,
    SMART_METER_TITLE,
    MFAX_TITLE,
    ATHENA_TITLE,
    DOSESPOT_TITLE,
    DOCSUMO_TITLE,
    ACTIVE_CAMPAIGN_TITLE,
    STRIPE_TITLE,
    EMOTII_TITLE,
    DEVELOP_HEALTH_TITLE,
    BRIDGE_TITLE,
]);
var _VIDEO_INTEGRATION_TYPES = {
    Zoom: '',
    Twilio: '',
    "No Integration": '',
};
export var VIDEO_INTEGRATION_TYPES = Object.keys(_VIDEO_INTEGRATION_TYPES);
export var videoIntegrationTypesValidator = exactMatchValidator(VIDEO_INTEGRATION_TYPES);
export var analyticsQueryResultsValidator = listValidator(objectValidator({
    key: stringValidator100,
    timestamp: dateOptionalOrEmptyStringValidator,
    unit: stringValidator,
    value: numberValidator,
    numerator: numberValidatorOptional,
    denominator: numberValidatorOptional,
    userId: mongoIdStringOptional,
}));
export var scheduledJourneysValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    journeyId: mongoIdStringRequired,
    addAt: dateValidator,
}));
export var formScoringValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    title: stringValidator100,
    fieldId: mongoIdStringRequired,
    response: stringValidatorOptional,
    score: orValidator({
        responseValue: stringValidator,
        number: numberValidator, // use the pre-defined number as the score for this response
    }, { isNumber: true }) // set to allow 0
}));
// // todo: add more restrictions
// export const basicFilterValidateFuction: EscapeBuilder<BasicFilter<string>> = o => build_validator(v => {
//   if (!v) throw new Error("Filter value must be defined")
//   if (typeof v !== 'object') throw new Error('Expecting an object')
//   return v
// }, { ...o, listOf: false })
// // todo: add more restrictions
// export const compoundFilterValidateFuction: EscapeBuilder<CompoundFilter<string>> = o => build_validator(v => {
//   if (!v) throw new Error("Filter value must be defined")
//   if (typeof v !== 'object') throw new Error('Expecting an object')
//   return v
// }, { ...o, listOf: false })
var enduserFieldsAnalyticsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    key: stringValidator1000,
    value: stringValidator5000EmptyOkay,
    range: dateRangeOptionalValidator,
    operator: stringValidatorOptional,
}));
export var analyticsQueryValidator = orValidator({
    Endusers: objectValidator({
        resource: exactMatchValidator(['Endusers']),
        filter: objectValidator({
            activeSince: dateOptionalOrEmptyStringValidator,
            "Contacted Since": dateOptionalOrEmptyStringValidator,
            gender: tellescopeGenderOptionalValidator,
            fields: enduserFieldsAnalyticsValidator,
            "Submitted Forms": objectValidator({
                qualifier: listQueryQualifiersValidator,
                formIds: listOfMongoIdStringValidator,
                formResponseCondition: orValidator({
                    optional: optionalAnyObjectValidator,
                    included: objectAnyFieldsAnyValuesValidator,
                }, { isOptional: true }),
            }, { isOptional: true }),
            "assignedTo": objectValidator({
                qualifier: listQueryQualifiersValidator,
                userIds: listOfMongoIdStringValidator,
            }, { isOptional: true }),
            "born": objectValidator({
                from: dateOptionalOrEmptyStringValidator,
                to: dateOptionalOrEmptyStringValidator,
            }, { isOptional: true }),
            tags: listOfStringsWithQualifierValidatorOptional,
            entityTypes: listOfStringsValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
            "Sum of Field": objectValidator({
                method: exactMatchValidator(['Sum of Field']),
                parameters: objectValidator({
                    field: stringValidator250,
                }),
            }),
        }),
        grouping: objectValidator({
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Calendar Events": objectValidator({
        resource: exactMatchValidator(['Calendar Events']),
        filter: objectValidator({
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            starts: dateRangeOptionalValidator,
            wasSelfScheduled: booleanValidatorOptional,
            wasCancelled: booleanValidatorOptional,
            wasCompleted: booleanValidatorOptional,
            wasNoShowed: booleanValidatorOptional,
            wasRescheduled: booleanValidatorOptional,
            userIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            scheduledBy: mongoIdStringOptional,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Type: booleanValidatorOptional,
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
            "Scheduled By": booleanValidatorOptional,
            "Completed By": booleanValidatorOptional,
            alsoGroupByHost: booleanValidatorOptional,
            "Cancel Reason": booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Form Responses": objectValidator({
        resource: exactMatchValidator(['Form Responses']),
        filter: objectValidator({
            formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            tags: listOfStringsWithQualifierValidatorOptional,
            formResponseCondition: orValidator({
                optional: optionalAnyObjectValidator,
                included: objectAnyFieldsAnyValuesValidator,
            }, { isOptional: true }),
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            "Submitted By": booleanValidatorOptional,
            "Public Identifier": booleanValidatorOptional,
            "Submission Status": booleanValidatorOptional,
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At', 'Submitted At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Purchases": objectValidator({
        resource: exactMatchValidator(['Purchases']),
        filter: objectValidator({
            titles: listOfStringsValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Cost: booleanValidatorOptional,
            Title: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Purchase Credits": objectValidator({
        resource: exactMatchValidator(['Purchase Credits']),
        filter: objectValidator({}, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Tickets": objectValidator({
        resource: exactMatchValidator(['Tickets']),
        filter: objectValidator({
            closeReasons: listOfStringsValidatorOptionalOrEmptyOk,
            titles: listOfStringsValidatorOptionalOrEmptyOk,
            userTags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
            enduserFields: enduserFieldsAnalyticsValidator,
            closedAtRange: dateRangeOptionalValidator,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Owner: booleanValidatorOptional,
            Outcome: booleanValidatorOptional,
            Title: booleanValidatorOptional,
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At', 'Closed At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Emails": objectValidator({
        resource: exactMatchValidator(['Emails']),
        filter: objectValidator({
            direction: stringValidatorOptional,
            templateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            subjects: listOfStringsValidatorOptionalOrEmptyOk,
            "Email Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
            "Email Tags": booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Phone Calls": objectValidator({
        resource: exactMatchValidator(['Phone Calls']),
        filter: objectValidator({
            direction: stringValidatorOptional,
            "Phone Call Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
            "Duration": objectValidator({
                method: exactMatchValidator(['Duration']),
                parameters: optionalEmptyObjectValidator,
            }),
            "Wait Time": objectValidator({
                method: exactMatchValidator(['Wait Time']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
            "Phone Call Tags": booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "SMS Messages": objectValidator({
        resource: exactMatchValidator(['SMS Messages']),
        filter: objectValidator({
            direction: stringValidatorOptional,
            messages: listOfStringsValidatorOptionalOrEmptyOk,
            "SMS Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
            deliveryStatus: exactMatchValidatorOptional(['All', 'Delivered', 'Failed']),
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Score: booleanValidatorOptional,
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
            "SMS Tags": booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Medications": objectValidator({
        resource: exactMatchValidator(['Medications']),
        filter: objectValidator({}, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Files": objectValidator({
        resource: exactMatchValidator(['Files']),
        filter: objectValidator({
            names: listOfStringsValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Meetings": objectValidator({
        resource: exactMatchValidator(['Meetings']),
        filter: objectValidator({}, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
            "Duration": objectValidator({
                method: exactMatchValidator(['Duration']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Host: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Journey Logs": objectValidator({
        resource: exactMatchValidator(['Journey Logs']),
        filter: objectValidator({
            automationStepIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Orders": objectValidator({
        resource: exactMatchValidator(['Orders']),
        filter: objectValidator({
            automationStepIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Chat Rooms": objectValidator({
        resource: exactMatchValidator(['Chat Rooms']),
        filter: objectValidator({}, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
    "Chats": objectValidator({
        resource: exactMatchValidator(['Chats']),
        filter: objectValidator({
            direction: stringValidatorOptional,
            "Chat Tags": listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
        }, { isOptional: true, emptyOk: true }),
        info: orValidator({
            "Total": objectValidator({
                method: exactMatchValidator(['Total']),
                parameters: optionalEmptyObjectValidator,
            }),
        }),
        grouping: objectValidator({
            "Chat Tags": booleanValidatorOptional,
            Enduser: booleanValidatorOptional,
            Gender: booleanValidatorOptional,
            "Assigned To": booleanValidatorOptional,
            Field: stringValidatorOptionalEmptyOkay,
            Tags: booleanValidatorOptional,
            "Access Tags": booleanValidatorOptional,
            Age: booleanValidatorOptional,
            State: booleanValidatorOptional,
            Phone: booleanValidatorOptional,
        }, { isOptional: true, emptyOk: true }),
        range: objectValidator({
            interval: exactMatchValidator(['Daily', 'Weekly', 'Monthly', 'Hourly']),
            key: exactMatchValidator(['Created At', 'Updated At']),
        }, { isOptional: true, emptyOk: true })
    }),
});
export var analyticsQueriesValidatorOptional = listValidatorOptionalOrEmptyOk(analyticsQueryValidator);
var _ANALYTICS_FRAME_TYPES = {
    Percentage: '',
};
export var ANALYTICS_FRAME_TYPES = Object.keys(_ANALYTICS_FRAME_TYPES);
export var analyticsFrameTypeValidator = exactMatchValidator(ANALYTICS_FRAME_TYPES);
var _ANALYTICS_QUERY_TYPES = {
    Endusers: true,
    "Calendar Events": true,
    "Form Responses": true,
    Purchases: true,
    "Purchase Credits": true,
    Tickets: true,
    "Phone Calls": true,
    "SMS Messages": true,
    Emails: true,
    Medications: true,
    Files: true,
    Meetings: true,
    "Journey Logs": true,
    Orders: true,
    "Chat Rooms": true,
    "Chats": true,
};
export var ANALYTICS_QUERY_TYPES = Object.keys(_ANALYTICS_QUERY_TYPES);
export var analyticsQueryTypeValidator = exactMatchValidator(ANALYTICS_QUERY_TYPES);
var _USER_CALL_ROUTING_BEHAVIORS = {
    "": '',
    All: '',
    Assigned: '',
    Unassigned: '',
};
export var USER_CALL_ROUTING_BEHAVIORS = Object.keys(_USER_CALL_ROUTING_BEHAVIORS);
export var userCallRoutingBehaviorValidator = exactMatchValidator(USER_CALL_ROUTING_BEHAVIORS);
export var userFieldRedactionsValidator = objectAnyFieldsValidator(listOfStringsValidatorEmptyOk);
export var userUIRestrictionsValidator = objectValidator({
    hideDashboard: booleanValidatorOptional,
    hideInbox: booleanValidatorOptional,
    hideTeamChat: booleanValidatorOptional,
    hideEnduserChat: booleanValidatorOptional,
    disableTicketDueDate: booleanValidatorOptional,
    disableUnstructuredNotes: booleanValidatorOptional,
    hideCareplan: booleanValidatorOptional,
    hiddenFields: listValidatorOptionalOrEmptyOk(objectValidator({
        field: stringValidator,
        type: mongoIdStringOptional,
    })),
    disabledFields: listValidatorOptionalOrEmptyOk(objectValidator({
        field: stringValidator,
        type: mongoIdStringOptional,
    })),
    hideUnsubmittedForms: booleanValidatorOptional,
    hideMergeEndusers: booleanValidatorOptional,
    hideQueuedTicketsViewer: booleanValidatorOptional,
    hideIncomingFaxesIcon: booleanValidatorOptional,
    hideNotificationsIcon: booleanValidatorOptional,
    hideBulkEnduserActions: booleanValidatorOptional,
    visibleIntegrations: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
    hideViewPortalAsEnduser: booleanValidatorOptional,
    hideEnduserNote: booleanValidatorOptional,
    disableTimeTrackApproval: booleanValidatorOptional,
    hideCalendarUserSelector: booleanValidatorOptional,
    hideCalendarSavedViews: booleanValidatorOptional,
    hideCalendarFilters: booleanValidatorOptional,
}, { emptyOk: true });
export var portalSchemaRestrictionsValidator = objectValidator({
    disableEditContent: booleanValidatorOptional,
    disableEditTheming: booleanValidatorOptional,
    disableEditSnippets: booleanValidatorOptional,
}, { emptyOk: true });
var externalChatGPTMessageValidator = objectValidator({
    role: exactMatchValidator(['assistant', 'user']),
    content: stringValidator5000,
});
export var externalChatGPTMessagesValidator = listValidator(externalChatGPTMessageValidator);
export var sharedEnduserProfileViewBlockFields = {
    width: stringValidator1000Optional,
    maxHeight: numberValidatorOptional,
};
export var enduserProfileViewBlockValidator = orValidator({
    "Field Group": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Field Group']), info: objectValidator({
            title: stringValidator100,
            fields: listOfStringsValidator,
            displayFields: listValidatorOptionalOrEmptyOk(objectValidator({
                field: stringValidator,
                display: stringValidator,
            }))
        }) })),
    "Form Responses": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Form Responses']), info: objectValidator({
            title: stringValidator100,
            formId: mongoIdStringOptional,
            fieldIds: listOfMongoIdStringValidatorEmptyOk,
            showAllForms: booleanValidatorOptional,
            expandable: booleanValidatorOptional,
        }) })),
    "Zus Encounters": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Zus Encounters']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "Files": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Files']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "Tickets": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Tickets']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "Events": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Events']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "Labs": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Labs']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "Medications": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Medications']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "Diagnoses": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Diagnoses']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "Timeline": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Timeline']), info: objectValidator({
            title: stringValidator100,
            filterTo: listOfStringsValidatorOptionalOrEmptyOk,
        }) })),
    "Shared Content": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['Shared Content']), info: objectValidator({
            title: stringValidator100,
        }) })),
    "iFrame": objectValidator(__assign(__assign({}, sharedEnduserProfileViewBlockFields), { type: exactMatchValidator(['iFrame']), info: objectValidator({
            title: stringValidator100,
            url: stringValidator5000,
            height: positiveNumberValidator,
        }) })),
});
export var enduserProfileViewBlocksValidator = listValidator(enduserProfileViewBlockValidator);
export var customDashboardBlockValidator = objectValidator({
    type: stringValidator100,
    info: objectAnyFieldsAnyValuesValidator,
    colSpan: numberValidatorOptional,
    rowSpan: numberValidatorOptional,
    responsive: objectAnyFieldsAnyValuesValidator,
    style: objectAnyFieldsAnyValuesValidator,
}, { emptyOk: true });
export var customDashboardBlocksValidator = listValidatorEmptyOk(customDashboardBlockValidator);
var insuranceValidator = objectValidator({
    name: stringValidator100,
});
export var insurancesValidator = listValidator(insuranceValidator);
export var phoneTreeEventValidator = orValidator({
    "Start": objectValidator({
        type: exactMatchValidator(['Start']),
        info: optionalEmptyObjectValidator,
        parentId: stringValidator1000Optional,
    }),
    "On Gather": objectValidator({
        type: exactMatchValidator(['On Gather']),
        parentId: stringValidator100,
        info: objectValidator({
            digits: stringValidatorOptional,
            transcription: stringValidatorOptional,
            handleNoInput: booleanValidatorOptional,
        }),
    }),
    "If True": objectValidator({
        type: exactMatchValidator(['If True']),
        info: optionalEmptyObjectValidator,
        parentId: stringValidator1000Optional,
    }),
    "If False": objectValidator({
        type: exactMatchValidator(['If False']),
        info: optionalEmptyObjectValidator,
        parentId: stringValidator1000Optional,
    }),
    "If No Users Match": objectValidator({
        type: exactMatchValidator(['If No Users Match']),
        info: optionalEmptyObjectValidator,
        parentId: stringValidator1000Optional,
    }),
    "If No Users Answer": objectValidator({
        type: exactMatchValidator(['If No Users Answer']),
        info: optionalEmptyObjectValidator,
        parentId: stringValidator1000Optional,
    }),
    "After Action": objectValidator({
        type: exactMatchValidator(['After Action']),
        info: optionalEmptyObjectValidator,
        parentId: stringValidator1000Optional,
    }),
    "On Agent Outcome": objectValidator({
        type: exactMatchValidator(['On Agent Outcome']),
        parentId: stringValidator100,
        info: objectValidator({
            outcome: stringValidator250,
        }),
    }),
    "On Condition Branch": objectValidator({
        type: exactMatchValidator(['On Condition Branch']),
        parentId: stringValidator100,
        info: objectValidator({
            branch: stringValidator250,
        }),
    }),
});
export var phoneTreeEventsValidator = listValidatorEmptyOk(phoneTreeEventValidator);
export var phonePlaybackValidator = orValidator({
    Play: objectValidator({
        type: exactMatchValidator(['Play']),
        info: objectValidator({
            url: stringValidator5000,
            script: stringValidatorOptional,
        }),
    }),
    Say: objectValidator({
        type: exactMatchValidator(['Say']),
        info: objectValidator({
            script: stringValidator5000,
            url: stringValidatorOptional,
        }),
    }),
});
export var phonePlaybackValidatorOptional = orValidator({
    Play: objectValidator({
        type: exactMatchValidator(['Play']),
        info: objectValidator({
            url: stringValidator5000,
            script: stringValidatorOptional,
        }),
    }),
    Say: objectValidator({
        type: exactMatchValidator(['Say']),
        info: objectValidator({
            script: stringValidator5000,
            url: stringValidatorOptional,
        }),
    }),
    optional: optionalEmptyObjectValidator,
}, { isOptional: true });
export var phoneTreeActionValidator = orValidator({
    // "Play": objectValidator<PhoneTreeActions["Play"]>({
    //   type: exactMatchValidator(['Play']),
    //   info: objectValidator<PhoneTreeActions["Play"]['info']>({
    //     playback: phonePlaybackValidator,
    //   }),
    // }), 
    "Gather": objectValidator({
        type: exactMatchValidator(['Gather']),
        info: objectValidator({
            playback: phonePlaybackValidator,
            digits: booleanValidator,
            speech: booleanValidator,
            duration: numberValidatorOptional,
        }),
    }),
    "Voicemail": objectValidator({
        type: exactMatchValidator(['Voicemail']),
        info: objectValidator({
            playback: phonePlaybackValidator,
            journeyId: mongoIdStringOptional,
        }),
    }),
    "Play Message": objectValidator({
        type: exactMatchValidator(['Play Message']),
        info: objectValidator({
            playback: phonePlaybackValidator,
            journeyId: mongoIdStringOptional,
            cancelAppointment: booleanValidatorOptional,
            confirmAppointment: booleanValidatorOptional,
            outcome: stringValidatorOptionalEmptyOkay,
        }),
    }),
    "Dial Users": objectValidator({
        type: exactMatchValidator(['Dial Users']),
        info: objectValidator({
            userIds: listOfMongoIdStringValidatorEmptyOk,
            playback: phonePlaybackValidatorOptional,
            duration: numberValidatorOptional,
        }),
    }),
    "Route Call": objectValidator({
        type: exactMatchValidator(['Route Call']),
        info: objectValidator({
            byCareTeamPrimary: booleanValidatorOptional,
            byCareTeam: booleanValidatorOptional,
            byRole: stringValidatorOptional,
            byTags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
            prePlayback: phonePlaybackValidatorOptional,
            playback: phonePlaybackValidatorOptional,
            duration: numberValidatorOptional,
            addToCareTeam: booleanValidatorOptional,
            dialRecentAgent: booleanValidatorOptional,
        }),
    }),
    "Forward Call": objectValidator({
        type: exactMatchValidator(['Forward Call']),
        info: objectValidator({
            to: phoneValidatorOptional,
            sipUrl: sipUrlValidatorOptional,
            sipUsername: stringValidatorOptional,
            sipPassword: stringValidatorOptional,
            playback: phonePlaybackValidatorOptional,
        }, {
            inputModifier: function (o) {
                if (!(o === null || o === void 0 ? void 0 : o.to) && !(o === null || o === void 0 ? void 0 : o.sipUrl)) {
                    throw new Error('Forward Call requires either a phone number (to) or a SIP URL (sipUrl)');
                }
                return o;
            },
        }),
    }),
    "Conditional Split": objectValidator({
        type: exactMatchValidator(['Conditional Split']),
        info: objectValidator({
            weeklyAvailabilities: weeklyAvailabilitiesValidator,
            timezone: timezoneValidatorOptional,
            hasCareTeam: booleanValidatorOptional,
            hasOneCareTeamMember: booleanValidatorOptional,
        }),
    }),
    "Enduser Condition Split": objectValidator({
        type: exactMatchValidator(['Enduser Condition Split']),
        info: objectValidator({
            branches: listValidator(objectValidator({
                name: stringValidator250,
                enduserCondition: optionalAnyObjectValidator,
            })),
        }),
    }),
    "Select Care Team Member": objectValidator({
        type: exactMatchValidator(['Select Care Team Member']),
        info: objectValidator({
            playback: phonePlaybackValidatorOptional,
            playbackVoicemail: phonePlaybackValidatorOptional,
        }, { emptyOk: true }),
    }),
    "Add to Queue": objectValidator({
        type: exactMatchValidator(['Add to Queue']),
        info: objectValidator({
            queueId: mongoIdStringRequired,
            playback: phonePlaybackValidatorOptional,
            holdPromptPlayback: phonePlaybackValidatorOptional,
        }),
    }),
    "Route Extensions": objectValidator({
        type: exactMatchValidator(['Route Extensions']),
        info: objectValidator({
            extensions: listValidator(objectValidator({
                userId: mongoIdStringRequired,
                input: stringValidator,
            })),
            playback: phonePlaybackValidatorOptional,
            duration: numberValidatorOptional,
        }),
    }),
    "Add to Journey": objectValidator({
        type: exactMatchValidator(['Add to Journey']),
        info: objectValidator({
            journeyId: mongoIdStringRequired,
        }),
    }),
    "AI Agent": objectValidator({
        type: exactMatchValidator(['AI Agent']),
        info: objectValidator({
            prompt: stringValidator5000,
            greeting: stringValidatorOptional,
            voice: stringValidatorOptional,
            language: stringValidatorOptional,
            interruptible: booleanValidatorOptional,
            maxTokensPerTurn: numberValidatorOptional,
            maxTurns: numberValidatorOptional,
            maxDurationSeconds: numberValidatorOptional,
            maxCreditsPerCall: numberValidatorOptional,
            model: selectableAIModelValidator,
            outcomes: listValidator(objectValidator({
                value: stringValidator250,
                description: stringValidator1000,
            })),
            tools: listValidatorOptionalOrEmptyOk(phoneTreeAgentToolValidator),
        }),
    }),
});
export var phoneTreeNodeValidator = objectValidator({
    id: stringValidator100,
    action: phoneTreeActionValidator,
    events: phoneTreeEventsValidator,
    flowchartUI: flowchartUIValidator,
});
export var phoneTreeNodesValidator = listValidatorEmptyOk(phoneTreeNodeValidator);
var _PHONE_TREE_ENDUSER_CONDITIONS = {
    All: '',
    Unassigned: '',
};
export var PHONE_TREE_ENDUSER_CONDITIONS = Object.keys(_PHONE_TREE_ENDUSER_CONDITIONS);
export var phoneTreeEnduserConditionValidator = exactMatchValidator(PHONE_TREE_ENDUSER_CONDITIONS);
export var formCustomizationValidator = objectValidator({
    publicFormHTMLDescription: stringValidator5000OptionalEmptyOkay,
    publicFormSubmitHTMLDescription: stringValidator5000OptionalEmptyOkay,
    publicLabelPrefix: stringValidator5000OptionalEmptyOkay,
    hideProgressBar: booleanValidatorOptional,
    hideLogo: booleanValidatorOptional,
    showRestartAtEnd: booleanValidatorOptional,
    multiPagePublicQuestions: booleanValidatorOptional,
    logoURL: stringValidator5000OptionalEmptyOkay,
    logoHeight: numberValidatorOptional,
    maxWidth: numberValidatorOptional,
    hideBg: booleanValidatorOptional,
    portalShowThanksAfterSubmission: booleanValidatorOptional,
    publicFnameLabel: stringValidatorOptionalEmptyOkay,
    publicLnameLabel: stringValidatorOptionalEmptyOkay,
    publicDateOfBirthLabel: stringValidatorOptionalEmptyOkay,
    publicEmailLabel: stringValidatorOptionalEmptyOkay,
    publicGenderLabel: stringValidatorOptionalEmptyOkay,
    publicPhoneLabel: stringValidatorOptionalEmptyOkay,
    publicStateLabel: stringValidatorOptionalEmptyOkay,
    primaryColor: stringValidatorOptionalEmptyOkay,
    secondaryColor: stringValidatorOptionalEmptyOkay,
    showLogoOnIntakePage: booleanValidatorOptional,
    logoAlignment: exactMatchValidatorOptional(['left', 'center', 'right']),
});
export var languageValidator = objectValidator({
    displayName: stringValidator100,
    iso6391: stringValidator100,
});
export var tableViewColumnsValidator = listValidatorEmptyOk(objectValidator({
    field: stringValidator100,
    width: numberValidatorOptional,
    type: stringValidatorOptionalEmptyOkay,
    wrap: stringValidatorOptional,
}));
export var formFieldCalloutConditionsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    comparison: exactMatchValidator(['Equals']),
    value: stringValidator1000,
}));
export var endusersReportQueriesValidator = objectAnyFieldsValidator(objectValidator({
    groupBy: stringValidatorOptional,
    createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
    range: dateRangeOptionalValidator,
    activeSince: dateOptionalOrEmptyStringValidator,
    fields: listValidatorOptionalOrEmptyOk(objectValidator({ field: stringValidator, value: stringValidator })),
    mmddyyyyRangeField: stringValidatorOptional,
    filter: objectAnyFieldsAnyValuesValidator,
    // hasSubmittedForms: objectValidator<EnduserReportQuery['hasSubmittedForms']>({
    //   formIds: listOfStringsValidatorOptionalOrEmptyOk,
    //   range: dateRangeOptionalValidator,
    // }, { isOptional: true, emptyOk: true }),
    // hasNotSubmittedForms: objectValidator<EnduserReportQuery['hasNotSubmittedForms']>({
    //   formIds: listOfStringsValidatorOptionalOrEmptyOk,
    //   range: dateRangeOptionalValidator,
    // }, { isOptional: true, emptyOk: true }),
    // hasAppointment: objectValidator<EnduserReportQuery['hasAppointment']>({
    //   range: dateRangeOptionalValidator,
    // }, { isOptional: true, emptyOk: true }),
    // hasInboundCall: objectValidator<EnduserReportQuery['hasInboundCall']>({
    //   range: dateRangeOptionalValidator,
    // }, { isOptional: true, emptyOk: true }),
    // hasInboundChat: objectValidator<EnduserReportQuery['hasInboundChat']>({
    //   range: dateRangeOptionalValidator,
    // }, { isOptional: true, emptyOk: true }),
    // hasInboundEmail: objectValidator<EnduserReportQuery['hasInboundEmail']>({
    //   range: dateRangeOptionalValidator,
    // }, { isOptional: true, emptyOk: true }),
    // hasInboundSMS: objectValidator<EnduserReportQuery['hasInboundSMS']>({
    //   range: dateRangeOptionalValidator,
    // }, { isOptional: true, emptyOk: true }),
    // hasEngaged: objectValidator<EnduserReportQuery['hasEngaged']>({ // when provided, the above engagement queries are ignored
    //   range: dateRangeOptionalValidator,
    //   omitFormResponses: booleanValidatorOptional,
    //   formIds: listOfStringsValidatorOptionalOrEmptyOk,
    // }, { isOptional: true, emptyOk: true }),
}));
export var formResponsesReportQueriesValidator = objectAnyFieldsValidator(objectValidator({
    groupBy: stringValidatorOptional,
    range: dateRangeOptionalValidator,
    submittedAtRange: dateRangeOptionalValidator,
    answers: listOfStringsValidatorOptionalOrEmptyOk,
    submittedAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
    mmddyyyyRangeField: stringValidatorOptional,
    createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
}));
export var phoneCallsReportQueriesValidator = objectAnyFieldsValidator(objectValidator({
    groupBy: stringValidatorOptional,
    range: dateRangeOptionalValidator,
    createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
    mmddyyyyRangeField: stringValidatorOptional,
}));
/** @deprecated Use is_valid_mm_dd_yyyy instead — it validates days-in-month and leap years */
// duped in react components, forms, hooks
export var isDateString = function (_s) {
    if (_s === void 0) { _s = ''; }
    var s = _s.trim();
    if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
        return false;
    }
    // this seems to have inconsistent behavior in some mobile browsers, leave out for now
    // // ensure mm-dd-yyyy is actually valid
    // const [mm,dd,yyyy] = s.split('-').map(v => parseInt(v)) // don't shorthand, for radix argument of parseInt gets messed up
    // const d = Date.parse(`${yyyy}-${mm}-${dd}`) // this format should be explicitly supported by all implementations
    // if (isNaN(d)) return false
    return true;
};
export var is_valid_mm_dd_yyyy = function (_s) {
    if (_s === void 0) { _s = ''; }
    var s = _s.trim();
    if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
        return false;
    }
    var _a = s.split('-').map(function (v) { return parseInt(v); }), mm = _a[0], dd = _a[1], yyyy = _a[2];
    if (mm === 0 || mm > 12)
        return false;
    if (dd === 0 || dd > 31)
        return false;
    var daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (mm === 2 && (yyyy % 4 === 0 && (yyyy % 100 !== 0 || yyyy % 400 === 0))) {
        daysInMonth[1] = 29;
    }
    if (dd > daysInMonth[mm - 1])
        return false;
    return true;
};
export var imageAttachmentValidator = objectValidator({
    type: stringValidator,
    url: stringValidator,
});
export var mmsMessageValidator = objectValidator({
    message: stringValidator1000,
    sender: mongoIdStringRequired,
    timestamp: nonNegNumberValidator,
    images: listValidatorOptionalOrEmptyOk(imageAttachmentValidator),
    logOnly: booleanValidatorOptional,
});
export var mmsMessagesValidator = listValidatorEmptyOk(mmsMessageValidator);
export var groupMMSUserStateValidator = objectValidator({
    numUnread: nonNegNumberValidator,
    id: stringValidator,
    markedUnread: booleanValidatorOptional,
});
export var groupMMSUserStatesValidator = listValidatorOptionalOrEmptyOk(groupMMSUserStateValidator);
var sortingFieldValidator = objectValidator({
    ascending: booleanValidator,
    field: stringValidator1000,
    type: exactMatchValidator(['date', 'number', 'string'])
});
export var sortingFieldsValidator = listValidatorEmptyOk(sortingFieldValidator);
var _DIAGNOSIS_TYPES = {
    ABF: '',
    ABJ: '',
    ABK: '',
    APR: '',
    BF: '',
    BJ: '',
    BK: '',
    DR: '',
    LOI: '',
    PR: '',
};
export var DIAGNOSIS_TYPES = Object.keys(_DIAGNOSIS_TYPES);
export var diagnosisTypeValidator = exactMatchValidator(DIAGNOSIS_TYPES);
export var candidProcedureCodeValidator = objectValidator({
    code: stringValidator,
    quantity: numberValidator,
    units: exactMatchValidator(["MJ", "UN"]),
});
export var diagnosisValidator = objectValidator({
    type: diagnosisTypeValidator,
    code: stringValidator,
    procedureCodes: listValidatorOptionalOrEmptyOk(candidProcedureCodeValidator),
    modifiers: listOfStringsValidatorOptionalOrEmptyOk,
});
export var diagnosesValidator = listValidator(diagnosisValidator);
var enduserProfileWebhookValidator = objectValidator({
    label: stringValidator,
    url: stringValidator,
    method: exactMatchValidator(['Link', 'POST'], { isOptional: true })
});
export var enduserProfileWebhooksValidator = listValidatorEmptyOk(enduserProfileWebhookValidator);
export var syncDirectionValidator = exactMatchValidator(['Bidirectional', 'From Tellescope', 'To Tellescope']);
export var fieldSyncValidator = objectValidator({
    field: stringValidator100,
    externalField: objectValidator({
        id: stringValidator100,
        options: listValidatorOptionalOrEmptyOk(objectValidator({
            id: stringValidator,
            value: stringValidator,
        }))
    }),
    direction: syncDirectionValidator,
    dateFormat: stringValidatorOptional,
});
export var fieldsSyncValidator = listValidatorEmptyOk(fieldSyncValidator);
export var athenaSubscriptionTypeValidator = exactMatchValidator(['patients', 'appointments', 'orders', 'chart/healthhistory/problems', 'obepisode']);
export var athenaSubscriptionValidator = objectValidator({
    type: athenaSubscriptionTypeValidator,
    frequencyInMinutes: nonNegNumberValidator,
    lastSyncedAt: dateValidator,
});
export var athenaSubscriptionsValidator = listValidatorEmptyOk(athenaSubscriptionValidator);
export var fieldMappingValidator = objectValidator({
    field: stringValidator250,
    externalField: stringValidator250,
    type: stringValidator100,
});
export var fieldMappingsValidator = listValidatorEmptyOk(fieldMappingValidator);
export var analyticsFrameGroupingCategoryValidator = objectValidator({
    category: stringValidator250,
    keys: listOfStringsValidatorEmptyOk,
});
export var analyticsFrameGroupingCategoriesValidator = listValidatorEmptyOk(analyticsFrameGroupingCategoryValidator);
export var bookingRestrictionsByTemplateValidator = listValidatorEmptyOk(objectValidator({
    templateId: mongoIdStringRequired,
    restrictions: objectValidator({
        careTeam: booleanValidatorOptional,
        state: booleanValidatorOptional,
        hoursBefore: numberValidatorOptional,
        hoursAfter: numberValidatorOptional,
        tagsPortal: listOfStringsValidatorOptionalOrEmptyOk,
        shouldOpenJoinLink: booleanValidatorOptional,
    }),
}));
export var enduserDiagnosisValidator = objectValidator({
    id: stringValidatorOptional,
    active: booleanValidatorOptional,
    code: stringValidator100,
    display: stringValidatorOptionalEmptyOkay,
    end: stringValidatorOptional,
    start: stringValidatorOptional,
    externalId: stringValidatorOptional,
    source: stringValidatorOptional,
    references: relatedRecordsValidatorOptional,
    createdAt: dateValidatorOptional,
});
// program associations on a child record (observation, order, ...) — name only for now
export var recordProgramsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    name: stringValidator100,
}));
// the programs an organization offers, and the statuses each one allows. The registry the editors
// select from; it does not constrain what an API client can store on a record.
export var organizationProgramsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    name: stringValidator100,
    // 100 to match EnduserProgram.status: a longer configured status would be selectable in the drawer
    // and then rejected by the enduser save
    statuses: listValidatorOptionalOrEmptyOk(stringValidator100),
}));
// the enduser's own programs additionally map to the device ids that report for that program
export var enduserProgramsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    name: stringValidator100,
    deviceIds: listOfStringsValidatorOptionalOrEmptyOk,
    status: stringValidator100Optional,
}));
export var recentViewerValidator = objectValidator({
    id: stringValidator100,
    at: dateValidator,
});
export var recentViewersValidator = listValidatorOptionalOrEmptyOk(recentViewerValidator);
export var outOfOfficeBlockValidator = objectValidator({
    from: dateValidator,
    to: dateValidator,
    autoreplyText: stringValidator5000,
});
export var outOfOfficeBlocksValidator = listValidatorEmptyOk(outOfOfficeBlockValidator);
export var userOutOfOfficeValidator = objectValidator({
    userId: mongoIdStringRequired,
    startTimeInMS: nonNegNumberValidator,
    endTimeInMS: nonNegNumberValidator,
});
export var userOutOfOfficesValidator = listValidatorEmptyOk(userOutOfOfficeValidator);
export var emailCCValidator = objectValidator({
    email: emailValidator,
    name: stringValidatorOptional,
});
export var listOfEmailCCsValidator = listValidatorOptionalOrEmptyOk(emailCCValidator);
//# sourceMappingURL=validation.js.map