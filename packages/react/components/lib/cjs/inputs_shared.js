"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserAndEnduserSelector = exports.DatabaseRecordSearch = exports.DatabaseSearch = exports.AppointmentBookingPagesSearch = exports.AppointmentLocationSearch = exports.CalendarEventTemplatesSearch = exports.ContentSearch = exports.MessageTemplateSnippetSearch = exports.EnduserOrUserSearch = exports.OrganizationSearch = exports.UserSearch = exports.ForumSearch = exports.TemplateSearch = exports.JourneySearch = exports.AutomationTriggerSearch = exports.FormGroupSearch = exports.FormSearch = exports.NotificationSearch = exports.TicketQueueSearch = exports.CallHoldQueueSearch = exports.DiagnosisCodeSearch = exports.AllergyCodeSearch = exports.WaitlistSearch = exports.SuggestedContactSearch = exports.FileSearch = exports.FaxSearch = exports.PrescriptionRoutesSearch = exports.EnduserOrdersSearch = exports.ENDUSER_ORDERS_SEARCH_FILTER_KEY = exports.TicketSearch = exports.TICKET_SEARCH_FILTER_KEY = exports.ChatRoomSearch = exports.CHAT_ROOM_SEARCH = exports.EnduserSearch = exports.ModelSearchInput = exports.performBulkAction = exports.filter_for_query = exports.record_matches_for_query = exports.record_field_matches_query = exports.useFilters = exports.apply_filters = exports.filter_setter_for_key = exports.useFiltersV2 = exports.remove_inactive_filters = exports.apply_mongodb_style_filter = exports.mongo_db_filter_to_list_of_strings_with_qualifier = exports.list_of_strings_with_qualifier_to_mongodb_filter = exports.mongo_db_filter_to_enduser_condition = exports.enduser_condition_to_mongodb_filter = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const types_utilities_1 = require("@tellescope/types-utilities");
const utilities_1 = require("@tellescope/utilities");
const constants_1 = require("@tellescope/constants");
const hooks_1 = require("./hooks");
const _1 = require(".");
const validation_1 = require("@tellescope/validation");
const enduser_condition_to_mongodb_filter = (condition, customFields) => {
    if (!condition) {
        return condition;
    }
    if (condition.$and) {
        return { $and: condition.$and.map((v) => (0, exports.enduser_condition_to_mongodb_filter)(v, customFields)) };
    }
    if (condition.$or) {
        return { $or: condition.$or.map((v) => (0, exports.enduser_condition_to_mongodb_filter)(v, customFields)) };
    }
    if (condition.$nor) {
        return { $nor: condition.$nor.map((v) => (0, exports.enduser_condition_to_mongodb_filter)(v, customFields)) };
    }
    if (condition.$not) {
        return { $not: (0, exports.enduser_condition_to_mongodb_filter)(condition.$not, customFields) };
    }
    if (condition && typeof condition === 'object' && condition.constructor === Object) {
        const updated = {};
        for (const [_key, _value] of Object.entries(condition)) {
            const key = customFields.includes(_key) ? `fields.${_key}` : _key;
            const value = (0, exports.enduser_condition_to_mongodb_filter)(_value, customFields);
            // console.log(key, _value, value)
            if (key === 'condition') {
                const toReturn = (0, exports.enduser_condition_to_mongodb_filter)(value, customFields);
                delete updated.condition;
                return toReturn;
            } // base case is comparison to value, so just return it
            // journeys currently have a special ui/syntax in filter
            if (key === 'Journeys') {
                if ((typeof (value === null || value === void 0 ? void 0 : value.$in)) === 'string') {
                    return { [`journeys.${value.$in}`]: { $exists: true } };
                }
                else if ((typeof (value === null || value === void 0 ? void 0 : value.$nin)) === 'string') {
                    return { [`journeys.${value.$nin}`]: { $exists: false } };
                }
            }
            // programs have a special ui/syntax in filter, like journeys: one key carrying a program name and
            // (optionally) the status that same program must be in. $elemMatch is what binds the two to a
            // single entry — a 'programs.name' + 'programs.status' pair would also match a patient whose name
            // matched one program and whose status matched a different one.
            if (key === 'Programs') {
                const v = value;
                const inName = typeof (v === null || v === void 0 ? void 0 : v.$in) === 'string' ? v.$in : undefined;
                const ninName = typeof (v === null || v === void 0 ? void 0 : v.$nin) === 'string' ? v.$nin : undefined;
                const name = inName !== undefined ? inName : ninName;
                const status = (typeof (v === null || v === void 0 ? void 0 : v.$status) === 'string' && v.$status) ? v.$status : undefined;
                if (name !== undefined) {
                    // a blank name is an unconfigured condition: match nobody in either direction, which is what
                    // evaluate_conditional_logic_for_enduser_fields does for the same value
                    if (!name)
                        return { 'programs.name': { $in: [] } };
                    if (inName !== undefined) {
                        return status
                            ? { programs: { $elemMatch: { name, status } } }
                            : { 'programs.name': name };
                    }
                    return status
                        ? { programs: { $not: { $elemMatch: { name, status } } } }
                        : { 'programs.name': { $ne: name } };
                }
            }
            if (key === 'Healthie ID') {
                // $setSet ($nin null, '')
                if (value === null || value === void 0 ? void 0 : value.$nin)
                    return { $or: [{ source: constants_1.HEALTHIE_TITLE, externalId: { $nin: [null, ''] } }, { 'references.type': constants_1.HEALTHIE_TITLE }] };
                // $isNotSet ($in null, '')
                if (value === null || value === void 0 ? void 0 : value.$in)
                    return { $and: [{ source: { $ne: constants_1.HEALTHIE_TITLE } }, { 'references.type': { $ne: constants_1.HEALTHIE_TITLE } }] };
            }
            // ensure to parse string to number values
            if (key === 'height') {
                return {
                    'height.value': (0, utilities_1.replace_keys_and_values_in_object)(value, v => typeof v === 'string' && !v.startsWith('$') ? parseFloat(v) : v)
                };
            }
            if (key === 'weight') {
                return {
                    'weight.value': (0, utilities_1.replace_keys_and_values_in_object)(value, v => typeof v === 'string' && !v.startsWith('$') ? parseFloat(v) : v)
                };
            }
            if (key === "relationships") {
                return {
                    'relationships.type': value
                };
            }
            // case for isSet and isNotSet includes empty string as unset value
            if (key === '$isSet') {
                updated.$nin = [null, '', []];
            }
            else if (key === '$isNotSet') {
                updated.$in = [null, '', []];
            }
            else if (key === '$contains') {
                updated.$regex = value;
            }
            else if (key === '$doesNotContain') {
                updated.$not = { $regex: value };
            }
            else if (key === '$before') {
                updated.$lt = value;
            }
            else if (key === '$after') {
                updated.$gt = value;
            }
            else {
                updated[key] = value;
            }
        }
        return updated;
    }
    return condition;
};
exports.enduser_condition_to_mongodb_filter = enduser_condition_to_mongodb_filter;
/**
 * Inverse of the `Programs` case in enduser_condition_to_mongodb_filter. Returns the builder-side value
 * for a stored programs filter, or undefined when this is not one. Skipping this fails silently: a saved
 * filter keeps querying correctly but renders blank the next time the condition builder is opened.
 */
