"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useConditionalChoices = exports.useTellescopeForm = exports.isDateString = exports.useOrganizationTheme = exports.WithOrganizationTheme = exports.useFieldsForForm = exports.useLoadTreeForFormFields = exports.useListForFormFields = exports.field_with_templated_text = exports.getNextField = exports.useTreeForFormFields = exports.useGraphForFormFields = exports.COMPOUND_LOGIC_LABEL_SENTINEL = exports.default_label_for_compound_logic = exports.loopDetected = exports.useNodeInTree = exports.useFlattenedTree = exports.dateFromOffsetMs = exports.useFormDisplayLanguage = exports.language_code_for_legacy_form_language = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const validation_1 = require("@tellescope/validation");
const types_models_1 = require("@tellescope/types-models");
const index_1 = require("../index");
const react_ga4_1 = __importDefault(require("react-ga4"));
const isEmail_1 = __importDefault(require("validator/lib/isEmail"));
const utilities_1 = require("@tellescope/utilities");
// Bridges legacy form-language display names ('English', 'Spanish', 'Español') and raw codes to a
// TranslationLanguageCode, defaulting to English
const language_code_for_legacy_form_language = (value) => {
    var _a;
    var _b;
    if (!value)
        return 'en';
    if (value === 'Español' || value === 'Spanish')
        return 'es';
    if (utilities_1.TRANSLATION_LANGUAGES.some(l => l.code === value))
        return value;
    return (_b = (_a = utilities_1.TRANSLATION_LANGUAGES.find(l => l.label.toLowerCase() === value.trim().toLowerCase())) === null || _a === void 0 ? void 0 : _a.code) !== null && _b !== void 0 ? _b : 'en';
};
exports.language_code_for_legacy_form_language = language_code_for_legacy_form_language;
// Resolves the patient's browser language to a supported translation code. Returns undefined when the
// browser is English, unsupported, or unavailable (SSR / React Native), i.e. "no auto-detection".
const browser_translation_language_code = () => {
    const iso6391 = typeof navigator !== 'undefined' ? navigator.language : undefined;
    if (!iso6391)
        return undefined;
    // reuses the shared resolver: strips the region ('es-MX' -> 'es') and checks TRANSLATION_LANGUAGES
    const code = (0, utilities_1.translationLanguageCodeForLanguage)({ iso6391 }, { fallback: 'en' });
    return code === 'en' ? undefined : code;
};
const resolve_default_language_code = (form, initialLanguage, detectBrowserLanguage) => {
    var _a;
    if (initialLanguage)
        return (0, exports.language_code_for_legacy_form_language)(initialLanguage);
    const detected = detectBrowserLanguage !== false ? browser_translation_language_code() : undefined;
    // only auto-select a language with a full translation map configured — never the legacy chrome-only
    // Spanish option (publicShowLanguage), which would render a half-translated form
    if (detected && ((_a = form === null || form === void 0 ? void 0 : form.translationConfigurations) === null || _a === void 0 ? void 0 : _a.some(t => t.language === detected)))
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
const useFormDisplayLanguage = ({ form, initialLanguage, detectBrowserLanguage, fetchTranslations }) => {
    // Only the patient's explicit toggle is state; the default is derived, so it resolves correctly on the
    // surfaces where `form` loads after mount (the public intake page) with no effect syncing it back.
    // Once the patient picks a language it pins, and no later form/prop change can override it.
    const [selectedLanguageCode, setLanguageCode] = (0, react_1.useState)();
    const languageCode = (0, react_1.useMemo)(() => (selectedLanguageCode !== null && selectedLanguageCode !== void 0 ? selectedLanguageCode : resolve_default_language_code(form, initialLanguage, detectBrowserLanguage)), [selectedLanguageCode, form, initialLanguage, detectBrowserLanguage]);
    const [maps, setMaps] = (0, react_1.useState)({});
    const translationConfigurations = (0, react_1.useMemo)(() => { var _a; return (_a = form === null || form === void 0 ? void 0 : form.translationConfigurations) !== null && _a !== void 0 ? _a : []; }, [form === null || form === void 0 ? void 0 : form.translationConfigurations]);
    const languageOptions = (0, react_1.useMemo)(() => {
        const options = [{ code: 'en', label: 'English' }];
        for (const { language } of translationConfigurations) {
            if (language === 'en' || options.some(o => o.code === language))
                continue;
            options.push({ code: language, label: language === 'es' ? 'Español' : (0, utilities_1.languageLabelForCode)(language) });
        }
        // preserve the legacy chrome-only Spanish option when the form shows a selector without a configured map
        if ((form === null || form === void 0 ? void 0 : form.publicShowLanguage) && !options.some(o => o.code === 'es')) {
            options.push({ code: 'es', label: 'Español' });
        }
        return options;
    }, [form === null || form === void 0 ? void 0 : form.publicShowLanguage, translationConfigurations]);
    (0, react_1.useEffect)(() => {
        var _a;
        if (languageCode === 'en' || maps[languageCode])
            return;
        const configurationId = (_a = translationConfigurations.find(t => t.language === languageCode)) === null || _a === void 0 ? void 0 : _a.configurationId;
        if (!configurationId || !fetchTranslations)
            return;
        fetchTranslations(configurationId, languageCode)
            .then(map => setMaps(ms => ({ ...ms, [languageCode]: map })))
            .catch(console.error); // missing/unreadable map falls back to English gracefully
    }, [languageCode, maps, translationConfigurations, fetchTranslations]);
    // pass as the `form` prop so every form_display_text_for_language call site resolves translations
    const formForDisplay = (0, react_1.useMemo)(() => {
        var _a;
        var _b;
        return (form && {
            ...form,
            language: (_b = (_a = languageOptions.find(o => o.code === languageCode)) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : languageCode,
            dynamicTranslations: languageCode === 'en' ? undefined : maps[languageCode],
        });
    }, [form, languageCode, maps, languageOptions]);
    return { languageCode, setLanguageCode, formForDisplay, languageOptions };
};
exports.useFormDisplayLanguage = useFormDisplayLanguage;
const dateFromOffsetMs = (offsetMs) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return new Date(d.getTime() + offsetMs);
};
exports.dateFromOffsetMs = dateFromOffsetMs;
const useFlattenedTree = (root) => {
    var _a;
    const flat = [];
    const processing = [root];
    while (processing.length) {
        const node = processing.pop();
        if (!node)
            break;
        flat.push(node.value);
        for (const child of (_a = node.children) !== null && _a !== void 0 ? _a : []) {
            // continue DFS with unprocessed children
            if (flat.find(e => e.id === child.value.id))
                continue;
            processing.push(child);
        }
    }
    return flat;
};
exports.useFlattenedTree = useFlattenedTree;
const useNodeInTree = (root, nodeId) => {
    var _a;
    const processed = [root.value.id];
    const processing = [root];
    while (processing.length) {
        const node = processing.pop();
        if (!node)
            break;
        if (node.value.id === nodeId)
            return node;
        for (const child of (_a = node.children) !== null && _a !== void 0 ? _a : []) {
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
const loopDetected = (edges, startId, endId) => {
    const startEdge = edges.find(e => e.source === startId && e.target === endId);
    const processed = [];
    const processing = [startEdge];
    while (processing.length) {
        const edge = processing.pop();
        if (!edge)
            break;
        if (edge.target === startId)
            return true;
        for (const adjacentEdge of edges.filter(e => e.source === edge.target)) {
            // continue DFS with unprocessed children
            if (processed.includes(adjacentEdge.id))
                continue;
            processing.push(adjacentEdge);
            processed.push(adjacentEdge.id);
        }
    }
    return false;
};
exports.loopDetected = loopDetected;
const default_label_for_compound_logic = (f) => {
    try {
        if (f.$and) {
            return `[${f.$and.map(exports.default_label_for_compound_logic).join(' AND ')}]`;
        }
        if (f.$or) {
            return `(${f.$or.map(exports.default_label_for_compound_logic).join(' OR ')})`;
        }
        if (f.condition) {
            if (typeof f.condition === 'string')
                return f.condition;
            if (typeof f.condition === 'object') {
                const key = Object.keys(f.condition).pop();
                if (!key)
                    return '';
                if (key === '$exists')
                    return '';
                const value = f.condition[key];
                if (value && typeof value === 'object') {
                    const objectKey = Object.keys(value)[0];
                    if (objectKey === '$ne') {
                        return `${key} Does Not Equal ${value[objectKey]}`;
                    }
                    if (objectKey === '$gt') {
                        return `${key} Greater Than ${value[objectKey]}`;
                    }
                    if (objectKey === '$lt') {
                        return `${key} Less Than ${value[objectKey]}`;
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
const useGraphForFormFields = (fields) => {
    var _a;
    const edges = [];
    for (const field of fields) {
        for (const parent of (_a = field.previousFields) !== null && _a !== void 0 ? _a : []) {
            if (parent.info.fieldId) {
                edges.push({
                    source: parent.info.fieldId,
                    target: field.id,
                    type: parent.type,
                    id: `${parent.info.fieldId}-${field.id}`,
                    label: (parent.type === 'previousEquals'
                        ? parent.info.equals // if adding text, make sure that the edge editor is able to remove it first
                        : parent.type === 'compoundLogic'
                            ? (parent.info.label || (0, exports.default_label_for_compound_logic)(parent.info.condition)) // 'Advanced Logic')
                            : "Default"),
                });
            }
        }
    }
    return {
        nodes: ( // important that this is a copy, filter achieves this
        fields.filter(f => {
            var _a;
            return !((f.isInGroup
                && fields.find(p => { var _a, _b; return (_b = (_a = p.options) === null || _a === void 0 ? void 0 : _a.subFields) === null || _b === void 0 ? void 0 : _b.find(s => s.id === f.id); }))
                // "Copy Field" inside a Question Group used to create the copy without isInGroup, leaving it
                // both in the group and as a disconnected box. Hide such a copy only while it is unwired
                // (no incoming or outgoing logic), so no live logic disappears from the flowchart.
                // Only a Question Group parent counts: options.subFields survives a change of type.
                || (!f.isInGroup
                    && ((_a = f.previousFields) !== null && _a !== void 0 ? _a : []).length === 0
                    && fields.find(p => { var _a, _b; return p.type === 'Question Group' && ((_b = (_a = p.options) === null || _a === void 0 ? void 0 : _a.subFields) === null || _b === void 0 ? void 0 : _b.find(s => s.id === f.id)); })
                    && !fields.find(c => { var _a; return ((_a = c.previousFields) !== null && _a !== void 0 ? _a : []).find(pf => { var _a; return ((_a = pf.info) === null || _a === void 0 ? void 0 : _a.fieldId) === f.id; }); })));
        })),
        edges
    };
};
exports.useGraphForFormFields = useGraphForFormFields;
const useTreeForFormFields = (_fields) => {
    var _a;
    var _b, _c;
    // ensure all fields actually belong to the same form
    const fields = _fields.filter(f => f.formId === _fields[0].formId);
    const nodesForId = {};
    for (const step of fields) {
        nodesForId[step.id] = {
            value: step,
            children: [],
        };
    }
    for (const parentId in nodesForId) {
        const parent = nodesForId[parentId];
        for (const childId in nodesForId) {
            if (childId === parentId)
                continue;
            const child = nodesForId[childId];
            if (((_b = child.value.previousFields) !== null && _b !== void 0 ? _b : []).find(p => { var _a; return ((_a = p.info) === null || _a === void 0 ? void 0 : _a.fieldId) === parentId; })) {
                parent.children.push(child);
            }
        }
    }
    // find and return root
    return nodesForId[(_c = (_a = fields.find(s => { var _a; return ((_a = s.previousFields) !== null && _a !== void 0 ? _a : []).find(p => p.type === 'root'); })) === null || _a === void 0 ? void 0 : _a.id) !== null && _c !== void 0 ? _c : ''];
};
exports.useTreeForFormFields = useTreeForFormFields;
const getNextField = (activeField, currentValue, responses, options) => {
    if (activeField.children.length === 0) {
        return;
    }
    // if the one child isn't valid, we can show an early submission now, so don't return it by default
    // if (activeField.children.length === 1) {
    //   return activeField.children[0]
    // } 
    try {
        const advancedLogic = (activeField.children
            .filter(c => !!c.value.previousFields.find(p => p.type === 'compoundLogic' && p.info.fieldId === currentValue.fieldId))
            .map(c => ({ node: c, logic: c.value.previousFields.find(p => p.type === 'compoundLogic' && p.info.fieldId === currentValue.fieldId) }))
            .sort((v1, v2) => v2.logic.info.priority - v1.logic.info.priority) // sort descending (highest priority at index 0)
        );
        for (const { node, logic } of advancedLogic) {
            if ((0, utilities_1.responses_satisfy_conditions)(responses, logic.info.condition, options)) {
                return node;
            }
        }
    }
    catch (err) {
        console.error(err);
    }
    return (activeField.children.find(c => c.value.previousFields.find(p => {
        var _a, _b, _c, _d, _e, _g;
        return p.type === 'previousEquals'
            && p.info.fieldId === currentValue.fieldId
            && (((currentValue.answer.type === 'multiple_choice' || currentValue.answer.type === 'Dropdown')
                && ((_a = currentValue.answer.value) === null || _a === void 0 ? void 0 : _a.includes(p.info.equals)))
                || (p.info.equals === currentValue.answer.value)
                || (currentValue.answer.type === 'Address' && (p.info.equals === ((_b = currentValue.answer.value) === null || _b === void 0 ? void 0 : _b.state)
                    || p.info.equals === ((_c = currentValue.answer.value) === null || _c === void 0 ? void 0 : _c.zipCode)
                    || p.info.equals === ((_d = currentValue.answer.value) === null || _d === void 0 ? void 0 : _d.city)))
                || (currentValue.answer.type === 'Database Select' && ((_e = currentValue.answer.value) === null || _e === void 0 ? void 0 : _e.find(v => v.text === p.info.equals)))
                || (currentValue.answer.type === 'Insurance' && (((_g = currentValue.answer.value) === null || _g === void 0 ? void 0 : _g.payerName) === p.info.equals)));
    }))) || (activeField
        .children.find(c => (c.value.previousFields.find(p => p.type === 'after'
        && p.info.fieldId === activeField.value.id))));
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
const field_with_templated_text = (field, response) => {
    const templated = response === null || response === void 0 ? void 0 : response.field;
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
    const templated_text = (value, raw) => (raw === undefined ? undefined : (value !== null && value !== void 0 ? value : ''));
    const title = templated_text(templated.title, field.title);
    const description = templated_text(templated.description, field.description);
    const htmlDescription = templated_text(templated.htmlDescription, field.htmlDescription);
    // This is a React prop, and the overwhelming majority of fields carry neither a token nor a
    // translation, so hand back the same object rather than a fresh copy on every render.
    if (title === field.title
        && description === field.description
        && htmlDescription === field.htmlDescription)
        return field;
    return { ...field, title, description, htmlDescription };
};
exports.field_with_templated_text = field_with_templated_text;
const useListForFormFields = (fields, responses, options) => {
    const list = [];
    const root = fields.find(f => f.previousFields.find(p => p.type === 'root'));
    if (!root)
        return [];
    list.push(root);
    while (true) {
        const lastField = list[list.length - 1];
        if (!lastField)
            break;
        const currentValue = responses.find(r => r.fieldId === lastField.id);
        if (!currentValue)
            break;
        const nextField = (0, exports.getNextField)({
            value: lastField,
            children: (fields.filter(f => f.previousFields.find(p => p.type !== 'root' && p.info.fieldId === lastField.id))
                .map(value => ({
                value,
                children: []
            })))
        }, currentValue, responses, {
            ...options,
            activeResponses: responses.filter(r => r.fieldId === currentValue.fieldId || list.find(l => l.id === r.fieldId))
        });
        if (!nextField)
            break;
        if (list.find(f => f.id === nextField.value.id))
            break; // prevent infinite looping in safe case
        list.push(nextField.value);
    }
    // The list is built from the raw fields (navigation must not depend on templated text), but it is
    // also what the single-page renderers render, so hand back the display copy of each field. Both
    // forms.tsx and forms.v2.tsx single-page flows go through here.
    const responseForFieldId = new Map(responses.map(r => [r.fieldId, r]));
    return list.map(f => (0, exports.field_with_templated_text)(f, responseForFieldId.get(f.id)));
};
exports.useListForFormFields = useListForFormFields;
// load and build a tree of questions for a form
// only useful for clients who have broad access to forms and form resonses (e.g. users)
const useLoadTreeForFormFields = (formId) => {
    const [, { filtered }] = (0, index_1.useFormFields)({ loadFilter: { formId } });
    const formFieldsLoading = filtered(f => f.formId === formId);
    if (!(0, index_1.value_is_loaded)(formFieldsLoading))
        return undefined;
    return (0, exports.useTreeForFormFields)(formFieldsLoading.value);
};
exports.useLoadTreeForFormFields = useLoadTreeForFormFields;
const useFieldsForForm = (formId) => {
    const [, { filtered, reload }] = (0, index_1.useFormFields)({ loadFilter: { formId: formId !== null && formId !== void 0 ? formId : '' } });
    (0, react_1.useEffect)(() => {
        if (!formId)
            return;
        // ensure formResponses are loaded for a given form
        reload({ loadFilter: { formId } });
    }, [formId, reload]);
    return filtered(f => f.formId === formId);
};
exports.useFieldsForForm = useFieldsForForm;
const OrganizationThemeContext = (0, react_1.createContext)(null);
const WithOrganizationTheme = ({ businessId, organizationIds, children }) => {
    const [theme, setTheme] = (0, react_1.useState)({});
    return ((0, jsx_runtime_1.jsx)(OrganizationThemeContext.Provider, { value: { businessId, organizationIds, theme, setTheme }, children: (0, jsx_runtime_1.jsx)(index_1.WithTheme, { theme: {
                primary: theme.themeColor,
                secondary: theme.themeColorSecondary
            }, children: children }) }));
};
exports.WithOrganizationTheme = WithOrganizationTheme;
// uses context if provided, otherwise fetches separately for each hook call (but doesn't fail)
const useOrganizationTheme = () => {
    var _a, _b;
    const context = (0, react_1.useContext)(OrganizationThemeContext);
    if (context === null) {
        console.warn("useOrganizationTheme should be called in a child of WithOrganizationTheme");
    }
    const session = (0, index_1.useResolvedSession)();
    const [theme, setTheme] = (0, react_1.useState)((_a = context.theme) !== null && _a !== void 0 ? _a : {});
    (0, react_1.useEffect)(() => {
        var _a, _b;
        if (theme.name)
            return; // indicates already loaded
        session.api.organizations.get_theme({
            businessId: (_a = context === null || context === void 0 ? void 0 : context.businessId) !== null && _a !== void 0 ? _a : session.userInfo.businessId,
            organizationIds: (_b = context === null || context === void 0 ? void 0 : context.organizationIds) !== null && _b !== void 0 ? _b : session.userInfo.organizationIds,
        })
            .then(({ theme }) => {
            setTheme(theme);
            context === null || context === void 0 ? void 0 : context.setTheme(theme);
        })
            .catch(console.error);
    }, [theme, session]);
    return (_b = context === null || context === void 0 ? void 0 : context.theme) !== null && _b !== void 0 ? _b : theme;
};
exports.useOrganizationTheme = useOrganizationTheme;
/** @deprecated Use is_valid_mm_dd_yyyy from @tellescope/validation instead — it validates days-in-month and leap years */
const isDateString = (_s = '') => {
    const s = _s.trim();
    if (!/^\d{2}-\d{2}-\d{4}$/.test(s)) {
        return false;
    }
    const [mm, dd] = s.split('-').map(v => parseInt(v)); // dont use shorthand map(parseInt), causes radix mess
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
const isZIPString = (s = '') => /^\d{5}$/.test(s) || /^\d{5}-\d{4}$/.test(s);
// return the existing value to initialie a field, but only if the field type is consistent with the existing response
const existing_response_if_compatible = (existingResponses, field) => {
    var _a;
    if (!existingResponses)
        return undefined;
    const match = (_a = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(_f => _f.fieldId === field.id)) === null || _a === void 0 ? void 0 : _a.answer;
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
const filter_stale_choices = (value, field, responseContext, enduser, form) => {
    var _a;
    var _b;
    if (!value || !Array.isArray(value))
        return value;
    if (field.type !== 'multiple_choice' && field.type !== 'Dropdown')
        return value;
    const options = field.options;
    if (!((_a = options === null || options === void 0 ? void 0 : options.optionDetails) === null || _a === void 0 ? void 0 : _a.length))
        return value; // no option-level conditions to check
    const choices = (_b = options.choices) !== null && _b !== void 0 ? _b : [];
    return value.filter(v => {
        var _a;
        // preserve values not in the choices array (e.g. "other" free-text)
        if (!choices.includes(v))
            return true;
        const optionDetail = (_a = options.optionDetails) === null || _a === void 0 ? void 0 : _a.find(d => d.option === v);
        if (!(optionDetail === null || optionDetail === void 0 ? void 0 : optionDetail.showCondition) || (0, utilities_1.object_is_empty)(optionDetail.showCondition)) {
            return true; // no condition means always visible
        }
        return (0, utilities_1.responses_satisfy_conditions)(responseContext, optionDetail.showCondition, {
            dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
            gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
            state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
            form,
            activeResponses: responseContext,
        });
    });
};
const shouldCallout = (field, value) => {
    var _a;
    if (!field)
        return false;
    if (!value)
        return false;
    try {
        if (!((_a = field.calloutConditions) === null || _a === void 0 ? void 0 : _a.length))
            return false;
        for (const condition of field.calloutConditions) {
            if (Array.isArray(value) && value.find(v => v === condition.value)) {
                return true;
            }
            if (value === condition.value) {
                return true;
            }
        }
    }
    catch (err) { }
    return false;
};
const LEGACY_BOOKED_APPOINTMENT_JOIN_LINK_KEY = 'tellescope_last_booking_page_join_link';
const useTellescopeForm = ({ dontAutoadvance, isPublicForm, form, urlLogicValue, customization, carePlanId, calendarEventId, context, ga4measurementId, rootResponseId, parentResponseId, accessCode, existingResponses, automationStepId, enduserId, formResponseId, fields, isInternalNote, formTitle, submitRedirectURL, enduser, groupId, groupInstance, groupPosition, startingFieldId, getEnduserAISummary, viewedInLanguage, dynamicTranslations }) => {
    var _a, _b, _c, _d;
    var _e;
    const { amPm, hoursAmPm, minutes } = (0, utilities_1.get_time_values)(new Date());
    const root = (0, exports.useTreeForFormFields)(fields);
    if (!root) {
        console.error(fields);
        throw new Error("Root not found for given fields"); // don't change this message, error handlers expect it
    }
    const formId = root.value.formId;
    const session = (0, index_1.useResolvedSession)();
    const sessionType = session.type;
    const { handleUpload } = (0, index_1.useFileUpload)({ enduserId: session.type === 'enduser' ? session.userInfo.id : enduserId });
    const [, { updateElement: updateFormResponse, updateLocalElement: updateLocalFormResponse }] = (0, index_1.useFormResponses)({ dontFetch: true });
    const [customerId, setCustomerId] = (0, react_1.useState)();
    const [activeField, setActiveField] = (0, react_1.useState)(root);
    const [submittingStatus, setSubmittingStatus] = (0, react_1.useState)(undefined);
    const [submitErrorMessage, setSubmitErrorMessage] = (0, react_1.useState)('');
    const [currentPageIndex, setCurrentPageIndex] = (0, react_1.useState)(0);
    const [uploadingFiles, setUploadingFiles] = (0, react_1.useState)([]);
    const prevFieldStackRef = (0, react_1.useRef)([]);
    const lastNavigationDirectionRef = (0, react_1.useRef)(null);
    // Join link of an appointment booked in this form since the page loaded (redirectToBookedAppointmentOnSubmit).
    // Held in memory only: it is never written to or read from browser storage.
    const bookedAppointmentJoinLinkRef = (0, react_1.useRef)(undefined);
    const setBookedAppointmentJoinLink = (0, react_1.useCallback)((link) => {
        bookedAppointmentJoinLinkRef.current = link;
    }, []);
    // retire the value earlier versions kept in localStorage
    (0, react_1.useEffect)(() => {
        try {
            window.localStorage.removeItem(LEGACY_BOOKED_APPOINTMENT_JOIN_LINK_KEY);
        }
        catch (err) { }
    }, []);
    // Auto-advance state for form continuation
    const [isAutoAdvancing, setIsAutoAdvancing] = (0, react_1.useState)(false);
    const autoAdvanceCompletedRef = (0, react_1.useRef)(false);
    const autoAdvanceStartTimeRef = (0, react_1.useRef)(null);
    const [repeats, setRepeats] = (0, react_1.useState)({});
    const gaEventRef = (0, react_1.useRef)({});
    const gtmEventRef = (0, react_1.useRef)({});
    const fieldViewCacheRef = (0, react_1.useRef)({}); // fieldId -> timestamp
    let goBackURL = '';
    try {
        goBackURL = new URL(window.location.href).searchParams.get('back') || '';
    }
    catch (err) { }
    (0, index_1.useAddGTMTag)(form === null || form === void 0 ? void 0 : form.gtmTag);
    (0, react_1.useEffect)(() => {
        try {
            window.location.hash = activeField.value.id;
        }
        catch (err) { }
    }, [activeField]);
    const getNumberOfRemainingPages = (0, react_1.useCallback)((field = activeField.value, explored = []) => {
        // prevents recursing on an already explored node (there shouldn't be loops anyway, but just in case)
        if (explored.includes(field.id))
            return 0;
        explored.push(field.id); // make sure to push this node to prevent future exploration
        const children = fields.filter(f => (f.previousFields.find(f => f.type !== 'root' && f.info.fieldId === field.id)));
        if (children.length === 0)
            return 0;
        return (1 + Math.max(...children.map(c => getNumberOfRemainingPages(c, explored))));
    }, [activeField, fields]);
    (0, react_1.useEffect)(() => {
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
            category: `form_${activeField.value.formId}`,
            action: "Form Progress",
            label: activeField.value.title,
            transport: "beacon",
            value: 1,
        });
    }, [ga4measurementId, activeField]);
    (0, react_1.useEffect)(() => {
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
    (0, react_1.useEffect)(() => {
        if (!accessCode && !formResponseId)
            return; // Need either accessCode or formResponseId
        const fieldId = activeField.value.id;
        const now = Date.now();
        const lastLogged = fieldViewCacheRef.current[fieldId];
        // Only log if field hasn't been logged before, or more than 60 seconds have passed
        const shouldLog = !lastLogged || (now - lastLogged > 60000); // 60 seconds
        if (shouldLog) {
            fieldViewCacheRef.current[fieldId] = now;
            // Call API to log the view (fire and forget, don't block UI)
            session.api.form_responses.save_field_response({
                accessCode,
                formResponseId,
                viewOnly: true,
                fieldId,
            }).catch(err => {
                // Silent fail - view tracking is non-critical
                console.debug('Failed to log field view:', err);
            });
        }
    }, [activeField, accessCode, formResponseId, session]);
    // placeholders for initial fields, reset when fields prop changes, since questions are now different (e.g. different form selected) 
    const fieldInitRef = (0, react_1.useRef)('');
    const initializeFields = (0, react_1.useCallback)(() => (fields.map(f => {
        var _a, _b, _c, _d, _e, _g, _h, _j, _k, _l, _m, _o, _p, _q, _t, _u, _v, _w, _x;
        const existingValue = existing_response_if_compatible(existingResponses, f);
        const filteredValue = (existingValue != null && Array.isArray(existingValue) && (f.type === 'multiple_choice' || f.type === 'Dropdown')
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
            isCalledOut: (_a = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id)) === null || _a === void 0 ? void 0 : _a.isCalledOut,
            isHighlightedOnTimeline: (_b = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id)) === null || _b === void 0 ? void 0 : _b.isHighlightedOnTimeline,
            disabled: !!(((_d = (_c = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id)) === null || _c === void 0 ? void 0 : _c.answer) === null || _d === void 0 ? void 0 : _d.value) && f.disabledWhenPrepopulated),
            // keep consistent with onFieldChange
            computedValueKey: (
            // the height typeof is unnecessary (no actual type comparison), but don't change without testing both number and height question types
            (f === null || f === void 0 ? void 0 : f.intakeField) === 'height' && typeof ((_g = (_e = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id)) === null || _e === void 0 ? void 0 : _e.answer) === null || _g === void 0 ? void 0 : _g.value)
                ? 'Height'
                : (f === null || f === void 0 ? void 0 : f.intakeField) === 'weight' && typeof ((_j = (_h = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id)) === null || _h === void 0 ? void 0 : _h.answer) === null || _j === void 0 ? void 0 : _j.value) === 'number'
                    ? 'Weight'
                    : (f === null || f === void 0 ? void 0 : f.intakeField) === 'dateOfBirth' && ((_l = (_k = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id)) === null || _k === void 0 ? void 0 : _k.answer) === null || _l === void 0 ? void 0 : _l.type) === 'dateString'
                        ? 'Date of Birth'
                        : (f === null || f === void 0 ? void 0 : f.intakeField) === 'gender' && ['multiple_choice', 'Dropdown'].includes(((_o = (_m = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id)) === null || _m === void 0 ? void 0 : _m.answer) === null || _o === void 0 ? void 0 : _o.type) || '')
                            ? 'Gender'
                            : (f === null || f === void 0 ? void 0 : f.intakeField) === 'Address' && (existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(r => r.fieldId === f.id && r.answer.type === 'Address'))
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
                                ? `${`${hoursAmPm < 10 ? '0' : ''}${hoursAmPm}`}:${minutes} ${amPm.toUpperCase()} ${(0, utilities_1.getLocalTimezone)()}`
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
    })), [fields, existingResponses, enduser, form]);
    const [responses, setResponses] = (0, react_1.useState)(initializeFields());
    (0, react_1.useEffect)(() => {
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
    const templatedResponses = (0, react_1.useMemo)(() => {
        // Display translation must run BEFORE template replacement: the map is keyed by the raw English
        // source (with {{...}} placeholders intact — the translation prompt preserves them byte-for-byte),
        // so once values are spliced in the key no longer matches.
        const translateDisplay = (text) => (dynamicTranslations === null || dynamicTranslations === void 0 ? void 0 : dynamicTranslations[text]) || text;
        // Enables {{form_response.score.<title>}} in field text. Resolved against the answers given so
        // far, exactly like the real-time scoring banner, and independently of form.realTimeScoring.
        const scoring = form === null || form === void 0 ? void 0 : form.scoring;
        return responses.map(response => {
            const originalField = fields.find(f => f.id === response.fieldId) || response.field;
            return {
                ...response,
                // The top-level fieldTitle/fieldDescription/fieldHtmlDescription snapshots are persisted with
                // the submission and must remain the (templated) ENGLISH source — never translated.
                fieldTitle: (0, utilities_1.replace_form_field_template_values)(originalField.title || '', { enduser, responses, scoring }),
                fieldDescription: (0, utilities_1.replace_form_field_template_values)(originalField.description || '', { enduser, responses, scoring }),
                // No escapeHTMLValues here: this value is persisted with the submission and is only ever
                // read back by sanitize_user_html (staff + portal submitted-response views), which strips
                // iframes, so patient-supplied markup cannot become a frame.
                fieldHtmlDescription: (0, utilities_1.replace_form_field_template_values)(originalField.htmlDescription || '', { enduser, responses, scoring, escapeNewlinesAsHTMLBreaks: true }),
                // the nested field copy is what the live form renders — display-only, so translation is safe here
                field: {
                    ...response.field,
                    title: (0, utilities_1.replace_form_field_template_values)(translateDisplay(originalField.title || ''), { enduser, responses, scoring }),
                    description: (0, utilities_1.replace_form_field_template_values)(translateDisplay(originalField.description || ''), { enduser, responses, scoring }),
                    // escapeHTMLValues is required here: this is what the live form renders via
                    // sanitize_user_html_with_iframes, so an unescaped patient answer spliced in from
                    // {{enduser.*}} could otherwise inject an iframe into an admin-authored description.
                    htmlDescription: (0, utilities_1.replace_form_field_template_values)(translateDisplay(originalField.htmlDescription || ''), { enduser, responses, scoring, escapeNewlinesAsHTMLBreaks: true, escapeHTMLValues: true }),
                }
            };
        });
    }, [responses, fields, enduser, dynamicTranslations, form === null || form === void 0 ? void 0 : form.scoring]);
    // placeholders for initial files, reset when fields prop changes, since questions are now different (e.g. different form selected) 
    const fileInitRef = (0, react_1.useRef)('');
    const initializeFiles = (0, react_1.useCallback)(() => (fields.map(f => ({
        fieldId: f.id,
        fieldTitle: f.title,
        externalId: f.externalId,
        blob: undefined,
    }))), [fields]);
    const [selectedFiles, setSelectedFiles] = (0, react_1.useState)(initializeFiles());
    (0, react_1.useEffect)(() => {
        // Be very careful about refreshing data to avoid losing progress -- only in the case the selected form has changed
        if (fileInitRef.current === formId)
            return;
        fileInitRef.current = formId;
        setSelectedFiles(initializeFiles());
    }, [formId, initializeFiles]);
    const currentValue = (templatedResponses.find(f => f.fieldId === activeField.value.id));
    const currentFileValue = (selectedFiles.find(f => f.fieldId === activeField.value.id));
    // Create templated version of activeField for UI display
    // This applies template replacements to the field's title/description
    const templatedActiveField = (0, react_1.useMemo)(() => {
        const templatedResponse = templatedResponses.find(r => r.fieldId === activeField.value.id);
        if (templatedResponse) {
            return {
                ...activeField,
                value: templatedResponse.field
            };
        }
        return activeField;
    }, [activeField, templatedResponses]);
    const activeResponses = templatedResponses.filter(r => r.includeInSubmit);
    // Include Question Group sub-field responses for scoring
    for (const r of activeResponses) {
        if (((_a = r === null || r === void 0 ? void 0 : r.answer) === null || _a === void 0 ? void 0 : _a.type) !== 'Question Group')
            continue;
        for (const f of ((_e = r.answer.value) !== null && _e !== void 0 ? _e : [])) {
            const match = templatedResponses.find(tr => tr.fieldId === (f === null || f === void 0 ? void 0 : f.id));
            if (!match || activeResponses.find(ar => ar.fieldId === match.fieldId))
                continue;
            activeResponses.push(match);
        }
    }
    const logicOptions = {
        urlLogicValue,
        activeResponses,
        dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
        gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
        state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
        form,
    };
    // Auto-advance to target field when startingFieldId is provided
    (0, react_1.useEffect)(() => {
        var _a;
        if (!startingFieldId || responses.length === 0 || autoAdvanceCompletedRef.current)
            return;
        // Start timing on first run
        if (autoAdvanceStartTimeRef.current === null) {
            autoAdvanceStartTimeRef.current = Date.now();
            setIsAutoAdvancing(true);
        }
        const finishAutoAdvance = () => {
            const elapsed = Date.now() - (autoAdvanceStartTimeRef.current || 0);
            const remainingTime = Math.max(0, 1000 - elapsed); // Ensure at least 1 second
            setTimeout(() => {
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
        const currentResponse = responses.find(r => r.fieldId === activeField.value.id);
        // If no response or no answer, we've reached the first unanswered question
        if (!currentResponse || !((_a = currentResponse.answer) === null || _a === void 0 ? void 0 : _a.value)) {
            finishAutoAdvance();
            return;
        }
        // Auto-advance to next field using existing logic
        if (!prevFieldStackRef.current.find(v => v.value.id === (activeField === null || activeField === void 0 ? void 0 : activeField.value.id))) {
            prevFieldStackRef.current.push(activeField);
            setCurrentPageIndex(i => i + 1);
        }
        const nextNode = (0, exports.getNextField)(activeField, currentResponse, responses, logicOptions);
        if (nextNode) {
            setActiveField(nextNode);
            // The useEffect will run again with the new activeField
        }
        else {
            finishAutoAdvance();
        }
    }, [startingFieldId, responses.length, activeField, logicOptions]);
    const handleDatabaseSelect = (0, react_1.useCallback)((databaseRecords) => {
        try {
            // no need to update if there's no prepopulation
            if (!(fields === null || fields === void 0 ? void 0 : fields.find(f => { var _a, _b; return ((_a = f.prepopulateFromDatabase) === null || _a === void 0 ? void 0 : _a.databaseId) && ((_b = f.prepopulateFromDatabase) === null || _b === void 0 ? void 0 : _b.field); })))
                return;
            setResponses(rs => rs.map(r => {
                var _a, _b, _c, _d, _e, _g;
                var _h;
                const field = fields.find(f => f.id === r.fieldId);
                // don't overwrite an existing value by default
                if (!((_a = field === null || field === void 0 ? void 0 : field.prepopulateFromDatabase) === null || _a === void 0 ? void 0 : _a.overwrite)) {
                    if (r.answer.type === 'Address') {
                        if (!(0, utilities_1.object_is_empty)((_h = r.answer.value) !== null && _h !== void 0 ? _h : {})) {
                            return r;
                        }
                    }
                    else if ((_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) {
                        return r;
                    }
                }
                if (!(((_c = field === null || field === void 0 ? void 0 : field.prepopulateFromDatabase) === null || _c === void 0 ? void 0 : _c.databaseId)
                    && ((_d = field === null || field === void 0 ? void 0 : field.prepopulateFromDatabase) === null || _d === void 0 ? void 0 : _d.field))) {
                    return r;
                }
                const databaseValues = (databaseRecords
                    .map(r => ((r.values || []).find(v => {
                    var _a, _b, _c;
                    return (v.label === ((_a = field.prepopulateFromDatabase) === null || _a === void 0 ? void 0 : _a.field)
                        && ((_b = databaseRecords[0]) === null || _b === void 0 ? void 0 : _b.databaseId) === ((_c = field.prepopulateFromDatabase) === null || _c === void 0 ? void 0 : _c.databaseId));
                })))
                    .filter(v => v));
                if (databaseValues.length === 0)
                    return r;
                const stringValues = [];
                for (const databaseValue of databaseValues) {
                    if (r.answer.type === 'Timezone') {
                        if (typeof databaseValue.value !== 'string') {
                            continue;
                        }
                        if (!types_models_1.TIMEZONES.includes(databaseValue.value)) {
                            continue;
                        }
                        return { ...r, answer: { ...r.answer, value: databaseValue.value } };
                    }
                    if (databaseValue.type === 'Address') {
                        if (r.answer.type !== 'Address')
                            return r;
                        return {
                            ...r,
                            answer: {
                                ...r.answer,
                                value: {
                                    ...databaseValue.value,
                                    addressLineOne: ((_e = databaseValue.value) === null || _e === void 0 ? void 0 : _e.lineOne) || '',
                                    addressLineTwo: ((_g = databaseValue.value) === null || _g === void 0 ? void 0 : _g.lineTwo) || '',
                                }
                            }
                        };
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
                    return {
                        ...r,
                        answer: {
                            ...r.answer,
                            value: stringValues.join(' \n\n')
                        }
                    };
                }
                return r;
            }));
        }
        catch (err) {
            console.error(err);
        }
    }, [fields]);
    const updateInclusion = (0, react_1.useCallback)((includeInSubmit) => {
        setResponses(rs => {
            const current = rs.find(r => r.fieldId === (currentValue === null || currentValue === void 0 ? void 0 : currentValue.fieldId));
            if (!current)
                return rs;
            return ([
                ...rs.filter(r => r.fieldId !== current.fieldId),
                {
                    ...current,
                    includeInSubmit,
                }
            ]);
        });
    }, [currentValue]);
    (0, react_1.useEffect)(() => {
        if (currentValue === null || currentValue === void 0 ? void 0 : currentValue.includeInSubmit)
            return;
        updateInclusion(true);
    }, [updateInclusion, currentValue]);
    const validateBasicField = (0, react_1.useCallback)((field) => {
        var _a, _b, _c, _d, _e, _g, _h, _j, _k, _l, _m, _o, _p, _q, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21, _22, _23, _24, _25, _26, _27, _28, _29, _30, _31, _32, _33, _34, _35;
        var _36, _37, _38, _39, _40, _41, _42, _43;
        const value = responses.find(r => r.fieldId === field.id);
        const file = selectedFiles.find(r => r.fieldId === field.id);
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
            const relationship = ((_j = value.answer.value) === null || _j === void 0 ? void 0 : _j.relationship) || (0, utilities_1.insurance_relationships_for_field)(field).defaultRelationship;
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
                return (_36 = err === null || err === void 0 ? void 0 : err.message) !== null && _36 !== void 0 ? _36 : "Enter a valid phone number";
            }
        }
        if (field.type === 'description')
            return null;
        if (field.type === 'string' || field.type === 'stringLong' || field.type === 'number') {
            if (((_w = field.options) === null || _w === void 0 ? void 0 : _w.maxLength) && field.options.maxLength !== -1) {
                if (((_37 = value.answer.value) !== null && _37 !== void 0 ? _37 : '').toString().length > field.options.maxLength) {
                    return `Answer must be no more than ${field.options.maxLength} characters`;
                }
            }
            if (((_x = field.options) === null || _x === void 0 ? void 0 : _x.minLength) && field.options.minLength !== -1) {
                // allow optional when min length is greater than 0, only show error when value is entered
                if (field.isOptional && !value.answer.value)
                    return null;
                if (((_38 = value.answer.value) !== null && _38 !== void 0 ? _38 : '').toString().length < field.options.minLength) {
                    return `Answer must be at least ${field.options.minLength} characters`;
                }
            }
            if (((_y = field.options) === null || _y === void 0 ? void 0 : _y.repeat) && (!field.isOptional || value.answer.value || repeats[field.id])) {
                if (value.answer.value !== repeats[field.id]) {
                    return `Answers must match`;
                }
            }
            if (value.answer.type === 'string' && (value.answer.value || '').length >= 5000) {
                return `Must be under 5000 characters, got ${(_z = value.answer.value) === null || _z === void 0 ? void 0 : _z.length}`;
            }
            if (value.answer.type === 'stringLong' && (value.answer.value || '').length >= 20000) {
                return `Must be under 20000 characters, got ${(_0 = value.answer.value) === null || _0 === void 0 ? void 0 : _0.length}`;
            }
        }
        if (value.answer.type === 'number' && value.answer.value) {
            if (((_39 = (_1 = field.options) === null || _1 === void 0 ? void 0 : _1.min) !== null && _39 !== void 0 ? _39 : -Infinity) >= value.answer.value) {
                return `Must be greater than ${(_2 = field.options) === null || _2 === void 0 ? void 0 : _2.min}`;
            }
            if (((_40 = (_3 = field.options) === null || _3 === void 0 ? void 0 : _3.max) !== null && _40 !== void 0 ? _40 : Infinity) <= value.answer.value) {
                return `Must be less than ${(_4 = field.options) === null || _4 === void 0 ? void 0 : _4.max}`;
            }
        }
        if (value.answer.type === 'dateString' && value.answer.value) {
            const dateStr = value.answer.value;
            if (((_5 = field.options) === null || _5 === void 0 ? void 0 : _5.minDateOffsetMs) !== undefined) {
                const minDate = (0, exports.dateFromOffsetMs)(field.options.minDateOffsetMs);
                const parsed = new Date((0, utilities_1.MM_DD_YYYY_to_YYYY_MM_DD)(dateStr));
                parsed.setMinutes(parsed.getMinutes() + parsed.getTimezoneOffset());
                parsed.setHours(0, 0, 0, 0);
                if (parsed < minDate) {
                    return `Date must not be earlier than ${(0, utilities_1.mm_dd_yyyy)(minDate)}`;
                }
            }
            if (((_6 = field.options) === null || _6 === void 0 ? void 0 : _6.maxDateOffsetMs) !== undefined) {
                const maxDate = (0, exports.dateFromOffsetMs)(field.options.maxDateOffsetMs);
                const parsed = new Date((0, utilities_1.MM_DD_YYYY_to_YYYY_MM_DD)(dateStr));
                parsed.setMinutes(parsed.getMinutes() + parsed.getTimezoneOffset());
                parsed.setHours(0, 0, 0, 0);
                if (parsed > maxDate) {
                    return `Date must not be later than ${(0, utilities_1.mm_dd_yyyy)(maxDate)}`;
                }
            }
        }
        if (value.answer.type === 'date' && value.answer.value) {
            const dateVal = new Date(value.answer.value);
            if (((_7 = field.options) === null || _7 === void 0 ? void 0 : _7.minDateOffsetMs) !== undefined) {
                const minDate = (0, exports.dateFromOffsetMs)(field.options.minDateOffsetMs);
                if (dateVal < minDate) {
                    return `Date must not be earlier than ${(0, utilities_1.mm_dd_yyyy)(minDate)}`;
                }
            }
            if (((_8 = field.options) === null || _8 === void 0 ? void 0 : _8.maxDateOffsetMs) !== undefined) {
                const maxDate = (0, exports.dateFromOffsetMs)(field.options.maxDateOffsetMs);
                maxDate.setHours(23, 59, 59, 999);
                if (dateVal > maxDate) {
                    return `Date must not be later than ${(0, utilities_1.mm_dd_yyyy)(maxDate)}`;
                }
            }
        }
        if (field.isOptional || (sessionType === 'user' && field.type === 'Appointment Booking' && !enduserId)) {
            return null;
        }
        if (value.answer.type === 'Height') {
            if (typeof ((_9 = value.answer.value) === null || _9 === void 0 ? void 0 : _9.feet) !== 'number' || isNaN((_10 = value.answer.value) === null || _10 === void 0 ? void 0 : _10.feet)) {
                return "Feet must be provided";
            }
            if (typeof ((_11 = value.answer.value) === null || _11 === void 0 ? void 0 : _11.inches) !== 'number' || isNaN((_12 = value.answer.value) === null || _12 === void 0 ? void 0 : _12.inches)) {
                return "Inches must be provided (enter 0 for no inches)";
            }
            // Convert height to total inches for min/max validation
            const totalInches = ((((_13 = value.answer.value) === null || _13 === void 0 ? void 0 : _13.feet) || 0) * 12) + (((_14 = value.answer.value) === null || _14 === void 0 ? void 0 : _14.inches) || 0);
            if (((_15 = field.options) === null || _15 === void 0 ? void 0 : _15.min) !== undefined && field.options.min !== -Infinity && totalInches < field.options.min) {
                const minFeet = Math.floor(field.options.min / 12);
                const minInches = field.options.min % 12;
                return `Height must be at least ${minFeet}' ${minInches}"`;
            }
            if (((_16 = field.options) === null || _16 === void 0 ? void 0 : _16.max) !== undefined && field.options.max !== Infinity && totalInches > field.options.max) {
                const maxFeet = Math.floor(field.options.max / 12);
                const maxInches = field.options.max % 12;
                return `Height must be no more than ${maxFeet}' ${maxInches}"`;
            }
        }
        if (value.answer.type === 'Related Contacts') {
            for (let i = 0; i < ((_41 = value.answer.value) !== null && _41 !== void 0 ? _41 : []).length; i++) {
                const contact = value.answer.value[i];
                const errorMessage = (0, index_1.contact_is_valid)(contact);
                if (errorMessage) {
                    return `Contact ${i + 1}: ${errorMessage}`;
                }
                if (Object.values(contact).every(v => !v)) {
                    return `Contact ${i + 1}: At least one field is required`;
                }
            }
        }
        if (value.answer.type === 'Medications') {
            if (!((_18 = (_17 = value.answer) === null || _17 === void 0 ? void 0 : _17.value) === null || _18 === void 0 ? void 0 : _18.length)) {
                return "At least one medication is required";
            }
            for (const m of (_42 = value.answer.value) !== null && _42 !== void 0 ? _42 : []) {
                if (!(m.drugName || m.otherDrug)) {
                    return "A drug selection is required for each medication";
                }
            }
        }
        // remaining are required, non-empty
        if (field.type === 'file' || field.type === 'files') {
            const blobCount = (_43 = (_19 = file.blobs) === null || _19 === void 0 ? void 0 : _19.length) !== null && _43 !== void 0 ? _43 : 0;
            let existingCount = 0;
            if (field.type === 'files' && value.answer.type === 'files' && Array.isArray(value.answer.value)) {
                existingCount = value.answer.value.filter(av => { var _a; return !((_a = file.blobs) === null || _a === void 0 ? void 0 : _a.some(b => b.name === av.name)); }).length;
            }
            else if (field.type === 'file' && value.answer.type === 'file' && ((_20 = value.answer.value) === null || _20 === void 0 ? void 0 : _20.secureName)) {
                const existingFileName = value.answer.value.name;
                const hasMatchingBlob = (_21 = file.blobs) === null || _21 === void 0 ? void 0 : _21.some(b => b.name === existingFileName);
                existingCount = hasMatchingBlob ? 0 : 1;
            }
            const totalCount = blobCount + existingCount;
            if (totalCount === 0) {
                return "A file is required";
            }
            if (typeof ((_22 = field.options) === null || _22 === void 0 ? void 0 : _22.min) === 'number' && totalCount < field.options.min) {
                return `At least ${(_23 = field.options) === null || _23 === void 0 ? void 0 : _23.min} file(s) are required`;
            }
            if (typeof ((_24 = field.options) === null || _24 === void 0 ? void 0 : _24.max) === 'number' && totalCount > field.options.max) {
                return `At most ${(_25 = field.options) === null || _25 === void 0 ? void 0 : _25.max} file(s) are allowed`;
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
            const stateOnly = (_27 = (_26 = field.options) === null || _26 === void 0 ? void 0 : _26.addressFields) === null || _27 === void 0 ? void 0 : _27.includes('state');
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
            if (!isZIPString((_28 = value.answer.value) === null || _28 === void 0 ? void 0 : _28.zipCode) && !stateOnly) {
                return "Enter a valid ZIP code";
            }
            if (!((_29 = value.answer.value) === null || _29 === void 0 ? void 0 : _29.zipPlusFour) && field.fullZIP && !stateOnly) {
                return "ZIP+4 is required";
            }
            if (((_30 = value.answer.value) === null || _30 === void 0 ? void 0 : _30.zipPlusFour) && !stateOnly) {
                const zipPlus4 = ((_31 = value.answer.value) === null || _31 === void 0 ? void 0 : _31.zipPlusFour) || '';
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
            let rowNumber = 0;
            for (const row of value.answer.value || []) {
                rowNumber++;
                for (const cell of row) {
                    if (!cell.entry) {
                        return `Enter a value for ${cell.label} in row ${rowNumber}`;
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
                return `A value must be ${value.answer.type === 'multiple_choice' ? 'checked' : 'selected'}`;
            }
        }
        else if (value.answer.type === 'number') {
            if (typeof value.answer.value !== 'number') {
                return "Please enter a number";
            }
        }
        else if (value.answer.type === 'rating') {
            if ((((_32 = field === null || field === void 0 ? void 0 : field.options) === null || _32 === void 0 ? void 0 : _32.from) && value.answer.value < field.options.from)
                || ((_33 = field === null || field === void 0 ? void 0 : field.options) === null || _33 === void 0 ? void 0 : _33.to) && value.answer.value > field.options.to) {
                return `Please enter a number between ${(_34 = field === null || field === void 0 ? void 0 : field.options) === null || _34 === void 0 ? void 0 : _34.from} and ${(_35 = field === null || field === void 0 ? void 0 : field.options) === null || _35 === void 0 ? void 0 : _35.to}`;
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
    const validateField = (0, react_1.useCallback)((field) => {
        var _a, _b, _c, _d, _e;
        var _g, _h, _j;
        const value = responses.find(r => r.fieldId === field.id);
        if (!value)
            return "Value is missing";
        if (value.answer.type === 'Question Group') {
            for (const f of (_g = (_a = field.options) === null || _a === void 0 ? void 0 : _a.subFields) !== null && _g !== void 0 ? _g : []) {
                const match = fields.find(_f => _f.id === f.id);
                if (!match)
                    continue;
                const message = validateBasicField(match);
                if (message)
                    return message;
            }
        }
        const message = validateBasicField(field);
        if (message)
            return message;
        if (value.answer.type === 'Table Input') {
            for (const row of (_h = value.answer.value) !== null && _h !== void 0 ? _h : []) {
                for (const cell of row) {
                    const type = (_d = (_c = (_b = field.options) === null || _b === void 0 ? void 0 : _b.tableChoices) === null || _c === void 0 ? void 0 : _c.find(t => t.label === cell.label)) === null || _d === void 0 ? void 0 : _d.type;
                    if (type === 'Date' && !(0, validation_1.is_valid_mm_dd_yyyy)(cell.entry)) {
                        return `Enter a date in MM-DD-YYYY format for ${cell.label} in row ${((_j = (_e = value.answer.value) === null || _e === void 0 ? void 0 : _e.indexOf(row)) !== null && _j !== void 0 ? _j : 0) + 1}`;
                    }
                }
            }
        }
    }, [responses, fields, validateBasicField]);
    const validateCurrentField = () => validateField(activeField.value);
    const validateResponsesForFields = (0, react_1.useCallback)((_fields = fields) => {
        for (const f of _fields) {
            const errorMessage = validateField(f);
            if (errorMessage)
                return errorMessage;
        }
    }, [validateField, fields, responses]);
    const nextField = (!currentValue ? undefined
        : ((0, exports.getNextField)(activeField, currentValue, responses, logicOptions)));
    const showSubmit = activeField.children.length === 0 || !nextField;
    const getResponsesWithQuestionGroupAnswers = (0, react_1.useCallback)((responsesToSubmit) => {
        // ensure Question Group responses are included
        var _a;
        var _b;
        for (const r of responsesToSubmit) {
            if (((_a = r === null || r === void 0 ? void 0 : r.answer) === null || _a === void 0 ? void 0 : _a.type) !== 'Question Group')
                continue;
            for (const f of (_b = r.answer.value) !== null && _b !== void 0 ? _b : []) {
                const match = responses.find(r => r.fieldId === (f === null || f === void 0 ? void 0 : f.id));
                if (!match || responsesToSubmit.find(r => r.fieldId === match.fieldId))
                    continue;
                responsesToSubmit.push(match);
            }
        }
        return responsesToSubmit;
    }, [responses]);
    const handleFileUpload = (0, react_1.useCallback)(async (blob, fieldId) => {
        var _a;
        var _b, _c;
        const responseIndex = responses.findIndex(f => f.fieldId === fieldId);
        const field = fields.find(f => f.id === fieldId);
        const result = { name: blob.name, secureName: '' };
        const { secureName } = await handleUpload({
            name: blob.name,
            size: blob.size,
            type: blob.type,
            enduserId,
            hiddenFromEnduser: (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.hideFromPortal,
        }, blob);
        if (responses[responseIndex].answer.type === 'files') {
            if (!responses[responseIndex].answer.value) {
                responses[responseIndex].answer.value = [];
            }
            responses[responseIndex].answer.value.push({
                ...result, type: blob.type, secureName, name: (_b = result.name) !== null && _b !== void 0 ? _b : ''
            });
        }
        else {
            responses[responseIndex].answer.value = { ...result, type: blob.type, secureName, name: (_c = result.name) !== null && _c !== void 0 ? _c : '' };
        }
    }, [responses, handleUpload, fields]);
    const submit = (0, react_1.useCallback)(async (options) => {
        var _a, _b, _c, _d, _e, _g, _h, _j, _k, _l;
        var _m, _o, _p, _q, _t, _u, _v;
        setSubmitErrorMessage('');
        const hasFile = selectedFiles.find(f => { var _a; return !!((_a = f.blobs) === null || _a === void 0 ? void 0 : _a.length); }) !== undefined;
        setSubmittingStatus(hasFile ? 'submitting' : 'uploading-files');
        if (hasFile) {
            try { // convert FileBlobs to FileResponses
                for (const blobInfo of selectedFiles) {
                    const { blobs, fieldId } = blobInfo;
                    if (!blobs)
                        continue;
                    const responseIndex = responses.findIndex(f => f.fieldId === fieldId);
                    const response = responses[responseIndex];
                    if ((_b = (_a = response.field) === null || _a === void 0 ? void 0 : _a.options) === null || _b === void 0 ? void 0 : _b.autoUploadFiles) {
                        continue;
                    } // must have uploaded prior to submission
                    for (const blob of blobs) {
                        await handleFileUpload(blob, fieldId);
                    }
                }
                setSubmittingStatus("submitting");
            }
            catch (err) {
                console.error(err);
                setSubmitErrorMessage((_m = err === null || err === void 0 ? void 0 : err.message) !== null && _m !== void 0 ? _m : 'Failed to upload file');
            }
            finally {
                setSubmittingStatus(undefined);
            }
        }
        (_c = options === null || options === void 0 ? void 0 : options.onFileUploadsDone) === null || _c === void 0 ? void 0 : _c.call(options);
        if (!accessCode && session.type === 'enduser')
            throw new Error('enduser session without accessCode');
        try {
            // Use templatedResponses for submission to ensure template values are resolved
            const responsesToSubmit = ((options === null || options === void 0 ? void 0 : options.includedFieldIds)
                ? options.includedFieldIds.map(id => templatedResponses.find(r => r.fieldId === id))
                : templatedResponses.filter(r => r.includeInSubmit));
            // ensure Question Group responses are included
            // see getResponsesWithQuestionGroupAnswers
            for (const r of responsesToSubmit) {
                if (r.answer.type !== 'Question Group')
                    continue;
                for (const f of (_o = r.answer.value) !== null && _o !== void 0 ? _o : []) {
                    const match = templatedResponses.find(r => r.fieldId === (f === null || f === void 0 ? void 0 : f.id));
                    if (!match || responsesToSubmit.find(r => r.fieldId === match.fieldId))
                        continue;
                    // hidden in group by conditional logic
                    if ((match.field.groupShowCondition && !(0, utilities_1.object_is_empty)(match.field.groupShowCondition)
                        && !(0, utilities_1.responses_satisfy_conditions)(responses, match.field.groupShowCondition, logicOptions)))
                        continue;
                    responsesToSubmit.push(match);
                }
            }
            const errors = [];
            for (const eId of [enduserId, ...((_p = options === null || options === void 0 ? void 0 : options.otherEnduserIds) !== null && _p !== void 0 ? _p : [])]) {
                try {
                    (0, utilities_1.update_local_storage)('redirecting_public_group', '');
                    const { formResponse, nextFormGroupPublicURL, redirectTo } = await session.api.form_responses.submit_form_response({
                        accessCode: (accessCode
                            || (await session.api.form_responses.prepare_form_response({
                                formId, enduserId: eId, isInternalNote, title: formTitle,
                                parentResponseId, rootResponseId,
                                carePlanId,
                                context,
                                calendarEventId,
                                groupId,
                                groupInstance,
                                groupPosition,
                            })).accessCode),
                        responses: [
                            ...responsesToSubmit,
                            // include existing responses in case previously saved as draft
                            ...(existingResponses !== null && existingResponses !== void 0 ? existingResponses : []).filter(r => !responsesToSubmit.find(_r => r.fieldId === _r.fieldId)
                                // but don't include responses which were populated from a patient field and not a prior response
                                // if these are edited, they would be included in responsesToSubmit
                                && !r.isPrepopulatedFromEnduserField)
                            // initializeFields leverages filter_stale_choices to strip answers whose options are no longer visible in multiple choice type questions
                            // existingResponses may still carry stale values for fields the user didn't interact with this session, but preserving them as-is avoids unexpected data loss
                        ],
                        automationStepId,
                        customerId,
                        productIds: responsesToSubmit.flatMap(r => { var _a, _b; var _c; return (_c = (_b = (_a = r.field) === null || _a === void 0 ? void 0 : _a.options) === null || _b === void 0 ? void 0 : _b.productIds) !== null && _c !== void 0 ? _c : []; }),
                        utm: (0, utilities_1.get_utm_params)(),
                        // only the primary enduser's response may carry the AI summary — otherEnduserIds
                        // (bulk-for-event / bulk submit) are DIFFERENT patients, and the summary was
                        // generated for `enduserId` only.
                        ...(getEnduserAISummary && eId === enduserId ? { enduserAISummary: getEnduserAISummary() } : {}),
                        // flags the display language only — the responses above are always the English source values
                        ...(viewedInLanguage && viewedInLanguage !== 'en' ? { viewedInLanguage } : {}),
                    });
                    // do actual redirect later to prevent popup
                    if (isPublicForm && nextFormGroupPublicURL) {
                        (0, utilities_1.update_local_storage)('redirecting_public_group', 'true');
                    }
                    if (!((_d = options === null || options === void 0 ? void 0 : options.otherEnduserIds) === null || _d === void 0 ? void 0 : _d.length)) { // only track for signle submission
                        if (ga4measurementId) {
                            react_ga4_1.default.event({
                                category: `form_${formResponse.formId}`,
                                action: "Form Submitted",
                                label: "Form Submitted",
                                transport: "beacon",
                                value: 2,
                            });
                        }
                        (0, utilities_1.emit_gtm_event)({ event: 'form_submitted', formId: formResponse.formId, fieldId: '', title: '', status: '', previousTitle: '', });
                        updateLocalFormResponse(formResponse.id, formResponse);
                        (_e = options === null || options === void 0 ? void 0 : options.onPreRedirect) === null || _e === void 0 ? void 0 : _e.call(options); // in case redirect on success
                        (_g = options === null || options === void 0 ? void 0 : options.onSuccess) === null || _g === void 0 ? void 0 : _g.call(options, formResponse);
                    }
                    else {
                        if (eId === options.otherEnduserIds[options.otherEnduserIds.length - 1]) {
                            updateLocalFormResponse(formResponse.id, formResponse);
                            (_h = options === null || options === void 0 ? void 0 : options.onPreRedirect) === null || _h === void 0 ? void 0 : _h.call(options); // in case redirect on success
                            (_j = options === null || options === void 0 ? void 0 : options.onSuccess) === null || _j === void 0 ? void 0 : _j.call(options, formResponse);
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
                }
                catch (err) {
                    if (options === null || options === void 0 ? void 0 : options.onBulkErrors) { // only track for signle submission
                        errors.push({ enduserId: eId, message: (err === null || err === void 0 ? void 0 : err.message) || (err === null || err === void 0 ? void 0 : err.toString()) });
                    }
                }
            }
            if (errors.length) {
                (_k = options === null || options === void 0 ? void 0 : options.onBulkErrors) === null || _k === void 0 ? void 0 : _k.call(options, errors);
            }
            try {
                (_l = window.parent) === null || _l === void 0 ? void 0 : _l.postMessage({ type: 'Form Submitted' }, "*");
            }
            catch (err) { }
            if (goBackURL) {
                ((_q = window === null || window === void 0 ? void 0 : window.top) !== null && _q !== void 0 ? _q : window).location.href = (0, utilities_1.append_current_utm_params)(goBackURL);
            }
            if (submitRedirectURL) {
                ((_t = window === null || window === void 0 ? void 0 : window.top) !== null && _t !== void 0 ? _t : window).location.href = (0, utilities_1.append_current_utm_params)(submitRedirectURL);
            }
            if (form === null || form === void 0 ? void 0 : form.redirectToBookedAppointmentOnSubmit) {
                const url = bookedAppointmentJoinLinkRef.current;
                if (url) {
                    ((_u = window === null || window === void 0 ? void 0 : window.top) !== null && _u !== void 0 ? _u : window).location.href = (0, utilities_1.append_current_utm_params)(url);
                }
            }
        }
        catch (err) {
            console.error(err);
            setSubmitErrorMessage((_v = err === null || err === void 0 ? void 0 : err.message) !== null && _v !== void 0 ? _v : 'An error occurred');
        }
        finally {
            setSubmittingStatus(undefined);
        }
    }, [accessCode, automationStepId, enduserId, responses, templatedResponses, selectedFiles, session, handleUpload, existingResponses, ga4measurementId, rootResponseId, parentResponseId, calendarEventId, goBackURL, logicOptions, handleFileUpload, viewedInLanguage]);
    const isNextDisabled = (0, react_1.useCallback)(() => {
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
    const autoAdvanceRequestRef = (0, react_1.useRef)(null);
    // Holds the pending auto-advance timer. It lives outside the effect below (rather than in the
    // effect's closure, cleared by its cleanup) so that a re-render during the 250ms wait neither
    // cancels the advance nor schedules a second one.
    const autoAdvanceTimeoutRef = (0, react_1.useRef)(null);
    // Drops BOTH halves of a pending auto-advance: the armed timer and the not-yet-consumed request
    // set by onFieldChange. Clearing only the timer is not enough for a caller outside the hook:
    // child effects flush before the parent's, so TellescopeSingleQuestionFlow's auto-submit effect
    // runs before the effect below. With the request left set, the parent would schedule a fresh
    // advance immediately after the child cancelled it, and a form with both autoSubmit and
    // autoAdvance would flash the next question while submitting.
    const cancelPendingAutoAdvance = (0, react_1.useCallback)(() => {
        autoAdvanceRequestRef.current = null;
        if (autoAdvanceTimeoutRef.current === null)
            return;
        clearTimeout(autoAdvanceTimeoutRef.current);
        autoAdvanceTimeoutRef.current = null;
    }, []);
    // don't make option, to avoid user passing invalid data, like an onclick event
    const goToNextField = (0, react_1.useCallback)((answer) => {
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
            const responsesToSave = ((((_a = currentValue.field.options) === null || _a === void 0 ? void 0 : _a.subFields) || [])
                .map(({ id }) => responses.find(f => f.fieldId === id))
                .filter(f => f && (f === null || f === void 0 ? void 0 : f.answer.type) !== 'file' && (f === null || f === void 0 ? void 0 : f.answer.type) !== 'files'));
            if (responsesToSave.length) {
                session.api.form_responses.save_field_response({
                    accessCode,
                    formResponseId,
                    responses: responsesToSave,
                })
                    .catch(console.error);
            }
        }
        else if (((_b = currentValue === null || currentValue === void 0 ? void 0 : currentValue.answer) === null || _b === void 0 ? void 0 : _b.type) !== 'file' && ((_c = currentValue === null || currentValue === void 0 ? void 0 : currentValue.answer) === null || _c === void 0 ? void 0 : _c.type) !== 'files' && (formResponseId || accessCode)) {
            session.api.form_responses.save_field_response({
                accessCode,
                formResponseId,
                response: {
                    ...currentValue,
                    answer: answer || currentValue.answer
                },
            })
                .catch(console.error);
        }
        try {
            window.scrollTo({ top: 0 });
        }
        catch (err) { } // scroll to top if needed
        setActiveField(activeField => {
            let newField = (0, exports.getNextField)(activeField, currentValue, responses, logicOptions);
            // when autoadvancing, prevent adding duplicates by checking whether already on stack
            if (newField !== undefined && !prevFieldStackRef.current.find(v => v.value.id === (activeField === null || activeField === void 0 ? void 0 : activeField.value.id))) {
                prevFieldStackRef.current.push(activeField);
                setCurrentPageIndex(i => i + 1);
            }
            return newField || activeField;
        });
    }, [prevFieldStackRef, currentValue, isNextDisabled, updateFormResponse, session, responses, logicOptions, accessCode, formResponseId, setActiveField, setCurrentPageIndex, cancelPendingAutoAdvance]);
    // The timer below calls whatever goToNextField is current when it fires, not the one captured when
    // it was scheduled, so the advance sees the latest responses and re-checks isNextDisabled() at fire
    // time. activeFieldId comes along so the timer can tell whether the form already moved on.
    // useLayoutEffect, not useEffect: this runs inside the commit, so no timer can fire between a
    // render that moved the form on and the ref catching up to it.
    const latestAutoAdvanceRef = (0, react_1.useRef)({ goToNextField, activeFieldId: (_b = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _b === void 0 ? void 0 : _b.id });
    (0, react_1.useLayoutEffect)(() => {
        var _a;
        latestAutoAdvanceRef.current = { goToNextField, activeFieldId: (_a = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _a === void 0 ? void 0 : _a.id };
    }, [goToNextField, activeField]);
    (0, react_1.useEffect)(() => {
        var _a, _b, _c, _d, _e;
        if (dontAutoadvance) {
            // a form that can't auto-advance must not fire a timer scheduled before the flag flipped
            // (cancelPendingAutoAdvance drops the pending request too)
            cancelPendingAutoAdvance();
            return;
        }
        const requestedFieldId = autoAdvanceRequestRef.current;
        if (requestedFieldId === null)
            return;
        // Consume the request before any guard below, never after one: leaving it set would schedule a
        // fresh timer on the render that follows the pending one firing, skipping a question.
        autoAdvanceRequestRef.current = null;
        const scheduledForFieldId = (_a = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _a === void 0 ? void 0 : _a.id;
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
                && ((_e = (_d = (_c = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _c === void 0 ? void 0 : _c.options) === null || _d === void 0 ? void 0 : _d.subFields) === null || _e === void 0 ? void 0 : _e.some(s => s.id === requestedFieldId))))
            return;
        // An advance is already pending (a second answer on the same question inside the window, e.g. a
        // changed radio choice or a double click). Keep the first timer and drop this request: two timers
        // would advance twice.
        if (autoAdvanceTimeoutRef.current !== null)
            return;
        // add slight delay so it's obvious which answer was selected before proceeding
        autoAdvanceTimeoutRef.current = setTimeout(() => {
            autoAdvanceTimeoutRef.current = null;
            const { goToNextField: latestGoToNextField, activeFieldId } = latestAutoAdvanceRef.current;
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
    (0, react_1.useEffect)(() => cancelPendingAutoAdvance, [cancelPendingAutoAdvance]);
    const isPreviousDisabled = (0, react_1.useCallback)(() => {
        var _a, _b;
        return (prevFieldStackRef.current.length === 0
            || ((_b = (_a = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _a === void 0 ? void 0 : _a.options) === null || _b === void 0 ? void 0 : _b.disableGoBack) === true);
    }, [prevFieldStackRef, (_d = (_c = activeField === null || activeField === void 0 ? void 0 : activeField.value) === null || _c === void 0 ? void 0 : _c.options) === null || _d === void 0 ? void 0 : _d.disableGoBack]);
    const goToPreviousField = (0, react_1.useCallback)(() => {
        if (isPreviousDisabled())
            return;
        cancelPendingAutoAdvance(); // leaving this question: see goToNextField
        lastNavigationDirectionRef.current = 'backward';
        updateInclusion(false);
        const previous = prevFieldStackRef.current.pop();
        if (previous) {
            try {
                window.scrollTo({ top: 0 });
            }
            catch (err) { } // scroll to top if needed
            setActiveField(previous);
            setCurrentPageIndex(i => i - 1);
        }
    }, [isPreviousDisabled, updateInclusion, prevFieldStackRef, cancelPendingAutoAdvance]);
    const onFieldChange = (0, react_1.useCallback)((value, fieldId, touched = true) => {
        var _a;
        const field = fields.find(f => f.id === fieldId);
        // chargebee_answer_is_confirmed: a collect-payment-method-only Chargebee field records an answer
        // on iframe load that the server has not confirmed yet. Only the verified one may advance.
        if (((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.autoAdvance) && (0, utilities_1.field_can_autoadvance)(field) && (0, utilities_1.chargebee_answer_is_confirmed)(field, value)) {
            autoAdvanceRequestRef.current = fieldId;
        }
        setResponses(rs => {
            const updated = rs.map(r => {
                var _a;
                return r.fieldId !== fieldId ? r : ({
                    ...r,
                    touched,
                    isCalledOut: shouldCallout(fields === null || fields === void 0 ? void 0 : fields.find(f => (f === null || f === void 0 ? void 0 : f.id) === fieldId), value),
                    isHighlightedOnTimeline: (_a = fields === null || fields === void 0 ? void 0 : fields.find(f => (f === null || f === void 0 ? void 0 : f.id) === fieldId)) === null || _a === void 0 ? void 0 : _a.highlightOnTimeline,
                    // description fields are never "active", so the normal updateInclusion effect won't fire for them
                    // explicitly mark as included when they receive a non-empty string value (historical data snapshot)
                    ...((field === null || field === void 0 ? void 0 : field.type) === 'description' && typeof value === 'string' && value ? { includeInSubmit: true } : {}),
                    answer: {
                        ...r.answer,
                        value: value,
                    },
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
                                        : undefined)
                });
            });
            // Re-apply filter_stale_choices to every other multiple_choice/Dropdown response now that an upstream
            // answer may have changed which option-level showCondition results have flipped. Without this cascade,
            // selections made earlier in the session for options that are no longer visible would silently persist
            // and pass validation since the stored array remains non-empty.
            return updated.map(r => {
                if (r.fieldId === fieldId)
                    return r;
                if (r.answer.type !== 'multiple_choice' && r.answer.type !== 'Dropdown')
                    return r;
                const otherField = fields.find(f => f.id === r.fieldId);
                if (!otherField)
                    return r;
                if (otherField.type !== 'multiple_choice' && otherField.type !== 'Dropdown')
                    return r;
                const prior = r.answer.value;
                if (!Array.isArray(prior))
                    return r;
                const filtered = filter_stale_choices(prior, otherField, updated, enduser, form);
                if (!Array.isArray(filtered))
                    return r;
                // shallow array comparison — preserve reference if unchanged so memoized derivations don't churn
                if (filtered.length === prior.length && filtered.every((v, i) => v === prior[i])) {
                    return r;
                }
                const isEmpty = filtered.length === 0;
                return {
                    ...r,
                    ...(isEmpty ? { touched: false, includeInSubmit: false } : {}),
                    answer: {
                        ...r.answer,
                        value: filtered,
                    },
                };
            });
        });
        // ensure stripe payment is stored as saved immediately
        const saveField = fields.find(f => f.id === fieldId && (f.type === 'Stripe' || f.type === 'Appointment Booking'));
        if (saveField && typeof value === 'string' && (formResponseId || accessCode)) {
            session.api.form_responses.save_field_response({
                accessCode,
                formResponseId,
                response: {
                    answer: {
                        type: saveField.type,
                        value,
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
        const cbSaveField = fields.find(f => f.id === fieldId && (f.type === 'Chargebee'));
        if (cbSaveField && typeof value === 'object' && (formResponseId || accessCode)) {
            session.api.form_responses.save_field_response({
                accessCode,
                formResponseId,
                response: {
                    answer: {
                        type: cbSaveField.type,
                        value,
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
    const onAddFile = (0, react_1.useCallback)((blobs, fieldId = activeField.value.id) => {
        setSelectedFiles(fs => fs.map(f => f.fieldId !== fieldId ? f : ({
            ...f,
            blobs: (blobs === undefined
                ? undefined
                : Array.isArray(blobs)
                    ? blobs
                    : [blobs]),
        })));
    }, [activeField, fields]);
    return {
        enduserId,
        formResponseId,
        activeField: templatedActiveField, // Use templated activeField for UI display
        currentValue,
        currentFileValue,
        getResponsesWithQuestionGroupAnswers,
        fields,
        responses: templatedResponses, // Use templated responses - only display fields differ, answer values unchanged
        selectedFiles,
        onFieldChange,
        onAddFile,
        isNextDisabled,
        isPreviousDisabled,
        goToPreviousField,
        goToNextField,
        submit,
        showSubmit,
        // submitDisabled,
        submitErrorMessage,
        submittingStatus,
        validateField,
        validateResponsesForFields,
        validateCurrentField,
        existingResponses,
        repeats,
        setRepeats,
        currentPageIndex,
        getNumberOfRemainingPages,
        setCustomerId,
        customization,
        handleDatabaseSelect,
        logicOptions,
        uploadingFiles, setUploadingFiles,
        handleFileUpload,
        isAutoAdvancing,
        cancelPendingAutoAdvance,
        lastNavigationDirectionRef,
        setBookedAppointmentJoinLink,
    };
};
exports.useTellescopeForm = useTellescopeForm;
/**
 * Hook for conditional visibility of multiple choice options.
 * Computes visible choices based on showCondition and provides an onChange wrapper
 * that auto-filters hidden choices from selections (event-driven, not useEffect).
 */
const useConditionalChoices = ({ choices, optionDetails, responses, enduser, form, onChange, fieldId, otherString, }) => {
    // Compute visible choices based on showCondition
    const visibleChoices = (0, react_1.useMemo)(() => {
        if (!choices)
            return [];
        return choices.filter((choice, index) => {
            var _a;
            const optionDetail = (_a = optionDetails === null || optionDetails === void 0 ? void 0 : optionDetails.find(d => d.option === choice)) !== null && _a !== void 0 ? _a : optionDetails === null || optionDetails === void 0 ? void 0 : optionDetails[index];
            if (!(optionDetail === null || optionDetail === void 0 ? void 0 : optionDetail.showCondition) || (0, utilities_1.object_is_empty)(optionDetail.showCondition)) {
                return true;
            }
            return (0, utilities_1.responses_satisfy_conditions)(responses || [], optionDetail.showCondition, {
                dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
                gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
                state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
                form,
                activeResponses: responses,
            });
        });
    }, [choices, optionDetails, responses, enduser, form]);
    // Wrap onChange to auto-filter hidden choices (event-driven)
    const handleChange = (0, react_1.useCallback)((newValue, fieldId) => {
        // Filter out any hidden choices from the new value
        // Allow through: visible choices, the "other" string, and values not in the choices array (custom "other" text)
        const filteredValue = newValue.filter(v => visibleChoices.includes(v) || v === otherString || !(choices === null || choices === void 0 ? void 0 : choices.includes(v)));
        onChange(filteredValue, fieldId);
    }, [visibleChoices, otherString, choices, onChange]);
    return { visibleChoices, handleChange };
};
exports.useConditionalChoices = useConditionalChoices;
//# sourceMappingURL=hooks.js.map