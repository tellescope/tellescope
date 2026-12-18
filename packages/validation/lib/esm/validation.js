import { is_https_embed_url, remove_script_tags, sanitize_html, sanitize_user_html } from "@tellescope/utilities";
import { WEBHOOK_MODELS, TIMEZONE_MAP, VALID_STATES, } from "@tellescope/types-models";
import v from 'validator';
export const { isDate, isEmail, isMobilePhone, isSlug, isMongoId, isMimeType, isURL, } = v;
// import {
//   BUSINESS_TYPE,
// } from "@tellescope/constants"
import { filter_object, is_defined, is_object, is_whitespace, is_well_formed_compound_filter, object_is_empty, to_object_id, } from "@tellescope/utilities";
import { ACTIVE_CAMPAIGN_TITLE, ALL_ACCESS, ASSIGNED_ACCESS, ATHENA_TITLE, AUTOMATED_ACTION_CANCEL_REASONS, BRIDGE_TITLE, CANDID_TITLE, CANVAS_TITLE, DEFAULT_ACCESS, DEVELOP_HEALTH_TITLE, DOSESPOT_TITLE, EMOTII_TITLE, ENDUSER_FIELD_TYPES, FULLSCRIPT_INTEGRATIONS_TITLE, INSURANCE_RELATIONSHIPS, MFAX_TITLE, NO_ACCESS, OUTLOOK_INTEGRATIONS_TITLE, PAGER_DUTY_TITLE, SELECTABLE_AI_MODELS, SMART_METER_TITLE, STEDI_TITLE, SQUARE_INTEGRATIONS_TITLE, STRIPE_TITLE, ZENDESK_INTEGRATIONS_TITLE, ZOOM_TITLE, ZUS_TITLE, } from "@tellescope/constants";
const EXAMPLE_OBJECT_ID = '60398b0231a295e64f084fd9';
const getTypeString = () => "string";
const getTypeNumber = () => "number";
const getExampleString = () => 'example string';
const getExampleObjectId = () => EXAMPLE_OBJECT_ID;
const escape_fieldValue = (f) => (typeof f === 'string'
    ? remove_script_tags(f)
    : f);
