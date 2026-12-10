"use strict";
// Shared, transport-agnostic translation helpers for the translations framework.
//
// Holds the *pure* parts of AI translation (supported language list + system-prompt builder) so they
// can be reused by the webapp UI and any backend caller. Must stay free of any SDK/DB/React imports —
// only plain types from types-models. Mirrors the ai_summary.ts convention.
Object.defineProperty(exports, "__esModule", { value: true });
exports.translationLanguageCodeForLanguage = exports.collectFormTranslationSourceStrings = exports.decodeTranslationMapFromStorage = exports.encodeTranslationMapForStorage = exports.generateBatchTranslationSystemPrompt = exports.generateTranslationSystemPrompt = exports.languageLabelForCode = exports.TRANSLATION_LANGUAGES = void 0;
// Preset list of common languages offered in the translate UI. `code` is the key used under
// translations.<field>.<code>; `label` is the human-readable name passed to the AI prompt.
exports.TRANSLATION_LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Spanish' },
    { code: 'fr', label: 'French' },
    { code: 'zh', label: 'Chinese' },
    { code: 'de', label: 'German' },
    { code: 'pt', label: 'Portuguese' },
    { code: 'ru', label: 'Russian' },
    { code: 'ar', label: 'Arabic' },
    { code: 'hi', label: 'Hindi' },
    { code: 'vi', label: 'Vietnamese' },
    { code: 'ko', label: 'Korean' },
    { code: 'ja', label: 'Japanese' },
    { code: 'tl', label: 'Tagalog' },
];
const languageLabelForCode = (code) => { var _a; var _b; return (_b = (_a = exports.TRANSLATION_LANGUAGES.find(l => l.code === code)) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : code; };
exports.languageLabelForCode = languageLabelForCode;
// Builds the system prompt for translating arbitrary text into the target language. The caller sends
// the source text as the user message and this as the `prompt` (system) to the chat completion endpoint.
const generateTranslationSystemPrompt = (targetLanguageLabel, options) => `You are a professional medical translator. Translate the user's text into ${targetLanguageLabel}. `
    + `Preserve meaning, names, numbers, dates, and medical terminology. `
    + ((options === null || options === void 0 ? void 0 : options.preserveTemplateSyntax)
        ? (`The text is a message draft containing markup that must survive translation exactly as written. `
            + `Translate only the human-readable text. Copy the following character-for-character without translating, `
            + `reordering, reformatting, escaping, or removing them: (1) HTML tags, attributes, and attribute values — `
            + `translate only the visible text between tags; (2) any placeholder in double curly braces, such as `
            + `{{enduser.fname}} or {{forms.abc123.link:Sign Here}}; (3) any link template of the form {url}[label], `
            + `including the square brackets and their contents. Keep the original whitespace, line breaks, and paragraph `
            + `structure. Do not add a greeting, sign-off, note, explanation, or markdown code fences. `)
        : '')
    + `Respond with only the translated text and nothing else.`;
exports.generateTranslationSystemPrompt = generateTranslationSystemPrompt;
// Builds the system prompt for translating a JSON batch of strings (used by form translation maps,
// where many independent display strings are translated in one call). The caller sends
// JSON.stringify(string[]) as the user message; the model must return only a JSON array of the same
// length and order, each element the translation of its counterpart.
const generateBatchTranslationSystemPrompt = (targetLanguageLabel) => `You are a professional medical translator. The user's message is a JSON array of independent English strings `
    + `from a healthcare form. Translate each string into ${targetLanguageLabel}. `
    + `Preserve meaning, names, numbers, dates, and medical terminology. `
    + `Some strings contain markup that must survive translation exactly as written. Translate only the `
    + `human-readable text. Copy the following character-for-character without translating, reordering, `
    + `reformatting, escaping, or removing them: (1) HTML tags, attributes, and attribute values — translate only `
    + `the visible text between tags; (2) any placeholder in double curly braces, such as {{enduser.fname}}; `
    + `(3) any link template of the form {url}[label], including the square brackets and their contents. `
    + `Keep the original whitespace and line breaks within each string. `
    + `Respond with only a valid JSON array of strings — the same length and order as the input, where each `
    + `element is the translation of the input element at the same index. No greeting, explanation, or markdown code fences.`;
exports.generateBatchTranslationSystemPrompt = generateBatchTranslationSystemPrompt;
// Storage encoding for translation maps kept in Configuration.value. That field's validator runs
// sanitize_html (allowedTags: []), which strips HTML tags outright and entity-encodes & < >, corrupting
// raw JSON that contains translated HTML. JSON.stringify never emits & < > as structural characters, so
// replacing every occurrence with its \uXXXX escape yields equivalent JSON with none of the characters
// the sanitizer touches; JSON.parse restores the originals exactly. (Removing escapeHTML from the shared
// configurations validator was rejected — it would loosen sanitization for existing integration configs.)
const encodeTranslationMapForStorage = (map) => JSON.stringify(map).replace(/[&<>]/g, c => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
exports.encodeTranslationMapForStorage = encodeTranslationMapForStorage;
const decodeTranslationMapFromStorage = (value) => {
    try {
        const parsed = JSON.parse(value || '{}');
        return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
    }
    catch (_a) {
        return {};
    }
};
exports.decodeTranslationMapFromStorage = decodeTranslationMapFromStorage;
// Collects every English display string on a form + its fields that should be included in an
// AI-generated translation map. Pure and deduped; empty/whitespace-only strings are dropped.
// UI chrome strings (Next/Submit/validation text) live in the react components package
// (FORM_CHROME_ENGLISH_STRINGS) — callers append those separately.
const collectFormTranslationSourceStrings = (form, fields) => {
    var _a, _b, _c, _d, _e;
    var _f, _g, _h, _j, _k, _l;
    const strings = [
        form.title,
        form.displayTitle,
        form.description,
        form.thanksMessage,
        form.htmlThanksMessage,
    ];
    // every string-valued customization field is display text (publicFormHTMLDescription, public*Label, ...)
    for (const value of Object.values((_f = form.customization) !== null && _f !== void 0 ? _f : {})) {
        if (typeof value === 'string')
            strings.push(value);
    }
    for (const field of fields) {
        strings.push(field.title, field.placeholder, field.description, field.htmlDescription, field.headerText);
        strings.push(...((_g = (_a = field.options) === null || _a === void 0 ? void 0 : _a.choices) !== null && _g !== void 0 ? _g : []));
        strings.push((_b = field.options) === null || _b === void 0 ? void 0 : _b.customPriceMessage);
        for (const detail of (_h = (_c = field.options) === null || _c === void 0 ? void 0 : _c.optionDetails) !== null && _h !== void 0 ? _h : [])
            strings.push(detail.description);
        for (const tableChoice of (_j = (_d = field.options) === null || _d === void 0 ? void 0 : _d.tableChoices) !== null && _j !== void 0 ? _j : []) {
            strings.push(tableChoice.label, ...((_k = (_e = tableChoice.info) === null || _e === void 0 ? void 0 : _e.choices) !== null && _k !== void 0 ? _k : []));
        }
        for (const feedback of (_l = field.feedback) !== null && _l !== void 0 ? _l : [])
            strings.push(feedback.display);
    }
    const deduped = new Set();
    for (const s of strings) {
        const trimmed = s === null || s === void 0 ? void 0 : s.trim();
        if (trimmed)
            deduped.add(s);
    }
    return Array.from(deduped);
};
exports.collectFormTranslationSourceStrings = collectFormTranslationSourceStrings;
// Resolves an Enduser's language preference to one of TRANSLATION_LANGUAGES, for defaulting the target
// language of a translation. Handles the shapes that exist in real data: bare codes ('es'), regional codes
// ('es-ES'), and records with an empty iso6391 but a populated displayName ('Spanish').
//
// Drafts are assumed to be written in English, so a preference that resolves to English falls through to
// the fallback (Spanish) — translating English into English is never the intent.
const translationLanguageCodeForLanguage = (language, options) => {
    var _a, _b, _c;
    var _d;
    const fallback = (_d = options === null || options === void 0 ? void 0 : options.fallback) !== null && _d !== void 0 ? _d : 'es';
    const code = (_b = (_a = language === null || language === void 0 ? void 0 : language.iso6391) === null || _a === void 0 ? void 0 : _a.split('-')[0]) === null || _b === void 0 ? void 0 : _b.trim().toLowerCase();
    if (code && code !== 'en' && exports.TRANSLATION_LANGUAGES.some(l => l.code === code))
        return code;
    const displayName = (_c = language === null || language === void 0 ? void 0 : language.displayName) === null || _c === void 0 ? void 0 : _c.trim().toLowerCase();
    if (displayName) {
        const byLabel = exports.TRANSLATION_LANGUAGES.find(l => l.label.toLowerCase() === displayName);
        if (byLabel && byLabel.code !== 'en')
            return byLabel.code;
    }
    return fallback;
};
exports.translationLanguageCodeForLanguage = translationLanguageCodeForLanguage;
//# sourceMappingURL=translation.js.map