const programs_filter_to_enduser_condition = (key, value) => {
    var _a;
    const from_elem_match = (operator, match) => {
        if (!match || typeof match !== 'object' || typeof match.name !== 'string')
            return undefined;
        return {
            [operator]: match.name,
            ...((typeof match.status === 'string' && match.status) ? { $status: match.status } : {}),
        };
    };
    if (key === 'programs' && value && typeof value === 'object') {
        if (value.$elemMatch)
            return from_elem_match('$in', value.$elemMatch);
        if ((_a = value.$not) === null || _a === void 0 ? void 0 : _a.$elemMatch)
            return from_elem_match('$nin', value.$not.$elemMatch);
        return undefined;
    }
    if (key === 'programs.name') {
        if (typeof value === 'string')
            return { $in: value };
        if (value && typeof value === 'object') {
            if (typeof value.$ne === 'string')
                return { $nin: value.$ne };
            // the match-nothing filter a blank (unconfigured) program name serialises to
            if (Array.isArray(value.$in) && value.$in.length === 0)
                return { $in: '' };
        }
    }
    return undefined;
};
const mongo_db_filter_to_enduser_condition = (filter) => {
    var _a;
    var _b;
    if (!filter) {
        return filter;
    }
    if ((0, utilities_1.objects_equivalent)(filter, {
        "$and": [
            {
                "source": {
                    "$ne": "Healthie"
                }
            },
            {
                "references.type": {
                    "$ne": "Healthie"
                }
            }
        ]
    })) {
        return { condition: { 'Healthie ID': { $isNotSet: 'Value' } } };
    }
    if ((0, utilities_1.objects_equivalent)(filter, {
        "$or": [
            {
                "source": "Healthie",
                "externalId": {
                    "$nin": [
                        null,
                        ""
                    ]
                }
            },
            {
                "references.type": "Healthie"
            }
        ]
    })) {
        return { condition: { 'Healthie ID': { $isSet: 'Value' } } };
    }
    if (filter.$and) {
        return { $and: filter.$and.map((v) => (0, exports.mongo_db_filter_to_enduser_condition)(v)) };
    }
    if (filter.$or) {
        return { $or: filter.$or.map((v) => (0, exports.mongo_db_filter_to_enduser_condition)(v)) };
    }
    if (filter.$nor) {
        return { $nor: filter.$nor.map((v) => (0, exports.mongo_db_filter_to_enduser_condition)(v)) };
    }
    if (filter.$not) {
        return { $not: (0, exports.mongo_db_filter_to_enduser_condition)(filter.$not) };
    }
    if (filter && typeof filter === 'object' && filter.constructor === Object) {
        if ((0, utilities_1.object_is_empty)(filter))
            return filter;
        const updated = { condition: {} };
        for (const [_key, value] of Object.entries(filter)) {
            if (_key === 'programs' || _key === 'programs.name') {
                const programsCondition = programs_filter_to_enduser_condition(_key, value);
                if (programsCondition) {
                    updated.condition['Programs'] = programsCondition;
                    continue;
                }
            }
            const key = ((typeof _key === 'string' && _key.startsWith('fields.')) ? _key.replace('fields.', '')
                : _key === 'height.value' ? 'height'
                    : _key === 'weight.value' ? 'weight'
                        : _key === 'relationships.type' ? 'relationships'
                            : _key);
            if (value && typeof value === 'object' && value.constructor === Object) {
                updated.condition[key] = {};
                if (Object.keys(value)[0] === '$exists') {
                    if (key.startsWith('journeys.')) {
                        // journeys currently have a special ui/syntax in filter
                        updated.condition['Journeys'] = { [value.$exists ? '$in' : '$nin']: key.split('.')[1] };
                    }
                    else if (value.$exists) {
                        updated.condition[key]['$isSet'] = "Value";
                    }
                    else {
                        updated.condition[key]['$isNotSet'] = "Value";
                    }
                }
                // case for isSet and isNotSet includes empty string as unset value
                else if (Array.isArray(value.$in) && value.$in.length === 3 && value.$in.includes(null) && value.$in.includes('') && value.$in.find((v) => Array.isArray(v) && v.length === 0)) {
                    updated.condition[key]['$isNotSet'] = "Value";
                }
                else if (Array.isArray(value.$nin) && value.$nin.length === 3 && value.$nin.includes(null) && value.$nin.includes('') && value.$nin.find((v) => Array.isArray(v) && v.length === 0)) {
                    updated.condition[key]['$isSet'] = "Value";
                }
                else if (Object.keys(value)[0] === '$gt' && (value.$gt instanceof Date || (0, utilities_1.is_full_iso_string_heuristic)(value.$gt) || value.$gt === '$now')) {
                    updated.condition[key]['$after'] = value.$gt;
                }
                else if (Object.keys(value)[0] === '$lt' && (value.$lt instanceof Date || (0, utilities_1.is_full_iso_string_heuristic)(value.$lt) || value.$lt === '$now')) {
                    updated.condition[key]['$before'] = value.$lt;
                }
                else if (Object.keys(value)[0] === '$regex') {
                    updated.condition[key]['$contains'] = value.$regex;
                }
                else if (Object.keys(value)[0] === '$not' && ((_a = Object.keys((_b = value.$not) !== null && _b !== void 0 ? _b : {})) === null || _a === void 0 ? void 0 : _a[0]) === '$regex') {
                    updated.condition[key]['$doesNotContain'] = value.$not.$regex;
                }
                else {
                    updated.condition[key] = value;
                }
            }
            else {
                updated.condition[key] = value;
            }
        }
        return updated;
    }
    return filter;
};
exports.mongo_db_filter_to_enduser_condition = mongo_db_filter_to_enduser_condition;
const list_of_strings_with_qualifier_to_mongodb_filter = (tags) => {
    if ((tags === null || tags === void 0 ? void 0 : tags.qualifier) === 'All Of') {
        return { $all: tags.values || [] };
    }
    return { $in: (tags === null || tags === void 0 ? void 0 : tags.values) || [] };
};
exports.list_of_strings_with_qualifier_to_mongodb_filter = list_of_strings_with_qualifier_to_mongodb_filter;
const mongo_db_filter_to_list_of_strings_with_qualifier = (filter) => {
    const defaultValue = { qualifier: 'One Of', values: [] };
    if (!filter) {
        return defaultValue;
    }
    if (filter.$all) {
        return { values: filter.$all, qualifier: 'All Of' };
    }
    if (filter.$in) {
        return { values: filter.$in, qualifier: 'One Of' };
    }
    return defaultValue;
};
exports.mongo_db_filter_to_list_of_strings_with_qualifier = mongo_db_filter_to_list_of_strings_with_qualifier;
const apply_mongodb_style_filter = (data, filter, options) => {
    const matchesFilter = (item, filter) => {
        if (!options.showArchived && (item === null || item === void 0 ? void 0 : item.archivedAt))
            return false;
        for (const [key, condition] of Object.entries(filter)) {
            if (key === "$and") {
                if (!Array.isArray(condition) || !condition.every((subFilter) => matchesFilter(item, subFilter))) {
                    return false;
                }
            }
            else if (key === "$or") {
                if (!Array.isArray(condition) || !condition.some((subFilter) => matchesFilter(item, subFilter))) {
                    return false;
                }
            }
            else if (key === "$nor") {
                if (!Array.isArray(condition) || condition.some((subFilter) => matchesFilter(item, subFilter))) {
                    return false;
                }
            }
            else if (key === "$not") {
                if (typeof condition !== "object" || matchesFilter(item, condition)) {
                    return false;
                }
            }
            else {
                const value = (0, utilities_1.value_for_dotted_key)(item, key, { handleArray: true });
                // console.log('checking value', key, value, condition)
                // to be consistent with mongodb, $in/$nin should match null and undefined
                const modifyArrayOperandForNull = (v) => ([
                    ...v,
                    ...(v.includes(null) ? [undefined] : []),
                ]);
                if (Array.isArray(value)) {
                    if (typeof condition === "object" && condition !== null) {
                        for (const [operator, operand] of Object.entries(condition)) {
                            // handle empty array
                            if (Array.isArray(value) && value.length === 0) {
                                if (operator === '$eq' && Array.isArray(operand) && operand.length === 0) {
                                    continue;
                                }
                                if (operator === '$ne' && Array.isArray(operand) && operand.length === 0) {
                                    return false;
                                }
                                if (Array.isArray(operand) && operand.find(a => Array.isArray(a) && a.length === 0)) {
                                    if (operator === '$in') {
                                        continue;
                                    }
                                    if (operator === '$nin') {
                                        return false;
                                    }
                                }
                            }
                            if (operator === '$eq' && !value.includes(operand))
                                return false;
                            if (operator === '$ne' && value.includes(operand))
                                return false;
                            if (operator === "$in" && Array.isArray(operand) && !modifyArrayOperandForNull(operand).some((o) => value.includes(o)))
                                return false;
                            if (operator === "$nin" && Array.isArray(operand) && modifyArrayOperandForNull(operand).some((o) => value.includes(o)))
                                return false;
                            if (operator === "$all" && Array.isArray(operand) && !operand.every((o) => value.includes(o)))
                                return false;
                            if (operator === '$all' && condition.length === 0)
                                return false;
                            if (operator === '$all' && Array.isArray(operand) && operand.length === 0)
                                return false;
                            if (operator === "$size" && value.length !== operand)
                                return false;
                            if (operator === '$exists' && operand === false)
                                return false;
                        }
                    }
                    else {
                        if (!value.includes(condition))
                            return false;
                    }
                }
                else {
                    if (typeof condition === "object" && condition !== null) {
                        for (const [operator, operand] of Object.entries(condition)) {
                            const numberValue = ((0, utilities_1.is_full_iso_string_heuristic)(value === null || value === void 0 ? void 0 : value.toString())
                                ? new Date(value).getTime()
                                : parseFloat(value));
                            const parsedOperandForNumber = ((0, utilities_1.is_full_iso_string_heuristic)(operand === null || operand === void 0 ? void 0 : operand.toString())
                                ? new Date(operand).getTime()
                                : operand === '$now'
                                    ? new Date().getTime()
                                    : parseFloat(operand));
                            if (operator === "$eq" && value !== operand)
                                return false;
                            if (operator === "$ne" && value === operand)
                                return false;
                            if (operator === "$in" && (!Array.isArray(operand) || !(modifyArrayOperandForNull(operand).includes(value))))
                                return false;
                            if (operator === "$nin" && !(Array.isArray(operand) && !modifyArrayOperandForNull(operand).includes(value)))
                                return false;
                            if (operator === "$exists" && ((operand && value === undefined) || (!operand && value !== undefined)))
                                return false;
                            if (operator === "$regex" && !(typeof value === "string" && new RegExp(operand).test(value)))
                                return false;
                            if (operator === "$gt" && (numberValue <= parseFloat(parsedOperandForNumber) || isNaN(numberValue) || numberValue === null || numberValue === undefined))
                                return false;
                            if (operator === "$gte" && (numberValue < parseFloat(parsedOperandForNumber) || isNaN(numberValue) || numberValue === null || numberValue === undefined))
                                return false;
                            if (operator === "$lt" && (numberValue >= parseFloat(parsedOperandForNumber) || isNaN(numberValue) || numberValue === null || numberValue === undefined))
                                return false;
                            if (operator === "$lte" && (numberValue > parseFloat(parsedOperandForNumber) || isNaN(numberValue) || numberValue === null || numberValue === undefined))
                                return false;
                            // only valid for lists, shoujld return false by default
                            if (operator === '$all')
                                return false;
                        }
                    }
                    else {
                        if (value !== condition)
                            return false;
                    }
                }
            }
        }
        return true;
    };
    try {
        return data.filter(item => matchesFilter(item, filter));
    }
    catch (err) {
        console.error("Filter error:", err);
    }
    return data;
};
exports.apply_mongodb_style_filter = apply_mongodb_style_filter;
const remove_inactive_filters = (filters) => (filters.map(f => {
    // gpt4o
    const cleanedFilter = Object.entries(f).reduce((acc, [key, value]) => {
        if (key === "$and" || key === "$or") {
            const subFilters = Array.isArray(value) ? value.filter(sub => Object.keys(sub).length > 0) : [];
            if (subFilters.length > 0) {
                acc[key] = subFilters;
            }
        }
        else if (key === "$in" || key === "$all") {
            if (Array.isArray(value) && value.length > 0) {
                acc[key] = value;
            }
        }
        else if (key === "$exists" || key === "$not") {
            acc[key] = value;
        }
        else if (typeof value === "object" && value !== null) {
            const nestedFilter = (0, exports.remove_inactive_filters)([value])[0];
            if (nestedFilter && Object.keys(nestedFilter).length > 0) {
                acc[key] = nestedFilter;
            }
        }
        else {
            acc[key] = value;
        }
        return acc;
    }, {});
    return Object.keys(cleanedFilter).length > 0 ? cleanedFilter : null;
})
    .filter(v => v && !(0, utilities_1.object_is_empty)(v)));
