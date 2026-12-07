"use strict";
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useConditionalChoices = exports.useTellescopeForm = exports.isDateString = exports.useOrganizationTheme = exports.WithOrganizationTheme = exports.useFieldsForForm = exports.useLoadTreeForFormFields = exports.useListForFormFields = exports.field_with_templated_text = exports.getNextField = exports.useTreeForFormFields = exports.useGraphForFormFields = exports.COMPOUND_LOGIC_LABEL_SENTINEL = exports.default_label_for_compound_logic = exports.loopDetected = exports.useNodeInTree = exports.useFlattenedTree = exports.dateFromOffsetMs = exports.useFormDisplayLanguage = exports.language_code_for_legacy_form_language = void 0;
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var validation_1 = require("@tellescope/validation");
var types_models_1 = require("@tellescope/types-models");
var index_1 = require("../index");
var react_ga4_1 = __importDefault(require("react-ga4"));
var isEmail_1 = __importDefault(require("validator/lib/isEmail"));
var utilities_1 = require("@tellescope/utilities");
// Bridges legacy form-language display names ('English', 'Spanish', 'Español') and raw codes to a
// TranslationLanguageCode, defaulting to English
var language_code_for_legacy_form_language = function (value) {
    var _a, _b;
    if (!value)
        return 'en';
    if (value === 'Español' || value === 'Spanish')
        return 'es';
    if (utilities_1.TRANSLATION_LANGUAGES.some(function (l) { return l.code === value; }))
        return value;
    return (_b = (_a = utilities_1.TRANSLATION_LANGUAGES.find(function (l) { return l.label.toLowerCase() === value.trim().toLowerCase(); })) === null || _a === void 0 ? void 0 : _a.code) !== null && _b !== void 0 ? _b : 'en';
};
exports.language_code_for_legacy_form_language = language_code_for_legacy_form_language;
// Resolves the patient's browser language to a supported translation code. Returns undefined when the
// browser is English, unsupported, or unavailable (SSR / React Native), i.e. "no auto-detection".
var browser_translation_language_code = function () {
    var iso6391 = typeof navigator !== 'undefined' ? navigator.language : undefined;
    if (!iso6391)
        return undefined;
    // reuses the shared resolver: strips the region ('es-MX' -> 'es') and checks TRANSLATION_LANGUAGES
    var code = (0, utilities_1.translationLanguageCodeForLanguage)({ iso6391: iso6391 }, { fallback: 'en' });
    return code === 'en' ? undefined : code;
};
var resolve_default_language_code = function (form, initialLanguage, detectBrowserLanguage) {
    var _a;
    if (initialLanguage)
        return (0, exports.language_code_for_legacy_form_language)(initialLanguage);
    var detected = detectBrowserLanguage !== false ? browser_translation_language_code() : undefined;
    // only auto-select a language with a full translation map configured — never the legacy chrome-only
    // Spanish option (publicShowLanguage), which would render a half-translated form
    if (detected && ((_a = form === null || form === void 0 ? void 0 : form.translationConfigurations) === null || _a === void 0 ? void 0 : _a.some(function (t) { return t.language === detected; })))
        return detected;
    return (0, exports.language_code_for_legacy_form_language)(form === null || form === void 0 ? void 0 : form.language);
};
// Drives the AI form-translation display language for a form-filling page. The default is resolved in
// priority order: an explicit initialLanguage (?lang= param or a patient's stated preference), then the
// browser's navigator.language when the form has a full translation configured for it, then form.language.
// Lazily loads the translation map for the selected language via the injected fetchTranslations (each surface provides
// its own transport: configurations.getOne for authenticated pages, public_form_details for the
// unauthenticated intake page). The returned formForDisplay carries `dynamicTranslations`, which
// form_display_text_for_language resolves at RENDER TIME ONLY — stored response values, conditional
// logic, and templatedResponses always operate on the original English strings.
var useFormDisplayLanguage = function (_a) {
    var form = _a.form, initialLanguage = _a.initialLanguage, detectBrowserLanguage = _a.detectBrowserLanguage, fetchTranslations = _a.fetchTranslations;
    // Only the patient's explicit toggle is state; the default is derived, so it resolves correctly on the
    // surfaces where `form` loads after mount (the public intake page) with no effect syncing it back.
    // Once the patient picks a language it pins, and no later form/prop change can override it.
    var _b = (0, react_1.useState)(), selectedLanguageCode = _b[0], setLanguageCode = _b[1];
    var languageCode = (0, react_1.useMemo)(function () { return (selectedLanguageCode !== null && selectedLanguageCode !== void 0 ? selectedLanguageCode : resolve_default_language_code(form, initialLanguage, detectBrowserLanguage)); }, [selectedLanguageCode, form, initialLanguage, detectBrowserLanguage]);
    var _c = (0, react_1.useState)({}), maps = _c[0], setMaps = _c[1];
    var translationConfigurations = (0, react_1.useMemo)(function () { var _a; return (_a = form === null || form === void 0 ? void 0 : form.translationConfigurations) !== null && _a !== void 0 ? _a : []; }, [form === null || form === void 0 ? void 0 : form.translationConfigurations]);
    var languageOptions = (0, react_1.useMemo)(function () {
        var options = [{ code: 'en', label: 'English' }];
        var _loop_1 = function (language) {
            if (language === 'en' || options.some(function (o) { return o.code === language; }))
                return "continue";
            options.push({ code: language, label: language === 'es' ? 'Español' : (0, utilities_1.languageLabelForCode)(language) });
        };
        for (var _i = 0, translationConfigurations_1 = translationConfigurations; _i < translationConfigurations_1.length; _i++) {
            var language = translationConfigurations_1[_i].language;
            _loop_1(language);
        }
        // preserve the legacy chrome-only Spanish option when the form shows a selector without a configured map
        if ((form === null || form === void 0 ? void 0 : form.publicShowLanguage) && !options.some(function (o) { return o.code === 'es'; })) {
            options.push({ code: 'es', label: 'Español' });
        }
        return options;
    }, [form === null || form === void 0 ? void 0 : form.publicShowLanguage, translationConfigurations]);
    (0, react_1.useEffect)(function () {
        var _a;
        if (languageCode === 'en' || maps[languageCode])
            return;
        var configurationId = (_a = translationConfigurations.find(function (t) { return t.language === languageCode; })) === null || _a === void 0 ? void 0 : _a.configurationId;
        if (!configurationId || !fetchTranslations)
            return;
        fetchTranslations(configurationId, languageCode)
            .then(function (map) { return setMaps(function (ms) {
            var _a;
            return (__assign(__assign({}, ms), (_a = {}, _a[languageCode] = map, _a)));
        }); })
            .catch(console.error); // missing/unreadable map falls back to English gracefully
    }, [languageCode, maps, translationConfigurations, fetchTranslations]);
    // pass as the `form` prop so every form_display_text_for_language call site resolves translations
    var formForDisplay = (0, react_1.useMemo)(function () {
        var _a, _b;
        return (form && __assign(__assign({}, form), { language: (_b = (_a = languageOptions.find(function (o) { return o.code === languageCode; })) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : languageCode, dynamicTranslations: languageCode === 'en' ? undefined : maps[languageCode] }));
    }, [form, languageCode, maps, languageOptions]);
    return { languageCode: languageCode, setLanguageCode: setLanguageCode, formForDisplay: formForDisplay, languageOptions: languageOptions };
};
exports.useFormDisplayLanguage = useFormDisplayLanguage;
var dateFromOffsetMs = function (offsetMs) {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return new Date(d.getTime() + offsetMs);
};
exports.dateFromOffsetMs = dateFromOffsetMs;
var useFlattenedTree = function (root) {
    var _a;
    var flat = [];
    var processing = [root];
    while (processing.length) {
        var node = processing.pop();
        if (!node)
            break;
        flat.push(node.value);
        var _loop_2 = function (child) {
            // continue DFS with unprocessed children
            if (flat.find(function (e) { return e.id === child.value.id; }))
                return "continue";
            processing.push(child);
        };
        for (var _i = 0, _b = (_a = node.children) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var child = _b[_i];
            _loop_2(child);
        }
    }
    return flat;
};
exports.useFlattenedTree = useFlattenedTree;
var useNodeInTree = function (root, nodeId) {
    var _a;
    var processed = [root.value.id];
    var processing = [root];
    while (processing.length) {
        var node = processing.pop();
        if (!node)
            break;
        if (node.value.id === nodeId)
            return node;
        for (var _i = 0, _b = (_a = node.children) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var child = _b[_i];
            // continue DFS with unprocessed children
            if (processed.includes(child.value.id))
                continue;
            processing.push(child);
            processed.push(child.value.id);
        }
    }
    return undefined;
};
exports.useNodeInTree = useNodeInTree;
// only need to consider a newly added edge if run on every newly added edge
var loopDetected = function (edges, startId, endId) {
    var startEdge = edges.find(function (e) { return e.source === startId && e.target === endId; });
    var processed = [];
    var processing = [startEdge];
    var _loop_3 = function () {
        var edge = processing.pop();
        if (!edge)
            return "break";
        if (edge.target === startId)
            return { value: true };
        for (var _i = 0, _a = edges.filter(function (e) { return e.source === edge.target; }); _i < _a.length; _i++) {
            var adjacentEdge = _a[_i];
            // continue DFS with unprocessed children
            if (processed.includes(adjacentEdge.id))
                continue;
            processing.push(adjacentEdge);
            processed.push(adjacentEdge.id);
        }
    };
    while (processing.length) {
        var state_1 = _loop_3();
        if (typeof state_1 === "object")
            return state_1.value;
        if (state_1 === "break")
            break;
    }
    return false;
};
exports.loopDetected = loopDetected;
var default_label_for_compound_logic = function (f) {
    try {
        if (f.$and) {
            return "[".concat(f.$and.map(exports.default_label_for_compound_logic).join(' AND '), "]");
        }
        if (f.$or) {
            return "(".concat(f.$or.map(exports.default_label_for_compound_logic).join(' OR '), ")");
        }
        if (f.condition) {
            if (typeof f.condition === 'string')
                return f.condition;
            if (typeof f.condition === 'object') {
                var key = Object.keys(f.condition).pop();
                if (!key)
                    return '';
                if (key === '$exists')
                    return '';
                var value = f.condition[key];
                if (value && typeof value === 'object') {
                    var objectKey = Object.keys(value)[0];
                    if (objectKey === '$ne') {
                        return "".concat(key, " Does Not Equal ").concat(value[objectKey]);
                    }
                    if (objectKey === '$gt') {
                        return "".concat(key, " Greater Than ").concat(value[objectKey]);
                    }
                    if (objectKey === '$lt') {
                        return "".concat(key, " Less Than ").concat(value[objectKey]);
                    }
                }
                if (typeof value !== 'string')
                    return '';
                return value;
            }
        }
    }
    catch (err) {
        console.error(err);
        return '';
    }
    return '';
};
exports.default_label_for_compound_logic = default_label_for_compound_logic;
exports.COMPOUND_LOGIC_LABEL_SENTINEL = "___compound___";
var useGraphForFormFields = function (fields) {
    var _a;
    var edges = [];
    for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
        var field = fields_1[_i];
        for (var _b = 0, _c = (_a = field.previousFields) !== null && _a !== void 0 ? _a : []; _b < _c.length; _b++) {
            var parent_1 = _c[_b];
            if (parent_1.info.fieldId) {
                edges.push({
                    source: parent_1.info.fieldId,
                    target: field.id,
                    type: parent_1.type,
                    id: "".concat(parent_1.info.fieldId, "-").concat(field.id),
                    label: (parent_1.type === 'previousEquals'
                        ? parent_1.info.equals // if adding text, make sure that the edge editor is able to remove it first
                        : parent_1.type === 'compoundLogic'
                            ? (parent_1.info.label || (0, exports.default_label_for_compound_logic)(parent_1.info.condition)) // 'Advanced Logic')
                            : "Default"),
                });
            }
        }
    }
    return {
        nodes: ( // important that this is a copy, filter achieves this
        fields.filter(function (f) {
            var _a;
            return !((f.isInGroup
                && fields.find(function (p) { var _a, _b; return (_b = (_a = p.options) === null || _a === void 0 ? void 0 : _a.subFields) === null || _b === void 0 ? void 0 : _b.find(function (s) { return s.id === f.id; }); }))
                // "Copy Field" inside a Question Group used to create the copy without isInGroup, leaving it
                // both in the group and as a disconnected box. Hide such a copy only while it is unwired
                // (no incoming or outgoing logic), so no live logic disappears from the flowchart.
                // Only a Question Group parent counts: options.subFields survives a change of type.
                || (!f.isInGroup
                    && ((_a = f.previousFields) !== null && _a !== void 0 ? _a : []).length === 0
                    && fields.find(function (p) { var _a, _b; return p.type === 'Question Group' && ((_b = (_a = p.options) === null || _a === void 0 ? void 0 : _a.subFields) === null || _b === void 0 ? void 0 : _b.find(function (s) { return s.id === f.id; })); })
                    && !fields.find(function (c) { var _a; return ((_a = c.previousFields) !== null && _a !== void 0 ? _a : []).find(function (pf) { var _a; return ((_a = pf.info) === null || _a === void 0 ? void 0 : _a.fieldId) === f.id; }); })));
        })),
        edges: edges
    };
};
exports.useGraphForFormFields = useGraphForFormFields;
var useTreeForFormFields = function (_fields) {
    var _a, _b, _c;
    // ensure all fields actually belong to the same form
    var fields = _fields.filter(function (f) { return f.formId === _fields[0].formId; });
    var nodesForId = {};
    for (var _i = 0, fields_2 = fields; _i < fields_2.length; _i++) {
        var step = fields_2[_i];
        nodesForId[step.id] = {
            value: step,
            children: [],
        };
    }
    var _loop_4 = function (parentId) {
        var parent_2 = nodesForId[parentId];
        for (var childId in nodesForId) {
            if (childId === parentId)
                continue;
            var child = nodesForId[childId];
            if (((_a = child.value.previousFields) !== null && _a !== void 0 ? _a : []).find(function (p) { var _a; return ((_a = p.info) === null || _a === void 0 ? void 0 : _a.fieldId) === parentId; })) {
                parent_2.children.push(child);
            }
        }
    };
    for (var parentId in nodesForId) {
        _loop_4(parentId);
    }
    // find and return root
    return nodesForId[(_c = (_b = fields.find(function (s) { var _a; return ((_a = s.previousFields) !== null && _a !== void 0 ? _a : []).find(function (p) { return p.type === 'root'; }); })) === null || _b === void 0 ? void 0 : _b.id) !== null && _c !== void 0 ? _c : ''];
};
exports.useTreeForFormFields = useTreeForFormFields;
var getNextField = function (activeField, currentValue, responses, options) {
    if (activeField.children.length === 0) {
        return;
    }
    // if the one child isn't valid, we can show an early submission now, so don't return it by default
    // if (activeField.children.length === 1) {
    //   return activeField.children[0]
    // } 
    try {
        var advancedLogic = (activeField.children
            .filter(function (c) { return !!c.value.previousFields.find(function (p) { return p.type === 'compoundLogic' && p.info.fieldId === currentValue.fieldId; }); })
            .map(function (c) { return ({ node: c, logic: c.value.previousFields.find(function (p) { return p.type === 'compoundLogic' && p.info.fieldId === currentValue.fieldId; }) }); })
            .sort(function (v1, v2) { return v2.logic.info.priority - v1.logic.info.priority; }) // sort descending (highest priority at index 0)
        );
        for (var _i = 0, advancedLogic_1 = advancedLogic; _i < advancedLogic_1.length; _i++) {
            var _a = advancedLogic_1[_i], node = _a.node, logic = _a.logic;
            if ((0, utilities_1.responses_satisfy_conditions)(responses, logic.info.condition, options)) {
                return node;
            }
        }
    }
    catch (err) {
        console.error(err);
    }
    return (activeField.children.find(function (c) { return c.value.previousFields.find(function (p) {
        var _a, _b, _c, _d, _e, _g;
        return p.type === 'previousEquals'
            && p.info.fieldId === currentValue.fieldId
            && (((currentValue.answer.type === 'multiple_choice' || currentValue.answer.type === 'Dropdown')
                && ((_a = currentValue.answer.value) === null || _a === void 0 ? void 0 : _a.includes(p.info.equals)))
                || (p.info.equals === currentValue.answer.value)
                || (currentValue.answer.type === 'Address' && (p.info.equals === ((_b = currentValue.answer.value) === null || _b === void 0 ? void 0 : _b.state)
                    || p.info.equals === ((_c = currentValue.answer.value) === null || _c === void 0 ? void 0 : _c.zipCode)
                    || p.info.equals === ((_d = currentValue.answer.value) === null || _d === void 0 ? void 0 : _d.city)))
                || (currentValue.answer.type === 'Database Select' && ((_e = currentValue.answer.value) === null || _e === void 0 ? void 0 : _e.find(function (v) { return v.text === p.info.equals; })))
                || (currentValue.answer.type === 'Insurance' && (((_g = currentValue.answer.value) === null || _g === void 0 ? void 0 : _g.payerName) === p.info.equals)));
    }); })) || (activeField
        .children.find(function (c) { return (c.value.previousFields.find(function (p) {
        return p.type === 'after'
            && p.info.fieldId === activeField.value.id;
    })); }));
};
exports.getNextField = getNextField;
/**
 * The display copy of a field: the raw field, with only its three text strings taken from the
 * templated response produced by useTellescopeForm's templatedResponses memo.
 *
 * Only the text is taken. `response.field` is a snapshot captured once in initializeFields and
 * refreshed only when formId changes, so it can be stale for `options`, `type`, `previousFields`,
 * `flowLogic` and the rest — which is exactly why templatedResponses re-resolves the text from the
 * current `fields` array before templating it. The raw field stays authoritative for everything the
 * renderer uses to navigate, validate or pick an input component.
 *
 * Needed wherever a renderer reaches into the raw `fields` array instead of rendering the hook's
 * templated `activeField`: Question Group children and the single-page field list. Without it,
 * {{form_response.score.*}} and {{enduser.*}} render literally in those two layouts, and dynamic
 * translations do not apply to them.
 */