export const MAX_FILE_SIZE = 1000000000; // 1gb megabytes in bytes
const DEFAULT_MAX_LENGTH = 50000;
export const build_validator = (escapeFunction, options = {}) => {
    const { shouldTruncate, isOptional, toLower, emptyStringOk, emptyListOk, nullOk, isObject, isNumber, listOf, isBoolean, unique, field = '', escapeHTML, sanitizeUserHTML, } = options;
    const minLength = options.minLength || 0;
    const maxLength = options.maxLength || DEFAULT_MAX_LENGTH;
    return (fieldValue) => {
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
            throw `Expecting non-empty string but got ${escape_fieldValue(fieldValue)}`;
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
                throw `Expecting an object but got ${escape_fieldValue(fieldValue)}`;
            }
        }
        if (isNumber && fieldValue === 0)
            return 0; // avoid falsey issues later
        if (!isOptional && !fieldValue && !(isBoolean && fieldValue === false)) {
            throw { message: 'missing value', field };
        }
        // asserts for listOf === true, that fieldValue typed as array
        if (listOf && !Array.isArray(fieldValue))
            throw `Expecting a list of values but got ${escape_fieldValue(fieldValue)}`;
        if (toLower && typeof fieldValue === 'string') {
            fieldValue = fieldValue.toLowerCase();
        }
        let values = listOf && Array.isArray(fieldValue) ? fieldValue.filter(a => !!a || (a === 0 && isNumber)) : [fieldValue];
        if (listOf && unique && Array.isArray(values)) {
            values = Array.from(new Set(values));
        }
        let escapedValues = [];
        if (values.length > 1000)
            throw new Error("Arrays should not contain more than 1000 elements");
        for (let value of values) {
            if (emptyStringOk && value === '') {
                escapedValues.push('');
                continue;
            }
            let escapedValue = escapeFunction(value); // may throw exception, this is fine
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
                        throw `Length of escapedValue ${escapedValue} exceeds maxLength ${maxLength}`;
                    }
                }
                if (escapedValue.length < minLength) {
                    throw new Error(`Length of escapedValue ${escapedValue} shorter than minLength ${minLength}`);
                }
                if (!isOptional && escapedValue.length === 0) {
                    throw `Value has 0 length after escaping but field is required`;
                }
            }
            else if (isObject && is_object(escapedValue)) { // is parsed JSON
                let parsed = JSON.stringify(escapedValue);
                if (parsed.length > maxLength) {
                    throw `Length of JSON ${parsed} exceeds maxLength ${maxLength}`;
                }
            }
            escapedValues.push(escapedValue);
        }
        return listOf ? escapedValues : escapedValues[0];
    };
};
export const fieldsToValidationOld = (fs) => {
    const validation = {};
    for (const f in fs) {
        validation[f] = fs[f].validator.validate({ isOptional: !fs[f].required });
    }
    return validation;
};
/********************************* VALIDATORS *********************************/
const optionsWithDefaults = (options = {}) => {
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
export const binaryOrValidator = (f1, f2) => (o = {}) => build_validator(value => {
    try {
        return f1(value);
    }
    catch (err) {
        return f2(value);
    }
}, { ...o, listOf: false });
export const orValidator = (validators, _o) => ({
    validate: (o = {}) => build_validator(value => {
        for (const field in validators) {
            const escape = validators[field];
            try {
                // console.log(field, value)
                return escape.validate()(value);
            }
            catch (err) {
                // console.error(err)
                continue;
            }
        }
        throw `Value does not match any of the expected options: ${typeof value === 'object' ? JSON.stringify(value, null, 2) : ''}`;
    }, { ..._o, ...o, listOf: false }),
    getExample: () => Object.values(validators)[0].getExample(),
    getType: () => [Object.values(validators).map(v => v.getType())]
});
export const filterCommandsValidator = (o = {}) => build_validator((value) => {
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
    if (Object.keys(value).find(k => k.startsWith('$'))) { // ignore any $ injections
        throw new Error(`Unknown filter value ${JSON.stringify(value)}`);
    }
    return value;
}, { ...o, isObject: true, listOf: false });
export const convertCommand = (key, value) => {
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
export const convertCommands = (operators) => {
    const filterOperators = {};
    for (const field in operators) {
        const value = operators[field];
        const keys = Object.keys(value);
        for (const key of keys) {
            const converted = convertCommand(key, value[key]);
            if (converted) {
                filterOperators[field] = { ...filterOperators[field], ...converted };
            }
        }
    }
    return filterOperators;
};
export const objectValidatorOld = (i, objectOptions = { emptyOk: true }) => (o = {}) => build_validator((object) => {
    var _a;
    const emptyOk = (_a = objectOptions.emptyOk) !== null && _a !== void 0 ? _a : true;
    const validated = {};
    if (!is_object(object)) {
        throw new Error(`Expected a non-null object by got ${object}`);
    }
    if (!emptyOk && object_is_empty(object)) {
        throw new Error(`Expected a non-empty object`);
    }
    // don't throw on unrecognized fields, just ignore/don't validate them
    if (objectOptions.throwOnUnrecognizedField) {
        const unrecognizedFields = [];
        for (const field in object) {
            if (!i[field]) {
                unrecognizedFields.push(field);
            }
        }
        if (unrecognizedFields.length > 0) {
            throw new Error(`Got unexpected field(s) [${unrecognizedFields.join(', ')}]`);
        }
    }
    for (const field in i) {
        const value = object[field];
        const escaped = i[field](value); // may be required
        if (escaped === undefined)
            continue;
        validated[field] = escaped;
    }
    return validated;
}, { ...o, isObject: true, listOf: false });
export const listValidatorOld = (b) => o => build_validator(b, { ...o, listOf: true });
const exampleObject = (fields) => {
    const examples = {};
    for (const field in fields) {
        examples[field] = fields[field].getExample();
    }
    return examples;
};
const typeObject = (fields) => {
    const types = {};
    for (const field in fields) {
        types[field] = fields[field].getType();
    }
    return types;
};
export const objectValidator = (i, objectOptions = { emptyOk: true }) => ({
    validate: (o = {}) => build_validator((_object) => {
        var _a;
        var _b;
        const object = ((_a = objectOptions.inputModifier) === null || _a === void 0 ? void 0 : _a.call(objectOptions, _object)) || _object;
        const emptyOk = (_b = objectOptions.emptyOk) !== null && _b !== void 0 ? _b : true;
        // const isOptional = !!objectOptions.isOptional || o.isOptional
        const validated = {};
        if (!is_object(object)) {
            throw new Error(`Expected a non-null object by got ${object}`);
        }
        if (!emptyOk && object_is_empty(object)) {
            throw new Error(`Expected a non-empty object`);
        }
        // don't throw on unrecognized fields, just ignore/don't validate them
        if (objectOptions.throwOnUnrecognizedField) {
            const unrecognizedFields = [];
            for (const field in object) {
                if (!i[field]) {
                    unrecognizedFields.push(field);
                }
            }
            if (unrecognizedFields.length > 0) {
                throw new Error(`Got unexpected field(s) [${unrecognizedFields.join(', ')}]`);
            }
        }
        for (const field in i) {
            // console.log('validating field of object', field)
            const value = object[field];
            try {
                const escaped = i[field].validate({ field })(value); // may be required
                // console.log('escaped', escaped)
                if (escaped === undefined)
                    continue;
                validated[field] = escaped;
            }
            catch (err) {
                if (err.message === 'missing value') {
                    throw { ...err, field: o.field || field };
                }
                throw err;
            }
        }
        return validated;
    }, { ...o, maxLength: 100000, isObject: true, listOf: false, isOptional: !!objectOptions.isOptional || o.isOptional }),
    getExample: () => exampleObject(i),
    getType: () => typeObject(i),
});
export const listOfObjectsValidator = (i, objectOptions = { emptyOk: true }) => ({
    validate: (o = {}) => build_validator((object) => {
        const emptyOk = !!objectOptions.emptyOk || o.emptyListOk;
        const validated = {};
        if (!is_object(object)) {
            throw new Error(`Expected a non-null object by got ${object}`);
        }
        if (!emptyOk && object_is_empty(object)) {
            throw new Error(`Expected a non-empty object`);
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
        for (const field in i) {
            const value = object[field];
            const escaped = i[field].validate()(value); // may be required
            if (escaped === undefined)
                continue;
            validated[field] = escaped;
        }
        return validated;
    }, { ...o, isObject: true, listOf: true, emptyListOk: !!objectOptions.emptyOk || o.emptyListOk }),
    getExample: () => [exampleObject(i)], // don't forget list
    getType: () => [typeObject(i)] // don't forget list
});
export const objectAnyFieldsValidator = (valueValidator) => ({
    validate: (o = {}) => build_validator((object = {}) => {
        if (!is_object(object)) {
            throw new Error("Expected a non-null object by got ${object}");
        }
        const validated = {};
        for (const field in object) {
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
                    throw new Error(`Field ${field} is not a string or number`);
                }
                validated[field] = object[field];
            }
        }
        return validated;
    }, { ...o, isObject: true, listOf: false, isOptional: true }),
    getExample: () => { var _a; var _b; return `{ "key": ${(_b = (_a = valueValidator === null || valueValidator === void 0 ? void 0 : valueValidator.getExample) === null || _a === void 0 ? void 0 : _a.call(valueValidator)) !== null && _b !== void 0 ? _b : '"value"'} }`; },
    getType: () => { var _a; var _b; return `{ "key": ${(_b = (_a = valueValidator === null || valueValidator === void 0 ? void 0 : valueValidator.getType) === null || _a === void 0 ? void 0 : _a.call(valueValidator)) !== null && _b !== void 0 ? _b : 'string'} }`; },
});
export const objectAnyFieldsAnyValuesValidator = objectAnyFieldsValidator();
// Values inside conditional logic were previously compiled and executed with new Function()
// by responses_satisfy_conditions when they took the form $JS(...). That sink is removed; this rejects
// the syntax at write time so it cannot be reintroduced through stored configuration.
//
// The check recurses because a CompoundFilter nests arbitrarily —
// { $and: [{ condition: { <fieldId>: { $gt: "..." } } }] } — while objectAnyFieldsValidator only
// inspects top-level values, so the string was never previously examined at all.
const JS_EXPRESSION_PREFIX = '$JS(';
const MAX_FILTER_DEPTH = 200; // far beyond any real form logic; guards against stack overflow on hostile input
const throw_on_js_expression = (value, depth = 0) => {
    if (depth > MAX_FILTER_DEPTH) {
        throw new Error("Conditional logic is nested too deeply");
    }
    if (typeof value === 'string') {
        if (value.trimStart().startsWith(JS_EXPRESSION_PREFIX)) {
            throw new Error(`Conditional logic values may not contain ${JS_EXPRESSION_PREFIX}...) expressions`);
        }
        return;
    }
    if (Array.isArray(value)) {
        for (const entry of value) {
            throw_on_js_expression(entry, depth + 1);
        }
        return;
    }
    if (is_object(value)) {
        for (const key in value) {
            throw_on_js_expression(value[key], depth + 1);
        }
    }
};
const with_js_expression_check = (validator) => ({
    ...validator,
    validate: ((o = {}) => {
        const escape = validator.validate(o);
        return (value) => {
            const validated = escape(value);
            throw_on_js_expression(validated);
            return validated;
        };
    }),
});
export const basicFilterValidator = with_js_expression_check(objectAnyFieldsAnyValuesValidator);
export const compoundFilterValidator = with_js_expression_check(objectAnyFieldsAnyValuesValidator);
export const optionalEmptyObjectValidator = ({
    validate: (o = {}) => build_validator((object) => {
        return {};
    }, { ...o, isOptional: true, isObject: true, listOf: false }),
    getExample: () => `{ }`,
    getType: () => `{ }`,
});
export const optionalAnyObjectValidator = ({
    validate: (o = {}) => build_validator((object) => {
        if (typeof object !== 'object')
            throw "Must be an object value";
        return object;
    }, { ...o, isOptional: true, isObject: true, listOf: false }),
    getExample: () => `{ }`,
    getType: () => `{ }`,
});
export const escapeString = (o = {}) => string => {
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
export const stringValidator = {
    validate: (o = {}) => {
        var _a;
        return build_validator(escapeString(o), { ...o, maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 1000, listOf: false });
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidatorOptional = {
    validate: (o = {}) => {
        var _a;
        return build_validator(escapeString(o), { ...o, maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 1000, listOf: false, isOptional: true, emptyStringOk: true });
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidatorOptionalEmptyOkay = {
    validate: (o = {}) => {
        var _a;
        return build_validator(escapeString(o), { ...o, maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 1000, listOf: false, isOptional: true });
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator5000OptionalEmptyOkay = {
    validate: (o = {}) => {
        var _a;
        return build_validator(escapeString(o), { ...o, maxLength: (_a = o.maxLength) !== null && _a !== void 0 ? _a : 5000, listOf: false, isOptional: true });
    },
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator100 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 100, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString
};
export const stringValidator100Optional = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 100, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: getExampleString,
    getType: getTypeString
};
export const stringValidator100EscapeHTML = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 100, listOf: false, escapeHTML: true }),
    getExample: getExampleString,
    getType: getTypeString
};
export const stringValidator105 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 105, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator210 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 210, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator250 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 250, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator1000 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 1000, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator1000Optional = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 1000, listOf: false, isOptional: true, emptyStringOk: true, }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator5000 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 5000, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator20000ptional = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 20000, listOf: false, isOptional: true, emptyStringOk: true, }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator5000EmptyOkay = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 5000, listOf: false, emptyStringOk: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator5000Optional = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 5000, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator25000 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 25000, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator100000 = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 100000, listOf: false }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator100000EmptyOkay = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 100000, listOf: false, emptyStringOk: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator100000OptionalEmptyOkay = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 100000, isOptional: true, listOf: false, emptyStringOk: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator100000OptionalEmptyOkayEscapeHTML = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 100000, isOptional: true, listOf: false, emptyStringOk: true, escapeHTML: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator25000OptionalEmptyOkay = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 25000, isOptional: true, listOf: false, emptyStringOk: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
// For HTML authored by whoever fills out a form (including anonymous visitors on public intake pages),
// which is stored as HTML and later rendered as HTML. 30000 rather than the 25000 of its plain-text
// neighbor is headroom for the sanitizer's own additions (~40 characters of target/rel per external
// link), so an answer that was accepted once is still accepted when the client re-submits the stored,
// slightly longer version of it.
export const stringValidator30000RichTextHTML = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 30000, isOptional: true, listOf: false, emptyStringOk: true, sanitizeUserHTML: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const stringValidator25000EmptyOkay = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 25000, listOf: false, emptyStringOk: true }),
    getExample: getExampleString,
    getType: getTypeString,
};
export const SMSMessageValidator = {
    validate: (o = {}) => build_validator(escapeString(o), { ...o, maxLength: 1200, listOf: false }),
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
export const jsonStringValidator = ({ maxLength, label = 'value' }) => ({
    validate: (o = {}) => build_validator((value) => {
        if (typeof value !== 'string')
            throw new Error(`${label} must be a JSON string`);
        // length first: never interpolate the value itself into an error
        if (value.length > maxLength) {
            throw new Error(`${label} exceeds the ${maxLength} character limit (received ${value.length})`);
        }
        let parsed;
        try {
            parsed = JSON.parse(value);
        }
        catch (err) {
            throw new Error(`${label} must be a JSON string, but it is not valid JSON`);
        }
        // is_object is true for arrays and false for null, so both are screened explicitly
        if (!is_object(parsed) || Array.isArray(parsed)) {
            throw new Error(`${label} must be a JSON string encoding an object`);
        }
        return value; // the parse is a check, not a transform — the original string is what is stored
    }, { ...o, isObject: false, listOf: false, maxLength }),
    getExample: () => '{"format":"tellescope-ai-app","version":1}',
    getType: getTypeString,
});
/** `^[a-z][a-z0-9-]{0,49}$` — a free slug, NOT an enum, so the front end can introduce a new kind
 *  of ai_document without a backend deploy. The server branches on exactly one value, 'agent'. */
export const AI_DOCUMENT_KIND_REGEX = /^[a-z][a-z0-9-]{0,49}$/;
export const aiDocumentKindValidator = {
    validate: (o = {}) => build_validator((value) => {
        if (typeof value !== 'string')
            throw new Error('kind must be a string');
        if (!AI_DOCUMENT_KIND_REGEX.test(value)) {
            throw new Error("kind must be a lowercase slug of 1-50 characters matching ^[a-z][a-z0-9-]{0,49}$ (e.g. 'app', 'agent')");
        }
        return value;
    }, { ...o, listOf: false, maxLength: 50 }),
    getExample: () => 'app',
    getType: getTypeString,
};
export const listValidator = (b, _o) => ({
    validate: o => build_validator(b.validate(o), { ..._o, ...o, listOf: true }),
    getExample: () => [b.getExample()],
    getType: () => [b.getExample()],
});
export const listValidatorEmptyOk = (b, o) => ({
    validate: o => build_validator(b.validate(o), { ...o, listOf: true, emptyListOk: true }),
    getExample: () => [b.getExample()],
    getType: () => [b.getExample()],
});
export const listValidatorOptionalOrEmptyOk = (b, o) => ({
    validate: o => build_validator(b.validate(o), { ...o, listOf: true, emptyListOk: true, isOptional: true }),
    getExample: () => [b.getExample()],
    getType: () => [b.getExample()],
});
export const listValidatorUnique = (b, _o) => ({
    validate: o => build_validator(b.validate(o), { ..._o, ...o, listOf: true, unique: true }),
    getExample: () => [b.getExample()],
    getType: () => [b.getExample()],
});
export const listValidatorUniqueEmptyOkay = (b, _o) => ({
    validate: o => build_validator(b.validate(o), { ..._o, ...o, listOf: true, unique: true, emptyListOk: true }),
    getExample: () => [b.getExample()],
    getType: () => [b.getExample()],
});
export const listValidatorUniqueOptionalEmptyOkay = (b, _o) => ({
    validate: o => build_validator(b.validate(o), { ..._o, ...o, listOf: true, unique: true, emptyListOk: true, isOptional: true }),
    getExample: () => [b.getExample()],
    getType: () => [b.getExample()],
});
export const listOfStringsValidator = listValidator(stringValidator);
export const listOfStringsValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(stringValidator);
export const listOfStringsValidatorEmptyOk = listValidatorEmptyOk(stringValidator);
export const listOfStringsValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(stringValidator);
export const listOfObjectAnyFieldsAnyValuesValidator = listValidator(objectAnyFieldsAnyValuesValidator);
export const listOfUniqueStringsValidatorEmptyOk = listValidatorUniqueEmptyOkay(stringValidator);
export const booleanValidatorBuilder = (defaults) => ({
    validate: (options = {}) => build_validator(boolean => {
        if (boolean === 'true')
            return true;
        if (boolean === 'false')
            return false;
        if (typeof boolean !== 'boolean') {
            throw new Error(options.errorMessage || "Invalid boolean");
        }
        return boolean;
    }, { ...defaults, ...options, isBoolean: true, listOf: false }),
    getExample: () => true,
    getType: () => "boolean",
});
export const booleanValidator = booleanValidatorBuilder({});
export const booleanValidatorOptional = booleanValidatorBuilder({ isOptional: true });
export const escapeMongoId = (mongoId) => {
    if (typeof mongoId !== 'string')
        throw new Error('Expecting string id');
    if (!isMongoId(mongoId)) {
        throw new Error("Invalid id");
    }
    return mongoId;
};
export const mongoIdValidator = {
    validate: (o = {}) => build_validator(s => to_object_id(escapeMongoId(s)), { ...optionsWithDefaults(o), maxLength: 100, listOf: false }),
    getType: getTypeString,
    getExample: getExampleObjectId,
};
export const buildMongoIdStringValidator = (options) => ({
    validate: (o = {}) => build_validator(escapeMongoId, { ...optionsWithDefaults({ ...options, ...o }), maxLength: 100, listOf: false }),
    getType: getTypeString,
    getExample: getExampleObjectId,
});
export const nullValidator = (o = {}) => build_validator(v => {
    if (v !== null)
        throw Error('Expecting null');
    return v;
}, { ...o, listOf: false });
export const stringReadonlyValidator = {
    validate: (o = {}) => build_validator(s => { throw new Error("This field cannot be updated"); }, { ...o, isOptional: true, emptyStringOk: true, listOf: false }),
    getType: getTypeString,
    getExample: () => "string (readonly)",
};
export const mongoIdRequired = mongoIdValidator.validate();
export const mongoIdOptional = mongoIdValidator.validate({ isOptional: true });
export const listOfMongoIdValidator = listValidator(mongoIdValidator);
export const mongoIdStringRequired = buildMongoIdStringValidator({ isOptional: false });
export const mongoIdStringOptional = buildMongoIdStringValidator({ isOptional: true });
export const listOfMongoIdStringValidator = listValidator(mongoIdStringRequired);
export const listOfMongoIdStringValidatorOptional = listValidator(mongoIdStringRequired, { isOptional: true });
export const listOfMongoIdStringValidatorEmptyOk = listValidatorEmptyOk(mongoIdStringRequired);
export const listOfMongoIdStringValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(mongoIdStringRequired);
export const sharedWithOrganizationIdsValidator = listValidatorEmptyOk(listValidator(mongoIdStringRequired));
export const listOfListsOfMongoIdStringsValidatorOptionalOrEmptyOk = listValidatorOptionalOrEmptyOk(listValidator(mongoIdStringRequired));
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
export const SUBDOMAIN_SLUG_REGEX = /^[^\s-_](?!.*?[-_]{2,})[a-z0-9-\\][^\s]*[^-_\s]$/;
export const slugValidator = {
    validate: (o = {}) => build_validator(s => {
        if (typeof s !== 'string')
            throw new Error("Expecting a string");
        if (!SUBDOMAIN_SLUG_REGEX.test(s))
            throw new Error(`Invalid format for ${s}`);
        return s;
    }, { ...optionsWithDefaults(o), maxLength: 10000, listOf: false }),
    getType: getTypeString,
    getExample: () => 'this-is-a-slug',
};
export const first_letter_capitalized = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);
export const escape_name = (namestring) => namestring.replaceAll(/[^a-zA-Z0-9-_ /.]/g, '').substring(0, 100);
// enforces first-letter capitalization
export const nameValidator = {
    validate: (options = {}) => build_validator(name => {
        if (typeof name !== 'string')
            throw new Error('Expecting string value');
        // need to explicitly trim here, trim: true not currently working (mar 7, 2024)
        name = name.trim().substring(0, 100); // escape_name(name)  
        if (!name)
            throw new Error("Invalid name");
        return first_letter_capitalized(name);
    }, { ...options, maxLength: 100, trim: true, listOf: false }),
    getExample: () => 'John',
    getType: getTypeString,
};
export const emailValidator = {
    validate: (options = {}) => build_validator((email) => {
        if (typeof email !== 'string')
            throw new Error('Expecting string value');
        if (!isEmail(email)) {
            throw new Error(options.errorMessage || `Invalid email: ${escape_fieldValue(email)}`);
        }
        return email.toLowerCase();
    }, { ...options, maxLength: 250, listOf: false }),
    getExample: () => "example@tellescope.com",
    getType: getTypeString,
};
export const emailValidatorOptional = {
    validate: (options = {}) => build_validator((email) => {
        if (typeof email !== 'string')
            throw new Error('Expecting string value');
        if (!isEmail(email)) {
            throw new Error(options.errorMessage || `Invalid email: ${escape_fieldValue(email)}`);
        }
        return email.toLowerCase();
    }, { ...options, maxLength: 250, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: () => "example@tellescope.com",
    getType: getTypeString,
};
// Unique, optional list of emails (empty list accepted). Each entry runs the same isEmail
// check and lowercasing as emailValidator, so callers get normalized addresses.
export const listOfEmailsValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(emailValidator);
export const emailValidatorEmptyOkay = {
    validate: (options = {}) => build_validator((email) => {
        if (typeof email !== 'string')
            throw new Error('Expecting string value');
        if (!isEmail(email)) {
            throw new Error(options.errorMessage || `Invalid email: ${escape_fieldValue(email)}`);
        }
        return email.toLowerCase();
    }, { ...options, maxLength: 250, emptyStringOk: true, listOf: false }),
    getExample: () => "example@tellescope.com",
    getType: getTypeString,
};
export const numberValidatorBuilder = ({ lower, upper, ...higherOptions }) => ({
    validate: (options = {}) => {
        options.isNumber = true;
        return build_validator((number) => {
            number = Number(number); // ok to throw error!
            if (typeof number !== "number" || isNaN(number)) {
                throw new Error(options.errorMessage || `Not a valid number`);
            }
            if (!(lower || upper))
                return number;
            if (!(number >= lower && number <= upper)) {
                throw new Error(options.errorMessage || `Not a valid number for [${lower}-${upper}]`);
            }
            return number;
        }, { ...optionsWithDefaults({ ...higherOptions, ...options }), listOf: false, });
    },
    getExample: () => lower, // `a number from ${lower} to ${upper}`,
    getType: getTypeNumber,
});
export const nonNegNumberValidator = numberValidatorBuilder({ lower: 0, upper: 10000000000000 }); // max is 2286 in UTC MS
export const nonNegNumberValidatorOptional = numberValidatorBuilder({ lower: 0, upper: 10000000000000, isOptional: true }); // max is 2286 in UTC MS
export const positiveNumberValidator = numberValidatorBuilder({ lower: 1, upper: 10000000000000 }); // max is 2286 in UTC MS
export const STEDI_PATIENT_CHECK_LIMIT_MAX = 1000000;
const stediPatientCheckLimitRange = numberValidatorBuilder({ lower: 1, upper: STEDI_PATIENT_CHECK_LIMIT_MAX });
// A whole number from 1: build_validator passes any number validator's 0 through before its bounds
// check, so the lower bound and integrality are enforced here as well.
export const stediPatientCheckLimitValidator = {
    validate: ((o = {}) => {
        const inRange = stediPatientCheckLimitRange.validate(o);
        return (value) => {
            const n = inRange(value);
            if (n === undefined || n === null || n === '')
                return n;
            if (!Number.isInteger(n) || n < 1) {
                throw new Error(`Must be a whole number from 1 to ${STEDI_PATIENT_CHECK_LIMIT_MAX}`);
            }
            return n;
        };
    }),
    getExample: () => 300,
    getType: stediPatientCheckLimitRange.getType,
};
export const numberValidator = numberValidatorBuilder({ lower: -10000000000000, upper: 10000000000000 }); // max is 2286 in UTC MS
export const numberValidatorOptional = numberValidatorBuilder({ lower: -10000000000000, upper: 10000000000000, isOptional: true, emptyStringOk: true }); // max is 2286 in UTC MS
export const listOfNumbersValidatorUniqueOptionalOrEmptyOkay = listValidatorUniqueOptionalEmptyOkay(numberValidator, { isNumber: true });
export const inclusionProjectionValidator = objectAnyFieldsValidator(numberValidatorBuilder({ lower: 1, upper: 1 }));
// Day of month and time validators for automation events
export const numberValidatorMin1Max31 = numberValidatorBuilder({ lower: 1, upper: 31 });
export const numberValidatorMin0Max23Optional = numberValidatorBuilder({ lower: 0, upper: 23, isOptional: true });
export const numberValidatorMin0Max59Optional = numberValidatorBuilder({ lower: 0, upper: 59, isOptional: true });
export const externalIdNumberValidator = numberValidatorBuilder({ lower: 0, upper: Number.MAX_SAFE_INTEGER });
export const externalIdNumberValidatorOptional = numberValidatorBuilder({ lower: 0, upper: Number.MAX_SAFE_INTEGER, isOptional: true });
export const fileSizeValidator = numberValidatorBuilder({ lower: 0, upper: MAX_FILE_SIZE });
export const numberValidatorMin1Max100Optional = numberValidatorBuilder({ lower: 1, upper: 100, isOptional: true });
// AutomatedAction.cancelReason is an index into AUTOMATED_ACTION_CANCEL_REASONS, which is append-only,
// so the upper bound grows with the array rather than being pinned to a literal
export const automatedActionCancelReasonValidator = numberValidatorBuilder({ lower: 0, upper: AUTOMATED_ACTION_CANCEL_REASONS.length - 1 });
export const numberOrStringValidatorEmptyOkay = orValidator({
    number: numberValidator,
    string: stringValidator5000EmptyOkay,
});
export const numberOrStringValidatorOptional = orValidator({
    number: numberValidatorOptional,
    string: stringValidatorOptional
});
// Fixed rather than `new Date()`: getExample is evaluated once per date field when the OpenAPI
// spec is generated, producing ~512 timestamps. A live clock made every regeneration of
// packages/public/schema/openapi.json emit a ~1900-line diff of nothing but changed examples.
const EXAMPLE_DATE_ISO = new Date('2024-01-01T00:00:00.000Z').toISOString();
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
export const dateValidator = {
    validate: (options = {}) => build_validator((date) => {
        if (isDate(date))
            throw new Error(options.errorMessage || "Invalid date");
        return new Date(date);
    }, { ...options, maxLength: 250, listOf: false }),
    getExample: () => EXAMPLE_DATE_ISO,
    getType: () => "Date",
};
export const dateOptionalOrEmptyStringValidator = {
    validate: (options = {}) => build_validator((date) => {
        if (date === '')
            return date;
        // coerce to string in case date is an actual Date object
        if (isDate(date === null || date === void 0 ? void 0 : date.toString()))
            throw new Error(options.errorMessage || "Invalid date");
        return new Date(date);
    }, { ...options, maxLength: 250, emptyStringOk: true, isOptional: true, listOf: false }),
    getExample: () => EXAMPLE_DATE_ISO,
    getType: () => "Date",
};
export const dateValidatorOptional = {
    validate: (options = {}) => build_validator((date) => {
        if (isDate(date))
            throw new Error(options.errorMessage || "Invalid date");
        return new Date(date);
    }, { ...options, maxLength: 250, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: () => EXAMPLE_DATE_ISO,
    getType: () => "Date",
};
export const dateRangeValidator = objectValidator({
    from: dateOptionalOrEmptyStringValidator,
    to: dateOptionalOrEmptyStringValidator,
});
export const dateRangeOptionalValidator = objectValidator({
    from: dateOptionalOrEmptyStringValidator,
    to: dateOptionalOrEmptyStringValidator,
}, { isOptional: true, emptyOk: true });
export const exactMatchValidator = (matches, options) => ({
    validate: (o = {}) => build_validator((match) => {
        if (matches.filter(m => m === match).length === 0) {
            throw new Error(`Value must match one of ${matches}`);
        }
        return match;
    }, { ...o, nullOk: matches.includes(null), listOf: false }),
    getExample: () => { var _a; return (_a = matches[0]) !== null && _a !== void 0 ? _a : 'null'; },
    getType: getTypeString,
});
export const exactMatchValidatorOptional = (matches) => ({
    validate: (o = {}) => build_validator((match) => {
        if (matches.filter(m => m === match).length === 0) {
            throw new Error(`Value must match one of ${matches}`);
        }
        return match;
    }, { ...o, nullOk: matches.includes(null), listOf: false, isOptional: true }),
    getExample: () => { var _a; return (_a = matches[0]) !== null && _a !== void 0 ? _a : 'null'; },
    getType: getTypeString,
});
export const exactMatchListValidator = (matches) => listValidator(exactMatchValidator(matches));
// export for backwards compatibility after moving to types-models
export { VALID_STATES };
export const stateValidator = exactMatchValidator(VALID_STATES);
export const stateValidatorOptional = exactMatchValidatorOptional(VALID_STATES);
export const journeysValidator = {
    validate: (options = {}) => build_validator((journeys) => {
        if (typeof journeys !== 'object') {
            throw new Error('Expecting an object');
        }
        const mIdValidator = mongoIdValidator.validate();
        const stateValidator = stringValidator.validate({ isOptional: true, maxLength: 75, errorMessage: "Journey state names may not exceed 75 characters" });
        for (const j in journeys) {
            mIdValidator(j);
            journeys[j] = stateValidator(journeys[j]);
        }
        return journeys;
    }, { ...options, isObject: true, listOf: false }),
    getExample: () => ({ [EXAMPLE_OBJECT_ID]: "status" }),
    getType: () => ({ string: "string" }),
};
export const escape_phone_number = (p = '') => p.replace(/[^\d+]/g, '');
// SMS short codes are valid message endpoints but not E.164: no country code and no leading '+'.
// escape_phone_number preserves '+', so '+1894546' fails this and falls through to the strict
// path below — which is what keeps short codes stored in the bare form inbound matching expects.
const SHORT_CODE_REGEX = /^\d{5,6}$/;
export const phoneValidator = {
    validate: (options = {}) => build_validator(phone => {
        if (typeof phone !== "string")
            throw new Error(`Expecting phone to be string but got ${phone}`);
        let escaped = escape_phone_number(phone);
        if (escaped === '311')
            return escaped;
        if (SHORT_CODE_REGEX.test(escaped))
            return escaped;
        if (escaped.length < 10)
            throw new Error(`Phone number must be at least 10 digits`);
        escaped = escaped.startsWith('+') ? escaped
            : escaped.length === 10 ? '+1' + escaped // assume US country code for now
                : "+" + escaped; // assume country code provided, but missing leading +
        // phone numbers from Gambia, which is not supported by isMobilePhone
        if (escaped.length === 11 && escaped.startsWith('+220') && /[0-9]$/.test(escaped.substring(1))) {
            return escaped;
        }
        if (!isMobilePhone(escaped, 'any', { strictMode: true })) {
            throw `Invalid phone number: ${phone}`;
        }
        return escaped;
    }, { ...options, maxLength: 25, listOf: false }),
    getExample: () => "+15555555555",
    getType: getTypeString,
};
export const phoneValidatorOptional = {
    validate: (options = {}) => build_validator(phone => {
        if (typeof phone !== "string")
            throw new Error(`Expecting phone to be string but got ${phone}`);
        let escaped = escape_phone_number(phone);
        if (escaped === '311')
            return escaped;
        if (SHORT_CODE_REGEX.test(escaped))
            return escaped;
        if (escaped.length < 10)
            throw new Error(`Phone number must be at least 10 digits`);
        escaped = escaped.startsWith('+') ? escaped
            : escaped.length === 10 ? '+1' + escaped // assume US country code for now
                : "+" + escaped; // assume country code provided, but missing leading +
        // phone numbers from Gambia, which is not supported by isMobilePhone
        if (escaped.length === 11 && escaped.startsWith('+220') && /[0-9]$/.test(escaped.substring(1))) {
            return escaped;
        }
        if (!isMobilePhone(escaped, 'any', { strictMode: true })) {
            throw `Invalid phone number: ${phone}`;
        }
        return escaped;
    }, { ...options, maxLength: 25, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: () => "+15555555555",
    getType: getTypeString,
};
// phoneValidator throws on anything unparseable, which is right for API input and wrong for
// integration payloads — a junk phone number from a webhook must not fail the whole request.
// Returns the normalized +1XXXXXXXXXX form, or undefined when the value is missing or unusable.
// Callers that need a string can use `|| ''`; callers that should leave a field unset can test
// for undefined.
export const parse_phone_number = (phone) => {
    if (!phone)
        return undefined;
    try {
        return phoneValidator.validate()(phone);
    }
    catch (err) {
        return undefined;
    }
};
export const fileTypeValidator = {
    validate: (options = {}) => build_validator((s) => {
        if (typeof s !== 'string')
            throw new Error("fileType must be a string");
        if (!isMimeType(s))
            throw new Error(`${s} is not a valid file type`);
        return s;
    }, {
        ...options,
        emptyStringOk: true, // allow empty string for unknown file types
        listOf: false,
    }),
    getExample: () => 'text/plain',
    getType: getTypeString,
};
export const urlValidator = {
    validate: (options = {}) => build_validator((s) => {
        if (typeof s !== 'string')
            throw new Error("URL must be a string");
        if (!isURL(s))
            throw new Error(`${s} is not a valid URL`);
        return s;
    }, { ...options, listOf: false }),
    getExample: () => '"https://www.tellescope.com"',
    getType: getTypeString,
};
export const HTTPS_LINK_ERROR_MESSAGE = 'Link must be an https:// URL';
// The address of an embedded frame or document link: trimmed and stored trimmed, then it must be an
// absolute https:// URL (is_https_embed_url). An empty value is allowed.
const validate_https_embed_link = (s) => {
    if (typeof s !== 'string')
        throw new Error(HTTPS_LINK_ERROR_MESSAGE);
    const trimmed = s.trim();
    if (!is_https_embed_url(trimmed))
        throw new Error(HTTPS_LINK_ERROR_MESSAGE);
    return trimmed;
};
export const httpsEmbedLinkValidatorEmptyOkay = {
    validate: (options = {}) => build_validator(validate_https_embed_link, { ...options, maxLength: 5000, listOf: false, emptyStringOk: true }),
    getExample: () => 'https://www.tellescope.com',
    getType: getTypeString,
};
export const httpsEmbedLinkValidatorOptional = {
    validate: (options = {}) => build_validator(validate_https_embed_link, { ...options, maxLength: 5000, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: () => 'https://www.tellescope.com',
    getType: getTypeString,
};
// requires a SIP URI like sip:agent@pbx.example.com (or sips:), with a user@host portion
const validate_sip_url = (s) => {
    if (typeof s !== 'string')
        throw new Error("SIP URL must be a string");
    const match = /^sips?:(.+)$/i.exec(s.trim());
    if (!match)
        throw new Error(`${s} is not a valid SIP URL (must start with sip: or sips:)`);
    const remainder = match[1];
    const atIndex = remainder.indexOf('@');
    if (atIndex <= 0 || atIndex >= remainder.length - 1) {
        throw new Error(`${s} is not a valid SIP URL (must contain a user@host portion)`);
    }
    return s.trim();
};
export const sipUrlValidator = {
    validate: (options = {}) => build_validator(validate_sip_url, { ...options, maxLength: 256, listOf: false }),
    getExample: () => "sip:agent@pbx.example.com",
    getType: getTypeString,
};
export const sipUrlValidatorOptional = {
    validate: (options = {}) => build_validator(validate_sip_url, { ...options, maxLength: 256, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: () => "sip:agent@pbx.example.com",
    getType: getTypeString,
};
export const safeBase64Validator = {
    validate: (options = {}) => build_validator((sb64) => {
        if (typeof sb64 !== 'string')
            throw new Error("Expecting string");
        // https://stackoverflow.com/questions/12930007/how-to-validate-base64-string-using-regex-in-javascript
        // regex with = + and / replaced as get_random_base64_URL_safe 
        if (!/^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}..|[A-Za-z0-9_-]{3}.)?$/.test(sb64)) {
            throw `Invalid safe base64`;
        }
        return sb64;
    }, { ...options, listOf: false }),
    getExample: () => '129vjas0fkj1234jgfmnaef',
    getType: getTypeString,
};
export const subdomainValidator = {
    validate: (options = {}) => build_validator(subdomain => {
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
    }, { ...options, maxLength: 50, listOf: false }),
    getExample: () => 'example',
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
export const fileResponseValidator = objectValidator({
    type: exactMatchValidator(['file']),
    name: stringValidator1000,
    secureName: stringValidator250,
});
export const signatureResponseValidator = objectValidator({
    type: exactMatchValidator(['signature']),
    fullName: stringValidator100,
    signed: booleanValidator,
});
export const labeledFieldsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    field: stringValidator100,
    value: stringValidator5000,
}));
export const linkedAccountAccessEntryValidator = objectValidator({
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
export const linkedAccountAccessValidator = listValidatorOptionalOrEmptyOk(linkedAccountAccessEntryValidator);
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
export const stripeCheckoutQuantityValidator = {
    ...numberValidatorBuilder({ lower: -1000000, upper: 1000000 }),
    getExample: () => 1,
};
// The "exactly one of productId / stripePriceId / subscriptionPriceId" rule is NOT enforced here:
// it is enforced in resolve_checkout_items alongside the other cart guards, so every rejection on
// this endpoint carries a { code: 400, message } the caller can act on.
export const stripeCheckoutItemValidator = objectValidator({
    productId: mongoIdStringOptional,
    stripePriceId: stringValidator100Optional,
    subscriptionPriceId: stringValidator100Optional,
    quantity: stripeCheckoutQuantityValidator,
});
export const listOfStripeCheckoutItemsValidatorOptional = listValidator(stripeCheckoutItemValidator, { isOptional: true });
// quantity's whole-number, at-least-1 and plan/flat-fee rules are enforced in the handler, for the same
// reasons as stripeCheckoutQuantityValidator
export const chargebeeCheckoutItemValidator = objectValidator({
    productId: mongoIdStringRequired,
    quantity: stripeCheckoutQuantityValidator,
});
export const listOfChargebeeCheckoutItemsValidator = listValidator(chargebeeCheckoutItemValidator);
const DEFAULT_ENDUSER_FIELDS = [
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
const _FORM_FIELD_TYPES = {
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
export const FORM_FIELD_TYPES = Object.keys(_FORM_FIELD_TYPES);
export const formFieldTypeValidator = exactMatchValidator(FORM_FIELD_TYPES);
export const FORM_FIELD_VALIDATORS_BY_TYPE = {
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
    'description': g => '',
    'Table Input': (g) => Array.isArray(g) ? g : [],
    'Question Group': (g) => Array.isArray(g) ? g : [],
    // need to keep consistent with other validation
    'string': stringValidator.validate({ maxLength: 5000, emptyStringOk: true, errorMessage: "Response must not exceed 5000 characters" }),
    'stringLong': stringValidator.validate({ maxLength: 20000, emptyStringOk: true, errorMessage: "Response must not exceed 20000 characters" }),
    'Rich Text': stringValidator.validate({ maxLength: 25000, emptyStringOk: true, errorMessage: "Response must not exceed 25000 characters" }),
    'number': numberValidator.validate({ errorMessage: "Response must be a number" }),
    'email': emailValidator.validate(),
    'userEmail': emailValidator.validate(),
    'phone': phoneValidator.validate(),
    'phoneNumber': phoneValidator.validate(), // backwards compatibility with old field name for phone
    "date": dateValidator.validate(),
    "dateString": stringValidator100.validate(),
    "ranking": listOfStringsValidator.validate(),
    "rating": numberValidator.validate(),
    // fileInfo: FileResponse
    'file': (fileInfo, _, isOptional) => {
        if (isOptional && (!fileInfo || object_is_empty(fileInfo))) {
            return { type: 'file', secureName: null };
        }
        return fileResponseValidator.validate()(fileInfo);
    },
    'files': fs => fs,
    'signature': (sigInfo, _, isOptional) => {
        if (isOptional && (!sigInfo || object_is_empty(sigInfo))) {
            return { type: 'signature', signed: null };
        }
        return signatureResponseValidator.validate()(sigInfo);
    },
    // choiceInfo: { indexes: [], otherText?: string }  
    'multiple_choice': (choiceInfo, fieldOptions, isOptional) => {
        if (isOptional && !choiceInfo)
            return [];
        const { indexes, otherText } = choiceInfo;
        if (!indexes || indexes.length === undefined) { // no indexes (or empty array) provided
            throw new Error('At least 1 choice is required');
        }
        const parsed = [];
        const choices = fieldOptions.choices || [];
        for (const i of indexes) {
            if (typeof i !== 'number')
                throw new Error(`Choice ${i} is not a valid index`);
            if (i < 0 || i >= choices.length)
                throw new Error(`Choice ${i} is not a valid index`);
            parsed.push(choices[i]);
        }
        if (otherText && fieldOptions.other === true)
            parsed.push(otherText);
        // todo: add length limit to otherText?
        if (parsed.length === 0)
            throw new Error(`No options provided`);
        if (parsed.length > 1 && fieldOptions.radio === true)
            throw new Error(`Only 1 choice is allowed`);
        return parsed;
    },
};
export const fieldsValidator = {
    validate: (options = {}) => build_validator((fields) => {
        if (!is_object(fields))
            throw new Error("Expecting an object");
        for (const k in fields) {
            if (DEFAULT_ENDUSER_FIELDS.includes(k))
                throw new Error(`key ${k} conflicts with a built-in field.`);
            if (k.startsWith('_'))
                throw new Error("Fields that start with '_' are not allowed");
            if (is_whitespace(k)) {
                delete fields[k];
                continue;
            }
            if (k.length > 256)
                throw new Error(`key ${k} is greater than 256 characters`);
            const val = fields[k];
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
                    throw new Error(`object value for key ${k} exceeds the maximum length of 25000 characters in string representation`);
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
                throw new Error(`Expecting value to be a string or object but got ${typeof val} for key ${k}`);
            }
        }
        return fields;
    }, { ...options, maxLength: 100000, isObject: true, listOf: false }),
    getExample: () => `{}`,
    getType: () => `{}`,
};
export const preferenceValidator = exactMatchValidator(['email', 'sms', 'call', 'chat']);
export const updateOptionsValidator = objectValidator({
    replaceObjectFields: booleanValidatorOptional,
    dontSendWebhook: booleanValidatorOptional,
}, { isOptional: true });
export const journeyStatePriorityValidator = exactMatchValidator(["Disengaged", "N/A", "Engaged"]);
export const journeyStateValidator = objectValidator({
    name: stringValidator100,
    priority: journeyStatePriorityValidator, // deprecated
    description: stringValidatorOptional, // deprecated
    requiresFollowup: booleanValidatorOptional, // deprecated
});
// deprecated
// export const journeyStateUpdateValidator = objectValidator<JourneyState>({
//   name: stringValidator100({ isOptional: true }),
//   priority: journeyStatePriorityValidator({ isOptional: true }),
//   description: stringValidator({ isOptional: true }),
//   requiresFollowup: booleanValidator({ isOptional: true }),
// })
export const journeyStatesValidator = listValidator(journeyStateValidator);
export const emailEncodingValidator = exactMatchValidator(['', 'base64']);
export const validateIndexable = (keyValidator, valueValidator) => o => build_validator(v => {
    if (!is_object(v))
        throw new Error("Expecting an object");
    const validated = {};
    for (const k in v) {
        validated[keyValidator(k)] = valueValidator(v[k]);
    }
    return validated;
}, { ...o, isObject: true, listOf: false });
export const indexableValidator = (keyValidator, valueValidator) => ({
    validate: validateIndexable(keyValidator.validate(), valueValidator.validate()),
    getExample: () => `{ ${keyValidator.getExample()}: ${valueValidator.getExample()} }`,
    getType: () => `{ ${keyValidator.getType()}: ${valueValidator.getType()} }`,
});
export const indexableNumberValidator = (keyValidator, valueValidator) => ({
    validate: validateIndexable(keyValidator.validate(), valueValidator.validate()),
    getExample: () => `{ ${keyValidator.getExample()}: ${valueValidator.getExample()} }`,
    getType: () => `{ ${keyValidator.getType()}: ${valueValidator.getType()} }`,
});
export const rejectionWithMessage = o => build_validator(v => { throw new Error((o === null || o === void 0 ? void 0 : o.errorMessage) || 'This field is not valid'); }, { ...o, isOptional: true, listOf: false, });
export const numberToDateValidator = indexableNumberValidator(numberValidator, dateValidator);
export const idStringToDateValidator = indexableValidator(mongoIdStringRequired, dateOptionalOrEmptyStringValidator);
// Reusable translations validator for any model's `translations` field. Shape-agnostic:
// { [fieldName]: { [languageCode]: translatedText } }. Field names and language codes are arbitrary
// strings, so the same validator works across models regardless of which fields are translated.
export const fieldTranslationsValidator = indexableValidator(stringValidator100, stringValidator25000);
export const translationsValidator = indexableValidator(stringValidator100, fieldTranslationsValidator);
// todo: move preference to FIELD_TYPES with drop-down option in user-facing forms
const FIELD_TYPES = ['string', 'number', 'email', 'phone', 'multiple_choice', 'file', 'signature'];
const VALIDATE_OPTIONS_FOR_FIELD_TYPES = {
    'multiple_choice': {
        choices: listOfStringsValidator,
        radio: booleanValidator,
        other: booleanValidatorOptional,
        REQUIRED: ['choices', 'radio'],
    }
};
export const RESERVED_INTAKE_FIELDS = ['_id', 'id', 'externalId', 'phoneConsent', 'emailConsent', 'tags', 'journeys', 'updatedAt', 'preference', 'assignedTo', 'lastCommunication'];
export const INTERNAL_NAME_TO_DISPLAY_FIELD = {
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
const isFormField = (f, fieldOptions = { forUpdate: false }) => {
    if (!is_object(f))
        throw new Error("Expecting an object");
    const field = f;
    const { forUpdate } = fieldOptions;
    if (forUpdate) {
        const { isOptional, type, title, description, intakeField, options } = field;
        if (object_is_empty(filter_object({
            isOptional, type, title, description, intakeField, options
        }, is_defined))) {
            throw `No update provided`;
        }
    }
    if (forUpdate === false || field.isOptional !== undefined)
        field.isOptional = !!field.isOptional; // coerce to bool, defaulting to false (required)
    if (!forUpdate && !field.type)
        throw `field.type is required`; // fieldName otherwise given as 'field' in validation for every subfield
    if (field.type)
        exactMatchValidator(FIELD_TYPES).validate(field.type);
    if (!forUpdate && !field.title)
        throw `field.title is required`; // fieldName otherwise given as 'field' in validation for every subfield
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
            throw new Error(`Expected options to be an object but got ${typeof field.options}`);
        const validators = VALIDATE_OPTIONS_FOR_FIELD_TYPES[field.type];
        const requiredOptions = validators.REQUIRED;
        if (requiredOptions.length > Object.keys(field.options).length) {
            for (const k of requiredOptions) {
                if (field.options[k] === undefined) {
                    throw new Error(`Missing required field ${k}`);
                }
            }
        }
        for (const k in field.options) {
            if (validators[k] === undefined) {
                throw new Error(`Got unexpected option ${k} for field of type ${INTERNAL_NAME_TO_DISPLAY_FIELD[field.type] || 'Text'}`);
            }
            field.options[k] = validators[k].validate(field.options[k]);
        }
    }
    if (field.intakeField !== undefined) { // allow null to unset intake
        if (RESERVED_INTAKE_FIELDS.includes(field.intakeField)) {
            throw new Error(`${field.intakeField} is reserved for internal use only and cannot be used as an intake field`);
        }
        const intakeTypes = ENDUSER_FIELD_TYPES[field.intakeField];
        if (intakeTypes && !intakeTypes.includes(field.type)) {
            throw new Error(`Intake field ${field.intakeField} requires a form field type of ${intakeTypes.join(', ') || 'Text'}`);
        }
    }
    return field;
};
export const addressValidator = objectValidator({
    city: stringValidator,
    state: stateValidator,
    lineOne: stringValidator,
    lineTwo: stringValidatorOptional,
    zipCode: stringValidator100,
    zipPlusFour: stringValidator1000Optional,
    title: stringValidator1000Optional,
});
export const addressOptionalValidator = objectValidator({
    city: stringValidatorOptional,
    state: stateValidatorOptional,
    lineOne: stringValidatorOptional,
    lineTwo: stringValidatorOptional,
    zipCode: stringValidator1000Optional,
    zipPlusFour: stringValidator1000Optional,
    title: stringValidator1000Optional,
}, { isOptional: true, emptyOk: true });
const _TELLESCOPE_GENDER = {
    Female: '',
    Male: '',
    Other: '',
    Unknown: '',
};
export const TELLESCOPE_GENDER = Object.keys(_TELLESCOPE_GENDER);
export const tellescopeGenderValidator = exactMatchValidator(TELLESCOPE_GENDER);
export const tellescopeGenderOptionalValidator = exactMatchValidatorOptional([...TELLESCOPE_GENDER, '']);
export const insuranceOptionalValidator = objectValidator({
    memberId: stringValidatorOptional,
    payerId: stringValidatorOptional, // required for Candid encounter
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
        fname: stringValidatorOptional, // required for Canvas/Candid
        lname: stringValidatorOptional, // required for Canvas/Candid
        gender: tellescopeGenderOptionalValidator, // required for Canvas/Candid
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
export const pharmacyValidator = objectValidator({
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
export const formResponseAnswerValidator = orValidator({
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
            payerId: stringValidatorOptional, // Payer ID used for this eligibility check (for caching)
            status: stringValidatorOptional, // Aggregated eligibility status
            userIds: listValidatorOptionalOrEmptyOk(mongoIdStringOptional), // Aggregated user IDs who cover the patient
        }, { isOptional: true, emptyOk: true }),
    }),
    "Candid Eligibility": objectValidator({
        type: exactMatchValidator(['Candid Eligibility']),
        value: objectValidator({
            payerId: stringValidatorOptional, // Payer ID used for this eligibility check
            status: stringValidatorOptional, // Candid eligibility_status: ACTIVE | INACTIVE | UNKNOWN
            eligibilityStatus: stringValidatorOptional, // explicit alias for status
            benefits: optionalEmptyObjectValidator, // Benefits data from eligibility check
            planMetadata: optionalEmptyObjectValidator, // Plan metadata from eligibility check
        }, { isOptional: true, emptyOk: true }),
    }),
    "Stedi Eligibility": objectValidator({
        type: exactMatchValidator(['Stedi Eligibility']),
        value: objectValidator({
            payerId: stringValidatorOptional, // tradingPartnerServiceId used for this eligibility check
            status: stringValidatorOptional, // derived eligibility status: ACTIVE | INACTIVE | UNKNOWN
            eligibilityStatus: stringValidatorOptional, // explicit alias for status
            benefits: optionalEmptyObjectValidator, // benefitsInformation data from eligibility check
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
        inputModifier: (o => {
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'number') {
                return { ...o, value: o.value.toString() };
            }
            if (Array.isArray(o === null || o === void 0 ? void 0 : o.value) && o.value.length === 1 && typeof (o === null || o === void 0 ? void 0 : o.value[0]) === 'string') {
                return { ...o, value: o.value[0] };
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
        inputModifier: (o => {
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'string') {
                return { ...o, value: [o.value] };
            }
            return o;
        })
    }),
    Dropdown: objectValidator({
        type: exactMatchValidator(['Dropdown']),
        value: listOfStringsValidatorOptionalOrEmptyOk,
    }, {
        inputModifier: (o => {
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'string') {
                return { ...o, value: [o.value] };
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
            recordId: stringValidatorOptional, // for radio, may not be objectId
            databaseId: mongoIdStringOptional,
            text: stringValidator25000,
        }, { emptyOk: false, isOptional: true })),
    }, {
        inputModifier: (o => {
            var _a;
            if (typeof (o === null || o === void 0 ? void 0 : o.value) === 'string') {
                return { ...o, value: [{ text: o.value }] };
            }
            if (Array.isArray(o === null || o === void 0 ? void 0 : o.value) && typeof ((_a = o === null || o === void 0 ? void 0 : o.value) === null || _a === void 0 ? void 0 : _a[0]) === 'string') {
                return { ...o, value: o.value.map((text) => ({ text })) };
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
export const mmddyyyyRegex = /^\d{2}-\d{2}-\d{4}$/;
export const photonDisabledForEnduser = (enduser) => !(enduser.fname && enduser.lname && enduser.gender && enduser.phone
    && enduser.dateOfBirth && mmddyyyyRegex.test(enduser.dateOfBirth));
export const fullscriptDisabledForEnduser = (enduser) => !(enduser.fname && enduser.lname && enduser.email);
export const canvasCodingValidator = objectValidator({
    code: stringValidator,
    display: stringValidator,
    system: stringValidator,
}, {});
export const canvasCodingValidatorOptional = objectValidator({
    code: stringValidatorOptional,
    display: stringValidatorOptional,
    system: stringValidatorOptional,
}, {});
export const formResponseValidator = objectValidator({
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
export const formResponsesValidator = listValidator(formResponseValidator);
export const intakePhoneValidator = exactMatchValidator(['optional', 'required', 'hidden']);
export const intakeDateOfBirthValidator = exactMatchValidator(['optional', 'required', 'hidden']);
export const formFieldValidator = (options = {}, fieldOptions = { forUpdate: false }) => build_validator(v => isFormField(v, fieldOptions), { ...options, isObject: true, listOf: false });
export const listOfFormFieldsValidator = (options = {}, fieldOptions = { forUpdate: false }) => build_validator(v => isFormField(v, fieldOptions), { ...options, isObject: true, listOf: true, emptyListOk: true });
// // to ensure all topics in type have coverage at compile-time
// const _CHAT_ROOM_TOPICS: { [K in ChatRoomTopic]: any } = {
//   task: '',
//   enduser: '',
// }
// export const CHAT_ROOM_TOPICS = Object.keys(_CHAT_ROOM_TOPICS) as ChatRoomTopic[]
// export const chatRoomTopicValidator = exactMatchValidator<ChatRoomTopic>(CHAT_ROOM_TOPICS)
// to ensure all topics in type have coverage at compile-time
const _CHAT_ROOM_TYPES = {
    internal: '',
    external: '',
    'Group Chat': '',
};
export const CHAT_ROOM_TYPES = Object.keys(_CHAT_ROOM_TYPES);
export const chatRoomTypeValidator = exactMatchValidator(CHAT_ROOM_TYPES);
const _ACCOUNT_TYPES = {
    Business: '',
};
export const ACCOUNT_TYPES = Object.keys(_ACCOUNT_TYPES);
export const accountTypeValidator = exactMatchValidator(ACCOUNT_TYPES);
const _MESSAGE_TEMPLATE_TYPES = {
    enduser: '',
    team: '',
    Reply: '',
};
export const MESSAGE_TEMPLATE_TYPES = Object.keys(_MESSAGE_TEMPLATE_TYPES);
export const messageTemplateTypeValidator = exactMatchValidator(MESSAGE_TEMPLATE_TYPES);
const _MEETING_STATUSES = {
    ended: '',
    live: '',
    scheduled: '',
};
export const MEETING_STATUSES = Object.keys(_MEETING_STATUSES);
export const meetingStatusValidator = exactMatchValidator(MEETING_STATUSES);
const _CUD = {
    create: '',
    update: '',
    delete: '',
};
export const CUD = Object.keys(_CUD);
export const CUDStringValidator = exactMatchValidator(CUD);
export const CUDValidator = objectValidator({
    create: booleanValidatorOptional,
    update: booleanValidatorOptional,
    delete: booleanValidatorOptional,
}, { isOptional: true });
const _UNIT_OF_TIME = {
    Days: '',
    Hours: '',
    Minutes: '',
    Seconds: '',
};
export const UNITS_OF_TIME = Object.keys(_UNIT_OF_TIME);
export const UnitOfTimeValidator = exactMatchValidator(UNITS_OF_TIME);
const WebhookSubscriptionValidatorObject = {};
for (const model in WEBHOOK_MODELS) {
    WebhookSubscriptionValidatorObject[model] = CUDValidator;
}
export const WebhookSubscriptionValidator = objectValidator(WebhookSubscriptionValidatorObject, { throwOnUnrecognizedField: true });
export const sessionTypeValidator = exactMatchValidator(['user', 'enduser']);
export const sessionTypeOrAnyoneValidatorOptional = exactMatchValidatorOptional(['user', 'enduser', 'Anyone']);
export const listOfDisplayNameInfo = listValidator(objectValidator({
    fname: nameValidator,
    lname: nameValidator,
    id: listOfMongoIdStringValidator,
}));
export const attendeeInfoValidator = objectValidator({
    AttendeeId: stringValidator,
    ExternalUserId: mongoIdStringRequired,
    JoinToken: stringValidator,
});
export const attendeeValidator = objectValidator({
    type: sessionTypeValidator,
    id: mongoIdStringRequired,
    info: attendeeInfoValidator,
});
export const listOfAttendeesValidator = listValidator(attendeeValidator);
export const videoCallParticipantEventValidator = objectValidator({
    id: stringValidator250,
    type: exactMatchValidator(['connected', 'disconnected']),
    timestamp: dateValidator,
    meetingId: mongoIdStringRequired,
    participantSid: stringValidatorOptional,
    durationSeconds: nonNegNumberValidatorOptional,
});
export const listOfVideoCallParticipantEventsValidator = listValidator(videoCallParticipantEventValidator);
export const meetingInfoValidator = objectValidator({
    Meeting: objectAnyFieldsAnyValuesValidator,
});
export const userIdentityValidator = objectValidator({
    type: sessionTypeValidator,
    id: mongoIdStringRequired,
});
export const listOfUserIndentitiesValidator = listValidatorEmptyOk(userIdentityValidator);
export const calendarEventAttendeeValidator = objectValidator({
    type: sessionTypeValidator,
    id: mongoIdStringRequired,
    joinLinkToken: stringValidatorOptionalEmptyOkay,
});
export const calendarEventAttendeesValidator = listValidator(calendarEventAttendeeValidator);
export const chatAttachmentValidator = objectValidator({
    type: stringValidator100,
    name: stringValidatorOptional,
    secureName: stringValidator250,
});
export const listOfChatAttachmentsValidator = listValidatorEmptyOk(chatAttachmentValidator);
export const genericAttachmentValidator = objectValidator({
    displayName: stringValidator1000,
    fileId: mongoIdStringRequired,
    type: stringValidatorOptional,
    secureName: stringValidator250,
});
export const listOfGenericAttachmentsValidator = listValidatorEmptyOk(genericAttachmentValidator);
export const meetingsListValidator = listValidator(objectValidator({
    id: mongoIdStringRequired,
    updatedAt: stringValidator,
    status: meetingStatusValidator,
}));
export const userDisplayInfoValidator = objectValidator({
    id: mongoIdStringRequired,
    createdAt: dateValidator,
    avatar: stringValidator,
    fname: nameValidator,
    lname: nameValidator,
    lastActive: dateValidator,
    lastLogout: dateValidator,
    email: emailValidator,
});
export const meetingDisplayInfoValidator = indexableValidator(mongoIdStringRequired, userDisplayInfoValidator);
export const chatRoomUserInfoValidator = objectAnyFieldsValidator(objectValidator({
    unreadCount: nonNegNumberValidator,
    markedUnread: booleanValidatorOptional,
}));
const _LIST_QUERY_QUALIFIERS = {
    "One Of": '',
    "All Of": "",
};
export const LIST_QUERY_QUALIFIERS = Object.keys(_LIST_QUERY_QUALIFIERS);
export const listQueryQualifiersValidator = exactMatchValidator(LIST_QUERY_QUALIFIERS);
export const listOfStringsWithQualifierValidator = objectValidator({
    qualifier: listQueryQualifiersValidator,
    values: listOfStringsValidator,
});
export const listOfStringsWithQualifierValidatorOptional = objectValidator({
    qualifier: listQueryQualifiersValidator,
    values: listOfStringsValidator,
}, { isOptional: true });
export const listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay = objectValidator({
    qualifier: listQueryQualifiersValidator,
    values: listOfStringsValidatorEmptyOk,
}, { isOptional: true });
const _AUTOMATION_ENDUSER_STATUS = {
    active: '',
    finished: '',
    cancelled: '',
    error: '',
};
export const AUTOMATION_ENDUSER_STATUS = Object.keys(_AUTOMATION_ENDUSER_STATUS);
export const automatedActionStatusValidator = exactMatchValidator(AUTOMATION_ENDUSER_STATUS);
const _AUTOMATION_EVENTS = {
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
export const AUTOMATION_EVENTS = Object.keys(_AUTOMATION_EVENTS);
export const automationEventTypeValidator = exactMatchValidator(AUTOMATION_EVENTS);
const _AUTOMATION_ACTIONS = {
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
export const AUTOMATION_ACTIONS = Object.keys(_AUTOMATION_ACTIONS);
export const automationActionTypeValidator = exactMatchValidator(AUTOMATION_ACTIONS);
const _COMMUNICATIONS_CHANNELS = {
    Email: '',
    SMS: '',
    Chat: '',
};
export const COMMUNICATIONS_CHANNELS = Object.keys(_COMMUNICATIONS_CHANNELS);
export const communicationsChannelValidator = exactMatchValidator(COMMUNICATIONS_CHANNELS);
export const communicationsChannelValidatorOptional = exactMatchValidatorOptional(COMMUNICATIONS_CHANNELS);
const _MESSAGE_TEMPLATE_MODES = {
    richtext: '',
    html: '',
};
export const MESSAGE_TEMPLATE_MODES = Object.keys(_MESSAGE_TEMPLATE_MODES);
export const messageTemplateModeValidator = exactMatchValidator(MESSAGE_TEMPLATE_MODES);
const sharedReminderValidators = {
    msBeforeStartTime: numberValidator,
    didRemind: booleanValidatorOptional,
    dontSendIfPassed: booleanValidatorOptional,
    dontSendIfJoined: booleanValidatorOptional,
    skipEnduserIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
};
export const calendarEventReminderValidator = orValidator({
    webhook: objectValidator({
        info: objectValidator({}, { emptyOk: true, isOptional: true }),
        type: exactMatchValidator(['webhook']),
        ...sharedReminderValidators,
    }),
    'add-to-journey': objectValidator({
        info: objectValidator({
            journeyId: mongoIdStringRequired,
            firstAttendeeOnly: booleanValidatorOptional,
        }),
        type: exactMatchValidator(['add-to-journey']),
        ...sharedReminderValidators,
    }),
    'Remove From Journey': objectValidator({
        info: objectValidator({
            journeyId: mongoIdStringRequired,
        }),
        type: exactMatchValidator(['Remove From Journey']),
        ...sharedReminderValidators,
    }),
    "enduser-notification": objectValidator({
        info: objectValidator({
            templateId: mongoIdStringOptional,
            channel: communicationsChannelValidatorOptional,
            useTemplateForSMS: booleanValidatorOptional,
        }, { emptyOk: true }),
        type: exactMatchValidator(['enduser-notification']),
        ...sharedReminderValidators,
    }),
    "user-notification": objectValidator({
        info: objectValidator({
            templateId: mongoIdStringOptional,
            channel: communicationsChannelValidatorOptional,
            useTemplateForSMS: booleanValidatorOptional,
        }, { emptyOk: true }),
        type: exactMatchValidator(['user-notification']),
        ...sharedReminderValidators,
    }),
    "create-ticket": objectValidator({
        info: objectValidator({
            title: stringValidator1000Optional,
        }, { emptyOk: true }),
        type: exactMatchValidator(['create-ticket']),
        ...sharedReminderValidators,
    }),
});
export const listOfCalendarEventRemindersValidator = listValidatorEmptyOk(calendarEventReminderValidator);
export const cancelConditionValidator = orValidator({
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
export const cancelConditionsValidator = listOfObjectsValidator({
    type: exactMatchValidator(['formResponse']),
    info: objectValidator({
        automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
});
export const cancelConditionsValidatorOptional = listValidatorOptionalOrEmptyOk(objectValidator({
    type: exactMatchValidator(['formResponse']),
    info: objectValidator({
        automationStepId: mongoIdStringRequired,
    }, { emptyOk: false }),
}));
export const coldTransfersValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    transferredAt: dateValidator,
    userId: mongoIdStringRequired,
}, { emptyOk: false }));
const delayValidation = {
    automationStepId: mongoIdStringRequired,
    delayInMS: nonNegNumberValidator, // use 0 when no delay
    delay: nonNegNumberValidator, // for UI only
    unit: UnitOfTimeValidator, // for UI only
    cancelConditions: cancelConditionsValidatorOptional,
    officeHoursOnly: booleanValidatorOptional,
    useEnduserTimezone: booleanValidatorOptional,
    abTestCondition: stringValidatorOptionalEmptyOkay,
};
export const automationEventValidator = orValidator({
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
        info: objectValidator({
            ...delayValidation,
            formCondition: objectValidator({
                formId: mongoIdStringRequired,
                formFieldId: mongoIdStringRequired,
                before: booleanValidatorOptional,
            }, { isOptional: true, emptyOk: true, }),
            fieldCondition: objectValidator({
                field: stringValidator,
                before: booleanValidatorOptional,
            }, { isOptional: true, emptyOk: true, }),
            eventCondition: objectValidator({
                before: booleanValidatorOptional,
            }, { isOptional: true, emptyOk: true }),
            dayOfMonthCondition: objectValidator({
                dayOfMonth: numberValidatorMin1Max31,
                hour: numberValidatorMin0Max23Optional,
                minute: numberValidatorMin0Max59Optional,
            }, { isOptional: true, emptyOk: true }),
            skipIfDelayPassed: booleanValidatorOptional,
        }, { emptyOk: false }),
    }),
    formUnsubmitted: objectValidator({
        type: exactMatchValidator(['formUnsubmitted']),
        info: objectValidator({
            ...delayValidation,
            automationStepId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    formsUnsubmitted: objectValidator({
        type: exactMatchValidator(['formsUnsubmitted']),
        info: objectValidator({
            ...delayValidation,
            automationStepId: mongoIdStringRequired,
        }, { emptyOk: false }),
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
export const automationEventsValidator = listValidatorEmptyOk(automationEventValidator);
export const automationConditionValidator = orValidator({
    atJourneyState: objectValidator({
        type: exactMatchValidator(['atJourneyState']),
        info: objectValidator({ state: stringValidator100, journeyId: mongoIdStringRequired }, { emptyOk: false }),
    }),
});
export const listOfAutomationConditionsValidator = listValidatorEmptyOk(automationConditionValidator);
export const ticketReminderValidator = objectValidator({
    msBeforeDueDate: numberValidator,
    didRemind: booleanValidatorOptional,
    queueId: mongoIdStringOptional,
});
export const ticketActionValidator = orValidator({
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
export const ticketActionsValidator = listValidatorOptionalOrEmptyOk(ticketActionValidator);
export const senderAssignmentStrategyValidatorOptional = orValidator({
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
export const smartMeterLinesValidator = listValidator(objectValidator({
    quantity: nonNegNumberValidator,
    sku: stringValidator,
}));
export const automationForMessageValidator = objectValidator({
    senderId: mongoIdStringRequired,
    templateId: mongoIdStringRequired,
    assignment: senderAssignmentStrategyValidatorOptional,
    sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
    hiddenFromTimeline: booleanValidatorOptional,
}, { emptyOk: false });
export const developHealthDrugsValidator = listValidator(objectValidator({
    name: stringValidator,
    dosage: stringValidator,
    quantity: numberValidator,
}));
export const developHealthDiagnosesValidator = listValidatorEmptyOk(objectValidator({
    code: stringValidator,
}));
export const developHealthMockResultValidator = objectValidator({
    status: stringValidator,
    case: stringValidator,
}, { emptyOk: true, isOptional: true });
const sharedAutomationActionValidators = {
    continueOnError: booleanValidatorOptional,
    isBrandedWebhook: booleanValidatorOptional,
};
const sendWebhookInfoValidator = objectValidator({
    message: stringValidator5000Optional, // optional when custom url is provided
    url: stringValidator20000ptional,
    fields: labeledFieldsValidator,
    secret: stringValidatorOptional,
    method: stringValidatorOptional,
    headers: labeledFieldsValidator,
    rawJSONBody: stringValidator25000OptionalEmptyOkay,
}, { emptyOk: false });
export const AI_SUMMARY_DATA_SOURCES = [
    'enduser_observations', 'form_responses', 'chats', 'phone_calls',
    'calendar_events', 'tickets', 'sms_messages', 'group_mms_conversations', 'emails',
    'enduser_orders', 'enduser_medications', 'purchases',
    'managed_content_records', 'templates', // org-wide reference sources, selected by ids
];
export const aiSummaryDataSourceTypeValidator = exactMatchValidator(AI_SUMMARY_DATA_SOURCES);
export const aiSummaryDataSourceConfigValidator = objectValidator({
    type: aiSummaryDataSourceTypeValidator,
    limit: nonNegNumberValidatorOptional,
    lookbackMS: nonNegNumberValidatorOptional,
    filter: objectAnyFieldsAnyValuesValidator,
    ids: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    label: stringValidator100Optional,
});
export const selectableAIModelValidator = exactMatchValidatorOptional([...SELECTABLE_AI_MODELS]);
export const aiSummaryConfigurationValidator = objectValidator({
    enabled: booleanValidatorOptional,
    prompt: stringValidator5000OptionalEmptyOkay,
    dataSources: listValidatorOptionalOrEmptyOk(aiSummaryDataSourceConfigValidator),
    maxOutputTokens: nonNegNumberValidatorOptional,
    includeProfileFields: booleanValidatorOptional,
    model: selectableAIModelValidator,
}, { isOptional: true, emptyOk: true });
export const AIDecisionSourceValidator = objectValidator({
    limit: numberValidator,
    type: stringValidator,
});
// A whole JSON number from `lower` to `upper`. Unlike numberValidatorBuilder, a fraction, a numeric
// string or a boolean is refused (Number() would turn '1' and true into 1).
export const integerValidatorBuilder = ({ lower, upper }) => ({
    validate: (o = {}) => {
        o.isNumber = true;
        return build_validator((value) => {
            if (typeof value !== 'number' || !Number.isInteger(value) || value < lower || value > upper) {
                throw new Error(o.errorMessage || `Expecting an integer from ${lower} to ${upper}`);
            }
            return value;
        }, { ...optionsWithDefaults(o), listOf: false });
    },
    getExample: () => lower,
    getType: getTypeNumber,
});
export const AIMessageInputValidator = objectValidator({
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
export const AGENT_MAX_BLOCK_CHARS = 100000;
/** Whole-request ceiling, summed over messages + system + tools. */
export const AGENT_MAX_REQUEST_CHARS = 1000000;
/** Transcript length ceiling for one request. */
export const AGENT_MAX_MESSAGES = 1000;
/** Anthropic allows at most 4 prompt-caching breakpoints per request. */
export const AGENT_MAX_CACHE_CONTROL_MARKERS = 4;
/** `maxTokens` default and flat ceiling. The ceiling is checked BEFORE thinking headroom is added,
 *  so a 400 never depends on which model the request resolves to. */
export const AGENT_DEFAULT_MAX_TOKENS = 10000;
export const AGENT_MAX_MAX_TOKENS = 64000;
/** An ai_conversation stops accepting agent_message turns at this many stored entries. */
export const AI_CONVERSATION_MAX_STORED_MESSAGES = 1000;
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
export const AGENT_ATTACHMENT_BLOCK_TYPES = ['document', 'image'];
/** At most this many attachment blocks in one request, across the whole transcript. */
export const AGENT_MAX_ATTACHMENTS = 5;
/** Per-file ceiling, enforced from S3's ContentLength before any bytes are buffered. */
export const AGENT_MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
/** A PDF with more pages than this is refused rather than sent (it would blow the context window). */
export const AGENT_MAX_PDF_PAGES = 100;
/** The media types each block type accepts. A `files` record whose `type` is absent — which an
 *  integration-synced file can be — matches neither and is refused. */
export const AGENT_DOCUMENT_MEDIA_TYPES = ['application/pdf'];
export const AGENT_IMAGE_MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
/** Deliberate OVER-estimates, used only for the pre-call write-ahead ceiling (never for billing,
 *  which always uses the usage metadata Bedrock returns). A page of PDF is in practice well under
 *  3000 tokens and an image well under 2000; erring high keeps the fail-closed ledger honest. */
export const ATTACHMENT_TOKENS_PER_PDF_PAGE = 3000;
export const ATTACHMENT_TOKENS_PER_IMAGE = 2000;
/** Keys that must never reach a Mongo document (operator/path syntax, prototype pollution). */
const UNSAFE_JSON_KEYS = ['__proto__', 'constructor', 'prototype'];
/** Nesting ceiling for a tool's JSON Schema and for the arguments a model produces. */
const AGENT_MAX_JSON_DEPTH = 20;
const agent_plain_object = (value, label) => {
    if (!is_object(value) || Array.isArray(value))
        throw new Error(`${label} must be an object`);
    return value;
};
const agent_string = (value, label, max = AGENT_MAX_BLOCK_CHARS) => {
    if (typeof value !== 'string')
        throw new Error(`${label} must be a string`);
    if (value.length > max)
        throw new Error(`${label} exceeds the ${max} character limit`);
    return value;
};
const agent_boolean = (value, label) => {
    if (typeof value !== 'boolean')
        throw new Error(`${label} must be a boolean`);
    return value;
};
const agent_no_unrecognized_fields = (value, allowed, label) => {
    const unrecognized = Object.keys(value).filter(k => !allowed.includes(k));
    if (unrecognized.length) {
        throw new Error(`${label} has unsupported field(s) [${unrecognized.join(', ')}]`);
    }
};
/**
 * Bounded structural check for free-form JSON (a tool's `input_schema`, a tool_use's `input`).
 * `restrictKeys` is on only for values that get PERSISTED into the ai_conversations ledger: Mongo
 * treats `$`-prefixed and dotted keys as operators/paths, and `__proto__` is a pollution vector.
 * A tool's `input_schema` is never persisted and legitimately uses `$schema` / `$ref` / `$defs`,
 * so it is checked for depth alone.
 */
const agent_json_value = (value, label, restrictKeys, depth = 0) => {
    if (depth > AGENT_MAX_JSON_DEPTH)
        throw new Error(`${label} is nested more than ${AGENT_MAX_JSON_DEPTH} levels deep`);
    if (value === null)
        return null;
    if (Array.isArray(value))
        return value.map(v => agent_json_value(v, label, restrictKeys, depth + 1));
    if (is_object(value)) {
        const validated = {};
        for (const key in value) {
            if (restrictKeys && (key.startsWith('$') || key.includes('.') || UNSAFE_JSON_KEYS.includes(key))) {
                throw new Error(`${label} has an unsupported key "${key}"`);
            }
            validated[key] = agent_json_value(value[key], label, restrictKeys, depth + 1);
        }
        return validated;
    }
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean')
        return value;
    throw new Error(`${label} contains a value that is not valid JSON`);
};
const agent_cache_control = (value, label) => {
    if (value === undefined)
        return undefined;
    const object = agent_plain_object(value, label);
    agent_no_unrecognized_fields(object, ['type'], label);
    // `ttl` is deliberately NOT accepted: the 1h cache is billed at a different write rate than the
    // 1.25x the credit ledger charges (CACHE_WRITE_PRICE_MULTIPLIER), so accepting it would
    // under-charge. Adding it needs a pricing decision, not a validator change.
    if (object.type !== 'ephemeral')
        throw new Error(`${label}.type must be "ephemeral"`);
    return { type: 'ephemeral' };
};
const agent_text_block = (value, label) => {
    const object = agent_plain_object(value, label);
    agent_no_unrecognized_fields(object, ['type', 'text', 'cache_control'], label);
    const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`);
    return {
        type: 'text',
        text: agent_string(object.text, `${label}.text`),
        ...(cache_control ? { cache_control } : {}),
    };
};
/** The content blocks this proxy forwards. Anything else (server_tool_use, web_search_tool_result,
 *  …) is rejected rather than passed through — an unknown block is a shape we neither bill nor
 *  audit. `document` / `image` are accepted as a FILE REFERENCE only (agent_attachment_block); an
 *  inline `source` is not accepted, so file bytes never travel in a request body. */
export const AGENT_SUPPORTED_BLOCK_TYPES = [
    'text', 'thinking', 'redacted_thinking', 'tool_use', 'tool_result', ...AGENT_ATTACHMENT_BLOCK_TYPES,
];
/**
 * `{ type: 'document' | 'image', fileId, cache_control? }` and nothing else.
 *
 * `source` is deliberately NOT accepted: accepting inline base64 would put file bytes inside
 * AGENT_MAX_REQUEST_CHARS and inside the ai_conversations ledger, which is exactly what
 * referencing by id avoids. Rejecting it by the unrecognised-field rule also means a client that
 * copied an Anthropic example gets a message naming the field rather than a silent strip.
 */
const agent_attachment_block = (value, label) => {
    agent_no_unrecognized_fields(value, ['type', 'fileId', 'cache_control'], label);
    const cache_control = agent_cache_control(value.cache_control, `${label}.cache_control`);
    if (typeof value.fileId !== 'string' || !isMongoId(value.fileId)) {
        throw new Error(`${label}.fileId must be the id of a Tellescope file`);
    }
    return {
        type: value.type,
        fileId: value.fileId,
        ...(cache_control ? { cache_control } : {}),
    };
};
/**
 * A block inside a `tool_result`'s content list. Text only — an attachment is answered for by the
 * client, so it belongs in the user's own message, not inside a tool's result. Named explicitly
 * rather than falling through agent_text_block's unrecognised-field rule so the 400 says why.
 */
const agent_tool_result_block = (value, label) => {
    if (is_object(value) && AGENT_ATTACHMENT_BLOCK_TYPES.includes(value.type)) {
        throw new Error(`${label} is a ${value.type} attachment;`
            + ` attachments are only allowed as blocks of a user message, not inside a tool_result`);
    }
    return agent_text_block(value, label);
};
const agent_content_block = (value, label) => {
    const object = agent_plain_object(value, label);
    const type = object.type;
    if (typeof type !== 'string' || !AGENT_SUPPORTED_BLOCK_TYPES.includes(type)) {
        throw new Error(`${label}.type ${typeof type === 'string' ? `"${type}" is not supported` : 'is missing'}`
            + ` (supported: ${AGENT_SUPPORTED_BLOCK_TYPES.join(', ')})`);
    }
    if (type === 'text')
        return agent_text_block(object, label);
    if (AGENT_ATTACHMENT_BLOCK_TYPES.includes(type))
        return agent_attachment_block(object, label);
    if (type === 'thinking') {
        agent_no_unrecognized_fields(object, ['type', 'thinking', 'signature'], label);
        return {
            type: 'thinking',
            thinking: agent_string(object.thinking, `${label}.thinking`),
            // round-tripped verbatim: the model rejects the next turn if the signature is altered/absent
            signature: agent_string(object.signature, `${label}.signature`),
        };
    }
    if (type === 'redacted_thinking') {
        agent_no_unrecognized_fields(object, ['type', 'data'], label);
        return { type: 'redacted_thinking', data: agent_string(object.data, `${label}.data`) };
    }
    if (type === 'tool_use') {
        agent_no_unrecognized_fields(object, ['type', 'id', 'name', 'input', 'cache_control'], label);
        const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`);
        return {
            type: 'tool_use',
            id: agent_string(object.id, `${label}.id`, 200),
            name: agent_string(object.name, `${label}.name`, 200),
            input: agent_json_value(agent_plain_object(object.input, `${label}.input`), `${label}.input`, true),
            ...(cache_control ? { cache_control } : {}),
        };
    }
    // tool_result
    agent_no_unrecognized_fields(object, ['type', 'tool_use_id', 'content', 'is_error', 'cache_control'], label);
    const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`);
    const content = (object.content === undefined ? undefined
        : typeof object.content === 'string' ? agent_string(object.content, `${label}.content`)
            : Array.isArray(object.content)
                ? object.content.map((block, i) => agent_tool_result_block(block, `${label}.content[${i}]`))
                : (() => { throw new Error(`${label}.content must be a string or a list of text blocks`); })());
    return {
        type: 'tool_result',
        tool_use_id: agent_string(object.tool_use_id, `${label}.tool_use_id`, 200),
        ...(content !== undefined ? { content } : {}),
        ...(object.is_error !== undefined ? { is_error: agent_boolean(object.is_error, `${label}.is_error`) } : {}),
        ...(cache_control ? { cache_control } : {}),
    };
};
const agent_messages = (value) => {
    if (!Array.isArray(value))
        throw new Error('messages must be a list of { role, content } objects');
    if (value.length > AGENT_MAX_MESSAGES) {
        throw new Error(`messages has ${value.length} entries, more than the ${AGENT_MAX_MESSAGES} allowed in one request`);
    }
    // Cheap guard taken BEFORE the per-block walk so a hostile body is not walked at all, and so
    // build_validator's own length check (which would dump the JSON into the error) is unreachable.
    if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
        throw new Error(`messages exceeds the ${AGENT_MAX_REQUEST_CHARS} character limit`);
    }
    return value.map((message, i) => {
        const label = `messages[${i}]`;
        const object = agent_plain_object(message, label);
        agent_no_unrecognized_fields(object, ['role', 'content'], label);
        if (object.role !== 'user' && object.role !== 'assistant') {
            throw new Error(`${label}.role must be "user" or "assistant"`);
        }
        if (!Array.isArray(object.content))
            throw new Error(`${label}.content must be a list of content blocks`);
        return {
            role: object.role,
            content: object.content.map((block, j) => agent_content_block(block, `${label}.content[${j}]`)),
        };
    });
};
export const agentMessagesValidator = {
    // listOf stays false: build_validator's list handling drops falsy entries and reports index-less
    // errors, and an EMPTY transcript must reach validateAgentRequest, which names it in the 400.
    validate: (o = {}) => build_validator(agent_messages, { ...o, isObject: true, listOf: false, maxLength: AGENT_MAX_REQUEST_CHARS }),
    getExample: () => [{ role: 'user', content: [{ type: 'text', text: 'Hello' }] }],
    getType: () => [{ role: 'user | assistant', content: [{ type: 'text', text: 'string' }] }],
};
/** `system` is a plain string or a list of text blocks (the list form is what carries cache_control). */
export const agentSystemValidator = {
    validate: (o = {}) => build_validator((value) => {
        if (typeof value === 'string')
            return agent_string(value, 'system', AGENT_MAX_REQUEST_CHARS);
        if (!Array.isArray(value))
            throw new Error('system must be a string or a list of text blocks');
        if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
            throw new Error(`system exceeds the ${AGENT_MAX_REQUEST_CHARS} character limit`);
        }
        return value.map((block, i) => agent_text_block(block, `system[${i}]`));
    }, 
    // isObject stays FALSE: build_validator's isObject branch JSON.parses any non-object value,
    // which turns a plain-string system prompt — the form most callers send — into
    // "Expecting an object but got ...". A JSON body delivers the list form as a real array, so
    // nothing needs parsing here.
    { ...o, isObject: false, listOf: false, isOptional: true, maxLength: AGENT_MAX_REQUEST_CHARS }),
    getExample: () => [{ type: 'text', text: 'You are a helpful assistant' }],
    getType: () => 'string | [{ type: "text", text: string }]',
};
export const agentToolsValidator = {
    validate: (o = {}) => build_validator((value) => {
        if (!Array.isArray(value))
            throw new Error('tools must be a list of tool definitions');
        if (JSON.stringify(value).length > AGENT_MAX_REQUEST_CHARS) {
            throw new Error(`tools exceeds the ${AGENT_MAX_REQUEST_CHARS} character limit`);
        }
        return value.map((tool, i) => {
            const label = `tools[${i}]`;
            const object = agent_plain_object(tool, label);
            agent_no_unrecognized_fields(object, ['name', 'description', 'input_schema', 'cache_control'], label);
            const cache_control = agent_cache_control(object.cache_control, `${label}.cache_control`);
            return {
                name: agent_string(object.name, `${label}.name`, 200),
                ...(object.description !== undefined
                    ? { description: agent_string(object.description, `${label}.description`) }
                    : {}),
                // not persisted, so `$schema` / `$ref` / `$defs` stay legal — depth-checked only
                input_schema: agent_json_value(agent_plain_object(object.input_schema, `${label}.input_schema`), `${label}.input_schema`, false),
                ...(cache_control ? { cache_control } : {}),
            };
        });
    }, { ...o, isObject: true, listOf: false, isOptional: true, maxLength: AGENT_MAX_REQUEST_CHARS }),
    getExample: () => [{ name: 'get_patient', description: 'Look up a patient', input_schema: { type: 'object' } }],
    getType: () => [{ name: 'string', description: 'string', input_schema: '{ ... }' }],
};
export const agentToolChoiceValidator = {
    validate: (o = {}) => build_validator((value) => {
        const object = agent_plain_object(value, 'tool_choice');
        agent_no_unrecognized_fields(object, ['type', 'name', 'disable_parallel_tool_use'], 'tool_choice');
        if (!['auto', 'any', 'tool', 'none'].includes(object.type)) {
            throw new Error('tool_choice.type must be one of auto, any, tool, none');
        }
        if (object.type === 'tool' && typeof object.name !== 'string') {
            throw new Error('tool_choice.name is required when tool_choice.type is "tool"');
        }
        return {
            type: object.type,
            ...(object.name !== undefined ? { name: agent_string(object.name, 'tool_choice.name', 200) } : {}),
            ...(object.disable_parallel_tool_use !== undefined
                ? { disable_parallel_tool_use: agent_boolean(object.disable_parallel_tool_use, 'tool_choice.disable_parallel_tool_use') }
                : {}),
        };
    }, { ...o, isObject: true, listOf: false, isOptional: true }),
    getExample: () => ({ type: 'auto' }),
    getType: () => ({ type: 'auto | any | tool | none', name: 'string' }),
};
// capabilities granted to an AI agent (phone tree 'AI Agent' node or 'startAIConversation' journey
// action) — extensible like phoneTreeActionValidator (one branch per tool type). Defined ABOVE
// automationActionValidator, which references it (const TDZ — declaration order matters at module load).
export const phoneTreeAgentToolValidator = orValidator({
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
export const ENDUSER_LIST_FIELD_CONFIG = {
    programs: { matchKeys: ['name'], valueKeys: ['status'], label: 'Programs' },
};
export const ENDUSER_LIST_FIELDS = Object.keys(ENDUSER_LIST_FIELD_CONFIG);
/**
 * Every action type that carries a ListItemMutation: the three TRIGGER actions (the spaced,
 * title-cased keys) and their three JOURNEY STEP twins (the camelCase keys).
 *
 * The two families differ only in where they run and what the resulting write cascades into — the
 * info they carry, what makes them saveable and the Mongo work they do are shared, so everything
 * keyed off this list treats them alike.
 */
export const LIST_MUTATION_ACTION_TYPES = [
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
export const LIST_MUTATION_ACTION_DISPLAY_NAMES = {
    'Add List Item': 'Add List Item',
    'Remove List Item': 'Remove List Item',
    'Update List Item': 'Update List Item',
    addListItem: 'Add List Item',
    removeListItem: 'Remove List Item',
    updateListItem: 'Update List Item',
};
export const LIST_MUTATION_ACTION_KINDS = {
    'Add List Item': 'add',
    'Remove List Item': 'remove',
    'Update List Item': 'update',
    addListItem: 'add',
    removeListItem: 'remove',
    updateListItem: 'update',
};
export const is_list_mutation_action = (action) => (LIST_MUTATION_ACTION_TYPES.includes(action === null || action === void 0 ? void 0 : action.type));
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
export const list_item_mutation_error = (action) => {
    var _a, _b, _c;
    var _d;
    if (!is_list_mutation_action(action))
        return '';
    // the action is named to the person as the editor's dropdown names it, never by its raw `type`:
    // a journey step's type is the camelCase `addListItem`, which means nothing to whoever is reading
    const type = LIST_MUTATION_ACTION_DISPLAY_NAMES[action.type];
    const kind = LIST_MUTATION_ACTION_KINDS[action.type];
    const field = (_a = action.info) === null || _a === void 0 ? void 0 : _a.field;
    // hasOwnProperty: a field of "constructor" or "toString" finds a function on the prototype, which a
    // truthiness check would accept as a configured list field
    const config = Object.prototype.hasOwnProperty.call(ENDUSER_LIST_FIELD_CONFIG, field)
        ? ENDUSER_LIST_FIELD_CONFIG[field]
        : undefined;
    if (!config) {
        return `The "${type}" action does not support the field "${field !== null && field !== void 0 ? field : ''}"`;
    }
    const match = (_b = action.info) === null || _b === void 0 ? void 0 : _b.match;
    if (!match || typeof match !== 'object' || Object.keys(match).length === 0) {
        return `The "${type}" action must match on ${config.matchKeys.join(' and ')}`;
    }
    for (const key in match) {
        if (!config.matchKeys.includes(key)) {
            return `The "${type}" action cannot match "${field}" on "${key}"`;
        }
        // deliberately not trimmed: a value of only spaces is a real (if unwise) one elsewhere in the
        // product, and matching is exact, so trimming here would match something other than what was saved
        if (typeof match[key] !== 'string' || match[key] === '') {
            return `Select a ${field} ${key} for the "${type}" action`;
        }
    }
    // Remove List Item matches on `match` alone and removes every entry carrying it, whatever else
    // those entries hold — its type carries no `values` at all
    if (kind === 'remove')
        return '';
    const values = (_d = (_c = action.info) === null || _c === void 0 ? void 0 : _c.values) !== null && _d !== void 0 ? _d : {};
    if (typeof values !== 'object') {
        return `The "${type}" action has an invalid value to set`;
    }
    for (const key in values) {
        if (!config.valueKeys.includes(key)) {
            return `The "${type}" action cannot set "${key}" on "${field}"`;
        }
    }
    // an Update that sets nothing would match entries and write nothing, every time it fires
    if (kind === 'update' && Object.keys(values).length === 0) {
        return `The "${type}" action must set at least one of ${config.valueKeys.join(', ')}`;
    }
    return '';
};
// a match value is required and matched exactly; a value may be '' , which CLEARS that sub-field
const listItemMutationMatchValidator = objectAnyFieldsValidator(stringValidator100);
const listItemMutationValuesValidator = objectAnyFieldsValidator(stringValidator100Optional);
export const automationActionValidator = orValidator({
    developHealthMedEligibility: objectValidator({
        type: exactMatchValidator(['developHealthMedEligibility']),
        info: objectValidator({
            drugs: developHealthDrugsValidator,
            diagnoses: developHealthDiagnosesValidator,
            mock_result: developHealthMockResultValidator,
            providerUserId: mongoIdStringRequired,
        }, { emptyOk: false }),
        ...sharedAutomationActionValidators,
    }),
    setEnduserStatus: objectValidator({
        type: exactMatchValidator(['setEnduserStatus']),
        info: objectValidator({ status: stringValidator250 }, { emptyOk: false }),
        ...sharedAutomationActionValidators,
    }),
    sendEmail: objectValidator({
        type: exactMatchValidator(['sendEmail']),
        info: objectValidator({
            senderId: mongoIdStringRequired,
            templateId: mongoIdStringRequired,
            assignment: senderAssignmentStrategyValidatorOptional,
            fromEmailOverride: emailValidatorOptional,
            sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
            ccRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
            hiddenFromTimeline: booleanValidatorOptional,
            customEmailField: stringValidatorOptional,
        }, { emptyOk: false }),
        ...sharedAutomationActionValidators,
    }),
    sendSMS: objectValidator({
        type: exactMatchValidator(['sendSMS']),
        info: objectValidator({
            senderId: mongoIdStringRequired,
            templateId: mongoIdStringRequired,
            assignment: senderAssignmentStrategyValidatorOptional,
            phoneNumberOverride: phoneValidatorOptional,
            sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
            hiddenFromTimeline: booleanValidatorOptional,
        }, { emptyOk: false }),
        ...sharedAutomationActionValidators,
    }),
    notifyTeam: objectValidator({
        type: exactMatchValidator(['notifyTeam']),
        info: objectValidator({
            templateId: mongoIdStringRequired,
            forAssigned: booleanValidatorOptional,
            roles: listOfStringsValidatorOptionalOrEmptyOk,
            tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
            dontSendEmail: booleanValidatorOptional,
            sendSMS: booleanValidatorOptional,
            smsTemplateId: mongoIdStringOptional,
        }, { emptyOk: false }),
        ...sharedAutomationActionValidators,
    }),
    sendForm: objectValidator({
        type: exactMatchValidator(['sendForm']),
        info: objectValidator({
            senderId: mongoIdStringRequired,
            formId: mongoIdStringRequired,
            channel: communicationsChannelValidatorOptional,
            assignment: senderAssignmentStrategyValidatorOptional,
        }, { emptyOk: false }),
        ...sharedAutomationActionValidators,
    }),
    shareContent: objectValidator({
        type: exactMatchValidator(['shareContent']),
        info: objectValidator({
            managedContentRecordIds: listOfMongoIdStringValidator,
        }, { emptyOk: false }),
        ...sharedAutomationActionValidators,
    }),
    createTicket: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['createTicket']),
        info: objectValidator({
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
            htmlDescription: stringValidator100000OptionalEmptyOkay, // keep consistent with validator on Tickets model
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
        }, { emptyOk: false }),
    }),
    sendWebhook: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['sendWebhook']),
        info: sendWebhookInfoValidator,
    }),
    setEnduserFields: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['setEnduserFields']),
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
        }, { emptyOk: false }),
    }),
    addEnduserTags: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['addEnduserTags']),
        info: objectValidator({
            tags: listOfStringsValidator,
            replaceExisting: booleanValidatorOptional,
        }, { emptyOk: false }),
    }),
    removeEnduserTags: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['removeEnduserTags']),
        info: objectValidator({
            tags: listOfStringsValidator,
        }, { emptyOk: false }),
    }),
    // The journey-step twins of the Add / Remove / Update List Item TRIGGER actions: same info shape,
    // same save-time check (list_item_mutation_error, applied as an automation_steps relationship
    // constraint), same Mongo work (apply_list_item_mutation). Unlike the trigger validators these
    // spread sharedAutomationActionValidators, which every journey action carries.
    addListItem: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['addListItem']),
        info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
            values: listItemMutationValuesValidator,
        }, { emptyOk: false }),
    }),
    // no `values`: the action removes EVERY entry matching, whatever else those entries hold
    removeListItem: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['removeListItem']),
        info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
        }, { emptyOk: false }),
    }),
    updateListItem: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['updateListItem']),
        info: objectValidator({
            field: exactMatchValidator(ENDUSER_LIST_FIELDS),
            match: listItemMutationMatchValidator,
            values: listItemMutationValuesValidator,
        }, { emptyOk: false }),
    }),
    addAccessTags: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['addAccessTags']),
        info: objectValidator({
            tags: listOfStringsValidator,
            replaceExisting: booleanValidatorOptional,
        }, { emptyOk: false }),
    }),
    removeAccessTags: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['removeAccessTags']),
        info: objectValidator({
            tags: listOfStringsValidator,
        }, { emptyOk: false }),
    }),
    addToJourney: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['addToJourney']),
        info: objectValidator({
            journeyId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    removeFromJourney: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['removeFromJourney']),
        info: objectValidator({
            journeyId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    removeFromAllJourneys: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['removeFromAllJourneys']),
        info: objectValidator({}, { emptyOk: true, isOptional: true }),
    }),
    iterableSendEmail: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['iterableSendEmail']),
        info: objectValidator({
            campaignId: stringValidator,
        }, { emptyOk: false }),
    }),
    iterableCustomEvent: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['iterableCustomEvent']),
        info: objectValidator({
            eventName: stringValidator,
            description: stringValidator,
            dataFieldsMapping: listValidatorOptionalOrEmptyOk(objectValidator({
                iterable: stringValidator,
                tellescope: stringValidator,
            })),
            environment: stringValidatorOptional,
            customEmailField: stringValidatorOptional,
        }, { emptyOk: false }),
    }),
    zendeskCreateTicket: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['zendeskCreateTicket']),
        info: objectValidator({
            templateId: mongoIdStringRequired,
            defaultSenderId: mongoIdStringRequired,
            isInternalNote: booleanValidatorOptional,
        }, { emptyOk: false }),
    }),
    createCarePlan: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['createCarePlan']),
        info: objectValidator({
            title: stringValidator1000,
            htmlDescription: stringValidator100000EmptyOkay,
            hideRemainingTicketsProgress: booleanValidatorOptional,
            highlightedEnduserFields: listOfStringsValidatorOptionalOrEmptyOk,
            closeAutomaticallyByTicket: booleanValidatorOptional,
        }, { emptyOk: false }),
    }),
    completeCarePlan: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['completeCarePlan']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    metriportSync: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['metriportSync']),
        info: objectValidator({
            facilityId: stringValidator1000,
            integrationTitle: stringValidatorOptionalEmptyOkay,
        }, { emptyOk: true }),
    }),
    metriportPushFormResponse: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['metriportPushFormResponse']),
        info: objectValidator({
            formId: mongoIdStringOptional,
            integrationTitle: stringValidatorOptionalEmptyOkay,
        }, { emptyOk: true }),
    }),
    zusSync: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['zusSync']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    zusPull: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['zusPull']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    zusSubscribe: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['zusSubscribe']),
        info: objectValidator({
            practitionerId: stringValidator,
            packageIds: listOfStringsValidator,
        }),
    }),
    pagerDutyCreateIncident: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['pagerDutyCreateIncident']),
        info: objectValidator({
            title: stringValidator,
            type: stringValidator,
            serviceId: stringValidator,
        }),
    }),
    smartMeterPlaceOrder: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['smartMeterPlaceOrder']),
        info: objectValidator({
            lines: smartMeterLinesValidator,
            shipping: stringValidator100,
        }),
    }),
    belugaAutoRx: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['belugaAutoRx']),
        info: objectValidator({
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
        }),
    }),
    belugaUpdateVisit: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['belugaUpdateVisit']),
        info: objectValidator({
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
        }),
    }),
    belugaTriggerRefill: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['belugaTriggerRefill']),
        info: objectValidator({
            formId: mongoIdStringRequired,
            patientPreferences: listValidatorOptionalOrEmptyOk(objectValidator({
                medId: stringValidatorOptional,
            })),
            useOrganizationMapping: booleanValidatorOptional,
            customFieldName: stringValidatorOptional,
        }),
    }),
    mdiTriggerRefill: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['mdiTriggerRefill']),
        info: objectValidator({
            onlySubmitWhenDue: booleanValidatorOptional,
            // the list validator drops blank entries (the editor adds one per "Add"); the handler trims the rest
            offeringIds: listValidatorOptionalOrEmptyOk(stringValidator100),
        }),
    }),
    sendChat: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['sendChat']),
        info: objectValidator({
            templateId: mongoIdStringRequired,
            identifier: stringValidator100,
            includeCareTeam: booleanValidatorOptional,
            careTeamTags: listOfStringsWithQualifierValidatorOptional,
            userIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            sendToDestinationOfRelatedContactTypes: listOfStringsValidatorOptionalOrEmptyOk,
        }),
    }),
    healthieSync: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['healthieSync']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    elationSync: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['elationSync']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    athenaSync: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['athenaSync']),
        info: objectValidator({ departmentid: stringValidator100 }, { emptyOk: true }),
    }),
    canvasSync: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['canvasSync']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    canvasCreateNote: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['canvasCreateNote']),
        info: objectValidator({
            formIds: listOfMongoIdStringValidator,
            matchCareTeamTagsForCanvasPractitionerResolution: listOfStringsWithQualifierValidator,
            noteCoding: canvasCodingValidator,
            syncAllFormResponses: booleanValidatorOptional,
        }),
    }),
    canvasAddToGroup: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['canvasAddToGroup']),
        info: objectValidator({
            groupId: stringValidator100,
        }),
    }),
    healthieAddToCourse: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['healthieAddToCourse']),
        info: objectValidator({ courseId: stringValidator100 }),
    }),
    healthieSendChat: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['healthieSendChat']),
        info: objectValidator({
            templateId: mongoIdStringRequired,
            identifier: stringValidator100,
            includeCareTeam: booleanValidatorOptional,
        }),
    }),
    healthiePushForms: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['healthiePushForms']),
        info: objectValidator({
            formIds: listOfMongoIdStringValidator,
        }),
    }),
    completeTickets: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['completeTickets']),
        info: objectValidator({
            journeyIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }),
    }),
    changeContactType: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['changeContactType']),
        info: objectValidator({
            type: stringValidatorOptional, // can be empty string for default contact type or id for others
        }),
    }),
    activeCampaignSync: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['activeCampaignSync']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    activeCampaignAddToLists: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['activeCampaignAddToLists']),
        info: objectValidator({
            listIds: listOfStringsValidator,
        }),
    }),
    switchToRelatedContact: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['switchToRelatedContact']),
        info: objectValidator({
            type: stringValidator100,
            otherTypes: listOfStringsValidatorUniqueOptionalOrEmptyOkay,
        }, {}),
    }),
    pushFormsToPortal: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['pushFormsToPortal']),
        info: objectValidator({
            formIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
            formGroupIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
        }, { emptyOk: false }),
    }),
    cancelFutureAppointments: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['cancelFutureAppointments']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    customerIOIdentify: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['customerIOIdentify']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    customerIOTrack: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['customerIOTrack']),
        info: objectValidator({
            event: stringValidator,
            trackProperties: listOfStringsValidatorOptionalOrEmptyOk,
        }, { emptyOk: false }),
    }),
    cancelCurrentEvent: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['cancelCurrentEvent']),
        info: objectValidator({}, { emptyOk: true, isOptional: true }),
    }),
    confirmCurrentEvent: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['confirmCurrentEvent']),
        info: objectValidator({}, { emptyOk: true, isOptional: true }),
    }),
    outboundCall: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['outboundCall']),
        info: objectValidator({
            treeId: mongoIdStringRequired,
        }, { emptyOk: false }),
    }),
    assignCareTeam: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['assignCareTeam']),
        info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
            limitToOneUser: booleanValidatorOptional,
            setAsPrimary: booleanValidatorOptional,
            restrictByState: booleanValidatorOptional,
        }, { emptyOk: false }) // at least tags is required
    }),
    removeCareTeam: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['removeCareTeam']),
        info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
        }, { emptyOk: false }) // at least tags is required
    }),
    callUser: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['callUser']),
        info: objectValidator({
            message: stringValidator25000,
            routeBy: exactMatchValidator(['Appointment Host', 'Match Users']),
            restrictToCareTeam: booleanValidatorOptional,
            tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
            limit: numberValidatorOptional,
        }, { emptyOk: false })
    }),
    stripeChargeCardOnFile: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['stripeChargeCardOnFile']),
        info: objectValidator({
            stripeKey: stringValidatorOptionalEmptyOkay,
            priceIds: listOfStringsValidatorEmptyOk,
            productIds: listOfStringsValidatorOptionalOrEmptyOk,
            subscriptionPriceId: stringValidatorOptionalEmptyOkay,
        }, { emptyOk: false }) // at least tags is required
    }),
    stripeCancelSubscription: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['stripeCancelSubscription']),
        info: objectValidator({
            stripeKey: stringValidatorOptionalEmptyOkay,
            metadataKey: stringValidator100,
            metadataValue: stringValidator100,
            cancelImmediately: booleanValidatorOptional,
        }, { emptyOk: false })
    }),
    chargebeeChargeCardOnFile: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['chargebeeChargeCardOnFile']),
        info: objectValidator({
            chargebeeEnvironment: stringValidator,
            chargebeeBusinessEntityId: stringValidator100Optional,
            chargeType: exactMatchValidator(['One-Time', 'Subscription']),
            itemPriceId: stringValidator,
            quantity: numberValidatorMin1Max100Optional,
            couponIds: listOfStringsValidatorOptionalOrEmptyOk,
        }, { emptyOk: false })
    }),
    aiDecision: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['aiDecision']),
        info: objectValidator({
            outcomes: listOfStringsValidator,
            prompt: stringValidator5000OptionalEmptyOkay, // legacy, now optional
            sources: listValidatorOptionalOrEmptyOk(AIDecisionSourceValidator), // legacy, now optional
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // new shared config (optional)
        }, { emptyOk: false }) // at least outcomes is required
    }),
    generateEnduserSummary: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['generateEnduserSummary']),
        info: objectValidator({
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // optional shared config
        }, { emptyOk: true }) // config is optional; an empty info is valid
    }),
    generateSuggestedReply: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['generateSuggestedReply']),
        info: objectValidator({
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // optional shared config
        }, { emptyOk: true }) // config is optional; an empty info is valid
    }),
    createNote: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['createNote']),
        info: objectValidator({
            title: stringValidator250,
            text: stringValidator5000OptionalEmptyOkay,
            tags: listOfStringsValidatorOptionalOrEmptyOk,
            hiddenFromTimeline: booleanValidatorOptional,
            aiSummaryConfiguration: aiSummaryConfigurationValidator, // when enabled, text is AI-generated
        }, { emptyOk: false }) // title is required
    }),
    startAIConversation: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['startAIConversation']),
        info: objectValidator({
            channel: exactMatchValidator(['SMS']),
            senderId: mongoIdStringRequired,
            fromNumber: phoneValidatorOptional,
            initialMessage: SMSMessageValidator, // required, ≤1200 chars (SMS cap)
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
        }, { emptyOk: false }),
    }),
    assignInboxItem: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['assignInboxItem']),
        info: objectValidator({
            tags: listOfStringsWithQualifierValidator,
            limit: nonNegNumberValidator,
        }, { emptyOk: false }) // at least tags is required
    }),
    createScriptSureDraft: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['createScriptSureDraft']),
        info: objectValidator({
            prescriptionRouteId: mongoIdStringOptional,
            matchMedicationTitle: stringValidatorOptional,
            matchEnduserState: booleanValidatorOptional,
        }, { emptyOk: false }),
    }),
    pushVITLPatient: objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(['pushVITLPatient']),
        info: objectValidator({}, { emptyOk: true }),
    }),
    "Puppeteer: Start Agent": objectValidator({
        ...sharedAutomationActionValidators,
        type: exactMatchValidator(["Puppeteer: Start Agent"]),
        info: sendWebhookInfoValidator,
    }),
});
export const journeyContextValidator = objectValidator({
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
    // Subscription cancellation snapshot (Stripe, or Chargebee despite the names) — a processor id, not a Mongo id, and a
    // millisecond timestamp. nonNegNumber's upper bound is year 2286, which covers any cancel date.
    stripeSubscriptionId: stringValidator100Optional,
    stripeSubscriptionCancelAt: nonNegNumberValidatorOptional,
    stripeSubscriptionCancelAtPeriodEnd: booleanValidatorOptional,
});
export const relatedRecordValidator = objectValidator({
    type: stringValidator100,
    id: stringValidator100,
    creator: mongoIdStringOptional,
    environment: stringValidatorOptional,
});
export const listOfRelatedRecordsValidator = listValidatorEmptyOk(relatedRecordValidator);
export const relatedRecordsValidatorOptional = listValidatorOptionalOrEmptyOk(relatedRecordValidator);
// server-written by submit_form_response (readonly in the schema); see FormResponse.signatureAudits
export const formResponseSignatureAuditsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    fieldId: mongoIdStringRequired,
    fullName: stringValidator1000,
    ipAddress: stringValidator100,
    signedAt: dateValidator,
}));
export const minimumShouldMatchValidatorOptional = {
    validate: (o = {}) => {
        o.isNumber = true;
        return build_validator((value) => {
            const number = Number(value);
            if (!Number.isInteger(number) || number < 0 || number > 100) {
                throw new Error(o.errorMessage || `Expecting an integer from 0 to 100`);
            }
            return number;
        }, { ...optionsWithDefaults({ isOptional: true, ...o }), listOf: false });
    },
    getExample: () => 1,
    getType: getTypeNumber,
};
export const searchOptionsValidator = objectValidator({
    query: stringValidator100,
    minSearchScore: nonNegNumberValidatorOptional,
    minimumShouldMatch: minimumShouldMatchValidatorOptional,
});
export const notificationPreferenceValidator = objectValidator({
    email: booleanValidatorOptional,
    browser: booleanValidatorOptional,
});
export const notificationPreferencesValidator = objectAnyFieldsValidator(notificationPreferenceValidator);
// keys: <=250 chars; values: boolean OR string <=250 chars.
// boolean listed FIRST in orValidator so real booleans aren't coerced to strings.
// isOptional is required on the orValidator: without it, orValidator's outer
// build_validator falsy-guard (validation.ts:527) rejects a `false` value as
// "missing value" before the inner boolean branch ever runs (a `true` value is
// truthy and slips through, so the bug only manifests for `false`).
// Named userPortalSettingsValidator to avoid collision with the existing
// (organization) portalSettingsValidator below.
export const userPortalSettingsValidator = indexableValidator(stringValidator250, orValidator({ boolean: booleanValidator, string: stringValidator250 }, { isOptional: true }));
// User.preferences: generic bag for frontend-only per-user settings. Same shape as
// User.portalSettings, but redacted from endusers (see the users block in schema.ts).
export const userPreferencesValidator = userPortalSettingsValidator;
// A list branch that rejects the WHOLE value when any element is not a string, before
// build_validator's list handling gets to hide the problem. That filter is
// `values.filter(a => !!a || (a === 0 && isNumber))`, which silently DROPS falsey elements: without
// this guard `[0]` stored `[]` and `['a', 0, 'b']` stored `['a', 'b']`.
// (An empty-string element is still dropped by the same filter — `['a', '']` stores `['a']` — which
// is what every other list validator in this file does and is harmless for a settings list.)
const strictStringListValidator = (elementValidator) => ({
    validate: ((o = {}) => {
        const escape = listValidatorOptionalOrEmptyOk(elementValidator).validate(o);
        return (value) => {
            if (!Array.isArray(value))
                throw new Error("Expecting a list of strings");
            if (value.some(v => typeof v !== 'string'))
                throw new Error("Expecting a list of strings");
            return escape(value);
        };
    }),
    getExample: () => [elementValidator.getExample()],
    getType: () => [elementValidator.getExample()],
});
// numberValidator coerces with Number(), so as the last branch of an orValidator it claims whatever
// no earlier branch wanted and invents a value for it: `Number([1])` is 1, `Number(['x'.repeat(251)])`
// is NaN but `Number(['0'.repeat(251)])` is 0. Requiring an actual number keeps the coercion from
// rescuing a value that every other branch rejected. Numeric strings are unaffected: the string
// branch runs first and stores them as strings.
const strictNumberValidator = {
    ...numberValidator,
    validate: ((o = {}) => {
        const escape = numberValidator.validate(o);
        return (value) => {
            if (typeof value !== 'number')
                throw new Error("Expecting a number");
            return escape(value);
        };
    }),
};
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
export const formFieldSettingsValidator = indexableValidator(stringValidator250, orValidator({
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
export const FHIRObservationCategoryValidator = exactMatchValidator(['vital-signs', 'laboratory']);
const _FHIR_OBSERVATION_STATUS_CODES = {
    "entered-in-error": '',
    amended: '',
    cancelled: '',
    corrected: '',
    final: '',
    preliminary: '',
    registered: '',
    unknown: '',
};
export const FHIR_OBSERVATION_STATUS_CODES = Object.keys(_FHIR_OBSERVATION_STATUS_CODES);
export const FHIRObservationStatusCodeValidator = exactMatchValidator(FHIR_OBSERVATION_STATUS_CODES);
export const FHIRObservationValueValidator = objectValidator({
    unit: stringValidator,
    value: numberValidator,
});
export const observationComponentsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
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
export const previousFormFieldValidator = orValidator({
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
export const previousFormFieldsValidator = listValidatorEmptyOk(previousFormFieldValidator);
export const portalSettingsValidator = objectValidator({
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
export const customPoliciesValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    title: stringValidator1000,
    url: stringValidator1000,
}));
export const organizationThemeValidator = objectValidator({
    logoURL: stringValidatorOptional, // these don't really need to be optional
    themeColor: stringValidatorOptional, // these don't really need to be optional
    themeColorSecondary: stringValidatorOptional, // these don't really need to be optional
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
const _MANAGED_CONTENT_RECORD_TYPES = {
    Article: '',
    PDF: '',
    Video: '',
};
export const MANAGED_CONTENT_RECORD_TYPES = Object.keys(_MANAGED_CONTENT_RECORD_TYPES);
export const managedContentRecordTypeValidator = exactMatchValidator(MANAGED_CONTENT_RECORD_TYPES);
const _MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES = {
    'All': '',
    'By Tags': '',
    Manual: '',
    Individual: '',
};
export const MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES = Object.keys(_MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES);
export const managedContentRecordAssignmentTypeValidator = exactMatchValidator(MANAGED_CONTENT_RECORD_ASSIGNMENT_TYPES);
export const passwordValidator = {
    getExample: getExampleString,
    getType: getTypeString,
    validate: ((o) => build_validator((password) => {
        var _a, _b, _c, _d;
        var _e, _f, _g, _h;
        if (typeof password !== 'string') {
            throw new Error("Password must be a string");
        }
        if (password.length < 8) {
            throw new Error("Password must be at least 8 characters long");
        }
        if (((_e = (_a = password.match(/[a-z]/g)) === null || _a === void 0 ? void 0 : _a.length) !== null && _e !== void 0 ? _e : 0) < 1 // 1 lowercase
            || (((_f = (_b = password.match(/[A-Z]/g)) === null || _b === void 0 ? void 0 : _b.length) !== null && _f !== void 0 ? _f : 0) < 1 // 1 uppercase
                && ((_g = (_c = password.match(/[0-9]/g)) === null || _c === void 0 ? void 0 : _c.length) !== null && _g !== void 0 ? _g : 0) < 1 // 1 number
                && ((_h = (_d = password.match(/[^a-zA-Z0-9]/g)) === null || _d === void 0 ? void 0 : _d.length) !== null && _h !== void 0 ? _h : 0) < 1 // 1 special character
            )) {
            console.error('bad password regex');
            throw new Error('Password must included 1 uppercase letter, 1 number, or 1 symbol');
        }
        return password;
    }, { ...o, listOf: false, emptyStringOk: false, })),
};
export const flowchartUIValidator = objectValidator({
    x: numberValidator,
    y: numberValidator,
}, { emptyOk: true });
export const integrationAuthenticationsValidator = objectValidator({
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
const _TABLE_INPUT_TYPES = {
    Date: '',
    Text: '',
    Select: '',
    Database: '',
};
export const TABLE_INPUT_TYPES = Object.keys(_TABLE_INPUT_TYPES);
export const tableInputTypesValidator = exactMatchValidator(TABLE_INPUT_TYPES);
export const tableInputChoiceValidator = orValidator({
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
export const formFieldFeedbackValidator = objectValidator({
    ifEquals: stringValidator,
    display: stringValidator,
});
export const formFieldOptionDetailsValidator = objectValidator({
    option: stringValidator,
    description: stringValidator5000Optional,
    showCondition: compoundFilterValidator,
});
export const formFieldOptionsValidator = objectValidator({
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
export const blockStyleValidator = objectValidator({
    width: numberValidatorOptional,
    height: numberValidatorOptional,
    backgroundColor: stringValidatorOptional,
    borderColor: stringValidatorOptional,
    borderWidth: numberValidatorOptional,
    textColor: stringValidatorOptional,
}, { isOptional: true, emptyOk: true });
const blockUnionValidator = orValidator({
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
const HTTPS_LINK_BLOCK_TYPES = ['image', 'pdf', 'youtube', 'iframe'];
// blockUnionValidator tries each block shape and reports only a generic mismatch, so the link rule is
// checked first here, where its own message can reach the caller.
export const blockValidator = {
    ...blockUnionValidator,
    validate: ((o) => {
        const validate_block = blockUnionValidator.validate(o);
        return (value) => {
            const block = value;
            if (is_object(block) && HTTPS_LINK_BLOCK_TYPES.includes(block.type)
                && is_object(block.info) && typeof block.info.link === 'string') {
                httpsEmbedLinkValidatorEmptyOkay.validate()(block.info.link);
            }
            return validate_block(value);
        };
    }),
};
const _BLOCK_TYPES = {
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
export const BLOCK_TYPES = Object.keys(_BLOCK_TYPES);
export const blockTypeValidator = exactMatchValidator(BLOCK_TYPES);
export const is_block_type = (type) => BLOCK_TYPES.includes(type);
export const blocksValidator = listValidatorEmptyOk(blockValidator);
const _DATABASE_RECORD_FIELD_TYPES = {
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
export const DATABASE_RECORD_FIELD_TYPES = Object.keys(_DATABASE_RECORD_FIELD_TYPES);
export const databaseRecordFieldTypeValidator = exactMatchValidator(DATABASE_RECORD_FIELD_TYPES);
export const is_database_record_field_type = (type) => DATABASE_RECORD_FIELD_TYPES.includes(type);
export const databaseFieldValidator = orValidator({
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
export const databaseFieldsValidator = listValidator(databaseFieldValidator);
export const databaseRecordValueValidator = orValidator({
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
export const databaseRecordValuesValidator = listValidator(databaseRecordValueValidator);
export const organizationAccessValidator = objectValidator({
    create: booleanValidatorOptional,
    update: booleanValidatorOptional,
    read: booleanValidatorOptional,
    delete: booleanValidatorOptional,
});
const _PORTAL_PAGES = {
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
export const PORTAL_PAGES = Object.keys(_PORTAL_PAGES);
export const portalPageValidator = exactMatchValidator(PORTAL_PAGES);
const _FORM_TYPES = {
    note: true,
    enduserFacing: true,
};
export const FORM_TYPES = Object.keys(_FORM_TYPES);
export const formTypeValidator = exactMatchValidator(FORM_TYPES);
export const portalBlockValidator = orValidator({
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
export const portalBlocksValidator = listValidatorEmptyOk(portalBlockValidator);
const _PORTAL_BLOCK_TYPES = {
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
export const PORTAL_BLOCK_TYPES = Object.keys(_PORTAL_BLOCK_TYPES);
export const portalTypeValidator = exactMatchValidator(PORTAL_BLOCK_TYPES);
export const enduserFormResponseForEventValidator = objectValidator({
    enduserId: mongoIdStringRequired,
    formId: mongoIdStringRequired,
    accessCode: stringValidator1000,
});
export const enduserFormResponsesForEventValidator = listValidatorEmptyOk(enduserFormResponseForEventValidator);
export const genericUnitWithQuantityValidator = objectValidator({
    value: numberOrStringValidatorEmptyOkay,
    unit: stringValidator1000,
});
export const stateCredentialValidator = objectValidator({
    expiresAt: dateValidatorOptional,
    licenseId: stringValidatorOptionalEmptyOkay,
    state: stateValidator,
});
export const stateCredentialsValidator = listValidatorEmptyOk(stateCredentialValidator);
export const baseAvailabilityBlockValidator = objectValidator({
    durationInMinutes: nonNegNumberValidator,
    startTimeInMS: nonNegNumberValidator,
    userId: mongoIdStringRequired,
    externalId: stringValidatorOptionalEmptyOkay,
    priority: numberValidatorOptional,
});
export const baseAvailabilityBlocksValidator = listValidatorEmptyOk(baseAvailabilityBlockValidator);
const monthlyOccurrenceValidator = {
    validate: (o = {}) => build_validator((value) => {
        if (![1, 2, 3, 4, 5].includes(value)) {
            throw new Error(`Value must be one of 1, 2, 3, 4, 5`);
        }
        return value;
    }, { ...o, listOf: false }),
    getExample: () => 1,
    getType: getTypeString,
};
export const monthlyRestrictionValidator = objectValidator({
    occurrences: listValidator(monthlyOccurrenceValidator),
});
export const monthlyRestrictionOptionalValidator = objectValidator({
    occurrences: listValidator(monthlyOccurrenceValidator),
}, { isOptional: true, emptyOk: true });
export const weeklyAvailabilityValidator = objectValidator({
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
export const weeklyAvailabilitiesValidator = listValidatorEmptyOk(weeklyAvailabilityValidator);
export const calendarEventLimitValidator = objectValidator({
    templateId: mongoIdStringRequired,
    otherTemplateIds: listOfMongoIdStringValidatorOptionalOrEmptyOk,
    period: nonNegNumberValidator,
    limit: nonNegNumberValidator,
});
export const calendarEventLimitsValidator = listValidatorEmptyOk(calendarEventLimitValidator);
export const timezoneValidator = exactMatchValidator(Object.keys(TIMEZONE_MAP));
export const timezoneValidatorOptional = exactMatchValidator(Object.keys(TIMEZONE_MAP), { isOptional: true });
export const accessValidator = exactMatchValidator([
    ALL_ACCESS, DEFAULT_ACCESS, ASSIGNED_ACCESS, NO_ACCESS,
]);
const _CUSTOM_ENDUSER_FIELD_TYPES = {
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
export const CUSTOM_ENDUSER_FIELD_TYPES = Object.keys(_CUSTOM_ENDUSER_FIELD_TYPES);
export const customEnduserFieldTypeValidator = exactMatchValidator(CUSTOM_ENDUSER_FIELD_TYPES);
const _AVAILABILITY_BLOCK_ENTITIES = {
    organization: true,
    user: true,
};
export const AVAILABILITY_BLOCK_ENTITIES = Object.keys(_AVAILABILITY_BLOCK_ENTITIES);
export const availabilityEntitiesValidator = exactMatchValidator(AVAILABILITY_BLOCK_ENTITIES);
export const indexUpdateValidator = objectValidator({
    id: mongoIdStringRequired,
    index: nonNegNumberValidator,
});
export const indexUpdatesValidator = listValidator(indexUpdateValidator);
export const customEnduserFieldValidator = orValidator({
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
export const customEnduserFieldsValidatorOptionalOrEmpty = listValidatorOptionalOrEmptyOk(customEnduserFieldValidator);
export const buildInFieldsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    field: stringValidator100,
    label: stringValidator100,
    hidden: booleanValidatorOptional,
    required: booleanValidatorOptional,
    requireConfirmation: booleanValidatorOptional,
}));
export const customDashboardViewValidator = (objectValidator({
    blocks: listValidatorOptionalOrEmptyOk(objectValidator({
        // any bounded string, so new block types don't require backend changes
        // (unrecognized types render as empty blocks client-side, same posture as customDashboardBlockValidator)
        type: stringValidator100,
        info: objectAnyFieldsAnyValuesValidator,
    }))
}, { isOptional: true, emptyOk: true }));
export const organizationSettingsValidator = objectValidator({
    endusers: objectValidator({
        disableMultipleChatRooms: booleanValidatorOptional,
        disableCalendarEventAutoAssignment: booleanValidatorOptional,
        disableAdhocFields: booleanValidatorOptional,
        disableAdhocTags: booleanValidatorOptional,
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
export const calendarEventPortalSettingsValidator = objectValidator({
    hideUsers: booleanValidatorOptional,
});
export const vitalComparisonValidator = orValidator({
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
export const vitalConfigurationRangeValidator = objectValidator({
    classification: stringValidator100,
    trendIntervalInMS: numberValidatorOptional,
    comparison: vitalComparisonValidator,
    deviationFromProfileWeight: booleanValidatorOptional,
    autoReview: booleanValidatorOptional,
    autoReviewConditions: optionalAnyObjectValidator,
});
export const vitalConfigurationRangesValidator = listValidator(vitalConfigurationRangeValidator);
const _AUTOMATION_TRIGGER_EVENT_TYPES = {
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
export const AUTOMATION_TRIGGER_EVENT_TYPES = Object.keys(_AUTOMATION_TRIGGER_EVENT_TYPES);
// Deprecated event types - not available for new triggers
export const DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES = [
    'Form Unsubmitted'
];
// Active event types for UI when creating new triggers
export const ACTIVE_AUTOMATION_TRIGGER_EVENT_TYPES = AUTOMATION_TRIGGER_EVENT_TYPES.filter(t => !DEPRECATED_AUTOMATION_TRIGGER_EVENT_TYPES.includes(t));
export const automationTriggerEventValidator = orValidator({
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
            programs: listOfStringsValidatorOptionalOrEmptyOk,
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
const _AUTOMATION_TRIGGER_ACTION_TYPES = {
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
export const AUTOMATION_TRIGGER_ACTION_TYPES = Object.keys(_AUTOMATION_TRIGGER_ACTION_TYPES);
/**
 * Actions that act on a record only certain events put into journeyContext, so they are meaningless
 * (and silently do nothing) paired with any other event.
 *
 * Declared once here so the API constraint (schema.ts, automation_triggers.constraints.relationship)
 * and the trigger editor's validate callback enforce and describe the same rule.
 */
export const AUTOMATION_TRIGGER_ACTION_EVENT_RESTRICTIONS = {
    // needs journeyContext.observationId, which only the Vital Update event supplies
    "Review Vital Reading": ['Vital Update'],
};
export const automationTriggerActionValidator = orValidator({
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
const _AUTOMATION_TRIGGER_STATUSES = {
    Active: true,
    Inactive: true,
};
export const AUTOMATION_TRIGGER_STATUSES = Object.keys(_AUTOMATION_TRIGGER_STATUSES);
export const automatioNTriggerStatusValidator = exactMatchValidator(AUTOMATION_TRIGGER_STATUSES);
const _EMBEDDING_TYPES = {
    "text-embedding-ada-002": true,
};
export const EMBEDDING_TYPES = Object.keys(_EMBEDDING_TYPES);
export const embeddingTypeValidator = exactMatchValidator(EMBEDDING_TYPES);
export const superbillPatientInfoValidator = objectValidator({
    dateOfBirth: stringValidator,
    name: stringValidator,
    phone: stringValidator,
});
export const superbillProviderInfoValidator = objectValidator({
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
export const billingCodeValidator = objectValidator({
    code: numberOrStringValidatorOptional,
    label: stringValidator,
});
export const billingCodeValidatorOptional = objectValidator({
    code: numberValidatorOptional,
    label: stringValidatorOptional,
}, { emptyOk: true, isOptional: true });
const superbillLineItemValidator = objectValidator({
    billingCode: billingCodeValidator,
    quantity: numberValidator,
    cost: objectValidator({
        amount: numberValidator,
        currency: stringValidator,
    }),
    discount: numberValidatorOptional,
    diagnosisCodes: listOfStringsValidatorOptionalOrEmptyOk,
});
export const superbillLineItemsValidator = listValidator(superbillLineItemValidator);
const ticketSnoozeValidator = objectValidator({
    at: dateValidator,
    until: dateValidator,
    reason: stringValidatorOptional,
});
export const ticketSnoozesValidator = listValidatorOptionalOrEmptyOk(ticketSnoozeValidator);
// for each model name, this should be optional, but when a model name is provided, all CRUD fields should be required
// if this changes (e.g. CRUD fields are made optional), must merge better in authentication.ts in API
export const accessPermissionValidator = objectValidator({
    create: accessValidator,
    delete: accessValidator,
    read: accessValidator,
    update: accessValidator,
    showInSidebar: booleanValidatorOptional,
}, { isOptional: true });
export const accessPermissionsValidator = objectValidator({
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
export const organizationLimitsValidator = objectValidator({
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
const _LOGIN_FLOW_RESULTS = {
    // "continue-set-password": true, // something we may turn on later / as requested
    "continue-with-password": true,
    "sent-email": true,
    "sent-sms": true,
    "requires-dob": true,
};
export const LOGIN_FLOW_RESULTS = Object.keys(_LOGIN_FLOW_RESULTS);
export const loginFlowResultValidator = exactMatchValidator(LOGIN_FLOW_RESULTS);
export const appointmentTermsValidator = listValidatorEmptyOk(objectValidator({
    link: stringValidator5000,
    title: stringValidator1000,
}));
const _CURRENCIES = {
    USD: '',
};
export const CURRENCIES = Object.keys(_CURRENCIES);
export const currencyValidator = exactMatchValidator(CURRENCIES);
const _PAYMENT_PROCESSORS = {
    Stripe: '',
    Square: '',
    Chargebee: '',
};
export const PAYMENT_PROCESSORS = Object.keys(_PAYMENT_PROCESSORS);
export const paymentProcessorValidator = exactMatchValidator(PAYMENT_PROCESSORS);
// A Chargebee site URL in one canonical form: trimmed, lower case, https://, no trailing slash. The
// integration's external_id (and so Organization.chargebeeEnvironments, form field options and the
// legacy Enduser.chargebeeEnvironment) keep whatever was entered, often with a trailing slash, so every
// comparison of two environments goes through this. '' for a blank or non-string value.
export const normalize_chargebee_environment = (environment) => {
    if (typeof environment !== 'string')
        return '';
    let s = environment.trim().toLowerCase().replace(/\/+$/, '');
    if (!s)
        return '';
    if (s.startsWith('http://'))
        s = 'https://' + s.slice('http://'.length);
    if (!s.startsWith('https://'))
        s = 'https://' + s;
    return s;
};
const validate_chargebee_environment = (s) => {
    if (typeof s !== 'string')
        throw new Error("Chargebee environment must be a string");
    const normalized = normalize_chargebee_environment(s);
    if (!normalized)
        throw new Error("Chargebee environment is required");
    if (normalized.length > 250)
        throw new Error("Chargebee environment is too long");
    return normalized;
};
// stores the canonical form, so uniqueness checks on stored values compare like with like
export const chargebeeEnvironmentValidator = {
    validate: (o = {}) => build_validator(validate_chargebee_environment, { ...o, listOf: false }),
    getExample: () => '"https://example.chargebee.com"',
    getType: getTypeString,
};
// as chargebeeEnvironmentValidator, for an optional field that '' clears (Product.chargebeeEnvironment)
export const chargebeeEnvironmentValidatorOptional = {
    validate: (o = {}) => build_validator(validate_chargebee_environment, { ...o, listOf: false, isOptional: true, emptyStringOk: true }),
    getExample: () => '"https://example.chargebee.com"',
    getType: getTypeString,
};
export const chargebeeCustomerIdEntryValidator = objectValidator({
    environment: chargebeeEnvironmentValidator,
    businessEntityId: stringValidator100Optional,
    customerId: stringValidator100,
});
export const costValidator = objectValidator({
    amount: nonNegNumberValidator,
    currency: currencyValidator,
});
export const purchaseCreditValueValidator = orValidator({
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
export const integrationTitleValidator = exactMatchValidator([
    SQUARE_INTEGRATIONS_TITLE,
    OUTLOOK_INTEGRATIONS_TITLE,
    ZOOM_TITLE,
    ZENDESK_INTEGRATIONS_TITLE,
    FULLSCRIPT_INTEGRATIONS_TITLE,
    ZUS_TITLE,
    CANVAS_TITLE,
    CANDID_TITLE,
    PAGER_DUTY_TITLE,
    SMART_METER_TITLE,
    MFAX_TITLE,
    ATHENA_TITLE,
    DOSESPOT_TITLE,
    ACTIVE_CAMPAIGN_TITLE,
    STRIPE_TITLE,
    EMOTII_TITLE,
    DEVELOP_HEALTH_TITLE,
    BRIDGE_TITLE,
    STEDI_TITLE,
]);
const _VIDEO_INTEGRATION_TYPES = {
    Zoom: '',
    Twilio: '',
    "No Integration": '',
};
export const VIDEO_INTEGRATION_TYPES = Object.keys(_VIDEO_INTEGRATION_TYPES);
export const videoIntegrationTypesValidator = exactMatchValidator(VIDEO_INTEGRATION_TYPES);
export const analyticsQueryResultsValidator = listValidator(objectValidator({
    key: stringValidator100,
    timestamp: dateOptionalOrEmptyStringValidator,
    unit: stringValidator,
    value: numberValidator,
    numerator: numberValidatorOptional,
    denominator: numberValidatorOptional,
    userId: mongoIdStringOptional,
}));
export const scheduledJourneysValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    journeyId: mongoIdStringRequired,
    addAt: dateValidator,
}));
export const formScoringValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    title: stringValidator100,
    fieldId: mongoIdStringRequired,
    response: stringValidatorOptional,
    score: orValidator({
        responseValue: stringValidator, // use the numerical response as the score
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
const enduserFieldsAnalyticsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    key: stringValidator1000,
    value: stringValidator5000EmptyOkay,
    range: dateRangeOptionalValidator,
    operator: stringValidatorOptional,
}));
export const analyticsQueryValidator = orValidator({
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
export const analyticsQueriesValidatorOptional = listValidatorOptionalOrEmptyOk(analyticsQueryValidator);
const _ANALYTICS_FRAME_TYPES = {
    Percentage: '',
};
export const ANALYTICS_FRAME_TYPES = Object.keys(_ANALYTICS_FRAME_TYPES);
export const analyticsFrameTypeValidator = exactMatchValidator(ANALYTICS_FRAME_TYPES);
const _ANALYTICS_QUERY_TYPES = {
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
export const ANALYTICS_QUERY_TYPES = Object.keys(_ANALYTICS_QUERY_TYPES);
export const analyticsQueryTypeValidator = exactMatchValidator(ANALYTICS_QUERY_TYPES);
const _USER_CALL_ROUTING_BEHAVIORS = {
    "": '',
    All: '',
    Assigned: '',
    Unassigned: '',
};
export const USER_CALL_ROUTING_BEHAVIORS = Object.keys(_USER_CALL_ROUTING_BEHAVIORS);
export const userCallRoutingBehaviorValidator = exactMatchValidator(USER_CALL_ROUTING_BEHAVIORS);
export const userFieldRedactionsValidator = objectAnyFieldsValidator(listOfStringsValidatorEmptyOk);
export const userUIRestrictionsValidator = objectValidator({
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
export const portalSchemaRestrictionsValidator = objectValidator({
    disableEditContent: booleanValidatorOptional,
    disableEditTheming: booleanValidatorOptional,
    disableEditSnippets: booleanValidatorOptional,
}, { emptyOk: true });
const externalChatGPTMessageValidator = objectValidator({
    role: exactMatchValidator(['assistant', 'user']),
    content: stringValidator5000,
});
export const externalChatGPTMessagesValidator = listValidator(externalChatGPTMessageValidator);
export const sharedEnduserProfileViewBlockFields = {
    width: stringValidator1000Optional,
    maxHeight: numberValidatorOptional,
};
export const enduserProfileViewBlockValidator = orValidator({
    "Field Group": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Field Group']),
        info: objectValidator({
            title: stringValidator100,
            fields: listOfStringsValidator,
            displayFields: listValidatorOptionalOrEmptyOk(objectValidator({
                field: stringValidator,
                display: stringValidator,
            }))
        }),
    }),
    "Form Responses": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Form Responses']),
        info: objectValidator({
            title: stringValidator100,
            formId: mongoIdStringOptional,
            fieldIds: listOfMongoIdStringValidatorEmptyOk,
            showAllForms: booleanValidatorOptional,
            expandable: booleanValidatorOptional,
        }),
    }),
    "Zus Encounters": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Zus Encounters']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "Files": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Files']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "Tickets": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Tickets']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "Events": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Events']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "Labs": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Labs']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "Medications": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Medications']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "Diagnoses": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Diagnoses']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "Timeline": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Timeline']),
        info: objectValidator({
            title: stringValidator100,
            filterTo: listOfStringsValidatorOptionalOrEmptyOk,
        }),
    }),
    "Shared Content": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['Shared Content']),
        info: objectValidator({
            title: stringValidator100,
        }),
    }),
    "iFrame": objectValidator({
        ...sharedEnduserProfileViewBlockFields,
        type: exactMatchValidator(['iFrame']),
        info: objectValidator({
            title: stringValidator100,
            url: stringValidator5000,
            height: positiveNumberValidator,
        }),
    }),
});
export const enduserProfileViewBlocksValidator = listValidator(enduserProfileViewBlockValidator);
export const customDashboardBlockValidator = objectValidator({
    type: stringValidator100,
    info: objectAnyFieldsAnyValuesValidator,
    colSpan: numberValidatorOptional,
    rowSpan: numberValidatorOptional,
    responsive: objectAnyFieldsAnyValuesValidator,
    style: objectAnyFieldsAnyValuesValidator,
}, { emptyOk: true });
export const customDashboardBlocksValidator = listValidatorEmptyOk(customDashboardBlockValidator);
const insuranceValidator = objectValidator({
    name: stringValidator100,
});
export const insurancesValidator = listValidator(insuranceValidator);
export const phoneTreeEventValidator = orValidator({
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
export const phoneTreeEventsValidator = listValidatorEmptyOk(phoneTreeEventValidator);
export const phonePlaybackValidator = orValidator({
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
export const phonePlaybackValidatorOptional = orValidator({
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
export const phoneTreeActionValidator = orValidator({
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
            inputModifier: (o) => {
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
export const phoneTreeNodeValidator = objectValidator({
    id: stringValidator100,
    action: phoneTreeActionValidator,
    events: phoneTreeEventsValidator,
    flowchartUI: flowchartUIValidator,
});
export const phoneTreeNodesValidator = listValidatorEmptyOk(phoneTreeNodeValidator);
const _PHONE_TREE_ENDUSER_CONDITIONS = {
    All: '',
    Unassigned: '',
};
export const PHONE_TREE_ENDUSER_CONDITIONS = Object.keys(_PHONE_TREE_ENDUSER_CONDITIONS);
export const phoneTreeEnduserConditionValidator = exactMatchValidator(PHONE_TREE_ENDUSER_CONDITIONS);
export const formCustomizationValidator = objectValidator({
    publicFormHTMLDescription: stringValidator5000OptionalEmptyOkay, // all strings should be optional or empty ok!
    publicFormSubmitHTMLDescription: stringValidator5000OptionalEmptyOkay, // all strings should be optional or empty ok!
    publicLabelPrefix: stringValidator5000OptionalEmptyOkay, // all strings should be optional or empty ok!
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
    primaryColor: stringValidatorOptionalEmptyOkay, // Custom primary/accent color
    secondaryColor: stringValidatorOptionalEmptyOkay, // Custom secondary color
    showLogoOnIntakePage: booleanValidatorOptional,
    logoAlignment: exactMatchValidatorOptional(['left', 'center', 'right']),
});
export const languageValidator = objectValidator({
    displayName: stringValidator100,
    iso6391: stringValidator100,
});
export const tableViewColumnsValidator = listValidatorEmptyOk(objectValidator({
    field: stringValidator100,
    width: numberValidatorOptional,
    type: stringValidatorOptionalEmptyOkay,
    wrap: stringValidatorOptional,
}));
export const formFieldCalloutConditionsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    comparison: exactMatchValidator(['Equals']),
    value: stringValidator1000,
}));
export const endusersReportQueriesValidator = objectAnyFieldsValidator(objectValidator({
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
export const formResponsesReportQueriesValidator = objectAnyFieldsValidator(objectValidator({
    groupBy: stringValidatorOptional,
    range: dateRangeOptionalValidator,
    submittedAtRange: dateRangeOptionalValidator,
    answers: listOfStringsValidatorOptionalOrEmptyOk,
    submittedAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
    mmddyyyyRangeField: stringValidatorOptional,
    createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
}));
export const phoneCallsReportQueriesValidator = objectAnyFieldsValidator(objectValidator({
    groupBy: stringValidatorOptional,
    range: dateRangeOptionalValidator,
    createdAtBuckets: listValidatorOptionalOrEmptyOk(dateValidator),
    mmddyyyyRangeField: stringValidatorOptional,
}));
/** @deprecated Use is_valid_mm_dd_yyyy instead — it validates days-in-month and leap years */
// duped in react components, forms, hooks
export const isDateString = (_s = '') => {
    const s = _s.trim();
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
export const is_valid_mm_dd_yyyy = (_s = '') => {
    const s = _s.trim();
    if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
        return false;
    }
    const [mm, dd, yyyy] = s.split('-').map(v => parseInt(v));
    if (mm === 0 || mm > 12)
        return false;
    if (dd === 0 || dd > 31)
        return false;
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (mm === 2 && (yyyy % 4 === 0 && (yyyy % 100 !== 0 || yyyy % 400 === 0))) {
        daysInMonth[1] = 29;
    }
    if (dd > daysInMonth[mm - 1])
        return false;
    return true;
};
export const imageAttachmentValidator = objectValidator({
    type: stringValidator,
    url: stringValidator,
});
export const mmsMessageValidator = objectValidator({
    message: stringValidator1000,
    sender: mongoIdStringRequired,
    timestamp: nonNegNumberValidator,
    images: listValidatorOptionalOrEmptyOk(imageAttachmentValidator),
    logOnly: booleanValidatorOptional,
});
export const mmsMessagesValidator = listValidatorEmptyOk(mmsMessageValidator);
export const groupMMSUserStateValidator = objectValidator({
    numUnread: nonNegNumberValidator,
    id: stringValidator,
    markedUnread: booleanValidatorOptional,
});
export const groupMMSUserStatesValidator = listValidatorOptionalOrEmptyOk(groupMMSUserStateValidator);
const sortingFieldValidator = objectValidator({
    ascending: booleanValidator,
    field: stringValidator1000,
    type: exactMatchValidator(['date', 'number', 'string'])
});
export const sortingFieldsValidator = listValidatorEmptyOk(sortingFieldValidator);
const _DIAGNOSIS_TYPES = {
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
export const DIAGNOSIS_TYPES = Object.keys(_DIAGNOSIS_TYPES);
export const diagnosisTypeValidator = exactMatchValidator(DIAGNOSIS_TYPES);
export const candidProcedureCodeValidator = objectValidator({
    code: stringValidator,
    quantity: numberValidator,
    units: exactMatchValidator(["MJ", "UN"]),
});
export const diagnosisValidator = objectValidator({
    type: diagnosisTypeValidator,
    code: stringValidator,
    procedureCodes: listValidatorOptionalOrEmptyOk(candidProcedureCodeValidator),
    modifiers: listOfStringsValidatorOptionalOrEmptyOk,
});
export const diagnosesValidator = listValidator(diagnosisValidator);
const enduserProfileWebhookValidator = objectValidator({
    label: stringValidator,
    url: stringValidator,
    method: exactMatchValidator(['Link', 'POST'], { isOptional: true })
});
export const enduserProfileWebhooksValidator = listValidatorEmptyOk(enduserProfileWebhookValidator);
export const syncDirectionValidator = exactMatchValidator(['Bidirectional', 'From Tellescope', 'To Tellescope']);
export const fieldSyncValidator = objectValidator({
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
export const fieldsSyncValidator = listValidatorEmptyOk(fieldSyncValidator);
export const athenaSubscriptionTypeValidator = exactMatchValidator(['patients', 'appointments', 'orders', 'chart/healthhistory/problems', 'obepisode']);
export const athenaSubscriptionValidator = objectValidator({
    type: athenaSubscriptionTypeValidator,
    frequencyInMinutes: nonNegNumberValidator,
    lastSyncedAt: dateValidator,
});
export const athenaSubscriptionsValidator = listValidatorEmptyOk(athenaSubscriptionValidator);
export const fieldMappingValidator = objectValidator({
    field: stringValidator250,
    externalField: stringValidator250,
    type: stringValidator100,
});
export const fieldMappingsValidator = listValidatorEmptyOk(fieldMappingValidator);
export const analyticsFrameGroupingCategoryValidator = objectValidator({
    category: stringValidator250,
    keys: listOfStringsValidatorEmptyOk,
});
export const analyticsFrameGroupingCategoriesValidator = listValidatorEmptyOk(analyticsFrameGroupingCategoryValidator);
export const bookingRestrictionsByTemplateValidator = listValidatorEmptyOk(objectValidator({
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
export const enduserDiagnosisValidator = objectValidator({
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
export const recordProgramsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    name: stringValidator100,
}));
// the programs an organization offers, and the statuses each one allows. The registry the editors
// select from; it does not constrain what an API client can store on a record.
export const organizationProgramsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    name: stringValidator100,
    // 100 to match EnduserProgram.status: a longer configured status would be selectable in the drawer
    // and then rejected by the enduser save
    statuses: listValidatorOptionalOrEmptyOk(stringValidator100),
}));
// the enduser's own programs additionally map to the device ids that report for that program
export const enduserProgramsValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    name: stringValidator100,
    deviceIds: listOfStringsValidatorOptionalOrEmptyOk,
    status: stringValidator100Optional,
}));
// Organization.fromPhoneRules. phoneNumber is checked as a phone number only: whether it is one of
// the organization's shared numbers is decided when a rule is evaluated (a number released later
// simply stops applying), not here. The patient condition is stored as authored, but must be blank
// ({} or unset: matches any patient) or a compound filter that is well-formed at every depth, because
// evaluate_conditional_logic treats an unrecognised node anywhere in the tree as a match and first-match
// routing would then send everyone from that rule's number. resolve_from_phone_rule applies the same
// check to rules already stored.
export const MAX_FROM_PHONE_RULES = 100;
const fromPhoneRuleEnduserConditionValidator = {
    // '' (build_validator's optional-field passthrough) is stored as unset, i.e. blank: the resolver treats
    // only unset and {} as blank, and anything else that is not a well-formed filter as matching nobody
    validate: ((o = {}) => {
        const validate = build_validator((condition) => {
            if (typeof condition !== 'object' || condition === null || Array.isArray(condition)) {
                throw new Error("Patient condition must be an object");
            }
            if (object_is_empty(condition))
                return condition;
            if (!is_well_formed_compound_filter(condition)) {
                throw new Error("Invalid patient condition: every group must be a non-empty $and / $or list, and every condition a single field");
            }
            return condition;
        }, { ...o, isOptional: true, isObject: true, listOf: false });
        return (value) => value === '' ? undefined : validate(value);
    }),
    getExample: () => `{ "$and": [{ "condition": { "fname": "Jane" } }] }`,
    getType: () => `{ }`,
};
const fromPhoneRulesListValidator = listValidatorOptionalOrEmptyOk(objectValidator({
    phoneNumber: phoneValidator,
    userCondition: objectValidator({
        tags: listOfStringsWithQualifierValidatorOptionalValuesEmptyOkay,
    }, { isOptional: true }),
    enduserCondition: fromPhoneRuleEnduserConditionValidator,
}));
// every Journey / reminder SMS walks the list, and it travels with the organization record
export const fromPhoneRulesValidator = {
    validate: ((o) => {
        const validate = fromPhoneRulesListValidator.validate(o);
        return (value) => {
            if (Array.isArray(value) && value.length > MAX_FROM_PHONE_RULES) {
                throw new Error(`At most ${MAX_FROM_PHONE_RULES} phone number routing rules are allowed`);
            }
            return validate(value);
        };
    }),
    getExample: fromPhoneRulesListValidator.getExample,
    getType: fromPhoneRulesListValidator.getType,
};
export const recentViewerValidator = objectValidator({
    id: stringValidator100,
    at: dateValidator,
});
export const recentViewersValidator = listValidatorOptionalOrEmptyOk(recentViewerValidator);
export const outOfOfficeBlockValidator = objectValidator({
    from: dateValidator,
    to: dateValidator,
    autoreplyText: stringValidator5000,
});
export const outOfOfficeBlocksValidator = listValidatorEmptyOk(outOfOfficeBlockValidator);
export const userOutOfOfficeValidator = objectValidator({
    userId: mongoIdStringRequired,
    startTimeInMS: nonNegNumberValidator,
    endTimeInMS: nonNegNumberValidator,
});
export const userOutOfOfficesValidator = listValidatorEmptyOk(userOutOfOfficeValidator);
export const emailCCValidator = objectValidator({
    email: emailValidator,
    name: stringValidatorOptional,
});
export const listOfEmailCCsValidator = listValidatorOptionalOrEmptyOk(emailCCValidator);
//# sourceMappingURL=validation.js.map