exports.remove_inactive_filters = remove_inactive_filters;
const useFiltersV2 = (args) => {
    const { onFilterChange, reload, memoryId, initialFilters, showArchived } = args !== null && args !== void 0 ? args : {};
    const loadFilters = (0, react_1.useCallback)(() => (initialFilters || (memoryId
        ? ((0, utilities_1.safeJSONParse)((0, utilities_1.read_local_storage)(memoryId)) || {})
        : {})), [initialFilters, memoryId]);
    const [filters, setFilters] = react_1.default.useState(loadFilters());
    const didReloadRef = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(() => {
        if (!reload)
            return;
        if (didReloadRef.current)
            return;
        didReloadRef.current = true;
        setFilters(loadFilters);
    }, [reload, loadFilters]);
    (0, react_1.useEffect)(() => {
        if (!memoryId)
            return;
        (0, utilities_1.update_local_storage)(memoryId, JSON.stringify(filters));
    }, [filters, memoryId]);
    const prevFilterRef = react_1.default.useRef(filters);
    (0, react_1.useEffect)(() => {
        if (!onFilterChange)
            return;
        if ((0, utilities_1.objects_equivalent)(prevFilterRef.current, filters))
            return;
        prevFilterRef.current = filters;
        onFilterChange(filters);
    }, [filters, onFilterChange]);
    const mdbFilter = (0, react_1.useMemo)(() => ({
        $and: (0, exports.remove_inactive_filters)(Object.values(filters))
    }), [filters]);
    const applyFilters = (0, react_1.useCallback)(((data) => (0, exports.apply_mongodb_style_filter)(data, mdbFilter, { showArchived: !!showArchived })), [mdbFilter, showArchived]);
    return {
        mdbFilter,
        filters,
        setFilters,
        applyFilters,
        activeFilterCount: Object.values(filters).filter(f => !!f.filter).length
    };
};
exports.useFiltersV2 = useFiltersV2;
/* FILTER / SEARCH */
const filter_setter_for_key = (key, setFilters) => (f) => setFilters(fs => ({ ...fs, [key]: { ...fs === null || fs === void 0 ? void 0 : fs[key], filter: f } }));
exports.filter_setter_for_key = filter_setter_for_key;
const apply_filters = (fs, data) => {
    let shouldSort = false;
    const scored = [];
    const filtered = data.filter(d => {
        let totalScore = 0;
        for (const f of Object.values(fs)) {
            if (!(f === null || f === void 0 ? void 0 : f.filter))
                continue;
            const score = f.filter(d);
            if (score === 0)
                return false;
            totalScore += score;
        }
        if (totalScore > 1) {
            shouldSort = true;
            scored.push({
                score: totalScore,
                value: d,
            });
        }
        return true;
    });
    return (shouldSort
        ? scored.sort((v1, v2) => v2.score - v1.score).map(v => v.value)
        : filtered);
};
exports.apply_filters = apply_filters;
const useFilters = (args) => {
    const { onFilterChange, reload, memoryId, initialFilters, deserialize, showArchived, } = args !== null && args !== void 0 ? args : {};
    if (memoryId && !deserialize)
        console.warn("memoryId provided without deserialize");
    const [filters, setFilters] = react_1.default.useState(initialFilters || ((memoryId && deserialize)
        ? deserialize(((0, utilities_1.safeJSONParse)((0, utilities_1.read_local_storage)(memoryId)) || {}))
        : {}));
    const didReloadRef = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(() => {
        if (!reload)
            return;
        if (didReloadRef.current)
            return;
        didReloadRef.current = true;
        setFilters(initialFilters || ((memoryId && deserialize)
            ? deserialize(((0, utilities_1.safeJSONParse)((0, utilities_1.read_local_storage)(memoryId)) || {}))
            : {}));
    }, [reload, initialFilters, memoryId, deserialize]);
    (0, react_1.useEffect)(() => {
        if (!memoryId)
            return;
        (0, utilities_1.update_local_storage)(memoryId, JSON.stringify(filters));
    }, [filters, memoryId]);
    const prevFilterRef = react_1.default.useRef(filters);
    (0, react_1.useEffect)(() => {
        if (!onFilterChange)
            return;
        if ((0, utilities_1.objects_equivalent)(prevFilterRef.current, filters))
            return;
        prevFilterRef.current = filters;
        onFilterChange(filters);
    }, [filters, onFilterChange]);
    const applyFilters = (0, react_1.useCallback)(((data) => (0, exports.apply_filters)(filters, data).filter(v => (showArchived !== null && showArchived !== void 0 ? showArchived : true) ? true : !v.archivedAt)), [filters, showArchived]);
    const compoundApiFilter = (0, react_1.useMemo)(() => {
        var _a, _b;
        let toReturn = (Object.values(filters).map(f => f.apiFilter).filter(a => !!a).length === 0
            ? null
            : {});
        if (toReturn) {
            for (const f of Object.values(filters)) {
                if (!f.apiFilter)
                    continue;
                toReturn = {
                    ...toReturn,
                    filter: {
                        ...toReturn === null || toReturn === void 0 ? void 0 : toReturn.filter,
                        ...f.apiFilter.filter,
                    },
                };
                // add search when included, defaulting to most recent (tho, there should only be one)
                if ((_b = (_a = f.apiFilter) === null || _a === void 0 ? void 0 : _a.search) === null || _b === void 0 ? void 0 : _b.query) {
                    toReturn.search = f.apiFilter.search;
                }
            }
        }
        return toReturn;
    }, [filters]);
    return {
        filters,
        compoundApiFilter,
        setFilters,
        applyFilters,
        activeFilterCount: Object.values(filters).filter(f => !!f.filter).length
    };
};
exports.useFilters = useFilters;
const record_field_matches_query = (value, query) => {
    if (typeof value === 'string' && value.toUpperCase().includes(query.toUpperCase())) {
        return true;
    }
    if (typeof value === 'number' && value.toString() === query) {
        return true;
    }
    if (typeof value === 'object') {
        for (const k in value) {
            if ((0, exports.record_field_matches_query)(value[k], query)) {
                return true;
            }
        }
    }
    return false;
};
exports.record_field_matches_query = record_field_matches_query;
const record_matches_for_query = (records, query) => {
    const matches = [];
    for (const record of records) {
        for (const field in record) {
            const value = record[field];
            if (constants_1.UNSEARCHABLE_FIELDS.includes(field))
                continue;
            if ((0, exports.record_field_matches_query)(value, query)) {
                matches.push(record);
                break;
            }
        }
    }
    return matches;
};
exports.record_matches_for_query = record_matches_for_query;
const is_phone_prefix = (s) => {
    if (s.length <= 3)
        return false;
    // has ONLY numbers, (), +, - and spaces
    return /^[ 0-9()+-]+$/.test(s);
};
const filter_for_query = (query, getAdditionalFields) => {
    const baseFilter = (record) => {
        if (!record)
            return 0;
        if (query === '')
            return 1;
        const queryLC = query.toLowerCase();
        let score = 0;
        // heuristic for high priority matching against full name
        if ((record === null || record === void 0 ? void 0 : record.fname) && (record === null || record === void 0 ? void 0 : record.lname)) {
            const fullName = `${record.fname} ${record.lname}`.toLowerCase();
            if (fullName === queryLC) {
                score += 50;
            }
            else if (fullName.startsWith(queryLC)) {
                score += 25;
            }
            else if (fullName.includes(queryLC) && queryLC.length > 3) {
                score += 10;
            }
        }
        const toAdd = getAdditionalFields === null || getAdditionalFields === void 0 ? void 0 : getAdditionalFields(record);
        const joined = { ...toAdd, ...record };
        for (const field in joined) {
            const value = joined[field];
            // exact match is useful for things like id match and easy heuristic check for others
            if (value === query) {
                score += 10;
                continue;
            }
            if (constants_1.UNSEARCHABLE_FIELDS.includes(field))
                continue;
            // ensure not-null
            if (value && typeof value === 'object') {
                // recursve on nested object values
                if (Object.values(value).find(a => {
                    if (typeof a === 'string')
                        return a.toUpperCase().includes(query.toUpperCase());
                    if (typeof a === 'object')
                        return baseFilter(a);
                    return false;
                })) {
                    score += 1;
                    continue;
                }
            }
            if (typeof value !== 'string')
                continue;
            if (value.toUpperCase().includes(query.toUpperCase())) {
                score += 1;
                continue;
            }
            // for phone number search, replace human-readable entries which are not stored
            if (is_phone_prefix(query)) {
                const onlyNumbers = query.replaceAll(/[^0-9]/g, '');
                if (onlyNumbers.length >= 3 &&
                    value.toUpperCase().includes(onlyNumbers)) {
                    score += 1;
                    continue;
                }
            }
        }
        return score;
    };
    return ({
        filter: (record) => baseFilter(record),
        apiFilter: { search: { query } },
    });
};
exports.filter_for_query = filter_for_query;
const performBulkAction = async ({ allSelected, 
// apiFilter, 
applyFilters, selected, processBatch, onSuccess, fetchBatch, batchSize = 100, dontAlert, }) => {
    if (!(selected || allSelected))
        throw new Error("One of allSelected or selected is required");
    if (batchSize <= 0)
        throw new Error("batchSize must be at least 1");
    const args = (allSelected
        ? {}
        : { ids: selected });
    let successCount = 0;
    const errors = [];
    args.limit = batchSize;
    const results = [];
    const loaded = [];
    while (true) {
        const matches = await fetchBatch(args);
        if (matches.length === 0)
            break;
        loaded.push(...matches);
        const toProcess = applyFilters(matches);
        if (toProcess.length) {
            const { successCount: _successCount, error, ...result } = await processBatch(toProcess);
            results.push(result);
            if (_successCount) {
                successCount += _successCount;
            }
            if (error) {
                errors.push(error);
            }
        }
        if (matches.length < batchSize) {
            break;
        }
        args.lastId = matches[matches.length - 1].id;
    }
    if (!dontAlert && (successCount || errors.length)) {
        alert(`Success Count: ${successCount}${errors.length ? `\nErrors: ${errors.join('\n')}` : ''}`);
    }
    // clean up in case same object is reused for future queries
    delete args.lastId;
    onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(loaded);
    return results;
};
exports.performBulkAction = performBulkAction;
const ModelSearchInput = ({ filterKey, setFilters, searchAPI, onLoad, attachSearchableFields, 
// @ts-ignore remove from props if provided by mistake
activeFilterCount, 
// @ts-ignore remove from props if provided by mistake
compoundApiFilter, value, onChange, ...props }) => {
    var _a, _b, _c;
    let dontPersist = false;
    try { // may fail to load if enduser session
        const [organizationLoading] = (0, _1.useOrganization)();
        dontPersist = !!((0, _1.value_is_loaded)(organizationLoading) ? (_c = (_b = (_a = organizationLoading.value) === null || _a === void 0 ? void 0 : _a.settings) === null || _b === void 0 ? void 0 : _b.interface) === null || _c === void 0 ? void 0 : _c.dontPersistSearches : undefined);
    }
    catch (err) { }
    const cacheKey = `search-cache-${filterKey}`;
    const [_query, _setQuery] = (0, react_1.useState)(dontPersist ? '' : ((0, utilities_1.read_local_storage)(cacheKey) || ''));
    const query = value !== null && value !== void 0 ? value : _query;
    const setQuery = onChange !== null && onChange !== void 0 ? onChange : _setQuery;
    const filterOnLoadRef = (0, react_1.useRef)(!!query);
    (0, react_1.useEffect)(() => {
        (0, utilities_1.update_local_storage)(cacheKey, query);
    }, [query]);
    (0, react_1.useEffect)(() => onChange === null || onChange === void 0 ? void 0 : onChange(query), [onChange, query]);
    (0, hooks_1.useSearchAPI)({ query, searchAPI, onLoad });
    (0, react_1.useEffect)(() => {
        const t = setTimeout(() => {
            setFilters(fs => {
                var _a, _b, _c;
                return ((((_c = (_b = (_a = fs[filterKey]) === null || _a === void 0 ? void 0 : _a.apiFilter) === null || _b === void 0 ? void 0 : _b.search) === null || _c === void 0 ? void 0 : _c.query) === query && !filterOnLoadRef.current)
                    ? fs
                    : { ...fs, [filterKey]: (0, exports.filter_for_query)(query, attachSearchableFields) });
            });
            filterOnLoadRef.current = false;
        }, 50);
        return () => { clearTimeout(t); };
    }, [query, filterKey, setFilters, attachSearchableFields]);
    return ((0, jsx_runtime_1.jsx)(_1.SearchTextInput, { ...props, value: query, onChange: (s) => setQuery(s) }));
};
exports.ModelSearchInput = ModelSearchInput;
const EnduserSearch = (props) => {
    var _a, _b, _c;
    const { excludeCareTeamFromSearch, ...restProps } = props;
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements }] = (0, _1.useEndusers)();
    const [usersLoading, { findById: findUser }] = (0, _1.useUsers)();
    // wait for users to load, so that a saved query is able to match attachSearchableFields
    // only wait when users have ALL_ACCESS to ensures users can actually load
    if (((_c = (_b = (_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.access) === null || _b === void 0 ? void 0 : _b.users) === null || _c === void 0 ? void 0 : _c.read) === constants_1.ALL_ACCESS && !(0, _1.value_is_loaded)(usersLoading))
        return null;
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "endusers", ...restProps, searchAPI: async ({ search }) => {
            // handle case of formatted phone number in search bar by parsing to standard phone format and searching explicitly by phone
            // in this case, also search by generic search term in case user is intending to search by something else (e.g. externalId)
            try {
                const phone = validation_1.phoneValidator.validate()(search.query);
                if (phone) {
                    return (await Promise.all([
                        session.api.endusers.getSome({ filter: { phone } }),
                        session.api.endusers.getSome({ search }),
                    ])).flatMap(v => v);
                }
            }
            catch (err) { }
            return session.api.endusers.getSome({ search });
        }, onLoad: addLocalElements, attachSearchableFields: excludeCareTeamFromSearch ? undefined : (t => {
            var _a;
            const users = (_a = t.assignedTo) === null || _a === void 0 ? void 0 : _a.map(userId => findUser(userId, { batch: true })).filter(u => u);
            if (!(users === null || users === void 0 ? void 0 : users.length))
                return undefined;
            const toJoin = {};
            users.forEach((user, i) => {
                toJoin[`${i}fname`] = user.fname || '';
                toJoin[`${i}lname`] = user.lname || '';
                toJoin[`${i}fullname`] = `${user.fname} ${user.lname}`;
            });
            return toJoin;
        }) }));
};
exports.EnduserSearch = EnduserSearch;
exports.CHAT_ROOM_SEARCH = 'chat-room-search';
const ChatRoomSearch = (props) => {
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements }] = (0, _1.useChatRooms)();
    const [usersLoading, { findById: findUser }] = (0, _1.useUsers)();
    const [endusersLoading, { findById: findEnduser }] = (0, _1.useEndusers)();
    // wait for users/endusers to load, so that a saved query is able to match attachSearchableFields
    if (!(0, _1.value_is_loaded)(usersLoading))
        return null;
    if (!(0, _1.value_is_loaded)(endusersLoading))
        return null;
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: exports.TICKET_SEARCH_FILTER_KEY, ...props, searchAPI: session.api.chat_rooms.getSome, onLoad: addLocalElements, attachSearchableFields: r => {
            var _a;
            const users = (r.userIds || []).map(r => findUser(r, { batch: true })).filter(u => u);
            const enduserIds = [
                ...r.enduserIds || [],
                ...r.aboutEnduserId ? [r.aboutEnduserId] : [],
            ];
            const endusers = enduserIds.map(r => findEnduser(r, { batch: true })).filter(e => e);
            const fields = {};
            let i = 0;
            for (const user of users) {
                i++;
                fields[`user_fname${i}`] = user.fname || '';
                fields[`user_lname${i}`] = user.lname || '';
                fields[`user_fullname${i}`] = `${user.fname} ${user.lname}`;
                fields[`user_email${i}`] = user.email || '';
            }
            i = 0;
            for (const enduser of endusers) {
                i++;
                fields[`enduser_fname${i}`] = enduser.fname || '';
                fields[`enduser_lname${i}`] = enduser.lname || '';
                fields[`enduser_fullname${i}`] = `${enduser.fname} ${enduser.lname}`;
                fields[`enduser_email${i}`] = enduser.email || '';
                if ((_a = enduser.tags) === null || _a === void 0 ? void 0 : _a.length) {
                    fields[`tags${i}`] = enduser.tags.join(',');
                }
            }
            return fields;
        } }));
};
exports.ChatRoomSearch = ChatRoomSearch;
exports.TICKET_SEARCH_FILTER_KEY = 'ticket-search';
const TicketSearch = (props) => {
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements }] = (0, _1.useTickets)();
    const [usersLoading, { findById: findUser }] = (0, _1.useUsers)();
    const [endusersLoading, { findById: findEnduser }] = (0, _1.useEndusers)();
    // wait for users/endusers to load, so that a saved query is able to match attachSearchableFields
    if (!(0, _1.value_is_loaded)(usersLoading))
        return null;
    if (!(0, _1.value_is_loaded)(endusersLoading))
        return null;
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: exports.TICKET_SEARCH_FILTER_KEY, ...props, searchAPI: session.api.tickets.getSome, onLoad: addLocalElements, attachSearchableFields: t => {
            var _a;
            var _b, _c;
            const user = findUser((_b = t.owner) !== null && _b !== void 0 ? _b : '', { batch: true });
            const enduser = findEnduser((_c = t.enduserId) !== null && _c !== void 0 ? _c : '', { batch: true });
            if (!(user || enduser))
                return undefined;
            const fields = {};
            if (user) {
                fields.user_fname = user.fname || '';
                fields.user_lname = user.lname || '';
                fields.user_fullname = `${user.fname} ${user.lname}`;
                fields.user_email = user.email || '';
            }
            if (enduser) {
                fields.enduser_fname = enduser.fname || '';
                fields.enduser_lname = enduser.lname || '';
                fields.enduser_fullname = `${enduser.fname} ${enduser.lname}`;
                fields.enduser_email = enduser.email || '';
                if ((_a = enduser.tags) === null || _a === void 0 ? void 0 : _a.length) {
                    fields.tags = enduser.tags.join(',');
                }
            }
            return fields;
        } }));
};
exports.TicketSearch = TicketSearch;
exports.ENDUSER_ORDERS_SEARCH_FILTER_KEY = 'ticket-search';
const EnduserOrdersSearch = (props) => {
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements }] = (0, _1.useEnduserOrders)();
    const [endusersLoading, { findById: findEnduser }] = (0, _1.useEndusers)();
    // wait for users/endusers to load, so that a saved query is able to match attachSearchableFields
    if (!(0, _1.value_is_loaded)(endusersLoading))
        return null;
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: exports.ENDUSER_ORDERS_SEARCH_FILTER_KEY, ...props, searchAPI: session.api.enduser_orders.getSome, onLoad: addLocalElements, attachSearchableFields: t => {
            var _a;
            var _b;
            const enduser = findEnduser((_b = t.enduserId) !== null && _b !== void 0 ? _b : '', { batch: true });
            if (!enduser)
                return undefined;
            const fields = {};
            if (enduser) {
                fields.enduser_fname = enduser.fname || '';
                fields.enduser_lname = enduser.lname || '';
                fields.enduser_fullname = `${enduser.fname} ${enduser.lname}`;
                fields.enduser_email = enduser.email || '';
                if ((_a = enduser.tags) === null || _a === void 0 ? void 0 : _a.length) {
                    fields.tags = enduser.tags.join(',');
                }
            }
            return fields;
        } }));
};
exports.EnduserOrdersSearch = EnduserOrdersSearch;
const PrescriptionRoutesSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.usePrescriptionRoutes)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "prescription_routes", ...props, searchAPI: session.api.prescription_routes.getSome, onLoad: addLocalElements }));
};
exports.PrescriptionRoutesSearch = PrescriptionRoutesSearch;
const FaxSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useFaxLogs)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "fax_logs", ...props, searchAPI: session.api.fax_logs.getSome, onLoad: addLocalElements }));
};
exports.FaxSearch = FaxSearch;
const FileSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useFiles)();
    const [, { findById: findEnduser }] = (0, _1.useEndusers)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "files", ...props, searchAPI: session.api.files.getSome, onLoad: addLocalElements, attachSearchableFields: t => {
            const enduser = t.enduserId ? findEnduser(t.enduserId, { batch: true }) : undefined;
            if (!enduser)
                return undefined;
            const toJoin = {
                fname: enduser.fname,
                lname: enduser.lname,
                fullname: `${enduser.fname} ${enduser.lname}`,
            };
            return toJoin;
        } }));
};
exports.FileSearch = FileSearch;
const SuggestedContactSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useSuggestedContacts)({ dontFetch: true });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "suggested-contact", ...props, searchAPI: session.api.suggested_contacts.getSome, onLoad: addLocalElements }));
};
exports.SuggestedContactSearch = SuggestedContactSearch;
const WaitlistSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useWaitlists)({ dontFetch: true });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "waitlist", ...props, searchAPI: session.api.waitlists.getSome, onLoad: addLocalElements }));
};
exports.WaitlistSearch = WaitlistSearch;
const AllergyCodeSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useAllergyCodes)({ dontFetch: true });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "allergy-code", ...props, searchAPI: session.api.allergy_codes.getSome, onLoad: addLocalElements }));
};
exports.AllergyCodeSearch = AllergyCodeSearch;
const DiagnosisCodeSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useDiagnosisCodes)({ dontFetch: true });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "diagnoses-code", ...props, searchAPI: session.api.diagnosis_codes.getSome, onLoad: addLocalElements }));
};
exports.DiagnosisCodeSearch = DiagnosisCodeSearch;
const CallHoldQueueSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useCallHoldQueues)({ dontFetch: true });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "call-hold-queue", ...props, searchAPI: session.api.call_hold_queues.getSome, onLoad: addLocalElements }));
};
exports.CallHoldQueueSearch = CallHoldQueueSearch;
const TicketQueueSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useTicketQueues)({ dontFetch: true });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "ticket-queue", ...props, searchAPI: session.api.ticket_queues.getSome, onLoad: addLocalElements }));
};
exports.TicketQueueSearch = TicketQueueSearch;
const NotificationSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useNotifications)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "notifications-search", ...props, searchAPI: session.api.user_notifications.getSome, onLoad: addLocalElements }));
};
exports.NotificationSearch = NotificationSearch;
const FormSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useForms)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "form-search", ...props, searchAPI: session.api.forms.getSome, onLoad: addLocalElements }));
};
exports.FormSearch = FormSearch;
const FormGroupSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useFormGroups)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "form-group-search", ...props, searchAPI: session.api.form_groups.getSome, onLoad: addLocalElements }));
};
exports.FormGroupSearch = FormGroupSearch;
const AutomationTriggerSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useAutomationTriggers)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "trigger-search", ...props, searchAPI: session.api.automation_triggers.getSome, onLoad: addLocalElements }));
};
exports.AutomationTriggerSearch = AutomationTriggerSearch;
const JourneySearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useJourneys)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "journeys", ...props, searchAPI: session.api.journeys.getSome, onLoad: addLocalElements }));
};
exports.JourneySearch = JourneySearch;
const TemplateSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useTemplates)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "templates", ...props, searchAPI: session.api.templates.getSome, onLoad: addLocalElements }));
};
exports.TemplateSearch = TemplateSearch;
const ForumSearch = (props) => {
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements }] = (0, _1.useForums)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "forums", ...props, searchAPI: session.api.forums.getSome, onLoad: addLocalElements }));
};
exports.ForumSearch = ForumSearch;
const UserSearch = (props) => {
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements }] = (0, _1.useUsers)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "users", ...props, searchAPI: session.api.users.getSome, onLoad: addLocalElements }));
};
exports.UserSearch = UserSearch;
const OrganizationSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useOrganizations)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "organizations", ...props, searchAPI: session.api.organizations.getSome, onLoad: addLocalElements }));
};
exports.OrganizationSearch = OrganizationSearch;
const EnduserOrUserSearch = (props) => {
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements: addLocalEndusers }] = (0, _1.useEndusers)();
    const [, { addLocalElements: addLocalUsers }] = (0, _1.useUsers)();
    const searchAPI = async (args) => {
        const [endusers, users] = await Promise.all([
            session.api.endusers.getSome(args),
            session.api.users.getSome(args),
        ]);
        if (endusers.length > 0)
            addLocalEndusers(endusers);
        if (users.length > 0)
            addLocalUsers(users);
        return [...endusers, ...users];
    };
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "endusers-or-users", ...props, searchAPI: searchAPI }));
};
exports.EnduserOrUserSearch = EnduserOrUserSearch;
const MessageTemplateSnippetSearch = ({ dontFetch, ...props }) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useMessageTemplateSnippets)({ dontFetch });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "message_template_snippets", ...props, searchAPI: session.api.message_template_snippets.getSome, onLoad: addLocalElements }));
};
exports.MessageTemplateSnippetSearch = MessageTemplateSnippetSearch;
const ContentSearch = ({ dontFetch, ...props }) => {
    const session = (0, _1.useResolvedSession)();
    const [, { addLocalElements }] = (0, _1.useManagedContentRecords)({ dontFetch });
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "managed_content_records", ...props, searchAPI: session.api.managed_content_records.getSome, onLoad: addLocalElements }));
};
exports.ContentSearch = ContentSearch;
const CalendarEventTemplatesSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useCalendarEventTemplates)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "calendar_event_templates", ...props, searchAPI: session.api.calendar_event_templates.getSome, onLoad: addLocalElements }));
};
exports.CalendarEventTemplatesSearch = CalendarEventTemplatesSearch;
const AppointmentLocationSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useAppointmentLocations)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "appointment_locations", ...props, searchAPI: session.api.appointment_locations.getSome, onLoad: addLocalElements }));
};
exports.AppointmentLocationSearch = AppointmentLocationSearch;
const AppointmentBookingPagesSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useAppointmentBookingPages)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "appointment_booking_pages", ...props, searchAPI: session.api.appointment_booking_pages.getSome, onLoad: addLocalElements }));
};
exports.AppointmentBookingPagesSearch = AppointmentBookingPagesSearch;
const DatabaseSearch = (props) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useDatabases)();
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "databases", ...props, searchAPI: session.api.databases.getSome, onLoad: addLocalElements }));
};
exports.DatabaseSearch = DatabaseSearch;
const DatabaseRecordSearch = ({ databaseId, ...props }) => {
    const session = (0, _1.useSession)();
    const [, { addLocalElements }] = (0, _1.useDatabaseRecords)();
    const searchAPI = (0, react_1.useCallback)(query => (session.api.database_records.getSome({ filter: { databaseId }, ...query })), [session, databaseId]);
    return ((0, jsx_runtime_1.jsx)(exports.ModelSearchInput, { filterKey: "database_records", ...props, searchAPI: searchAPI, onLoad: addLocalElements }));
};
exports.DatabaseRecordSearch = DatabaseRecordSearch;
const SEARCHBAR_MIN_WIDTH = '125px';
const UserAndEnduserSelector = ({ titleInput, excludeEndusers, excludeUsers, onGoBack, onSelect, showTitleInput, hiddenIds, title = "Select Members", minHeight, maxHeight = '50vh', searchBarPlacement = "top", initialSelected = [], buttonText = "Create", filter, radio, limitToUsers, dontIncludeSelf, virtualizationHeight, showEntityType, showEnduserDetails, }) => {
    const session = (0, _1.useResolvedSession)();
    const [endusersLoading, { loadMore: loadMoreEndusers, doneLoading: doneLoadingEndusers }] = (0, _1.useEndusers)();
    const [usersLoading, { loadMore: loadMoreUsers, doneLoading: doneLoadingUsers }] = (0, _1.useUsers)({
        dontFetch: !!limitToUsers
    });
    const [typesLoading] = (0, _1.useEnduserCustomTypes)({ dontFetch: !showEntityType });
    const entityTypes = (0, react_1.useMemo)(() => ((0, _1.value_is_loaded)(typesLoading) ? typesLoading.value : []), [typesLoading]);
    const doneLoading = (0, react_1.useCallback)(() => (excludeUsers || doneLoadingUsers()) && (excludeEndusers || doneLoadingEndusers()), [doneLoadingEndusers, excludeUsers, excludeEndusers, doneLoadingUsers]);
    const loadMore = (0, react_1.useCallback)(async () => {
        if (!excludeEndusers && !doneLoadingEndusers()) {
            loadMoreEndusers().catch(console.error);
        }
        ;
        if (!excludeUsers && !doneLoadingUsers()) {
            loadMoreUsers().catch(console.error);
        }
        ;
    }, [doneLoadingEndusers, doneLoadingUsers, loadMoreEndusers, loadMoreUsers]);
    const [selected, setSelected] = (0, react_1.useState)(initialSelected);
    const { applyFilters, ...filterProps } = (0, exports.useFilters)();
    const searchbarFullWidth = searchBarPlacement === "bottom";
    const searchbar = (0, react_1.useMemo)(() => (excludeUsers
        ? (0, jsx_runtime_1.jsx)(exports.EnduserSearch, { ...filterProps, style: { minWidth: SEARCHBAR_MIN_WIDTH }, fullWidth: searchbarFullWidth })
        : excludeEndusers
            ? (0, jsx_runtime_1.jsx)(exports.UserSearch, { ...filterProps, style: { minWidth: SEARCHBAR_MIN_WIDTH }, fullWidth: searchbarFullWidth })
            : (0, jsx_runtime_1.jsx)(exports.EnduserOrUserSearch, { ...filterProps, style: { minWidth: SEARCHBAR_MIN_WIDTH }, fullWidth: searchbarFullWidth })), [excludeUsers, excludeEndusers, filterProps, searchbarFullWidth]);
    const handleSelect = (0, react_1.useCallback)((users, endusers) => {
        const usersSelected = users.filter(u => selected.includes(u.id));
        const endusersSelected = endusers.filter(e => selected.includes(e.id));
        if (!dontIncludeSelf) {
            if (session.type === 'enduser' && !endusersSelected.find(e => e.id === session.userInfo.id)) {
                endusersSelected.push(session.userInfo);
            }
            else if (session.type === 'user' && !usersSelected.find(e => e.id === session.userInfo.id)) {
                usersSelected.push(session.userInfo);
            }
        }
        onSelect === null || onSelect === void 0 ? void 0 : onSelect({ users: usersSelected, endusers: endusersSelected });
    }, [onSelect, selected, dontIncludeSelf]);
    const users = (limitToUsers
        ? limitToUsers
        : (0, _1.value_is_loaded)(usersLoading)
            ? usersLoading.value
            : []);
    // A patient session never loads the patient list (see useEndusers in state.tsx), so there is
    // nothing to wait for. Without this the selector would show a progress bar that never ends.
    const endusersToShow = (session.type === 'enduser' && !(0, _1.value_is_loaded)(endusersLoading)
        ? { status: types_utilities_1.LoadingStatus.Loaded, value: [] }
        : endusersLoading);
    return ((0, jsx_runtime_1.jsx)(_1.LoadingData, { data: { endusers: endusersToShow }, render: ({ endusers }) => {
            const itemsUnfiltered = [
                ...excludeUsers ? [] : users.filter(u => selected.includes(u.id) || !(0, utilities_1.user_is_locked_out)(u)),
                ...excludeEndusers ? [] : endusers,
            ].filter(i => !(hiddenIds === null || hiddenIds === void 0 ? void 0 : hiddenIds.includes(i.id)));
            const items = applyFilters(filter
                ? itemsUnfiltered.filter(filter)
                : itemsUnfiltered);
            return ((0, jsx_runtime_1.jsxs)(_1.Flex, { flex: 1, column: true, justifyContent: "center", children: [(0, jsx_runtime_1.jsxs)(_1.Flex, { alignItems: "center", justifyContent: "space-between", wrap: "nowrap", style: {
                            marginBottom: 10,
                        }, children: [onGoBack &&
                                (0, jsx_runtime_1.jsx)(_1.Button, { onClick: onGoBack, children: "Back" }), (0, jsx_runtime_1.jsx)(_1.Typography, { style: { fontSize: 16, textAlign: 'center' }, children: title }), (0, jsx_runtime_1.jsx)(_1.LoadingButton, { submitText: buttonText, submittingText: buttonText, disabled: selected.length === 0 && !(initialSelected === null || initialSelected === void 0 ? void 0 : initialSelected.length), style: { display: 'flex' }, onClick: () => handleSelect(users, endusers) })] }), (0, jsx_runtime_1.jsx)(_1.ScrollingList, { items: items, virtualization: virtualizationHeight ? {
                            virtualize: true,
                            height: virtualizationHeight,
                            rowHeight: showEnduserDetails ? 65 : 45,
                            width: '100%',
                            hideHorizontalScroll: true,
                        } : undefined, emptyText: itemsUnfiltered.length === 0
                            ? "No contacts found"
                            : "No one found for search", minHeight: minHeight, maxHeight: maxHeight, doneLoading: doneLoading, loadMore: loadMore, title: showTitleInput ? titleInput : undefined, titleStyle: searchBarPlacement !== "top" ?
                            {
                                width: '100%',
                            }
                            : {}, titleActionsComponent: searchBarPlacement === 'top'
                            ? (0, jsx_runtime_1.jsx)(_1.Flex, { flex: 1, justifyContent: "flex-end", style: { marginLeft: 'auto' }, children: searchbar })
                            : undefined, itemContainerStyle: { padding: 4 }, Item: ({ item: user }) => {
                            var _a;
                            return ((0, jsx_runtime_1.jsx)(_1.HoverPaper, { style: { marginBottom: 4 }, children: (0, jsx_runtime_1.jsxs)(_1.Flex, { flex: 1, alignItems: "center", justifyContent: "space-between", onClick: () => radio
                                        ? (setSelected(ss => ss.includes(user.id)
                                            ? []
                                            : [user.id]))
                                        : setSelected(ss => (ss.includes(user.id)
                                            ? ss.filter(s => s !== user.id)
                                            : [user.id, ...ss])), style: {
                                        paddingLeft: 5, paddingRight: 5,
                                    }, children: [(0, jsx_runtime_1.jsx)(_1.Checkbox, { checked: selected.includes(user.id) }), (0, jsx_runtime_1.jsxs)(_1.Flex, { flex: 1, column: true, alignItems: "flex-end", justifyContent: "center", children: [(0, jsx_runtime_1.jsx)(_1.Typography, { style: {
                                                        fontWeight: selected.includes(user.id) ? 'bold' : undefined,
                                                    }, children: (0, utilities_1.user_display_name)(user) }), showEntityType && user.customTypeId &&
                                                    (0, jsx_runtime_1.jsx)(_1.Typography, { style: {
                                                            fontWeight: selected.includes(user.id) ? 'bold' : undefined,
                                                            fontSize: 12.5,
                                                        }, children: (_a = entityTypes.find(t => t.id === user.customTypeId)) === null || _a === void 0 ? void 0 : _a.title }), showEnduserDetails && !users.find(u => u.id === user.id) && (() => {
                                                    var _a;
                                                    const enduser = user;
                                                    const hiddenFields = session.type === 'user' ? (_a = session.userInfo.uiRestrictions) === null || _a === void 0 ? void 0 : _a.hiddenFields : undefined;
                                                    const customTypeId = enduser.customTypeId;
                                                    const isHidden = (field) => hiddenFields === null || hiddenFields === void 0 ? void 0 : hiddenFields.find(v => v.field === field && ((v.type || '') === (customTypeId || '')));
                                                    const details = [];
                                                    if (enduser.dateOfBirth && !isHidden('dateOfBirth')) {
                                                        const d = new Date(enduser.dateOfBirth);
                                                        if (!isNaN(d.getTime())) {
                                                            details.push(`DOB: ${(d.getUTCMonth() + 1).toString().padStart(2, '0')}-${d.getUTCDate().toString().padStart(2, '0')}-${d.getUTCFullYear()}`);
                                                        }
                                                    }
                                                    if (enduser.email && !isHidden('email')) {
                                                        details.push(enduser.email);
                                                    }
                                                    if (enduser.phone && !isHidden('phone')) {
                                                        details.push((0, utilities_1.to_human_readable_phone_number)(enduser.phone) || enduser.phone);
                                                    }
                                                    if (details.length === 0)
                                                        return null;
                                                    return ((0, jsx_runtime_1.jsx)(_1.Typography, { style: { fontSize: 11.5, color: '#888' }, children: details.join(' | ') }));
                                                })()] })] }) }));
                        } }), searchBarPlacement === 'bottom' &&
                        (0, jsx_runtime_1.jsx)(_1.Flex, { alignSelf: "flex-end", style: { marginTop: 4, width: '100%' }, children: searchbar })] }));
        } }));
};
exports.UserAndEnduserSelector = UserAndEnduserSelector;
//# sourceMappingURL=inputs_shared.js.map