var field_with_templated_text = function (field, response) {
    var templated = response === null || response === void 0 ? void 0 : response.field;
    if (!templated)
        return field;
    // A Hidden Value field's title is not display copy -- HiddenValueInput renders nothing and submits
    // the title AS the answer -- so templating or translating it would rewrite stored data rather than
    // what the patient reads, and a translated form would persist the translated string. (The
    // one-question-at-a-time flow does template it, via templatedActiveField; that is a separate
    // pre-existing bug and not a reason to spread the behaviour to two more layouts.)
    if (field.type === 'Hidden Value')
        return field;
    // templatedResponses templates `field.x || ''`, so an absent string comes back as ''. `undefined`
    // and '' are not interchangeable to every consumer, so preserve whichever the raw field had.
    // generic so `title`, which FormField types as required, stays `string`
    var templated_text = function (value, raw) { return (raw === undefined ? undefined : (value !== null && value !== void 0 ? value : '')); };
    var title = templated_text(templated.title, field.title);
    var description = templated_text(templated.description, field.description);
    var htmlDescription = templated_text(templated.htmlDescription, field.htmlDescription);
    // This is a React prop, and the overwhelming majority of fields carry neither a token nor a
    // translation, so hand back the same object rather than a fresh copy on every render.
    if (title === field.title
        && description === field.description
        && htmlDescription === field.htmlDescription)
        return field;
    return __assign(__assign({}, field), { title: title, description: description, htmlDescription: htmlDescription });
};
exports.field_with_templated_text = field_with_templated_text;
var useListForFormFields = function (fields, responses, options) {
    var list = [];
    var root = fields.find(function (f) { return f.previousFields.find(function (p) { return p.type === 'root'; }); });
    if (!root)
        return [];
    list.push(root);
    var _loop_5 = function () {
        var lastField = list[list.length - 1];
        if (!lastField)
            return "break";
        var currentValue = responses.find(function (r) { return r.fieldId === lastField.id; });
        if (!currentValue)
            return "break";
        var nextField = (0, exports.getNextField)({
            value: lastField,
            children: (fields.filter(function (f) { return f.previousFields.find(function (p) { return p.type !== 'root' && p.info.fieldId === lastField.id; }); })
                .map(function (value) { return ({
                value: value,
                children: []
            }); }))
        }, currentValue, responses, __assign(__assign({}, options), { activeResponses: responses.filter(function (r) { return r.fieldId === currentValue.fieldId || list.find(function (l) { return l.id === r.fieldId; }); }) }));
        if (!nextField)
            return "break";
        if (list.find(function (f) { return f.id === nextField.value.id; }))
            return "break"; // prevent infinite looping in safe case
        list.push(nextField.value);
    };
    while (true) {
        var state_2 = _loop_5();
        if (state_2 === "break")
            break;
    }
    // The list is built from the raw fields (navigation must not depend on templated text), but it is
    // also what the single-page renderers render, so hand back the display copy of each field. Both
    // forms.tsx and forms.v2.tsx single-page flows go through here.
    var responseForFieldId = new Map(responses.map(function (r) { return [r.fieldId, r]; }));
    return list.map(function (f) { return (0, exports.field_with_templated_text)(f, responseForFieldId.get(f.id)); });
};
exports.useListForFormFields = useListForFormFields;
// load and build a tree of questions for a form
// only useful for clients who have broad access to forms and form resonses (e.g. users)
var useLoadTreeForFormFields = function (formId) {
    var _a = (0, index_1.useFormFields)({ loadFilter: { formId: formId } }), filtered = _a[1].filtered;
    var formFieldsLoading = filtered(function (f) { return f.formId === formId; });
    if (!(0, index_1.value_is_loaded)(formFieldsLoading))
        return undefined;
    return (0, exports.useTreeForFormFields)(formFieldsLoading.value);
};
exports.useLoadTreeForFormFields = useLoadTreeForFormFields;
var useFieldsForForm = function (formId) {
    var _a = (0, index_1.useFormFields)({ loadFilter: { formId: formId !== null && formId !== void 0 ? formId : '' } }), _b = _a[1], filtered = _b.filtered, reload = _b.reload;
    (0, react_1.useEffect)(function () {
        if (!formId)
            return;
        // ensure formResponses are loaded for a given form
        reload({ loadFilter: { formId: formId } });
    }, [formId, reload]);
    return filtered(function (f) { return f.formId === formId; });
};
exports.useFieldsForForm = useFieldsForForm;
var OrganizationThemeContext = (0, react_1.createContext)(null);
var WithOrganizationTheme = function (_a) {
    var businessId = _a.businessId, organizationIds = _a.organizationIds, children = _a.children;
    var _b = (0, react_1.useState)({}), theme = _b[0], setTheme = _b[1];
    return ((0, jsx_runtime_1.jsx)(OrganizationThemeContext.Provider, __assign({ value: { businessId: businessId, organizationIds: organizationIds, theme: theme, setTheme: setTheme } }, { children: (0, jsx_runtime_1.jsx)(index_1.WithTheme, __assign({ theme: {
                primary: theme.themeColor,
                secondary: theme.themeColorSecondary
            } }, { children: children })) })));
};
exports.WithOrganizationTheme = WithOrganizationTheme;
// uses context if provided, otherwise fetches separately for each hook call (but doesn't fail)
var useOrganizationTheme = function () {
    var _a, _b;
    var context = (0, react_1.useContext)(OrganizationThemeContext);
    if (context === null) {
        console.warn("useOrganizationTheme should be called in a child of WithOrganizationTheme");
    }
    var session = (0, index_1.useResolvedSession)();
    var _c = (0, react_1.useState)((_a = context.theme) !== null && _a !== void 0 ? _a : {}), theme = _c[0], setTheme = _c[1];
    (0, react_1.useEffect)(function () {
        var _a, _b;
        if (theme.name)
            return; // indicates already loaded
        session.api.organizations.get_theme({
            businessId: (_a = context === null || context === void 0 ? void 0 : context.businessId) !== null && _a !== void 0 ? _a : session.userInfo.businessId,
            organizationIds: (_b = context === null || context === void 0 ? void 0 : context.organizationIds) !== null && _b !== void 0 ? _b : session.userInfo.organizationIds,
        })
            .then(function (_a) {
            var theme = _a.theme;
            setTheme(theme);
            context === null || context === void 0 ? void 0 : context.setTheme(theme);
        })
            .catch(console.error);
    }, [theme, session]);
    return (_b = context === null || context === void 0 ? void 0 : context.theme) !== null && _b !== void 0 ? _b : theme;
};
exports.useOrganizationTheme = useOrganizationTheme;
/** @deprecated Use is_valid_mm_dd_yyyy from @tellescope/validation instead — it validates days-in-month and leap years */
var isDateString = function (_s) {
    if (_s === void 0) { _s = ''; }
    var s = _s.trim();
    if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
        return false;
    }
    var _a = s.split('-').map(function (v) { return parseInt(v); }), mm = _a[0], dd = _a[1]; // dont use shorthand map(parseInt), causes radix mess
    if (mm === 0 || mm > 12)
        return false;
    if (dd === 0 || dd > 31)
        return false;
    // this seems to have inconsistent behavior in some mobile browsers, leave out for now
    // // ensure mm-dd-yyyy is actually valid
    // const [mm,dd,yyyy] = s.split('-').map(v => parseInt(v)) // don't shorthand, for radix argument of parseInt gets messed up
    // const d = Date.parse(`${yyyy}-${mm}-${dd}`) // this format should be explicitly supported by all implementations
    // if (isNaN(d)) return false
    return true;
};
exports.isDateString = isDateString;
var isZIPString = function (s) {
    if (s === void 0) { s = ''; }
    return /^\d{5}$/.test(s) || /^\d{5}-\d{4}$/.test(s);
};
// return the existing value to initialie a field, but only if the field type is consistent with the existing response
var existing_response_if_compatible = function (existingResponses, field) {
    var _a;
    if (!existingResponses)
        return undefined;
    var match = (_a = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (_f) { return _f.fieldId === field.id; })) === null || _a === void 0 ? void 0 : _a.answer;
    if (!match)
        return;
    // fix for mismatch in loading stored responses
    // should come before 'if type is same, this is fine'
    if (typeof match.value === 'string' && (field.type === 'Dropdown'
        || field.type === 'multiple_choice')) {
        return [match.value];
    }
    // if type is same, this is fine
    if (match.type === field.type) {
        return match.value;
    }
    // multiple types correspond to string values
    if (typeof match.value === 'string' && (field.type === 'string'
        || field.type === 'stringLong'
        || field.type === 'dateString'
        || field.type === 'email'
        || field.type === 'phone'
        || field.type === 'Stripe')) {
        return match.value;
    }
    // multiple types correspond to number values
    if (typeof match.value === 'number' && (field.type === 'number'
        || field.type === 'rating')) {
        return match.value;
    }
    // multiple types correspond to string list values
    if (Array.isArray(match.value) && (field.type === 'Dropdown'
        || field.type === 'multiple_choice')) {
        return match.value;
    }
    return undefined; // no valid match, write off as data loss due to incompatible type of new question
};
// Filter stale multiple-choice/dropdown selections whose options are now hidden by showCondition
var filter_stale_choices = function (value, field, responseContext, enduser, form) {
    var _a, _b;
    if (!value || !Array.isArray(value))
        return value;
    if (field.type !== 'multiple_choice' && field.type !== 'Dropdown')
        return value;
    var options = field.options;
    if (!((_a = options === null || options === void 0 ? void 0 : options.optionDetails) === null || _a === void 0 ? void 0 : _a.length))
        return value; // no option-level conditions to check
    var choices = (_b = options.choices) !== null && _b !== void 0 ? _b : [];
    return value.filter(function (v) {
        var _a;
        // preserve values not in the choices array (e.g. "other" free-text)
        if (!choices.includes(v))
            return true;
        var optionDetail = (_a = options.optionDetails) === null || _a === void 0 ? void 0 : _a.find(function (d) { return d.option === v; });
        if (!(optionDetail === null || optionDetail === void 0 ? void 0 : optionDetail.showCondition) || (0, utilities_1.object_is_empty)(optionDetail.showCondition)) {
            return true; // no condition means always visible
        }
        return (0, utilities_1.responses_satisfy_conditions)(responseContext, optionDetail.showCondition, {
            dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
            gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
            state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
            form: form,
            activeResponses: responseContext,
        });
    });
};
var shouldCallout = function (field, value) {
    var _a;
    if (!field)
        return false;
    if (!value)
        return false;
    try {
        if (!((_a = field.calloutConditions) === null || _a === void 0 ? void 0 : _a.length))
            return false;
        var _loop_6 = function (condition) {
            if (Array.isArray(value) && value.find(function (v) { return v === condition.value; })) {
                return { value: true };
            }
            if (value === condition.value) {
                return { value: true };
            }
        };
        for (var _i = 0, _b = field.calloutConditions; _i < _b.length; _i++) {
            var condition = _b[_i];
            var state_3 = _loop_6(condition);
            if (typeof state_3 === "object")
                return state_3.value;
        }
    }
    catch (err) { }
    return false;
};
var LEGACY_BOOKED_APPOINTMENT_JOIN_LINK_KEY = 'tellescope_last_booking_page_join_link';
var useTellescopeForm = function (_a) {
    var _b, _c, _d, _e, _g;
    var dontAutoadvance = _a.dontAutoadvance, isPublicForm = _a.isPublicForm, form = _a.form, urlLogicValue = _a.urlLogicValue, customization = _a.customization, carePlanId = _a.carePlanId, calendarEventId = _a.calendarEventId, context = _a.context, ga4measurementId = _a.ga4measurementId, rootResponseId = _a.rootResponseId, parentResponseId = _a.parentResponseId, accessCode = _a.accessCode, existingResponses = _a.existingResponses, automationStepId = _a.automationStepId, enduserId = _a.enduserId, formResponseId = _a.formResponseId, fields = _a.fields, isInternalNote = _a.isInternalNote, formTitle = _a.formTitle, submitRedirectURL = _a.submitRedirectURL, enduser = _a.enduser, groupId = _a.groupId, groupInstance = _a.groupInstance, groupPosition = _a.groupPosition, startingFieldId = _a.startingFieldId, getEnduserAISummary = _a.getEnduserAISummary, viewedInLanguage = _a.viewedInLanguage, dynamicTranslations = _a.dynamicTranslations;
    var _h = (0, utilities_1.get_time_values)(new Date()), amPm = _h.amPm, hoursAmPm = _h.hoursAmPm, minutes = _h.minutes;
    var root = (0, exports.useTreeForFormFields)(fields);
    if (!root) {
        console.error(fields);
        throw new Error("Root not found for given fields"); // don't change this message, error handlers expect it
    }
    var formId = root.value.formId;
    var session = (0, index_1.useResolvedSession)();
    var sessionType = session.type;
    var handleUpload = (0, index_1.useFileUpload)({ enduserId: session.type === 'enduser' ? session.userInfo.id : enduserId }).handleUpload;
    var _j = (0, index_1.useFormResponses)({ dontFetch: true }), _k = _j[1], updateFormResponse = _k.updateElement, updateLocalFormResponse = _k.updateLocalElement;
    var _l = (0, react_1.useState)(), customerId = _l[0], setCustomerId = _l[1];
    var _m = (0, react_1.useState)(root), activeField = _m[0], setActiveField = _m[1];
    var _o = (0, react_1.useState)(undefined), submittingStatus = _o[0], setSubmittingStatus = _o[1];
    var _p = (0, react_1.useState)(''), submitErrorMessage = _p[0], setSubmitErrorMessage = _p[1];
    var _q = (0, react_1.useState)(0), currentPageIndex = _q[0], setCurrentPageIndex = _q[1];
    var _t = (0, react_1.useState)([]), uploadingFiles = _t[0], setUploadingFiles = _t[1];
    var prevFieldStackRef = (0, react_1.useRef)([]);
    var lastNavigationDirectionRef = (0, react_1.useRef)(null);
    // Join link of an appointment booked in this form since the page loaded (redirectToBookedAppointmentOnSubmit).
    // Held in memory only: it is never written to or read from browser storage.
    var bookedAppointmentJoinLinkRef = (0, react_1.useRef)(undefined);
    var setBookedAppointmentJoinLink = (0, react_1.useCallback)(function (link) {
        bookedAppointmentJoinLinkRef.current = link;
    }, []);
    // retire the value earlier versions kept in localStorage
    (0, react_1.useEffect)(function () {
        try {
            window.localStorage.removeItem(LEGACY_BOOKED_APPOINTMENT_JOIN_LINK_KEY);
        }
        catch (err) { }
    }, []);
    // Auto-advance state for form continuation
    var _u = (0, react_1.useState)(false), isAutoAdvancing = _u[0], setIsAutoAdvancing = _u[1];
    var autoAdvanceCompletedRef = (0, react_1.useRef)(false);
    var autoAdvanceStartTimeRef = (0, react_1.useRef)(null);
    var _v = (0, react_1.useState)({}), repeats = _v[0], setRepeats = _v[1];
    var gaEventRef = (0, react_1.useRef)({});
    var gtmEventRef = (0, react_1.useRef)({});
    var fieldViewCacheRef = (0, react_1.useRef)({}); // fieldId -> timestamp
    var goBackURL = '';
    try {
        goBackURL = new URL(window.location.href).searchParams.get('back') || '';
    }
    catch (err) { }
    (0, index_1.useAddGTMTag)(form === null || form === void 0 ? void 0 : form.gtmTag);
    (0, react_1.useEffect)(function () {
        try {
            window.location.hash = activeField.value.id;
        }
        catch (err) { }
    }, [activeField]);
    var getNumberOfRemainingPages = (0, react_1.useCallback)(function (field, explored) {
        if (field === void 0) { field = activeField.value; }
        if (explored === void 0) { explored = []; }
        // prevents recursing on an already explored node (there shouldn't be loops anyway, but just in case)
        if (explored.includes(field.id))
            return 0;
        explored.push(field.id); // make sure to push this node to prevent future exploration
        var children = fields.filter(function (f) { return (f.previousFields.find(function (f) { return f.type !== 'root' && f.info.fieldId === field.id; })); });
        if (children.length === 0)
            return 0;
        return (1 + Math.max.apply(Math, children.map(function (c) { return getNumberOfRemainingPages(c, explored); })));
    }, [activeField, fields]);
    (0, react_1.useEffect)(function () {
        if (!ga4measurementId)
            return;
        if (!gaEventRef.current['initialize']) {
            (0, index_1.initialize_sanitized_ga4)(ga4measurementId);
            gaEventRef.current['initialize'] = true;
        }
        if (gaEventRef.current[activeField.value.id])
            return;
        gaEventRef.current[activeField.value.id] = true;
        react_ga4_1.default.event({
            category: "form_".concat(activeField.value.formId),
            action: "Form Progress",
            label: activeField.value.title,
            transport: "beacon",
            value: 1,
        });
    }, [ga4measurementId, activeField]);
    (0, react_1.useEffect)(function () {
        var _a, _b;
        if (gtmEventRef.current[activeField.value.id])
            return;
        gtmEventRef.current[activeField.value.id] = true;
        (0, utilities_1.emit_gtm_event)({
            event: 'form_progress',
            formId: activeField.value.formId,
            fieldId: activeField.value.id,
            title: activeField.value.title,
            previousTitle: ((_b = (_a = prevFieldStackRef.current[prevFieldStackRef.current.length - 1]) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.title) || '',
            status: ''
        });
    }, [activeField]);
    // Track field views for analytics
    (0, react_1.useEffect)(function () {
        if (!accessCode && !formResponseId)
            return; // Need either accessCode or formResponseId
        var fieldId = activeField.value.id;
        var now = Date.now();
        var lastLogged = fieldViewCacheRef.current[fieldId];
        // Only log if field hasn't been logged before, or more than 60 seconds have passed
        var shouldLog = !lastLogged || (now - lastLogged > 60000); // 60 seconds
        if (shouldLog) {
            fieldViewCacheRef.current[fieldId] = now;
            // Call API to log the view (fire and forget, don't block UI)
            session.api.form_responses.save_field_response({
                accessCode: accessCode,
                formResponseId: formResponseId,
                viewOnly: true,
                fieldId: fieldId,
            }).catch(function (err) {
                // Silent fail - view tracking is non-critical
                console.debug('Failed to log field view:', err);
            });
        }
    }, [activeField, accessCode, formResponseId, session]);
    // placeholders for initial fields, reset when fields prop changes, since questions are now different (e.g. different form selected) 
    var fieldInitRef = (0, react_1.useRef)('');
    var initializeFields = (0, react_1.useCallback)(function () { return (fields.map(function (f) {
        var _a, _b, _c, _d, _e, _g, _h, _j, _k, _l, _m, _o, _p, _q, _t, _u, _v, _w, _x;
        var existingValue = existing_response_if_compatible(existingResponses, f);
        var filteredValue = (existingValue != null && Array.isArray(existingValue) && (f.type === 'multiple_choice' || f.type === 'Dropdown')
            ? filter_stale_choices(existingValue, f, existingResponses !== null && existingResponses !== void 0 ? existingResponses : [], enduser, form)
            : existingValue);
        return {
            fieldId: f.id,
            fieldTitle: f.title,
            fieldDescription: f.description,
            fieldHtmlDescription: f.htmlDescription,
            externalId: f.externalId,
            intakeField: f.intakeField || undefined,
            touched: false,
            includeInSubmit: false,
            sharedWithEnduser: f.sharedWithEnduser,
            isCalledOut: (_a = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id; })) === null || _a === void 0 ? void 0 : _a.isCalledOut,
            isHighlightedOnTimeline: (_b = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id; })) === null || _b === void 0 ? void 0 : _b.isHighlightedOnTimeline,
            disabled: !!(((_d = (_c = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id; })) === null || _c === void 0 ? void 0 : _c.answer) === null || _d === void 0 ? void 0 : _d.value) && f.disabledWhenPrepopulated),
            // keep consistent with onFieldChange
            computedValueKey: (
            // the height typeof is unnecessary (no actual type comparison), but don't change without testing both number and height question types
            (f === null || f === void 0 ? void 0 : f.intakeField) === 'height' && typeof ((_g = (_e = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id; })) === null || _e === void 0 ? void 0 : _e.answer) === null || _g === void 0 ? void 0 : _g.value)
                ? 'Height'
                : (f === null || f === void 0 ? void 0 : f.intakeField) === 'weight' && typeof ((_j = (_h = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id; })) === null || _h === void 0 ? void 0 : _h.answer) === null || _j === void 0 ? void 0 : _j.value) === 'number'
                    ? 'Weight'
                    : (f === null || f === void 0 ? void 0 : f.intakeField) === 'dateOfBirth' && ((_l = (_k = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id; })) === null || _k === void 0 ? void 0 : _k.answer) === null || _l === void 0 ? void 0 : _l.type) === 'dateString'
                        ? 'Date of Birth'
                        : (f === null || f === void 0 ? void 0 : f.intakeField) === 'gender' && ['multiple_choice', 'Dropdown'].includes(((_o = (_m = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id; })) === null || _m === void 0 ? void 0 : _m.answer) === null || _o === void 0 ? void 0 : _o.type) || '')
                            ? 'Gender'
                            : (f === null || f === void 0 ? void 0 : f.intakeField) === 'Address' && (existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(function (r) { return r.fieldId === f.id && r.answer.type === 'Address'; }))
                                ? 'State'
                                : undefined),
            answer: {
                type: f.type,
                value: (filteredValue !== null && filteredValue !== void 0 ? filteredValue : ((f.type === 'Insurance' || f.type === 'Address' || f.type === 'file' || f.type === 'signature' || f.type === 'multiple_choice' || f.type === 'Dropdown' || f.type === 'Table Input' || f.type === 'Database Select' || f.type === 'Medications' || f.type === 'Pharmacy Search')
                    ? undefined
                    : f.type === 'Question Group'
                        ? (_p = f.options) === null || _p === void 0 ? void 0 : _p.subFields
                        : f.type === 'ranking'
                            ? (_q = f.options) === null || _q === void 0 ? void 0 : _q.choices
                            : f.type === 'Time'
                                ? "".concat("".concat(hoursAmPm < 10 ? '0' : '').concat(hoursAmPm), ":").concat(minutes, " ").concat(amPm.toUpperCase(), " ").concat((0, utilities_1.getLocalTimezone)())
                                : f.type === 'rating'
                                    ? ((((_t = f.options) === null || _t === void 0 ? void 0 : _t.default) && !isNaN(parseInt(f.options.default)))
                                        ? parseInt(f.options.default)
                                        : undefined // shows no selection on slider
                                    )
                                    : f.type === 'Related Contacts'
                                        ? (f.isOptional ? [] : [{ relationships: ((_v = (_u = f === null || f === void 0 ? void 0 : f.options) === null || _u === void 0 ? void 0 : _u.relatedContactTypes) === null || _v === void 0 ? void 0 : _v.length) === 1 ? [{ type: f.options.relatedContactTypes[0], id: '' }] : [] }])
                                        : (f.type === 'date' && ((_w = f.options) === null || _w === void 0 ? void 0 : _w.prefillCurrentDate))
                                            ? new Date()
                                            : (f.type === 'dateString' && ((_x = f.options) === null || _x === void 0 ? void 0 : _x.prefillCurrentDate))
                                                ? (0, utilities_1.mm_dd_yyyy)(new Date())
                                                : '' // null flag that the response was not filled out
                )),
            },
            field: f,
        };
    })); }, [fields, existingResponses, enduser, form]);
    var _w = (0, react_1.useState)(initializeFields()), responses = _w[0], setResponses = _w[1];
    (0, react_1.useEffect)(function () {
        // Be very careful about refreshing data to avoid losing progress -- only in the case the selected form has changed
        if (fieldInitRef.current === formId)
            return;
        fieldInitRef.current = formId;
        // a join link belongs to the form it was received in
        bookedAppointmentJoinLinkRef.current = undefined;
        setResponses(initializeFields());
    }, [formId, initializeFields]);
    // Create templated versions of responses for UI display
    // This applies template value replacements (e.g., {{enduser.BMI}}) to field titles/descriptions
    // The templated responses are used ONLY for display and submission, not for navigation logic
    var templatedResponses = (0, react_1.useMemo)(function () {
        // Display translation must run BEFORE template replacement: the map is keyed by the raw English
        // source (with {{...}} placeholders intact — the translation prompt preserves them byte-for-byte),
        // so once values are spliced in the key no longer matches.
        var translateDisplay = function (text) { return (dynamicTranslations === null || dynamicTranslations === void 0 ? void 0 : dynamicTranslations[text]) || text; };
        // Enables {{form_response.score.<title>}} in field text. Resolved against the answers given so
        // far, exactly like the real-time scoring banner, and independently of form.realTimeScoring.
        var scoring = form === null || form === void 0 ? void 0 : form.scoring;
        return responses.map(function (response) {
            var originalField = fields.find(function (f) { return f.id === response.fieldId; }) || response.field;
            return __assign(__assign({}, response), { 
                // The top-level fieldTitle/fieldDescription/fieldHtmlDescription snapshots are persisted with
                // the submission and must remain the (templated) ENGLISH source — never translated.
                fieldTitle: (0, utilities_1.replace_form_field_template_values)(originalField.title || '', { enduser: enduser, responses: responses, scoring: scoring }), fieldDescription: (0, utilities_1.replace_form_field_template_values)(originalField.description || '', { enduser: enduser, responses: responses, scoring: scoring }), 
                // No escapeHTMLValues here: this value is persisted with the submission and is only ever
                // read back by sanitize_user_html (staff + portal submitted-response views), which strips
                // iframes, so patient-supplied markup cannot become a frame.
                fieldHtmlDescription: (0, utilities_1.replace_form_field_template_values)(originalField.htmlDescription || '', { enduser: enduser, responses: responses, scoring: scoring, escapeNewlinesAsHTMLBreaks: true }), 
                // the nested field copy is what the live form renders — display-only, so translation is safe here
                field: __assign(__assign({}, response.field), { title: (0, utilities_1.replace_form_field_template_values)(translateDisplay(originalField.title || ''), { enduser: enduser, responses: responses, scoring: scoring }), description: (0, utilities_1.replace_form_field_template_values)(translateDisplay(originalField.description || ''), { enduser: enduser, responses: responses, scoring: scoring }), 
                    // escapeHTMLValues is required here: this is what the live form renders via
                    // sanitize_user_html_with_iframes, so an unescaped patient answer spliced in from
                    // {{enduser.*}} could otherwise inject an iframe into an admin-authored description.
                    htmlDescription: (0, utilities_1.replace_form_field_template_values)(translateDisplay(originalField.htmlDescription || ''), { enduser: enduser, responses: responses, scoring: scoring, escapeNewlinesAsHTMLBreaks: true, escapeHTMLValues: true }) }) });
        });
    }, [responses, fields, enduser, dynamicTranslations, form === null || form === void 0 ? void 0 : form.scoring]);
    // placeholders for initial files, reset when fields prop changes, since questions are now different (e.g. different form selected) 
    var fileInitRef = (0, react_1.useRef)('');
    var initializeFiles = (0, react_1.useCallback)(function () { return (fields.map(function (f) { return ({
        fieldId: f.id,
        fieldTitle: f.title,
        externalId: f.externalId,
        blob: undefined,
    }); })); }, [fields]);
    var _x = (0, react_1.useState)(initializeFiles()), selectedFiles = _x[0], setSelectedFiles = _x[1];
    (0, react_1.useEffect)(function () {
        // Be very careful about refreshing data to avoid losing progress -- only in the case the selected form has changed
        if (fileInitRef.current === formId)
            return;
        fileInitRef.current = formId;
        setSelectedFiles(initializeFiles());
    }, [formId, initializeFiles]);
    var currentValue = (templatedResponses.find(function (f) { return f.fieldId === activeField.value.id; }));
    var currentFileValue = (selectedFiles.find(function (f) { return f.fieldId === activeField.value.id; }));
    // Create templated version of activeField for UI display
    // This applies template replacements to the field's title/description
    var templatedActiveField = (0, react_1.useMemo)(function () {
        var templatedResponse = templatedResponses.find(function (r) { return r.fieldId === activeField.value.id; });
        if (templatedResponse) {
            return __assign(__assign({}, activeField), { value: templatedResponse.field });
        }
        return activeField;
    }, [activeField, templatedResponses]);
    var activeResponses = templatedResponses.filter(function (r) { return r.includeInSubmit; });
    // Include Question Group sub-field responses for scoring
    for (var _i = 0, activeResponses_1 = activeResponses; _i < activeResponses_1.length; _i++) {
        var r = activeResponses_1[_i];
        if (((_b = r === null || r === void 0 ? void 0 : r.answer) === null || _b === void 0 ? void 0 : _b.type) !== 'Question Group')
            continue;
        var _loop_7 = function (f) {
            var match = templatedResponses.find(function (tr) { return tr.fieldId === (f === null || f === void 0 ? void 0 : f.id); });
            if (!match || activeResponses.find(function (ar) { return ar.fieldId === match.fieldId; }))
                return "continue";
            activeResponses.push(match);
        };
        for (var _y = 0, _z = ((_c = r.answer.value) !== null && _c !== void 0 ? _c : []); _y < _z.length; _y++) {
            var f = _z[_y];
            _loop_7(f);
        }
    }
    var logicOptions = {
        urlLogicValue: urlLogicValue,
        activeResponses: activeResponses,
        dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
        gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
        state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
        form: form,
    };
    // Auto-advance to target field when startingFieldId is provided
    (0, react_1.useEffect)(function () {
        var _a;
        if (!startingFieldId || responses.length === 0 || autoAdvanceCompletedRef.current)
            return;
        // Start timing on first run
        if (autoAdvanceStartTimeRef.current === null) {
            autoAdvanceStartTimeRef.current = Date.now();
            setIsAutoAdvancing(true);
        }
        var finishAutoAdvance = function () {
            var elapsed = Date.now() - (autoAdvanceStartTimeRef.current || 0);
            var remainingTime = Math.max(0, 1000 - elapsed); // Ensure at least 1 second
            setTimeout(function () {
                setIsAutoAdvancing(false);
                autoAdvanceCompletedRef.current = true;
            }, remainingTime);
        };
        // Check if we're already at the target
        if (activeField.value.id === startingFieldId) {
            finishAutoAdvance();
            return;
        }
        // Find current response
        var currentResponse = responses.find(function (r) { return r.fieldId === activeField.value.id; });
        // If no response or no answer, we've reached the first unanswered question
        if (!currentResponse || !((_a = currentResponse.answer) === null || _a === void 0 ? void 0 : _a.value)) {
            finishAutoAdvance();
            return;
        }
        // Auto-advance to next field using existing logic
        if (!prevFieldStackRef.current.find(function (v) { return v.value.id === (activeField === null || activeField === void 0 ? void 0 : activeField.value.id); })) {
            prevFieldStackRef.current.push(activeField);
            setCurrentPageIndex(function (i) { return i + 1; });
        }
        var nextNode = (0, exports.getNextField)(activeField, currentResponse, responses, logicOptions);
        if (nextNode) {
            setActiveField(nextNode);
            // The useEffect will run again with the new activeField
        }
        else {
            finishAutoAdvance();
        }
    }, [startingFieldId, responses.length, activeField, logicOptions]);
    var handleDatabaseSelect = (0, react_1.useCallback)(function (databaseRecords) {
        try {
            // no need to update if there's no prepopulation
            if (!(fields === null || fields === void 0 ? void 0 : fields.find(function (f) { var _a, _b; return ((_a = f.prepopulateFromDatabase) === null || _a === void 0 ? void 0 : _a.databaseId) && ((_b = f.prepopulateFromDatabase) === null || _b === void 0 ? void 0 : _b.field); })))
                return;
            setResponses(function (rs) { return rs.map(function (r) {
                var _a, _b, _c, _d, _e, _g, _h;
                var field = fields.find(function (f) { return f.id === r.fieldId; });
                // don't overwrite an existing value by default
                if (!((_a = field === null || field === void 0 ? void 0 : field.prepopulateFromDatabase) === null || _a === void 0 ? void 0 : _a.overwrite)) {
                    if (r.answer.type === 'Address') {
                        if (!(0, utilities_1.object_is_empty)((_b = r.answer.value) !== null && _b !== void 0 ? _b : {})) {
                            return r;
                        }
                    }
                    else if ((_c = r.answer) === null || _c === void 0 ? void 0 : _c.value) {
                        return r;
                    }
                }
                if (!(((_d = field === null || field === void 0 ? void 0 : field.prepopulateFromDatabase) === null || _d === void 0 ? void 0 : _d.databaseId)
                    && ((_e = field === null || field === void 0 ? void 0 : field.prepopulateFromDatabase) === null || _e === void 0 ? void 0 : _e.field))) {
                    return r;
                }
                var databaseValues = (databaseRecords
                    .map(function (r) { return ((r.values || []).find(function (v) {
                    var _a, _b, _c;
                    return (v.label === ((_a = field.prepopulateFromDatabase) === null || _a === void 0 ? void 0 : _a.field)
                        && ((_b = databaseRecords[0]) === null || _b === void 0 ? void 0 : _b.databaseId) === ((_c = field.prepopulateFromDatabase) === null || _c === void 0 ? void 0 : _c.databaseId));
                })); })
                    .filter(function (v) { return v; }));
                if (databaseValues.length === 0)
                    return r;
                var stringValues = [];
                for (var _i = 0, databaseValues_1 = databaseValues; _i < databaseValues_1.length; _i++) {
                    var databaseValue = databaseValues_1[_i];
                    if (r.answer.type === 'Timezone') {
                        if (typeof databaseValue.value !== 'string') {
                            continue;
                        }
                        if (!types_models_1.TIMEZONES.includes(databaseValue.value)) {
                            continue;
                        }
                        return __assign(__assign({}, r), { answer: __assign(__assign({}, r.answer), { value: databaseValue.value }) });
                    }
                    if (databaseValue.type === 'Address') {
                        if (r.answer.type !== 'Address')
                            return r;
                        return __assign(__assign({}, r), { answer: __assign(__assign({}, r.answer), { value: __assign(__assign({}, databaseValue.value), { addressLineOne: ((_g = databaseValue.value) === null || _g === void 0 ? void 0 : _g.lineOne) || '', addressLineTwo: ((_h = databaseValue.value) === null || _h === void 0 ? void 0 : _h.lineTwo) || '' }) }) });
                    }
                    if (r.answer.type === 'string' || r.answer.type === 'stringLong') {
                        if ((databaseValue.type === 'Text' || databaseValue.type === 'Text Long')
                            && databaseValue.value) {
                            stringValues.push(databaseValue.value);
                        }
                        if (databaseValue.type === 'Number' && typeof databaseValue.value === 'number') {
                            stringValues.push((databaseValue.value || '').toString());
                        }
                        if (databaseValue.type === 'Multiple Select' || databaseValue.type === 'Text List') {
                            if ((databaseValue.value || []).length) {
                                stringValues.push((databaseValue.value || []).join(", "));
                            }
                        }
                    }
                }
                if (stringValues.length && (r.answer.type === 'string' || r.answer.type === 'stringLong')) {
                    return __assign(__assign({}, r), { answer: __assign(__assign({}, r.answer), { value: stringValues.join(' \n\n') }) });
                }
                return r;
            }); });
        }
        catch (err) {
            console.error(err);
        }
    }, [fields]);
    var updateInclusion = (0, react_1.useCallback)(function (includeInSubmit) {
        setResponses(function (rs) {
            var current = rs.find(function (r) { return r.fieldId === (currentValue === null || currentValue === void 0 ? void 0 : currentValue.fieldId); });
            if (!current)
                return rs;
            return (__spreadArray(__spreadArray([], rs.filter(function (r) { return r.fieldId !== current.fieldId; }), true), [
                __assign(__assign({}, current), { includeInSubmit: includeInSubmit })
            ], false));
        });
    }, [currentValue]);
    (0, react_1.useEffect)(function () {
        if (currentValue === null || currentValue === void 0 ? void 0 : currentValue.includeInSubmit)
            return;
        updateInclusion(true);
    }, [updateInclusion, currentValue]);
    var validateBasicField = (0, react_1.useCallback)(function (field) {
        var _a, _b, _c, _d, _e, _g, _h, _j, _k, _l, _m, _o, _p, _q, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24, _25, _26, _27, _28, _29, _30, _31, _32, _33, _34, _35, _36, _37, _38, _39, _40, _41, _42, _43;
        var value = responses.find(function (r) { return r.fieldId === field.id; });
        var file = selectedFiles.find(function (r) { return r.fieldId === field.id; });
        if (!value)
            return "Value not provided";
        if (!file)
            return "File not provided";
        // if question is in group, and question is hidden in group, don't validate
        if (field.isInGroup
            && field.groupShowCondition && !(0, utilities_1.object_is_empty)(field.groupShowCondition)
            && !(0, utilities_1.responses_satisfy_conditions)(responses, field.groupShowCondition, logicOptions)) {
            return null;
        }
        if (((_a = value.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Rich Text' && ((_c = (_b = value.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _c === void 0 ? void 0 : _c.trim()) === '<p></p>' && !field.isOptional) {
            return "Answer is required";
        }
        if (value.answer.type === 'Insurance') {
            if (((_e = (_d = value.answer.value) === null || _d === void 0 ? void 0 : _d.relationshipDetails) === null || _e === void 0 ? void 0 : _e.dateOfBirth) && !(0, validation_1.is_valid_mm_dd_yyyy)(value.answer.value.relationshipDetails.dateOfBirth)) {
                return "Enter date of birth in MM-DD-YYYY format";
            }
            if (field.isOptional)
                return null;
            if (!((_g = value.answer.value) === null || _g === void 0 ? void 0 : _g.payerName)) {
                return "Insurer is required";
            }
            if (!((_h = value.answer.value) === null || _h === void 0 ? void 0 : _h.memberId)) {
                return "Member ID is required";
            }
            // The relationship in effect, which is NOT always Self when the answer leaves it blank: a field
            // configuring settings.insuranceRelationships defaults to its first entry, which the selector
            // already displays and which forms.tsx stamps onto the answer (CU-1dfjxwuyxmg). Reading the
            // same derived default here is what makes Policy Owner Details required when the screen shows
            // them — gating on `relationship && ...` let a blank answer skip all four checks.
            var relationship = ((_j = value.answer.value) === null || _j === void 0 ? void 0 : _j.relationship) || (0, utilities_1.insurance_relationships_for_field)(field).defaultRelationship;
            if (relationship !== 'Self' && !((_l = (_k = value.answer.value) === null || _k === void 0 ? void 0 : _k.relationshipDetails) === null || _l === void 0 ? void 0 : _l.fname)) {
                return "First name is required";
            }
            if (relationship !== 'Self' && !((_o = (_m = value.answer.value) === null || _m === void 0 ? void 0 : _m.relationshipDetails) === null || _o === void 0 ? void 0 : _o.lname)) {
                return "Last name is required";
            }
            if (relationship !== 'Self' && !((_q = (_p = value.answer.value) === null || _p === void 0 ? void 0 : _p.relationshipDetails) === null || _q === void 0 ? void 0 : _q.gender)) {
                return "Gender is required";
            }
            if (relationship !== 'Self' && !((_u = (_t = value.answer.value) === null || _t === void 0 ? void 0 : _t.relationshipDetails) === null || _u === void 0 ? void 0 : _u.dateOfBirth)) {
                return "Date of birth is required";
            }
        }
        // even when optional, name is required when signed is checked
        if (value.answer.type === 'signature' && ((_v = value.answer.value) === null || _v === void 0 ? void 0 : _v.signed) && !value.answer.value.fullName) {
            return "Please enter your full name";
        }
        // event when optional, phone should be valid phone number if partially entered
        if (value.answer.type === 'phone') {
            if (field.isOptional && !value.answer.value)
                return null;
            try {
                validation_1.phoneValidator.validate()(value.answer.value);
            }
            catch (err) {
                return (_w = err === null || err === void 0 ? void 0 : err.message) !== null && _w !== void 0 ? _w : "Enter a valid phone number";
            }
        }
        if (field.type === 'description')
            return null;
        if (field.type === 'string' || field.type === 'stringLong' || field.type === 'number') {
            if (((_x = field.options) === null || _x === void 0 ? void 0 : _x.maxLength) && field.options.maxLength !== -1) {
                if (((_y = value.answer.value) !== null && _y !== void 0 ? _y : '').toString().length > field.options.maxLength) {
                    return "Answer must be no more than ".concat(field.options.maxLength, " characters");
                }
            }
            if (((_z = field.options) === null || _z === void 0 ? void 0 : _z.minLength) && field.options.minLength !== -1) {
                // allow optional when min length is greater than 0, only show error when value is entered
                if (field.isOptional && !value.answer.value)
                    return null;
                if (((_0 = value.answer.value) !== null && _0 !== void 0 ? _0 : '').toString().length < field.options.minLength) {
                    return "Answer must be at least ".concat(field.options.minLength, " characters");
                }
            }
            if (((_1 = field.options) === null || _1 === void 0 ? void 0 : _1.repeat) && (!field.isOptional || value.answer.value || repeats[field.id])) {
                if (value.answer.value !== repeats[field.id]) {
                    return "Answers must match";
                }
            }
            if (value.answer.type === 'string' && (value.answer.value || '').length >= 5000) {
                return "Must be under 5000 characters, got ".concat((_2 = value.answer.value) === null || _2 === void 0 ? void 0 : _2.length);
            }
            if (value.answer.type === 'stringLong' && (value.answer.value || '').length >= 20000) {
                return "Must be under 20000 characters, got ".concat((_3 = value.answer.value) === null || _3 === void 0 ? void 0 : _3.length);
            }
        }
        if (value.answer.type === 'number' && value.answer.value) {
            if (((_5 = (_4 = field.options) === null || _4 === void 0 ? void 0 : _4.min) !== null && _5 !== void 0 ? _5 : -Infinity) >= value.answer.value) {
                return "Must be greater than ".concat((_6 = field.options) === null || _6 === void 0 ? void 0 : _6.min);
            }
            if (((_8 = (_7 = field.options) === null || _7 === void 0 ? void 0 : _7.max) !== null && _8 !== void 0 ? _8 : Infinity) <= value.answer.value) {
                return "Must be less than ".concat((_9 = field.options) === null || _9 === void 0 ? void 0 : _9.max);
            }
        }
        if (value.answer.type === 'dateString' && value.answer.value) {
            var dateStr = value.answer.value;
            if (((_10 = field.options) === null || _10 === void 0 ? void 0 : _10.minDateOffsetMs) !== undefined) {
                var minDate = (0, exports.dateFromOffsetMs)(field.options.minDateOffsetMs);
                var parsed = new Date((0, utilities_1.MM_DD_YYYY_to_YYYY_MM_DD)(dateStr));
                parsed.setMinutes(parsed.getMinutes() + parsed.getTimezoneOffset());
                parsed.setHours(0, 0, 0, 0);
                if (parsed < minDate) {
                    return "Date must not be earlier than ".concat((0, utilities_1.mm_dd_yyyy)(minDate));
                }
            }
            if (((_11 = field.options) === null || _11 === void 0 ? void 0 : _11.maxDateOffsetMs) !== undefined) {
                var maxDate = (0, exports.dateFromOffsetMs)(field.options.maxDateOffsetMs);
                var parsed = new Date((0, utilities_1.MM_DD_YYYY_to_YYYY_MM_DD)(dateStr));
                parsed.setMinutes(parsed.getMinutes() + parsed.getTimezoneOffset());
                parsed.setHours(0, 0, 0, 0);
                if (parsed > maxDate) {
                    return "Date must not be later than ".concat((0, utilities_1.mm_dd_yyyy)(maxDate));
                }
            }
        }
        if (value.answer.type === 'date' && value.answer.value) {
            var dateVal = new Date(value.answer.value);
            if (((_12 = field.options) === null || _12 === void 0 ? void 0 : _12.minDateOffsetMs) !== undefined) {
                var minDate = (0, exports.dateFromOffsetMs)(field.options.minDateOffsetMs);
                if (dateVal < minDate) {
                    return "Date must not be earlier than ".concat((0, utilities_1.mm_dd_yyyy)(minDate));
                }
            }
            if (((_13 = field.options) === null || _13 === void 0 ? void 0 : _13.maxDateOffsetMs) !== undefined) {
                var maxDate = (0, exports.dateFromOffsetMs)(field.options.maxDateOffsetMs);
                maxDate.setHours(23, 59, 59, 999);
                if (dateVal > maxDate) {
                    return "Date must not be later than ".concat((0, utilities_1.mm_dd_yyyy)(maxDate));
                }
            }
        }
        if (field.isOptional || (sessionType === 'user' && field.type === 'Appointment Booking' && !enduserId)) {
            return null;
        }
        if (value.answer.type === 'Height') {
            if (typeof ((_14 = value.answer.value) === null || _14 === void 0 ? void 0 : _14.feet) !== 'number' || isNaN((_15 = value.answer.value) === null || _15 === void 0 ? void 0 : _15.feet)) {
                return "Feet must be provided";
            }
            if (typeof ((_16 = value.answer.value) === null || _16 === void 0 ? void 0 : _16.inches) !== 'number' || isNaN((_17 = value.answer.value) === null || _17 === void 0 ? void 0 : _17.inches)) {
                return "Inches must be provided (enter 0 for no inches)";
            }
            // Convert height to total inches for min/max validation
            var totalInches = ((((_18 = value.answer.value) === null || _18 === void 0 ? void 0 : _18.feet) || 0) * 12) + (((_19 = value.answer.value) === null || _19 === void 0 ? void 0 : _19.inches) || 0);
            if (((_20 = field.options) === null || _20 === void 0 ? void 0 : _20.min) !== undefined && field.options.min !== -Infinity && totalInches < field.options.min) {
                var minFeet = Math.floor(field.options.min / 12);
                var minInches = field.options.min % 12;
                return "Height must be at least ".concat(minFeet, "' ").concat(minInches, "\"");
            }
            if (((_21 = field.options) === null || _21 === void 0 ? void 0 : _21.max) !== undefined && field.options.max !== Infinity && totalInches > field.options.max) {
                var maxFeet = Math.floor(field.options.max / 12);
                var maxInches = field.options.max % 12;
                return "Height must be no more than ".concat(maxFeet, "' ").concat(maxInches, "\"");
            }
        }
        if (value.answer.type === 'Related Contacts') {
            for (var i = 0; i < ((_22 = value.answer.value) !== null && _22 !== void 0 ? _22 : []).length; i++) {
                var contact = value.answer.value[i];
                var errorMessage = (0, index_1.contact_is_valid)(contact);
                if (errorMessage) {
                    return "Contact ".concat(i + 1, ": ").concat(errorMessage);
                }
                if (Object.values(contact).every(function (v) { return !v; })) {
                    return "Contact ".concat(i + 1, ": At least one field is required");
                }
            }
        }
        if (value.answer.type === 'Medications') {
            if (!((_24 = (_23 = value.answer) === null || _23 === void 0 ? void 0 : _23.value) === null || _24 === void 0 ? void 0 : _24.length)) {
                return "At least one medication is required";
            }
            for (var _i = 0, _44 = (_25 = value.answer.value) !== null && _25 !== void 0 ? _25 : []; _i < _44.length; _i++) {
                var m = _44[_i];
                if (!(m.drugName || m.otherDrug)) {
                    return "A drug selection is required for each medication";
                }
            }
        }
        // remaining are required, non-empty
        if (field.type === 'file' || field.type === 'files') {
            var blobCount = (_27 = (_26 = file.blobs) === null || _26 === void 0 ? void 0 : _26.length) !== null && _27 !== void 0 ? _27 : 0;
            var existingCount = 0;
            if (field.type === 'files' && value.answer.type === 'files' && Array.isArray(value.answer.value)) {
                existingCount = value.answer.value.filter(function (av) { var _a; return !((_a = file.blobs) === null || _a === void 0 ? void 0 : _a.some(function (b) { return b.name === av.name; })); }).length;
            }
            else if (field.type === 'file' && value.answer.type === 'file' && ((_28 = value.answer.value) === null || _28 === void 0 ? void 0 : _28.secureName)) {
                var existingFileName_1 = value.answer.value.name;
                var hasMatchingBlob = (_29 = file.blobs) === null || _29 === void 0 ? void 0 : _29.some(function (b) { return b.name === existingFileName_1; });
                existingCount = hasMatchingBlob ? 0 : 1;
            }
            var totalCount = blobCount + existingCount;
            if (totalCount === 0) {
                return "A file is required";
            }
            if (typeof ((_30 = field.options) === null || _30 === void 0 ? void 0 : _30.min) === 'number' && totalCount < field.options.min) {
                return "At least ".concat((_31 = field.options) === null || _31 === void 0 ? void 0 : _31.min, " file(s) are required");
            }
            if (typeof ((_32 = field.options) === null || _32 === void 0 ? void 0 : _32.max) === 'number' && totalCount > field.options.max) {
                return "At most ".concat((_33 = field.options) === null || _33 === void 0 ? void 0 : _33.max, " file(s) are allowed");
            }
            return null; // no need to check against other stuff
        }
        // remaining can refer to currentValue, not currentFileValue
        // don't treat 0 as missing
        if ((value.answer.type === 'number' || value.answer.type === 'rating')
            && typeof value.answer.value === 'number' && !isNaN(value.answer.value)) {
            return;
        }
        if (value.answer.type === 'Hidden Value')
            return;
        if (!value.answer.value) {
            return "A response is required";
        }
        // remaining values exist and need to be validated by type
        if (value.answer.type === 'Address') {
            var stateOnly = (_35 = (_34 = field.options) === null || _34 === void 0 ? void 0 : _34.addressFields) === null || _35 === void 0 ? void 0 : _35.includes('state');
            if (!value.answer.value.addressLineOne && !stateOnly) {
                return "Address Line 1 is required";
            }
            if (!value.answer.value.city && !stateOnly) {
                return "City is required";
            }
            if (!value.answer.value.state) {
                return "State is required";
            }
            if (!value.answer.value.zipCode && !stateOnly) {
                return "ZIP code is required";
            }
            if (!isZIPString((_36 = value.answer.value) === null || _36 === void 0 ? void 0 : _36.zipCode) && !stateOnly) {
                return "Enter a valid ZIP code";
            }
            if (!((_37 = value.answer.value) === null || _37 === void 0 ? void 0 : _37.zipPlusFour) && field.fullZIP && !stateOnly) {
                return "ZIP+4 is required";
            }
            if (((_38 = value.answer.value) === null || _38 === void 0 ? void 0 : _38.zipPlusFour) && !stateOnly) {
                var zipPlus4 = ((_39 = value.answer.value) === null || _39 === void 0 ? void 0 : _39.zipPlusFour) || '';
                if (zipPlus4.length !== 4 || !/\d{4}$/.test(zipPlus4)) {
                    return "ZIP+4 must be 4 digits";
                }
            }
        }
        // string type is validated by being non-empty, file is already validated
        if (value.answer.type === 'email') {
            if (!(0, isEmail_1.default)(value.answer.value)) {
                return "Enter a valid email";
            }
        }
        else if (value.answer.type === 'Table Input') {
            var rowNumber = 0;
            for (var _45 = 0, _46 = value.answer.value || []; _45 < _46.length; _45++) {
                var row = _46[_45];
                rowNumber++;
                for (var _47 = 0, row_1 = row; _47 < row_1.length; _47++) {
                    var cell = row_1[_47];
                    if (!cell.entry) {
                        return "Enter a value for ".concat(cell.label, " in row ").concat(rowNumber);
                    }
                }
            }
        }
        else if (value.answer.type === 'dateString') {
            if (!(0, validation_1.is_valid_mm_dd_yyyy)(value.answer.value)) {
                return "Enter a date in MM-DD-YYYY format";
            }
        }
        else if (value.answer.type === 'multiple_choice' || value.answer.type === 'Dropdown') {
            if (value.answer.value.length === 0) {
                return "A value must be ".concat(value.answer.type === 'multiple_choice' ? 'checked' : 'selected');
            }
        }
        else if (value.answer.type === 'number') {
            if (typeof value.answer.value !== 'number') {
                return "Please enter a number";
            }
        }
        else if (value.answer.type === 'rating') {
            if ((((_40 = field === null || field === void 0 ? void 0 : field.options) === null || _40 === void 0 ? void 0 : _40.from) && value.answer.value < field.options.from)
                || ((_41 = field === null || field === void 0 ? void 0 : field.options) === null || _41 === void 0 ? void 0 : _41.to) && value.answer.value > field.options.to) {
                return "Please enter a number between ".concat((_42 = field === null || field === void 0 ? void 0 : field.options) === null || _42 === void 0 ? void 0 : _42.from, " and ").concat((_43 = field === null || field === void 0 ? void 0 : field.options) === null || _43 === void 0 ? void 0 : _43.to);
            }
        }
        else if (value.answer.type === 'signature') {
            if (!value.answer.value.fullName) {
                return "Please enter your full name";
            }
            if (!value.answer.value.signed) {
                return "Please accept the terms of this signature";
            }
        }
        return null;
    }, [responses, selectedFiles, currentValue, activeField, repeats, sessionType, logicOptions]);
    // nested Question Group fields are disabled, so it's safe to avoid recursion multiple times
    var validateField = (0, react_1.useCallback)(function (field) {
        var _a, _b, _c, _d, _e, _g, _h, _j;
        var value = responses.find(function (r) { return r.fieldId === field.id; });
        if (!value)
            return "Value is missing";
        if (value.answer.type === 'Question Group') {
            var _loop_8 = function (f) {
                var match = fields.find(function (_f) { return _f.id === f.id; });
                if (!match)
                    return "continue";
                var message_1 = validateBasicField(match);
                if (message_1)
                    return { value: message_1 };
            };
            for (var _i = 0, _k = (_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.subFields) !== null && _b !== void 0 ? _b : []; _i < _k.length; _i++) {
                var f = _k[_i];
                var state_4 = _loop_8(f);
                if (typeof state_4 === "object")
                    return state_4.value;
            }
        }
        var message = validateBasicField(field);
        if (message)
            return message;
        if (value.answer.type === 'Table Input') {
            for (var _l = 0, _m = (_c = value.answer.value) !== null && _c !== void 0 ? _c : []; _l < _m.length; _l++) {
                var row = _m[_l];
                var _loop_9 = function (cell) {
                    var type = (_g = (_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.tableChoices) === null || _e === void 0 ? void 0 : _e.find(function (t) { return t.label === cell.label; })) === null || _g === void 0 ? void 0 : _g.type;
                    if (type === 'Date' && !(0, validation_1.is_valid_mm_dd_yyyy)(cell.entry)) {
                        return { value: "Enter a date in MM-DD-YYYY format for ".concat(cell.label, " in row ").concat(((_j = (_h = value.answer.value) === null || _h === void 0 ? void 0 : _h.indexOf(row)) !== null && _j !== void 0 ? _j : 0) + 1) };
                    }
                };
                for (var _o = 0, row_2 = row; _o < row_2.length; _o++) {
                    var cell = row_2[_o];
                    var state_5 = _loop_9(cell);
                    if (typeof state_5 === "object")
                        return state_5.value;
                }
            }
        }
    }, [responses, fields, validateBasicField]);
    var validateCurrentField = function () { return validateField(activeField.value); };
    var validateResponsesForFields = (0, react_1.useCallback)(function (_fields) {
        if (_fields === void 0) { _fields = fields; }
        for (var _i = 0, _fields_1 = _fields; _i < _fields_1.length; _i++) {
            var f = _fields_1[_i];
            var errorMessage = validateField(f);
            if (errorMessage)
                return errorMessage;
        }
    }, [validateField, fields, responses]);
    var nextField = (!currentValue ? undefined
        : ((0, exports.getNextField)(activeField, currentValue, responses, logicOptions)));
    var showSubmit = activeField.children.length === 0 || !nextField;
    var getResponsesWithQuestionGroupAnswers = (0, react_1.useCallback)(function (responsesToSubmit) {
        // ensure Question Group responses are included
        var _a, _b;
        for (var _i = 0, responsesToSubmit_1 = responsesToSubmit; _i < responsesToSubmit_1.length; _i++) {
            var r = responsesToSubmit_1[_i];
            if (((_a = r === null || r === void 0 ? void 0 : r.answer) === null || _a === void 0 ? void 0 : _a.type) !== 'Question Group')
                continue;
            var _loop_10 = function (f) {
                var match = responses.find(function (r) { return r.fieldId === (f === null || f === void 0 ? void 0 : f.id); });
                if (!match || responsesToSubmit.find(function (r) { return r.fieldId === match.fieldId; }))
                    return "continue";
                responsesToSubmit.push(match);
            };
            for (var _c = 0, _d = (_b = r.answer.value) !== null && _b !== void 0 ? _b : []; _c < _d.length; _c++) {
                var f = _d[_c];
                _loop_10(f);
            }
        }
        return responsesToSubmit;
    }, [responses]);
    var handleFileUpload = (0, react_1.useCallback)(function (blob, fieldId) { return __awaiter(void 0, void 0, void 0, function () {
        var responseIndex, field, result, secureName;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    responseIndex = responses.findIndex(function (f) { return f.fieldId === fieldId; });
                    field = fields.find(function (f) { return f.id === fieldId; });
                    result = { name: blob.name, secureName: '' };
                    return [4 /*yield*/, handleUpload({
                            name: blob.name,
                            size: blob.size,
                            type: blob.type,
                            enduserId: enduserId,
                            hiddenFromEnduser: (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.hideFromPortal,
                        }, blob)];
                case 1:
                    secureName = (_d.sent()).secureName;
                    if (responses[responseIndex].answer.type === 'files') {
                        if (!responses[responseIndex].answer.value) {
                            responses[responseIndex].answer.value = [];
                        }
                        responses[responseIndex].answer.value.push(__assign(__assign({}, result), { type: blob.type, secureName: secureName, name: (_b = result.name) !== null && _b !== void 0 ? _b : '' }));
                    }
                    else {
                        responses[responseIndex].answer.value = __assign(__assign({}, result), { type: blob.type, secureName: secureName, name: (_c = result.name) !== null && _c !== void 0 ? _c : '' });
                    }
                    return [2 /*return*/];
            }
        });
    }); }, [responses, handleUpload, fields]);
    var submit = (0, react_1.useCallback)(function (options) { return __awaiter(void 0, void 0, void 0, function () {
        var hasFile, _loop_11, _i, selectedFiles_1, blobInfo, err_1, responsesToSubmit_3, _a, responsesToSubmit_2, r, _loop_12, _b, _c, f, errors, _d, _e, eId, _g, formResponse, nextFormGroupPublicURL, redirectTo, _h, _j, _k, err_2, url, err_3;
        var _l;
        var _m, _o, _p, _q, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5;
        return __generator(this, function (_6) {
            switch (_6.label) {
                case 0:
                    setSubmitErrorMessage('');
                    hasFile = selectedFiles.find(function (f) { var _a; return !!((_a = f.blobs) === null || _a === void 0 ? void 0 : _a.length); }) !== undefined;
                    setSubmittingStatus(hasFile ? 'submitting' : 'uploading-files');
                    if (!hasFile) return [3 /*break*/, 8];
                    _6.label = 1;
                case 1:
                    _6.trys.push([1, 6, 7, 8]);
                    _loop_11 = function (blobInfo) {
                        var blobs, fieldId, responseIndex, response, _7, blobs_1, blob;
                        return __generator(this, function (_8) {
                            switch (_8.label) {
                                case 0:
                                    blobs = blobInfo.blobs, fieldId = blobInfo.fieldId;
                                    if (!blobs)
                                        return [2 /*return*/, "continue"];
                                    responseIndex = responses.findIndex(function (f) { return f.fieldId === fieldId; });
                                    response = responses[responseIndex];
                                    if ((_o = (_m = response.field) === null || _m === void 0 ? void 0 : _m.options) === null || _o === void 0 ? void 0 : _o.autoUploadFiles) {
                                        return [2 /*return*/, "continue"];
                                    } // must have uploaded prior to submission
                                    _7 = 0, blobs_1 = blobs;
                                    _8.label = 1;
                                case 1:
                                    if (!(_7 < blobs_1.length)) return [3 /*break*/, 4];
                                    blob = blobs_1[_7];
                                    return [4 /*yield*/, handleFileUpload(blob, fieldId)];
                                case 2:
                                    _8.sent();
                                    _8.label = 3;
                                case 3:
                                    _7++;
                                    return [3 /*break*/, 1];
                                case 4: return [2 /*return*/];
                            }
                        });
                    };
                    _i = 0, selectedFiles_1 = selectedFiles;
                    _6.label = 2;
                case 2:
                    if (!(_i < selectedFiles_1.length)) return [3 /*break*/, 5];
                    blobInfo = selectedFiles_1[_i];
                    return [5 /*yield**/, _loop_11(blobInfo)];
                case 3:
                    _6.sent();
                    _6.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5:
                    setSubmittingStatus("submitting");
                    return [3 /*break*/, 8];
                case 6:
                    err_1 = _6.sent();
                    console.error(err_1);
                    setSubmitErrorMessage((_p = err_1 === null || err_1 === void 0 ? void 0 : err_1.message) !== null && _p !== void 0 ? _p : 'Failed to upload file');
                    return [3 /*break*/, 8];
                case 7:
                    setSubmittingStatus(undefined);
                    return [7 /*endfinally*/];
                case 8:
                    (_q = options === null || options === void 0 ? void 0 : options.onFileUploadsDone) === null || _q === void 0 ? void 0 : _q.call(options);
                    if (!accessCode && session.type === 'enduser')
                        throw new Error('enduser session without accessCode');
                    _6.label = 9;
                case 9:
                    _6.trys.push([9, 18, 19, 20]);
                    responsesToSubmit_3 = ((options === null || options === void 0 ? void 0 : options.includedFieldIds)
                        ? options.includedFieldIds.map(function (id) { return templatedResponses.find(function (r) { return r.fieldId === id; }); })
                        : templatedResponses.filter(function (r) { return r.includeInSubmit; }));
                    // ensure Question Group responses are included
                    // see getResponsesWithQuestionGroupAnswers
                    for (_a = 0, responsesToSubmit_2 = responsesToSubmit_3; _a < responsesToSubmit_2.length; _a++) {
                        r = responsesToSubmit_2[_a];
                        if (r.answer.type !== 'Question Group')
                            continue;
                        _loop_12 = function (f) {
                            var match = templatedResponses.find(function (r) { return r.fieldId === (f === null || f === void 0 ? void 0 : f.id); });
                            if (!match || responsesToSubmit_3.find(function (r) { return r.fieldId === match.fieldId; }))
                                return "continue";
                            // hidden in group by conditional logic
                            if ((match.field.groupShowCondition && !(0, utilities_1.object_is_empty)(match.field.groupShowCondition)
                                && !(0, utilities_1.responses_satisfy_conditions)(responses, match.field.groupShowCondition, logicOptions)))
                                return "continue";
                            responsesToSubmit_3.push(match);
                        };
                        for (_b = 0, _c = (_t = r.answer.value) !== null && _t !== void 0 ? _t : []; _b < _c.length; _b++) {
                            f = _c[_b];
                            _loop_12(f);
                        }
                    }
                    errors = [];
                    _d = 0, _e = __spreadArray([enduserId], ((_u = options === null || options === void 0 ? void 0 : options.otherEnduserIds) !== null && _u !== void 0 ? _u : []), true);
                    _6.label = 10;
                case 10:
                    if (!(_d < _e.length)) return [3 /*break*/, 17];
                    eId = _e[_d];
                    _6.label = 11;
                case 11:
                    _6.trys.push([11, 15, , 16]);
                    (0, utilities_1.update_local_storage)('redirecting_public_group', '');
                    _j = (_h = session.api.form_responses).submit_form_response;
                    _l = {};
                    _k = accessCode;
                    if (_k) return [3 /*break*/, 13];
                    return [4 /*yield*/, session.api.form_responses.prepare_form_response({
                            formId: formId,
                            enduserId: eId,
                            isInternalNote: isInternalNote,
                            title: formTitle,
                            parentResponseId: parentResponseId,
                            rootResponseId: rootResponseId,
                            carePlanId: carePlanId,
                            context: context,
                            calendarEventId: calendarEventId,
                            groupId: groupId,
                            groupInstance: groupInstance,
                            groupPosition: groupPosition,
                        })];
                case 12:
                    _k = (_6.sent()).accessCode;
                    _6.label = 13;
                case 13: return [4 /*yield*/, _j.apply(_h, [__assign.apply(void 0, [__assign.apply(void 0, [(_l.accessCode = (_k), _l.responses = __spreadArray(__spreadArray([], responsesToSubmit_3, true), (existingResponses !== null && existingResponses !== void 0 ? existingResponses : []).filter(function (r) {
                                    return !responsesToSubmit_3.find(function (_r) { return r.fieldId === _r.fieldId; })
                                        // but don't include responses which were populated from a patient field and not a prior response
                                        // if these are edited, they would be included in responsesToSubmit
                                        && !r.isPrepopulatedFromEnduserField;
                                })
                                // initializeFields leverages filter_stale_choices to strip answers whose options are no longer visible in multiple choice type questions
                                // existingResponses may still carry stale values for fields the user didn't interact with this session, but preserving them as-is avoids unexpected data loss
                                , true), _l.automationStepId = automationStepId, _l.customerId = customerId, _l.productIds = responsesToSubmit_3.flatMap(function (r) { var _a, _b, _c; return (_c = (_b = (_a = r.field) === null || _a === void 0 ? void 0 : _a.options) === null || _b === void 0 ? void 0 : _b.productIds) !== null && _c !== void 0 ? _c : []; }), _l.utm = (0, utilities_1.get_utm_params)(), _l), (getEnduserAISummary && eId === enduserId ? { enduserAISummary: getEnduserAISummary() } : {})]), (viewedInLanguage && viewedInLanguage !== 'en' ? { viewedInLanguage: viewedInLanguage } : {})])])
                    // do actual redirect later to prevent popup
                ];
                case 14:
                    _g = _6.sent(), formResponse = _g.formResponse, nextFormGroupPublicURL = _g.nextFormGroupPublicURL, redirectTo = _g.redirectTo;
                    // do actual redirect later to prevent popup
                    if (isPublicForm && nextFormGroupPublicURL) {
                        (0, utilities_1.update_local_storage)('redirecting_public_group', 'true');
                    }
                    if (!((_v = options === null || options === void 0 ? void 0 : options.otherEnduserIds) === null || _v === void 0 ? void 0 : _v.length)) { // only track for signle submission
                        if (ga4measurementId) {
                            react_ga4_1.default.event({
                                category: "form_".concat(formResponse.formId),
                                action: "Form Submitted",
                                label: "Form Submitted",
                                transport: "beacon",
                                value: 2,
                            });
                        }
                        (0, utilities_1.emit_gtm_event)({ event: 'form_submitted', formId: formResponse.formId, fieldId: '', title: '', status: '', previousTitle: '', });
                        updateLocalFormResponse(formResponse.id, formResponse);
                        (_w = options === null || options === void 0 ? void 0 : options.onPreRedirect) === null || _w === void 0 ? void 0 : _w.call(options); // in case redirect on success
                        (_x = options === null || options === void 0 ? void 0 : options.onSuccess) === null || _x === void 0 ? void 0 : _x.call(options, formResponse);
                    }
                    else {
                        if (eId === options.otherEnduserIds[options.otherEnduserIds.length - 1]) {
                            updateLocalFormResponse(formResponse.id, formResponse);
                            (_y = options === null || options === void 0 ? void 0 : options.onPreRedirect) === null || _y === void 0 ? void 0 : _y.call(options); // in case redirect on success
                            (_z = options === null || options === void 0 ? void 0 : options.onSuccess) === null || _z === void 0 ? void 0 : _z.call(options, formResponse);
                        }
                    }
                    // Handle backend-provided redirect (e.g., Beluga booking link) with highest priority
                    if (redirectTo) {
                        window.location.href = redirectTo;
                    }
                    // Handle form group continuation redirect
                    else if (isPublicForm && nextFormGroupPublicURL) {
                        window.location.href = nextFormGroupPublicURL;
                    }
                    return [3 /*break*/, 16];
                case 15:
                    err_2 = _6.sent();
                    if (options === null || options === void 0 ? void 0 : options.onBulkErrors) { // only track for signle submission
                        errors.push({ enduserId: eId, message: (err_2 === null || err_2 === void 0 ? void 0 : err_2.message) || (err_2 === null || err_2 === void 0 ? void 0 : err_2.toString()) });
                    }
                    return [3 /*break*/, 16];
                case 16:
                    _d++;
                    return [3 /*break*/, 10];
                case 17:
                    if (errors.length) {
                        (_0 = options === null || options === void 0 ? void 0 : options.onBulkErrors) === null || _0 === void 0 ? void 0 : _0.call(options, errors);
                    }
                    try {
                        (_1 = window.parent) === null || _1 === void 0 ? void 0 : _1.postMessage({ type: 'Form Submitted' }, "*");
                    }
                    catch (err) { }
                    if (goBackURL) {
                        ((_2 = window === null || window === void 0 ? void 0 : window.top) !== null && _2 !== void 0 ? _2 : window).location.href = (0, utilities_1.append_current_utm_params)(goBackURL);
                    }
                    if (submitRedirectURL) {
                        ((_3 = window === null || window === void 0 ? void 0 : window.top) !== null && _3 !== void 0 ? _3 : window).location.href = (0, utilities_1.append_current_utm_params)(submitRedirectURL);
                    }
                    if (form === null || form === void 0 ? void 0 : form.redirectToBookedAppointmentOnSubmit) {
                        url = bookedAppointmentJoinLinkRef.current;
                        if (url) {
                            ((_4 = window === null || window === void 0 ? void 0 : window.top) !== null && _4 !== void 0 ? _4 : window).location.href = (0, utilities_1.append_current_utm_params)(url);
                        }
                    }
                    return [3 /*break*/, 20];
                case 18:
                    err_3 = _6.sent();
                    console.error(err_3);
                    setSubmitErrorMessage((_5 = err_3 === null || err_3 === void 0 ? void 0 : err_3.message) !== null && _5 !== void 0 ? _5 : 'An error occurred');
                    return [3 /*break*/, 20];
                case 19:
                    setSubmittingStatus(undefined);
                    return [7 /*endfinally*/];
                case 20: return [2 /*return*/];
            }
        });
    }); }, [accessCode, automationStepId, enduserId, responses, templatedResponses, selectedFiles, session, handleUpload, existingResponses, ga4measurementId, rootResponseId, parentResponseId, calendarEventId, goBackURL, logicOptions, handleFileUpload, viewedInLanguage]);
    var isNextDisabled = (0, react_1.useCallback)(function () {
        if (uploadingFiles.length) {
            return true;
        }
        if (activeField.children.length === 0) {
            return true;
        }
        if (validateField(activeField.value)) {
            return true;
        }
        return false;
    }, [activeField, validateField, uploadingFiles]);
    // The id of the field whose answer requested an auto-advance, or null for none pending. A field
    // id rather than a bare flag because the answer that requests the advance can land long after it
    // was given -- a Stripe payment succeeding, an Appointment Booking postMessage, a Chargebee
    // payment-source check coming back -- by which time the patient may have pressed Previous and be
    // sitting on a different question. A flag carried no way to tell, so a late answer advanced
    // whichever question happened to be active when it arrived, silently undoing that navigation.
    var autoAdvanceRequestRef = (0, react_1.useRef)(null);
    // Holds the pending auto-advance timer. It lives outside the effect below (rather than in the
    // effect's closure, cleared by its cleanup) so that a re-render during the 250ms wait neither
    // cancels the advance nor schedules a second one.
    var autoAdvanceTimeoutRef = (0, react_1.useRef)(null);
    // Drops BOTH halves of a pending auto-advance: the armed timer and the not-yet-consumed request
    // set by onFieldChange. Clearing only the timer is not enough for a caller outside the hook:
    // child effects flush before the parent's, so TellescopeSingleQuestionFlow's auto-submit effect
    // runs before the effect below. With the request left set, the parent would schedule a fresh
    // advance immediately after the child cancelled it, and a form with both autoSubmit and
    // autoAdvance would flash the next question while submitting.
    var cancelPendingAutoAdvance = (0, react_1.useCallback)(function () {
        autoAdvanceRequestRef.current = null;
        if (autoAdvanceTimeoutRef.current === null)
            return;
        clearTimeout(autoAdvanceTimeoutRef.current);
        autoAdvanceTimeoutRef.current = null;
    }, []);
    // don't make option, to avoid user passing invalid data, like an onclick event
    var goToNextField = (0, react_1.useCallback)(function (answer) {
        var _a, _b, _c;
        if (!currentValue)
            return;
        if (isNextDisabled() && (currentValue === null || currentValue === void 0 ? void 0 : currentValue.answer.type) !== 'Hidden Value')
            return;
        // We are leaving this question, so any auto-advance timer scheduled for it is stale. Drop it:
        // left pending it would both fail its own fire-time check and, worse, make the pending-timer
        // guard swallow the next question's auto-advance request. When the timer itself is what called
        // us it has already cleared the ref, so this is a no-op.
        cancelPendingAutoAdvance();
        lastNavigationDirectionRef.current = 'forward';
        console.log('going to next field');
        if (currentValue.answer.type === 'Question Group') {
            var responsesToSave = ((((_a = currentValue.field.options) === null || _a === void 0 ? void 0 : _a.subFields) || [])
                .map(function (_a) {
                var id = _a.id;
                return responses.find(function (f) { return f.fieldId === id; });
            })
                .filter(function (f) { return f && (f === null || f === void 0 ? void 0 : f.answer.type) !== 'file' && (f === null || f === void 0 ? void 0 : f.answer.type) !== 'files'; }));
            if (responsesToSave.length) {
                session.api.form_responses.save_field_response({
                    accessCode: accessCode,
                    formResponseId: formResponseId,
                    responses: responsesToSave,
                })
                    .catch(console.error);
            }
        }
        else if (((_b = currentValue === null || currentValue === void 0 ? void 0 : currentValue.answer) === null || _b === void 0 ? void 0 : _b.type) !== 'file' && ((_c = currentValue === null || currentValue === void 0 ? void 0 : currentValue.answer) === null || _c === void 0 ? void 0 : _c.type) !== 'files' && (formResponseId || accessCode)) {
            session.api.form_responses.save_field_response({
                accessCode: accessCode,
                formResponseId: formResponseId,
                response: __assign(__assign({}, currentValue), { answer: answer || currentValue.answer }),
            })
                .catch(console.error);
        }
        try {
            window.scrollTo({ top: 0 });
        }
        catch (err) { } // scroll to top if needed
        setActiveField(function (activeField) {
            var newField = (0, exports.getNextField)(activeField, currentValue, responses, logicOptions);
            // when autoadvancing, prevent adding duplicates by checking whether already on stack
            if (newField !== undefined && !prevFieldStackRef.current.find(function (v) { return v.value.id === (activeField === null || activeField === void 0 ? void 0 : activeField.value.id); })) {
                prevFieldStackRef.current.push(activeField);
                setCurrentPageIndex(function (i) { return i + 1; });
            }
            return newField || activeField;
        });
    }, [prevFieldStackRef, currentValue, isNextDisabled, updateFormResponse, session, responses, logicOptions, accessCode, formResponseId, setActiveField, setCurrentPageIndex, cancelPendingAutoAdvance]);
    // The timer below calls whatever goToNextField is current when it fires, not the one captured when
    // it was scheduled, so the advance sees the latest responses and re-checks isNextDisabled() at fire
    // time. activeFieldId comes along so the timer can tell whether the form already moved on.
    // useLayoutEffect, not useEffect: this runs inside the commit, so no timer can fire between a
    // render that moved the form on and the ref catching up to it.
    var latestAutoAdvanceRef = (0, react_1.useRef)({ goToNextField: goToNextField, activeFieldId: (_d = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _d === void 0 ? void 0 : _d.id });
    (0, react_1.useLayoutEffect)(function () {
        var _a;
        latestAutoAdvanceRef.current = { goToNextField: goToNextField, activeFieldId: (_a = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _a === void 0 ? void 0 : _a.id };
    }, [goToNextField, activeField]);
    (0, react_1.useEffect)(function () {
        var _a, _b, _c, _d, _e;
        if (dontAutoadvance) {
            // a form that can't auto-advance must not fire a timer scheduled before the flag flipped
            // (cancelPendingAutoAdvance drops the pending request too)
            cancelPendingAutoAdvance();
            return;
        }
        var requestedFieldId = autoAdvanceRequestRef.current;
        if (requestedFieldId === null)
            return;
        // Consume the request before any guard below, never after one: leaving it set would schedule a
        // fresh timer on the render that follows the pending one firing, skipping a question.
        autoAdvanceRequestRef.current = null;
        var scheduledForFieldId = (_a = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _a === void 0 ? void 0 : _a.id;
        // Only an answer to the question the patient is actually on may advance the form. Anything else
        // is a late async answer for a question already left behind (see autoAdvanceRequestRef), and
        // advancing on it would move the form off a question the patient has not answered -- undoing a
        // Previous they pressed while the answer was still in flight.
        //
        // Sub-fields of the active Question Group count as the active question. A group is never itself
        // autoadvance-eligible (field_can_autoadvance returns false for 'Question Group'), so a group's
        // request can ONLY ever arrive carrying a sub-field id, and an exact-match test would remove
        // Question Group auto-advance altogether. goToNextField still validates the whole group first.
        if (requestedFieldId !== scheduledForFieldId
            && !(((_b = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _b === void 0 ? void 0 : _b.type) === 'Question Group'
                && ((_e = (_d = (_c = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _c === void 0 ? void 0 : _c.options) === null || _d === void 0 ? void 0 : _d.subFields) === null || _e === void 0 ? void 0 : _e.some(function (s) { return s.id === requestedFieldId; }))))
            return;
        // An advance is already pending (a second answer on the same question inside the window, e.g. a
        // changed radio choice or a double click). Keep the first timer and drop this request: two timers
        // would advance twice.
        if (autoAdvanceTimeoutRef.current !== null)
            return;
        // add slight delay so it's obvious which answer was selected before proceeding
        autoAdvanceTimeoutRef.current = setTimeout(function () {
            autoAdvanceTimeoutRef.current = null;
            var _a = latestAutoAdvanceRef.current, latestGoToNextField = _a.goToNextField, activeFieldId = _a.activeFieldId;
            // The form already moved off the answered question while we waited; advancing now would skip a
            // question. goToNextField/goToPreviousField cancel this timer themselves, so in practice this
            // covers the one path that moves activeField without them: the startingFieldId
            // "pick up where you left off" effect above, which calls setActiveField directly.
            if (activeFieldId !== scheduledForFieldId)
                return;
            latestGoToNextField(undefined);
        }, 250);
        // Deliberately no cleanup that clears the timer. This effect re-runs on any change to responses,
        // goToNextField (which itself changes with currentValue, isNextDisabled, logicOptions and
        // formResponseId) or dontAutoadvance. Clearing the timer there and bailing out of the re-run
        // (the request having already been consumed) silently dropped the advance whenever the form
        // re-rendered inside the 250ms window -- which is exactly what a Stripe payment succeeding does.
        // The pending timer is cancelled only when the form actually leaves the question it was
        // scheduled for (goToNextField / goToPreviousField) and on unmount, by the effect below.
    }, [responses, goToNextField, dontAutoadvance, cancelPendingAutoAdvance, activeField]);
    (0, react_1.useEffect)(function () { return cancelPendingAutoAdvance; }, [cancelPendingAutoAdvance]);
    var isPreviousDisabled = (0, react_1.useCallback)(function () {
        var _a, _b;
        return (prevFieldStackRef.current.length === 0
            || ((_b = (_a = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _a === void 0 ? void 0 : _a.options) === null || _b === void 0 ? void 0 : _b.disableGoBack) === true);
    }, [prevFieldStackRef, (_g = (_e = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _e === void 0 ? void 0 : _e.options) === null || _g === void 0 ? void 0 : _g.disableGoBack]);
    var goToPreviousField = (0, react_1.useCallback)(function () {
        if (isPreviousDisabled())
            return;
        cancelPendingAutoAdvance(); // leaving this question: see goToNextField
        lastNavigationDirectionRef.current = 'backward';
        updateInclusion(false);
        var previous = prevFieldStackRef.current.pop();
        if (previous) {
            try {
                window.scrollTo({ top: 0 });
            }
            catch (err) { } // scroll to top if needed
            setActiveField(previous);
            setCurrentPageIndex(function (i) { return i - 1; });
        }
    }, [isPreviousDisabled, updateInclusion, prevFieldStackRef, cancelPendingAutoAdvance]);
    var onFieldChange = (0, react_1.useCallback)(function (value, fieldId, touched) {
        var _a;
        if (touched === void 0) { touched = true; }
        var field = fields.find(function (f) { return f.id === fieldId; });
        // chargebee_answer_is_confirmed: a collect-payment-method-only Chargebee field records an answer
        // on iframe load that the server has not confirmed yet. Only the verified one may advance.
        if (((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.autoAdvance) && (0, utilities_1.field_can_autoadvance)(field) && (0, utilities_1.chargebee_answer_is_confirmed)(field, value)) {
            autoAdvanceRequestRef.current = fieldId;
        }
        setResponses(function (rs) {
            var updated = rs.map(function (r) {
                var _a;
                return r.fieldId !== fieldId ? r : (__assign(__assign(__assign(__assign({}, r), { touched: touched, isCalledOut: shouldCallout(fields === null || fields === void 0 ? void 0 : fields.find(function (f) { return (f === null || f === void 0 ? void 0 : f.id) === fieldId; }), value), isHighlightedOnTimeline: (_a = fields === null || fields === void 0 ? void 0 : fields.find(function (f) { return (f === null || f === void 0 ? void 0 : f.id) === fieldId; })) === null || _a === void 0 ? void 0 : _a.highlightOnTimeline }), ((field === null || field === void 0 ? void 0 : field.type) === 'description' && typeof value === 'string' && value ? { includeInSubmit: true } : {})), { answer: __assign(__assign({}, r.answer), { value: value }), 
                    // keep consistent with initialize existing responses
                    computedValueKey: ((field === null || field === void 0 ? void 0 : field.intakeField) === 'height'
                        ? 'Height'
                        : (field === null || field === void 0 ? void 0 : field.intakeField) === 'weight' && typeof value === 'number'
                            ? 'Weight'
                            : (field === null || field === void 0 ? void 0 : field.intakeField) === 'dateOfBirth' && r.answer.type === 'dateString'
                                ? 'Date of Birth'
                                : (field === null || field === void 0 ? void 0 : field.intakeField) === 'gender' && (r.answer.type === 'Dropdown' || r.answer.type === 'multiple_choice')
                                    ? 'Gender'
                                    : (field === null || field === void 0 ? void 0 : field.intakeField) === 'Address' && r.answer.type === 'Address'
                                        ? 'State'
                                        : undefined) }));
            });
            // Re-apply filter_stale_choices to every other multiple_choice/Dropdown response now that an upstream
            // answer may have changed which option-level showCondition results have flipped. Without this cascade,
            // selections made earlier in the session for options that are no longer visible would silently persist
            // and pass validation since the stored array remains non-empty.
            return updated.map(function (r) {
                if (r.fieldId === fieldId)
                    return r;
                if (r.answer.type !== 'multiple_choice' && r.answer.type !== 'Dropdown')
                    return r;
                var otherField = fields.find(function (f) { return f.id === r.fieldId; });
                if (!otherField)
                    return r;
                if (otherField.type !== 'multiple_choice' && otherField.type !== 'Dropdown')
                    return r;
                var prior = r.answer.value;
                if (!Array.isArray(prior))
                    return r;
                var filtered = filter_stale_choices(prior, otherField, updated, enduser, form);
                if (!Array.isArray(filtered))
                    return r;
                // shallow array comparison — preserve reference if unchanged so memoized derivations don't churn
                if (filtered.length === prior.length && filtered.every(function (v, i) { return v === prior[i]; })) {
                    return r;
                }
                var isEmpty = filtered.length === 0;
                return __assign(__assign(__assign({}, r), (isEmpty ? { touched: false, includeInSubmit: false } : {})), { answer: __assign(__assign({}, r.answer), { value: filtered }) });
            });
        });
        // ensure stripe payment is stored as saved immediately
        var saveField = fields.find(function (f) { return f.id === fieldId && (f.type === 'Stripe' || f.type === 'Appointment Booking'); });
        if (saveField && typeof value === 'string' && (formResponseId || accessCode)) {
            session.api.form_responses.save_field_response({
                accessCode: accessCode,
                formResponseId: formResponseId,
                response: {
                    answer: {
                        type: saveField.type,
                        value: value,
                    },
                    fieldId: saveField.id,
                    fieldTitle: saveField.title,
                    externalId: saveField.externalId,
                    fieldDescription: saveField.description,
                    fieldHtmlDescription: saveField.htmlDescription,
                },
            })
                .catch(console.error);
        }
        var cbSaveField = fields.find(function (f) { return f.id === fieldId && (f.type === 'Chargebee'); });
        if (cbSaveField && typeof value === 'object' && (formResponseId || accessCode)) {
            session.api.form_responses.save_field_response({
                accessCode: accessCode,
                formResponseId: formResponseId,
                response: {
                    answer: {
                        type: cbSaveField.type,
                        value: value,
                    },
                    fieldId: cbSaveField.id,
                    fieldTitle: cbSaveField.title,
                    externalId: cbSaveField.externalId,
                    fieldDescription: cbSaveField.description,
                    fieldHtmlDescription: cbSaveField.htmlDescription,
                },
            })
                .catch(console.error);
        }
    }, [fields, enduser, form]);
    var onAddFile = (0, react_1.useCallback)(function (blobs, fieldId) {
        if (fieldId === void 0) { fieldId = activeField.value.id; }
        setSelectedFiles(function (fs) { return fs.map(function (f) { return f.fieldId !== fieldId ? f : (__assign(__assign({}, f), { blobs: (blobs === undefined
                ? undefined
                : Array.isArray(blobs)
                    ? blobs
                    : [blobs]) })); }); });
    }, [activeField, fields]);
    return {
        enduserId: enduserId,
        formResponseId: formResponseId,
        activeField: templatedActiveField,
        currentValue: currentValue,
        currentFileValue: currentFileValue,
        getResponsesWithQuestionGroupAnswers: getResponsesWithQuestionGroupAnswers,
        fields: fields,
        responses: templatedResponses,
        selectedFiles: selectedFiles,
        onFieldChange: onFieldChange,
        onAddFile: onAddFile,
        isNextDisabled: isNextDisabled,
        isPreviousDisabled: isPreviousDisabled,
        goToPreviousField: goToPreviousField,
        goToNextField: goToNextField,
        submit: submit,
        showSubmit: showSubmit,
        // submitDisabled,
        submitErrorMessage: submitErrorMessage,
        submittingStatus: submittingStatus,
        validateField: validateField,
        validateResponsesForFields: validateResponsesForFields,
        validateCurrentField: validateCurrentField,
        existingResponses: existingResponses,
        repeats: repeats,
        setRepeats: setRepeats,
        currentPageIndex: currentPageIndex,
        getNumberOfRemainingPages: getNumberOfRemainingPages,
        setCustomerId: setCustomerId,
        customization: customization,
        handleDatabaseSelect: handleDatabaseSelect,
        logicOptions: logicOptions,
        uploadingFiles: uploadingFiles,
        setUploadingFiles: setUploadingFiles,
        handleFileUpload: handleFileUpload,
        isAutoAdvancing: isAutoAdvancing,
        cancelPendingAutoAdvance: cancelPendingAutoAdvance,
        lastNavigationDirectionRef: lastNavigationDirectionRef,
        setBookedAppointmentJoinLink: setBookedAppointmentJoinLink,
    };
};
exports.useTellescopeForm = useTellescopeForm;
/**
 * Hook for conditional visibility of multiple choice options.
 * Computes visible choices based on showCondition and provides an onChange wrapper
 * that auto-filters hidden choices from selections (event-driven, not useEffect).
 */
var useConditionalChoices = function (_a) {
    var choices = _a.choices, optionDetails = _a.optionDetails, responses = _a.responses, enduser = _a.enduser, form = _a.form, onChange = _a.onChange, fieldId = _a.fieldId, otherString = _a.otherString;
    // Compute visible choices based on showCondition
    var visibleChoices = (0, react_1.useMemo)(function () {
        if (!choices)
            return [];
        return choices.filter(function (choice, index) {
            var _a;
            var optionDetail = (_a = optionDetails === null || optionDetails === void 0 ? void 0 : optionDetails.find(function (d) { return d.option === choice; })) !== null && _a !== void 0 ? _a : optionDetails === null || optionDetails === void 0 ? void 0 : optionDetails[index];
            if (!(optionDetail === null || optionDetail === void 0 ? void 0 : optionDetail.showCondition) || (0, utilities_1.object_is_empty)(optionDetail.showCondition)) {
                return true;
            }
            return (0, utilities_1.responses_satisfy_conditions)(responses || [], optionDetail.showCondition, {
                dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
                gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
                state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
                form: form,
                activeResponses: responses,
            });
        });
    }, [choices, optionDetails, responses, enduser, form]);
    // Wrap onChange to auto-filter hidden choices (event-driven)
    var handleChange = (0, react_1.useCallback)(function (newValue, fieldId) {
        // Filter out any hidden choices from the new value
        // Allow through: visible choices, the "other" string, and values not in the choices array (custom "other" text)
        var filteredValue = newValue.filter(function (v) {
            return visibleChoices.includes(v) || v === otherString || !(choices === null || choices === void 0 ? void 0 : choices.includes(v));
        });
        onChange(filteredValue, fieldId);
    }, [visibleChoices, otherString, choices, onChange]);
    return { visibleChoices: visibleChoices, handleChange: handleChange };
};
exports.useConditionalChoices = useConditionalChoices;
//# sourceMappingURL=hooks.js.map