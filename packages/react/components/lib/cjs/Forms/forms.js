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
exports.TellescopeSinglePageForm = exports.Description = exports.HistoricalDataSection = exports.UpdateResponse = exports.SaveDraft = exports.ThanksMessage = exports.DEFAULT_THANKS_MESSAGE = exports.TellescopeSingleQuestionFlow = exports.QuestionForField = exports.TellescopeForm = exports.TellescopeFormContainer = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const index_1 = require("../index");
const hooks_1 = require("./hooks");
const inputs_1 = require("./inputs");
const constants_1 = require("@tellescope/constants");
const utilities_1 = require("@tellescope/utilities");
const material_1 = require("@mui/material");
const TellescopeFormContainer = ({ businessId, organizationIds, ...props }) => {
    // if context already is provided, no need to duplicate
    if (props.dontAddContext)
        return ((0, jsx_runtime_1.jsx)(TellescopeFormContainerWithTheme, { ...props }));
    return ((0, jsx_runtime_1.jsx)(hooks_1.WithOrganizationTheme, { businessId: businessId, organizationIds: organizationIds, children: (0, jsx_runtime_1.jsx)(TellescopeFormContainerWithTheme, { ...props }) }));
};
exports.TellescopeFormContainer = TellescopeFormContainer;
const TellescopeFormContainerWithTheme = ({ paperMinHeight = 575, children, language, onChangeLanguage, style, hideBg, backgroundColor, hideLogo, logoURL, logoHeight, maxWidth }) => {
    var _a;
    const theme = (0, hooks_1.useOrganizationTheme)();
    const resolvedLogoURL = logoURL || theme.logoURL;
    const formContent = ((0, jsx_runtime_1.jsxs)(index_1.Flex, { flex: 1, column: true, children: [hideLogo
                ? null
                : resolvedLogoURL
                    ? ((0, jsx_runtime_1.jsxs)(index_1.Flex, { alignItems: "center", justifyContent: "center", style: { height: logoHeight || LOGO_HEIGHT, marginTop: 10 }, children: [(0, jsx_runtime_1.jsx)("img", { src: resolvedLogoURL, alt: theme.name, style: { height: logoHeight || LOGO_HEIGHT, maxWidth: 225 } }), " "] }))
                    : ((0, jsx_runtime_1.jsx)(index_1.Typography, { style: { fontSize: 22, marginTop: 10, textAlign: 'center', fontWeight: 600 }, children: theme.name })), language && onChangeLanguage &&
                (0, jsx_runtime_1.jsx)(index_1.Flex, { style: { marginTop: 22 }, children: (0, jsx_runtime_1.jsx)(inputs_1.LanguageSelect, { value: language, onChange: onChangeLanguage }) }), children] }));
    if (hideBg) {
        return ((0, jsx_runtime_1.jsx)(index_1.Flex, { flex: 1, alignItems: "center", justifyContent: "center", style: style, children: (0, jsx_runtime_1.jsx)(index_1.Flex, { flex: 1, style: { padding: 20, maxWidth: maxWidth !== null && maxWidth !== void 0 ? maxWidth : 650, minWidth: 250, minHeight: 475 }, children: formContent }) }));
    }
    return ((0, jsx_runtime_1.jsx)(index_1.Flex, { flex: 1, alignItems: "center", justifyContent: "center", style: { backgroundColor: (_a = backgroundColor !== null && backgroundColor !== void 0 ? backgroundColor : theme.themeColor) !== null && _a !== void 0 ? _a : '#ffffff', ...style }, children: (0, jsx_runtime_1.jsx)(index_1.Paper, { flex: true, elevation: 3, style: { marginTop: 50, marginBottom: 50, padding: 20, maxWidth: maxWidth !== null && maxWidth !== void 0 ? maxWidth : 650, minWidth: 250, minHeight: paperMinHeight }, children: formContent }) }));
};
const LOGO_HEIGHT = 40;
const TellescopeForm = (props) => {
    var _a, _b;
    return ((0, jsx_runtime_1.jsx)(hooks_1.WithOrganizationTheme, { children: (0, jsx_runtime_1.jsx)(TellescopeFormWithContext, { ...props, logoHeight: (props === null || props === void 0 ? void 0 : props.logoHeight) || ((_b = (_a = props === null || props === void 0 ? void 0 : props.form) === null || _a === void 0 ? void 0 : _a.customization) === null || _b === void 0 ? void 0 : _b.logoHeight) }) }));
};
exports.TellescopeForm = TellescopeForm;
const QuestionForField = ({ form, value, field, file, responses, selectedFiles, onAddFile, onFieldChange, customInputs, fields, validateField, repeats, onRepeatsChange, setCustomerId, handleDatabaseSelect, enduser, goToPreviousField, isPreviousDisabled, enduserId, formResponseId, submit, groupId, groupInstance, goToNextField, spacing, isSinglePage, rootResponseId, isInQuestionGroup, logicOptions, uploadingFiles, setUploadingFiles, handleFileUpload, groupFields, AddToDatabase, lastNavigationDirectionRef, setBookedAppointmentJoinLink, }) => {
    var _a, _b, _c, _d, _e, _f;
    var _g, _h, _j, _k, _l, _m, _o, _p, _q, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21;
    const String = (_g = customInputs === null || customInputs === void 0 ? void 0 : customInputs['string']) !== null && _g !== void 0 ? _g : inputs_1.StringInput;
    const StringLong = (_h = customInputs === null || customInputs === void 0 ? void 0 : customInputs['stringLong']) !== null && _h !== void 0 ? _h : inputs_1.StringLongInput;
    const Email = (_j = customInputs === null || customInputs === void 0 ? void 0 : customInputs['email']) !== null && _j !== void 0 ? _j : inputs_1.EmailInput;
    const Number = (_k = customInputs === null || customInputs === void 0 ? void 0 : customInputs['number']) !== null && _k !== void 0 ? _k : inputs_1.NumberInput;
    const Phone = (_l = customInputs === null || customInputs === void 0 ? void 0 : customInputs['phone']) !== null && _l !== void 0 ? _l : inputs_1.PhoneInput;
    const ResolvedDateInput = (_m = customInputs === null || customInputs === void 0 ? void 0 : customInputs['date']) !== null && _m !== void 0 ? _m : inputs_1.DateInput;
    const Signature = (_o = customInputs === null || customInputs === void 0 ? void 0 : customInputs['signature']) !== null && _o !== void 0 ? _o : inputs_1.SignatureInput;
    const MultipleChoice = (_p = customInputs === null || customInputs === void 0 ? void 0 : customInputs['multiple_choice']) !== null && _p !== void 0 ? _p : inputs_1.MultipleChoiceInput;
    const Stripe = (_q = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Stripe']) !== null && _q !== void 0 ? _q : inputs_1.StripeInput;
    const Chargebee = (_s = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Chargebee']) !== null && _s !== void 0 ? _s : inputs_1.ChargeebeeInput;
    const File = (_t = customInputs === null || customInputs === void 0 ? void 0 : customInputs['file']) !== null && _t !== void 0 ? _t : inputs_1.FileInput;
    const Files = (_u = customInputs === null || customInputs === void 0 ? void 0 : customInputs['files']) !== null && _u !== void 0 ? _u : inputs_1.FilesInput;
    const Ranking = (_v = customInputs === null || customInputs === void 0 ? void 0 : customInputs['ranking']) !== null && _v !== void 0 ? _v : inputs_1.RankingInput;
    const Rating = (_w = customInputs === null || customInputs === void 0 ? void 0 : customInputs['rating']) !== null && _w !== void 0 ? _w : inputs_1.RatingInput;
    const Address = (_x = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Address']) !== null && _x !== void 0 ? _x : inputs_1.AddressInput;
    const Time = (_y = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Time']) !== null && _y !== void 0 ? _y : inputs_1.TimeInput;
    const TimeZone = (_z = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Timezone']) !== null && _z !== void 0 ? _z : inputs_1.TimezoneInput;
    const Dropdown = (_0 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Dropdown']) !== null && _0 !== void 0 ? _0 : inputs_1.DropdownInput;
    const DatabaseSelect = (_1 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Database Select']) !== null && _1 !== void 0 ? _1 : inputs_1.DatabaseSelectInput;
    const Medications = (_2 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Medications']) !== null && _2 !== void 0 ? _2 : inputs_1.MedicationsInput;
    const RelatedContacts = (_3 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Related Contacts']) !== null && _3 !== void 0 ? _3 : inputs_1.RelatedContactsInput;
    const Insurance = (_4 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Insurance']) !== null && _4 !== void 0 ? _4 : inputs_1.InsuranceInput;
    const BridgeEligibility = (_5 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Bridge Eligibility']) !== null && _5 !== void 0 ? _5 : inputs_1.BridgeEligibilityInput;
    const CandidEligibility = (_6 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Candid Eligibility']) !== null && _6 !== void 0 ? _6 : inputs_1.CandidEligibilityInput;
    const StediEligibility = (_7 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Stedi Eligibility']) !== null && _7 !== void 0 ? _7 : inputs_1.StediEligibilityInput;
    const AppointmentBooking = (_8 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Appointment Booking']) !== null && _8 !== void 0 ? _8 : inputs_1.AppointmentBookingInput;
    const Height = (_9 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Height']) !== null && _9 !== void 0 ? _9 : inputs_1.HeightInput;
    const Redirect = (_10 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Redirect']) !== null && _10 !== void 0 ? _10 : inputs_1.RedirectInput;
    const HiddenValue = (_11 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Hidden Value']) !== null && _11 !== void 0 ? _11 : inputs_1.HiddenValueInput;
    const Emotii = (_12 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Emotii']) !== null && _12 !== void 0 ? _12 : inputs_1.EmotiiInput;
    const Allergies = (_13 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Allergies']) !== null && _13 !== void 0 ? _13 : inputs_1.AllergiesInput;
    const Conditions = (_14 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Conditions']) !== null && _14 !== void 0 ? _14 : inputs_1.ConditionsInput;
    const RichText = (_15 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Rich Text']) !== null && _15 !== void 0 ? _15 : inputs_1.RichTextInput;
    const BelugaPatientPreference = (_16 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Beluga Patient Preference']) !== null && _16 !== void 0 ? _16 : inputs_1.BelugaPatientPreferenceInput;
    const PharmacySearch = (_17 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Pharmacy Search']) !== null && _17 !== void 0 ? _17 : inputs_1.PharmacySearchInput;
    const validationMessage = validateField(field);
    const feedback = (0, react_1.useMemo)(() => ((field.feedback || [])
        .filter(({ display, ifEquals }) => (ifEquals === value.answer.value
        || (Array.isArray(value.answer.value) && value.answer.value.includes(ifEquals))))
        .map(v => v.display)), [field.feedback, value]);
    if (!value)
        return null;
    if (isInQuestionGroup
        && field.groupShowCondition && !(0, utilities_1.object_is_empty)(field.groupShowCondition)
        && !(0, utilities_1.responses_satisfy_conditions)(responses, field.groupShowCondition, logicOptions)) {
        return null;
    }
    return ((0, jsx_runtime_1.jsxs)(index_1.Flex, { column: true, flex: 1, style: { marginBottom: spacing !== null && spacing !== void 0 ? spacing : 25 }, id: field.id, children: [field.type !== 'Redirect' && field.title &&
                (0, jsx_runtime_1.jsxs)(index_1.Typography, { component: "h4", style: {
                        marginTop: 15, // ensures PDF display doesn't push description into overlap with logo / title at top of form
                        fontSize: field.titleFontSize || (field.type === 'Question Group' ? 22 : 20),
                        fontWeight: field.type === 'Question Group' ? 'bold' : undefined,
                    }, children: [field.title, !(field.isOptional || field.type === 'description' || field.type === 'Question Group' || field.type === 'Insurance' || field.type === 'Bridge Eligibility' || field.type === 'Candid Eligibility' || field.type === 'Stedi Eligibility') ? '*' : ''] }), !field.title && (field.type === 'Question Group' || field.type === 'signature') && !((_a = form === null || form === void 0 ? void 0 : form.customization) === null || _a === void 0 ? void 0 : _a.hideLogo) &&
                (0, jsx_runtime_1.jsx)("div", { style: { marginTop: 15 } }), (0, jsx_runtime_1.jsx)(exports.Description, { field: field, style: { fontSize: 16 }, enduserId: enduserId, onFieldChange: onFieldChange }), feedback.length > 0 &&
                (0, jsx_runtime_1.jsx)(index_1.Flex, { column: true, style: { marginBottom: 11, marginTop: 3, }, children: feedback.map((f, i) => ((0, jsx_runtime_1.jsx)(index_1.Typography, { color: "error", style: { fontSize: 20 }, children: f }, i))) }), 
            // If field has pre-populated value and is set to be disabled when pre-populated, show as underlined text
            field.disabledWhenPrepopulated && value.answer.value !== undefined && value.answer.value !== null && value.answer.value !== '' ? ((0, jsx_runtime_1.jsx)("div", { style: {
                    padding: '8px 0',
                    borderBottom: '1px solid rgba(0, 0, 0, 0.42)',
                    width: '100%'
                }, children: (0, jsx_runtime_1.jsx)(index_1.Typography, { style: {
                        fontSize: '1rem',
                        color: 'rgba(0, 0, 0, 0.87)',
                        whiteSpace: 'pre-wrap'
                    }, children: (0, utilities_1.form_response_value_to_string)(value.answer.value) }) }))
                : field.type === 'file' ? ((0, jsx_runtime_1.jsx)(File, { field: field, value: (_b = file.blobs) === null || _b === void 0 ? void 0 : _b[0], onChange: onAddFile, form: form, enduserId: enduserId, existingFileName: value.answer.type === 'file'
                        ? (_c = value.answer.value) === null || _c === void 0 ? void 0 : _c.name
                        : '', handleFileUpload: handleFileUpload, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, onSelectExistingFile: v => onFieldChange(v, field.id) }))
                    : field.type === 'files' ? ((0, jsx_runtime_1.jsx)(Files, { field: field, value: file.blobs, onChange: onAddFile, form: form, enduserId: enduserId, 
                        // existingFileName={
                        //   value.answer.type === 'files'
                        //     ? value.answer.value?.name
                        //     : ''
                        // }
                        handleFileUpload: handleFileUpload, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, existingSelections: value.answer.type === 'files' && Array.isArray(value.answer.value)
                            ? value.answer.value.filter(av => { var _a; return !((_a = file.blobs) === null || _a === void 0 ? void 0 : _a.some(b => b.name === av.name)); })
                            : undefined, onSelectExistingFile: v => {
                            const current = value.answer.type === 'files' && Array.isArray(value.answer.value) ? value.answer.value : [];
                            onFieldChange([...current, v], field.id);
                        }, onRemoveExistingFile: secureName => {
                            const current = value.answer.type === 'files' && Array.isArray(value.answer.value) ? value.answer.value : [];
                            onFieldChange(current.filter(f => f.secureName !== secureName), field.id);
                        } }))
                        : field.type === 'dateString' ? ((0, jsx_runtime_1.jsx)(inputs_1.DateStringInput, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                            : field.type === 'Hidden Value' ? ((0, jsx_runtime_1.jsx)(HiddenValue, { groupFields: groupFields, isSinglePage: isSinglePage, goToNextField: goToNextField, goToPreviousField: goToPreviousField, field: field, value: value.answer.value, onChange: onFieldChange, form: form, lastNavigationDirectionRef: lastNavigationDirectionRef }))
                                : field.type === 'Address' ? ((0, jsx_runtime_1.jsx)(Address, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                    : field.type === 'Emotii' ? ((0, jsx_runtime_1.jsx)(Emotii, { enduser: enduser, enduserId: enduserId, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                        : field.type === 'Allergies' ? ((0, jsx_runtime_1.jsx)(Allergies, { enduser: enduser, enduserId: enduserId, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                            : field.type === 'Conditions' ? ((0, jsx_runtime_1.jsx)(Conditions, { enduser: enduser, enduserId: enduserId, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                : field.type === 'Height' ? ((0, jsx_runtime_1.jsx)(Height, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                    : field.type === 'Redirect' ? ((0, jsx_runtime_1.jsx)(Redirect, { enduserId: enduserId, rootResponseId: rootResponseId, formResponseId: formResponseId, responses: responses, enduser: enduser, groupId: groupId, groupInsance: groupInstance, submit: submit, field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                        : field.type === 'Related Contacts' ? ((0, jsx_runtime_1.jsx)(RelatedContacts, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                            : field.type === 'string' ? ((0, jsx_runtime_1.jsx)(String, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                : field.type === 'Appointment Booking' ? ((0, jsx_runtime_1.jsx)(AppointmentBooking, { untemplatedTitle: (_d = fields.find(f => f.id === field.id)) === null || _d === void 0 ? void 0 : _d.title, formResponseId: formResponseId, enduserId: enduserId, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, responses: responses, field: field, value: value.answer.value, onChange: onFieldChange, form: form, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }, field.id))
                                                                    : field.type === 'Stripe' ? ((0, jsx_runtime_1.jsx)(Stripe, { enduserId: enduserId, field: field, value: value.answer.value, onChange: onFieldChange, setCustomerId: setCustomerId, form: form, responses: responses, enduser: enduser }))
                                                                        : field.type === 'Chargebee' ? ((0, jsx_runtime_1.jsx)(Chargebee, { enduserId: enduserId, field: field, value: value.answer.value, onChange: onFieldChange, setCustomerId: setCustomerId, form: form, responses: responses }))
                                                                            : field.type === 'stringLong' ? ((0, jsx_runtime_1.jsx)(StringLong, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                : field.type === 'Rich Text' ? ((0, jsx_runtime_1.jsx)(RichText, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }, field.id))
                                                                                    : field.type === 'email' ? ((0, jsx_runtime_1.jsx)(Email, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                        : field.type === 'number' ? ((0, jsx_runtime_1.jsx)(Number, { isSinglePage: isSinglePage, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                            : field.type === 'phone' ? ((0, jsx_runtime_1.jsx)(Phone, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                : field.type === 'date' ? ((0, jsx_runtime_1.jsx)(ResolvedDateInput, { field: field, disabled: value.disabled, value: value.answer.value ? new Date(value.answer.value) : undefined, onChange: onFieldChange, form: form }))
                                                                                                    : field.type === 'signature' ? ((0, jsx_runtime_1.jsx)(Signature, { isSinglePage: isSinglePage, enduser: enduser, field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                        : field.type === 'multiple_choice' ? ((0, jsx_runtime_1.jsx)(MultipleChoice, { field: field, value: value.answer.value, onChange: onFieldChange, form: form, responses: responses, enduser: enduser }))
                                                                                                            : field.type === 'Dropdown' ? ((0, jsx_runtime_1.jsx)(Dropdown, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                : field.type === 'Database Select' ? ((0, jsx_runtime_1.jsx)(DatabaseSelect, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, onDatabaseSelect: handleDatabaseSelect, responses: responses, form: form, AddToDatabase: AddToDatabase }))
                                                                                                                    : field.type === 'Medications' ? ((0, jsx_runtime_1.jsx)(Medications, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                        : field.type === 'Beluga Patient Preference' ? ((0, jsx_runtime_1.jsx)(BelugaPatientPreference, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                            : field.type === 'Insurance' ? ((0, jsx_runtime_1.jsx)(Insurance, { field: field, value: value.answer.value, form: form, onDatabaseSelect: handleDatabaseSelect, enduser: enduser, responses: responses, onChange: (v, fieldId) => onFieldChange({
                                                                                                                                    ...v,
                                                                                                                                    // Initializes the relationship when the patient fills any other insurance input without
                                                                                                                                    // touching the selector. Reads the SAME derived default the selector displays and
                                                                                                                                    // validateBasicField enforces (CU-1dfjxwuyxmg): with a configured list that excludes
                                                                                                                                    // Self, hard-coding 'Self' here stored Self while the screen said Spouse.
                                                                                                                                    relationship: (v === null || v === void 0 ? void 0 : v.relationship) || (0, utilities_1.insurance_relationships_for_field)(field).defaultRelationship,
                                                                                                                                }, fieldId) }))
                                                                                                                                : field.type === 'Bridge Eligibility' ? ((0, jsx_runtime_1.jsx)(BridgeEligibility, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, enduserId: enduserId, onChange: onFieldChange }))
                                                                                                                                    : field.type === 'Candid Eligibility' ? ((0, jsx_runtime_1.jsx)(CandidEligibility, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, enduserId: enduserId, onChange: onFieldChange }))
                                                                                                                                        : field.type === 'Stedi Eligibility' ? ((0, jsx_runtime_1.jsx)(StediEligibility, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, enduserId: enduserId, formResponseId: formResponseId, onChange: onFieldChange }))
                                                                                                                                            : field.type === 'Pharmacy Search' ? ((0, jsx_runtime_1.jsx)(PharmacySearch, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, onChange: onFieldChange }))
                                                                                                                                                : field.type === 'rating' ? ((0, jsx_runtime_1.jsx)(Rating, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                    : field.type === 'ranking' ? ((0, jsx_runtime_1.jsx)(Ranking, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                        : field.type === 'Table Input' ? ((0, jsx_runtime_1.jsx)(inputs_1.TableInput, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                            : field.type === 'Timezone' ? ((0, jsx_runtime_1.jsx)(inputs_1.TimezoneInput, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                                : field.type === 'Time' ? ((0, jsx_runtime_1.jsx)(Time, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                                    : field.type === 'Question Group' ? ((0, jsx_runtime_1.jsx)(index_1.Flex, { column: true, flex: 1, children: ((_18 = (_e = field.options) === null || _e === void 0 ? void 0 : _e.subFields) !== null && _18 !== void 0 ? _18 : []).map(({ id }, indexInGroup) => {
                                                                                                                                                                            var _a, _b, _c;
                                                                                                                                                                            const match = fields.find(f => f.id === id);
                                                                                                                                                                            if (!match)
                                                                                                                                                                                return null;
                                                                                                                                                                            const value = responses.find(r => r.fieldId === match.id);
                                                                                                                                                                            const file = selectedFiles.find(r => r.fieldId === match.id);
                                                                                                                                                                            if (!value)
                                                                                                                                                                                return null;
                                                                                                                                                                            if (!file)
                                                                                                                                                                                return null;
                                                                                                                                                                            return ((0, jsx_runtime_1.jsx)(index_1.Flex, { flex: 1, children: (0, jsx_runtime_1.jsx)(exports.QuestionForField, { isSinglePage: isSinglePage, groupId: groupId, groupInstance: groupInstance, customInputs: customInputs, field: (0, hooks_1.field_with_templated_text)(match, value), fields: fields, handleDatabaseSelect: handleDatabaseSelect, enduser: enduser, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, goToNextField: goToNextField, form: form, formResponseId: formResponseId, rootResponseId: rootResponseId, submit: submit, repeats: repeats, onRepeatsChange: onRepeatsChange, setCustomerId: setCustomerId, value: value, file: file, onAddFile: onAddFile, onFieldChange: onFieldChange, responses: responses, selectedFiles: selectedFiles, validateField: validateField, enduserId: enduserId, spacing: (_a = field.options) === null || _a === void 0 ? void 0 : _a.groupPadding, logicOptions: logicOptions, isInQuestionGroup: true, groupFields: fields.filter(f => { var _a, _b; return (_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.subFields) === null || _b === void 0 ? void 0 : _b.find(s => s.id === f.id); }), questionGroupSize: (_c = (_b = field.options) === null || _b === void 0 ? void 0 : _b.subFields) === null || _c === void 0 ? void 0 : _c.length, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, handleFileUpload: handleFileUpload, AddToDatabase: AddToDatabase, lastNavigationDirectionRef: lastNavigationDirectionRef, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }) }, id));
                                                                                                                                                                        }) }))
                                                                                                                                                                        : null, ((_f = field.options) === null || _f === void 0 ? void 0 : _f.repeat) && ((0, jsx_runtime_1.jsx)(index_1.Flex, { style: { marginTop: '8px' }, children: field.type === 'string' ? ((0, jsx_runtime_1.jsx)(String, { field: field, label: "Repeat", value: (_19 = repeats[field.id]) !== null && _19 !== void 0 ? _19 : '', onChange: u => onRepeatsChange({ ...repeats, [field.id]: u }), form: form }))
                    : field.type === 'stringLong' ? ((0, jsx_runtime_1.jsx)(StringLong, { field: field, label: "Repeat", value: (_20 = repeats[field.id]) !== null && _20 !== void 0 ? _20 : '', onChange: u => onRepeatsChange({ ...repeats, [field.id]: u }), form: form }))
                        : field.type === 'number' ? ((0, jsx_runtime_1.jsx)(Number, { isSinglePage: isSinglePage, field: field, label: "Repeat", value: (_21 = repeats[field.id]) !== null && _21 !== void 0 ? _21 : '', onChange: u => onRepeatsChange({ ...repeats, [field.id]: u }), form: form }))
                            : null })), field.type !== 'Question Group' &&
                (0, jsx_runtime_1.jsx)(index_1.Typography, { color: "error", style: { marginTop: 3, height: 10, fontSize: 14, marginBottom: -10 }, children: (validationMessage === 'A response is required' || validationMessage === 'A value must be checked' || validationMessage === 'A file is required' || 'Enter a valid phone number' || 'Insurer is required')
                        ? value.touched
                            ? (0, index_1.form_display_text_for_language)(form, validationMessage)
                            : null
                        : (0, index_1.form_display_text_for_language)(form, validationMessage) })] }));
};
exports.QuestionForField = QuestionForField;
const TellescopeSingleQuestionFlow = ({ form, activeField, currentFileValue, customInputs, currentValue, submitErrorMessage, onAddFile, onFieldChange, goToNextField, goToPreviousField, isAutoAdvancing, isNextDisabled, isPreviousDisabled, submit, showSubmit, submittingStatus, validateField, thanksMessage = "Your response was successfully recorded", htmlThanksMessage, submitted, onSuccess, isPreview, theme, fields, responses, selectedFiles, inputStyle, repeats, setRepeats, currentPageIndex, getNumberOfRemainingPages, validateCurrentField, handleDatabaseSelect, setCustomerId, customization, enduserId, enduser, formResponseId, groupId, groupInstance, logicOptions, uploadingFiles, setUploadingFiles, handleFileUpload, cancelPendingAutoAdvance, lastNavigationDirectionRef, setBookedAppointmentJoinLink, }) => {
    var _a, _b;
    var _c;
    const beforeunloadHandler = react_1.default.useCallback((e) => {
        try {
            e.preventDefault();
            e.returnValue = 'You have unsaved changes';
        }
        catch (err) { }
        return '';
    }, []);
    const [uploading, setUploading] = (0, react_1.useState)(false);
    const [autosubmitting, setAutoSubmitting] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        // ensure redirect question doesn't trip this alert
        if (activeField.value.type === 'Redirect') {
            return;
        }
        window.addEventListener('beforeunload', beforeunloadHandler);
        return () => { window.removeEventListener('beforeunload', beforeunloadHandler); };
    }, [beforeunloadHandler, activeField]);
    const handleSubmit = (0, react_1.useCallback)(async (options) => {
        if (isPreview) {
            return onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess({});
        }
        await submit({
            onSuccess,
            ...options,
            onPreRedirect: () => {
                // submission may trigger a redirect, so don't block with warning message
                try {
                    window.removeEventListener('beforeunload', beforeunloadHandler);
                }
                catch (err) { }
            }
        });
    }, [isPreview, onSuccess, submit, beforeunloadHandler]);
    const autoSubmitRef = (0, react_1.useRef)(false);
    // Which question auto-submit fired for. A later answer on that same question -- a second payment
    // confirmation completing, say -- re-arms auto-advance through onFieldChange, and the early
    // return below would otherwise leave it armed: the submit is already in flight, so nothing else
    // cancels it and the next question flashes up mid-submission. Scoped to the field rather than
    // folded into autoSubmitRef so no OTHER question's legitimate auto-advance is cancelled.
    //
    // Neither ref is reset by a FAILED submission, so a further answer on that question no longer
    // auto-advances where it used to. That is the intended reading of "auto-submit wins" and is not a
    // dead end -- the error is shown and Next stays enabled for the patient to press themselves.
    const autoSubmittedFieldIdRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        var _a;
        if (!((_a = activeField.value.options) === null || _a === void 0 ? void 0 : _a.autoSubmit)) {
            return;
        }
        if (autoSubmitRef.current) {
            if (autoSubmittedFieldIdRef.current === activeField.value.id)
                cancelPendingAutoAdvance();
            return;
        }
        // chargebee_answer_is_confirmed: a collect-payment-method-only Chargebee answer only counts once
        // the server has confirmed a payment source on the customer (value.url === 'verified').
        if (responses.find(r => (r.fieldId === activeField.value.id
            && (0, utilities_1.field_can_autosubmit)(activeField.value)
            && r.answer.value
            && (0, utilities_1.chargebee_answer_is_confirmed)(activeField.value, r.answer.value)))) {
            autoSubmitRef.current = true;
            autoSubmittedFieldIdRef.current = activeField.value.id;
            // A field may have BOTH autoSubmit and autoAdvance set. Auto-submit wins: drop the pending
            // 250ms advance (and the request behind it) so the next question never flashes up, and
            // so the submitted response is the one the patient actually reached.
            // Called unconditionally on purpose: the prop is required (TellescopeFormProps extends the
            // hook's return), so a parent that stops spreading the hook result is a compile error here
            // rather than a silent return of the flash.
            cancelPendingAutoAdvance();
            setAutoSubmitting(true);
            handleSubmit()
                .finally(() => setAutoSubmitting(false));
        }
    }, [handleSubmit, responses, activeField, cancelPendingAutoAdvance]);
    const validationMessage = validateField(activeField.value);
    const handleKeyPress = (0, react_1.useCallback)((e) => {
        var _a, _b;
        if (e.key === 'Enter'
            && !(activeField.value.type === 'Dropdown' && ((_a = activeField.value.options) === null || _a === void 0 ? void 0 : _a.other) && !((_b = activeField.value.options) === null || _b === void 0 ? void 0 : _b.radio))) {
            if (activeField.value.type === 'stringLong')
                return; // 
            if (activeField.value.type === 'Question Group')
                return; // ensure enter is allowed in stringLong at end of a question group before next
            if (isNextDisabled())
                return;
            goToNextField(undefined);
        }
    }, [activeField, isNextDisabled, goToNextField, isPreviousDisabled, goToPreviousField]);
    (0, react_1.useEffect)(() => {
        window.addEventListener('keydown', handleKeyPress);
        return () => { window.removeEventListener('keydown', handleKeyPress); };
    }, [handleKeyPress]);
    const numRemainingPages = getNumberOfRemainingPages();
    // Calculate current score if real-time scoring is enabled
    const currentScores = (0, react_1.useMemo)(() => {
        var _a;
        if (!(form === null || form === void 0 ? void 0 : form.realTimeScoring) || !((_a = form.scoring) === null || _a === void 0 ? void 0 : _a.length))
            return null;
        return (0, utilities_1.calculate_form_scoring)({
            response: { responses },
            form: { scoring: form.scoring }
        });
    }, [form === null || form === void 0 ? void 0 : form.realTimeScoring, form === null || form === void 0 ? void 0 : form.scoring, responses]);
    if (!(currentValue && currentFileValue))
        return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, {});
    // Show loading state while auto-advancing to target question
    if (isAutoAdvancing) {
        return ((0, jsx_runtime_1.jsxs)(index_1.Flex, { column: true, alignItems: "center", style: { minHeight: 200, justifyContent: 'center' }, children: [(0, jsx_runtime_1.jsx)(index_1.CircularProgress, { size: 40 }), (0, jsx_runtime_1.jsx)(index_1.Typography, { style: { marginTop: 16, textAlign: 'center' }, children: "Picking up where you left off..." })] }));
    }
    return (submitted
        ? (0, jsx_runtime_1.jsx)(exports.ThanksMessage, { htmlThanksMessage: htmlThanksMessage, thanksMessage: thanksMessage, showRestartAtEnd: customization === null || customization === void 0 ? void 0 : customization.showRestartAtEnd })
        : ((0, jsx_runtime_1.jsxs)(index_1.Flex, { column: true, flex: 1, children: [(0, jsx_runtime_1.jsx)(index_1.Flex, { flex: 1, justifyContent: "center", column: true, children: (0, jsx_runtime_1.jsx)(index_1.Flex, { style: inputStyle, children: (0, jsx_runtime_1.jsx)(exports.QuestionForField, { form: form, fields: fields, field: activeField.value, submit: submit, enduserId: enduserId, formResponseId: formResponseId, enduser: enduser, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, goToNextField: goToNextField, handleDatabaseSelect: handleDatabaseSelect, setCustomerId: setCustomerId, repeats: repeats, onRepeatsChange: setRepeats, value: currentValue, file: currentFileValue, customInputs: customInputs, onAddFile: onAddFile, onFieldChange: onFieldChange, responses: responses, selectedFiles: selectedFiles, validateField: validateField, groupId: groupId, groupInstance: groupInstance, logicOptions: logicOptions, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, handleFileUpload: handleFileUpload, lastNavigationDirectionRef: lastNavigationDirectionRef, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }) }) }), (0, jsx_runtime_1.jsxs)(index_1.Flex, { alignItems: 'center', justifyContent: "space-between", children: [!isPreviousDisabled()
                            ? ((0, jsx_runtime_1.jsx)(index_1.Button, { variant: "outlined", disabled: isPreviousDisabled(), onClick: goToPreviousField, style: inputs_1.defaultButtonStyles, children: (0, index_1.form_display_text_for_language)(form, "Previous") }))
                            : (0, jsx_runtime_1.jsx)(index_1.Flex, {}), uploading &&
                            (0, jsx_runtime_1.jsx)(index_1.Modal, { open: true, setOpen: () => undefined, children: (0, jsx_runtime_1.jsxs)(index_1.Flex, { style: {}, justifyContent: "center", children: [(0, jsx_runtime_1.jsx)(index_1.Typography, { style: { fontSize: 20, width: 250, fontWeight: 'bold', textAlign: 'center' }, children: "Uploading files..." }), (0, jsx_runtime_1.jsx)(index_1.CircularProgress, { size: 75, style: { marginTop: 10, marginBottom: 10 } }), (0, jsx_runtime_1.jsx)(index_1.Typography, { style: { fontSize: 20, width: 250, fontWeight: 'bold', textAlign: 'center' }, children: "Please stay on this page until your submission is complete!" })] }) }), showSubmit
                            ? ((0, jsx_runtime_1.jsx)(index_1.LoadingButton, { onClick: () => {
                                    setUploading(!!selectedFiles.find(r => { var _a; return !!((_a = r.blobs) === null || _a === void 0 ? void 0 : _a.length); }));
                                    return handleSubmit({ onFileUploadsDone: () => setUploading(false) });
                                }, disabled: !!validationMessage || ((_b = (_a = currentValue.field) === null || _a === void 0 ? void 0 : _a.options) === null || _b === void 0 ? void 0 : _b.disableNext) === true || autosubmitting, submitText: (0, index_1.form_display_text_for_language)(form, "Submit"), submittingText: submittingStatus === 'uploading-files'
                                    ? 'Uploading files...'
                                    : "Submitting...", style: { ...inputs_1.defaultButtonStyles, minWidth: 150, width: '50%', maxWidth: 250 }, 
                                // @ts-ignore
                                color: (_c = theme.themeColor) !== null && _c !== void 0 ? _c : constants_1.PRIMARY_HEX }))
                            : ((0, jsx_runtime_1.jsx)(index_1.Button, { variant: "contained", disabled: isNextDisabled(), onClick: () => goToNextField(undefined), style: { ...inputs_1.defaultButtonStyles, width: 100 }, children: (0, index_1.form_display_text_for_language)(form, "Next") }))] }), !(customization === null || customization === void 0 ? void 0 : customization.hideProgressBar) &&
                    (0, jsx_runtime_1.jsx)(inputs_1.Progress, { numerator: currentPageIndex + (validateCurrentField() ? 0 : 1), denominator: currentPageIndex + 1 + numRemainingPages, style: { marginTop: '15px' } }), currentScores && currentScores.length > 0 && ((0, jsx_runtime_1.jsx)(index_1.Flex, { style: { marginTop: 10, marginBottom: 5, width: '100%' }, children: currentScores.map((score, index) => ((0, jsx_runtime_1.jsxs)(index_1.Flex, { style: {
                            padding: '10px 14px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: 8,
                            border: `1px solid ${(theme === null || theme === void 0 ? void 0 : theme.themeColor) || constants_1.PRIMARY_HEX}20`,
                            marginRight: index < currentScores.length - 1 ? 12 : 0,
                            minWidth: 120,
                            flexDirection: 'column',
                            alignItems: 'center'
                        }, children: [(0, jsx_runtime_1.jsx)(index_1.Typography, { style: {
                                    fontSize: 12,
                                    fontWeight: 'medium',
                                    textAlign: 'center',
                                    lineHeight: 1.2,
                                    marginBottom: 4
                                }, children: score.title }), (0, jsx_runtime_1.jsx)(index_1.Typography, { style: {
                                    fontWeight: 'bold',
                                    color: (theme === null || theme === void 0 ? void 0 : theme.themeColor) || constants_1.PRIMARY_HEX,
                                    fontSize: 18
                                }, children: score.value })] }, index))) })), (0, jsx_runtime_1.jsx)(index_1.Typography, { color: "error", style: { alignText: 'center', marginTop: 3 }, children: submitErrorMessage })] })));
};
exports.TellescopeSingleQuestionFlow = TellescopeSingleQuestionFlow;
exports.DEFAULT_THANKS_MESSAGE = "Your response was successfully recorded";
const ThanksMessage = ({ thanksMessage, htmlThanksMessage, showRestartAtEnd, downloadComponent, }) => {
    // read (which also deletes the legacy key) on every thanks screen, before the showRestartAtEnd test
    const restartURL = (0, utilities_1.read_public_form_restart_url)();
    return ((0, jsx_runtime_1.jsxs)(index_1.Flex, { column: true, children: [htmlThanksMessage
                ? ((0, jsx_runtime_1.jsx)("div", { style: { textAlign: 'center' }, dangerouslySetInnerHTML: {
                        __html: (0, utilities_1.sanitize_user_html)(htmlThanksMessage)
                    } })) : ((0, jsx_runtime_1.jsx)(index_1.Typography, { style: { marginTop: 25, alignSelf: 'center' }, children: thanksMessage || exports.DEFAULT_THANKS_MESSAGE })), (0, utilities_1.read_local_storage)('redirecting_public_group') === 'true' &&
                (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: (0, jsx_runtime_1.jsxs)(index_1.Typography, { style: { marginTop: 25, alignSelf: 'center' }, children: ["Redirecting to next form... ", (0, jsx_runtime_1.jsx)(index_1.CircularProgress, { size: 20, color: "primary" })] }) }), downloadComponent &&
                (0, jsx_runtime_1.jsx)(index_1.Flex, { justifyContent: "center", style: { marginTop: 15, marginBottom: 15 }, children: downloadComponent }), showRestartAtEnd && restartURL &&
                (0, jsx_runtime_1.jsx)(index_1.Button, { variant: "outlined", style: { ...inputs_1.defaultButtonStyles, maxWidth: 200, marginTop: 25, alignSelf: 'center' }, onClick: () => window.location.href = restartURL, children: "Submit Again" })] }));
};
exports.ThanksMessage = ThanksMessage;
const TellescopeFormWithContext = (props) => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const theme = (0, hooks_1.useOrganizationTheme)();
    return ((0, jsx_runtime_1.jsx)(exports.TellescopeFormContainer, { style: props.style, dontAddContext: true, hideBg: props.hideBg || ((_b = (_a = props.form) === null || _a === void 0 ? void 0 : _a.customization) === null || _b === void 0 ? void 0 : _b.hideBg), logoURL: (_d = (_c = props.form) === null || _c === void 0 ? void 0 : _c.customization) === null || _d === void 0 ? void 0 : _d.logoURL, logoHeight: props.logoHeight, backgroundColor: props.backgroundColor, hideLogo: (_e = props === null || props === void 0 ? void 0 : props.customization) === null || _e === void 0 ? void 0 : _e.hideLogo, maxWidth: (_g = (_f = props.form) === null || _f === void 0 ? void 0 : _f.customization) === null || _g === void 0 ? void 0 : _g.maxWidth, children: props.submitted
            ? (0, jsx_runtime_1.jsx)(exports.ThanksMessage, { ...props, showRestartAtEnd: (_h = props === null || props === void 0 ? void 0 : props.customization) === null || _h === void 0 ? void 0 : _h.showRestartAtEnd })
            : ((0, jsx_runtime_1.jsx)(exports.TellescopeSingleQuestionFlow, { ...props, theme: theme })) }));
};
const SaveDraft = ({ selectedFiles, enduserId, responses, existingResponses, fields, onSuccess, formResponseId, includedFieldIds, formId, style, disabled, getResponsesWithQuestionGroupAnswers, isInternalNote, formTitle, rootResponseId, parentResponseId, }) => {
    const [, { updateElement: updateFormResponse }] = (0, index_1.useFormResponses)({ dontFetch: true });
    const session = (0, index_1.useSession)();
    const { handleUpload } = (0, index_1.useFileUpload)({});
    return ((0, jsx_runtime_1.jsx)(index_1.LoadingButton, { style: style, disabled: disabled, variant: 'outlined', onClick: async () => {
            var _a;
            var _b, _c;
            const hasFile = selectedFiles.find(f => { var _a; return !!((_a = f.blobs) === null || _a === void 0 ? void 0 : _a.length); }) !== undefined;
            if (hasFile) {
                try { // convert FileBlobs to FileResponses
                    for (const blobInfo of selectedFiles) {
                        const { blobs, fieldId } = blobInfo;
                        if (!blobs)
                            continue;
                        for (const blob of blobs) {
                            const result = { name: blob.name, secureName: '' };
                            const { secureName } = await handleUpload({
                                name: blob.name,
                                size: blob.size,
                                type: blob.type,
                                enduserId,
                            }, blob);
                            const responseIndex = responses.findIndex(f => f.fieldId === fieldId);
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
                        }
                    }
                }
                catch (err) {
                }
                finally {
                }
            }
            try {
                const response = await updateFormResponse((formResponseId !== null && formResponseId !== void 0 ? formResponseId : (await session.api.form_responses.prepare_form_response({ rootResponseId, parentResponseId, isInternalNote, formId, enduserId, title: formTitle })).response.id), {
                    draftSavedAt: new Date(),
                    draftSavedBy: (_a = session === null || session === void 0 ? void 0 : session.userInfo) === null || _a === void 0 ? void 0 : _a.id,
                    responses: [
                        ...(existingResponses !== null && existingResponses !== void 0 ? existingResponses : []).filter(r => !fields.find(f => f.id === r.fieldId)),
                        ...getResponsesWithQuestionGroupAnswers(includedFieldIds.map(id => responses.find(r => r.fieldId === id)))
                    ]
                }, { replaceObjectFields: true });
                onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(response);
            }
            catch (err) {
                // setSubmitErrorMessage(err?.message ?? 'Failed to upload file')
            }
            finally {
                // setSubmittingStatus(undefined)
            }
        }, submitText: "Save Draft", submittingText: "Saving..." }));
};
exports.SaveDraft = SaveDraft;
const UpdateResponse = ({ selectedFiles, enduserId, responses, onSuccess, formResponseId, includedFieldIds, formId, style, disabled, getResponsesWithQuestionGroupAnswers, existingResponses, fields, }) => {
    const [, { updateElement: updateFormResponse }] = (0, index_1.useFormResponses)({ dontFetch: true });
    const session = (0, index_1.useSession)();
    const { handleUpload } = (0, index_1.useFileUpload)({});
    return ((0, jsx_runtime_1.jsx)(index_1.LoadingButton, { style: style, disabled: disabled, variant: 'contained', onClick: async () => {
            var _a, _b;
            const hasFile = selectedFiles.find(f => { var _a; return !!((_a = f.blobs) === null || _a === void 0 ? void 0 : _a.length); }) !== undefined;
            if (hasFile) {
                try { // convert FileBlobs to FileResponses
                    for (const blobInfo of selectedFiles) {
                        const { blobs, fieldId } = blobInfo;
                        if (!blobs)
                            continue;
                        for (const blob of blobs) {
                            const result = { name: blob.name, secureName: '' };
                            const { secureName } = await handleUpload({
                                name: blob.name,
                                size: blob.size,
                                type: blob.type,
                                enduserId,
                            }, blob);
                            const responseIndex = responses.findIndex(f => f.fieldId === fieldId);
                            if (responses[responseIndex].answer.type === 'files') {
                                if (!responses[responseIndex].answer.value) {
                                    responses[responseIndex].answer.value = [];
                                }
                                responses[responseIndex].answer.value.push({
                                    ...result, type: blob.type, secureName, name: (_a = result.name) !== null && _a !== void 0 ? _a : ''
                                });
                            }
                            else {
                                responses[responseIndex].answer.value = { ...result, type: blob.type, secureName, name: (_b = result.name) !== null && _b !== void 0 ? _b : '' };
                            }
                        }
                    }
                }
                catch (err) {
                }
                finally {
                }
            }
            const response = await updateFormResponse((formResponseId !== null && formResponseId !== void 0 ? formResponseId : (await session.api.form_responses.prepare_form_response({ formId, enduserId })).response.id), {
                responses: [
                    ...(existingResponses !== null && existingResponses !== void 0 ? existingResponses : []).filter(r => !fields.find(f => f.id === r.fieldId)),
                    ...getResponsesWithQuestionGroupAnswers(includedFieldIds.map(id => responses.find(r => r.fieldId === id)))
                ]
            }, { replaceObjectFields: true });
            onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(response);
        }, submitText: "Update", submittingText: "Saving..." }));
};
exports.UpdateResponse = UpdateResponse;
const HistoricalDataSection = ({ sources, enduserId, onDataLoaded, hideHeaders }) => {
    const session = (0, index_1.useSession)({ throwIfMissingContext: false });
    const [observations, setObservations] = (0, react_1.useState)([]);
    const [medications, setMedications] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)('');
    const loadedKeyRef = (0, react_1.useRef)('');
    (0, react_1.useEffect)(() => {
        if (!session)
            return;
        // Build a stable key from enduserId + sources to avoid re-fetching on object reference changes
        const key = enduserId + ':' + JSON.stringify(sources);
        if (loadedKeyRef.current === key)
            return;
        loadedKeyRef.current = key;
        const loadData = async () => {
            var _a, _b;
            setLoading(true);
            setError('');
            try {
                const promises = [];
                let loadedObservations = [];
                let loadedMedications = [];
                for (const source of sources) {
                    if (source.type === 'Observations') {
                        promises.push(session.api.enduser_observations.getSome({
                            filter: { enduserId, ...source.filter },
                            limit: (_a = source.limit) !== null && _a !== void 0 ? _a : constants_1.DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT,
                            sortBy: 'timestamp',
                            sort: 'newFirst',
                        })
                            .then((obs) => { loadedObservations = obs; setObservations(obs); }));
                    }
                    else if (source.type === 'Medications') {
                        promises.push(session.api.enduser_medications.getSome({
                            filter: { enduserId, status: { _ne: 'draft' }, ...source.filter },
                            limit: (_b = source.limit) !== null && _b !== void 0 ? _b : constants_1.DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT,
                        })
                            .then((meds) => { loadedMedications = meds; setMedications(meds); }));
                    }
                }
                await Promise.all(promises);
                const obsLabel = (o) => {
                    const name = o.type || o.code || '';
                    const val = o.measurement ? `${o.measurement.value} ${o.measurement.unit}` : o.qualitativeResult || '';
                    return `${name}${val ? ' ' + val : ''}`.slice(0, 50);
                };
                const medLabel = (m) => {
                    var _a;
                    const dose = ((_a = m.dosage) === null || _a === void 0 ? void 0 : _a.quantity) ? ` ${m.dosage.quantity}${m.dosage.unit ? m.dosage.unit : ''}` : '';
                    return `${m.title || ''}${dose}`.slice(0, 50);
                };
                const MAX_SNAPSHOT_LENGTH = 24000;
                let obsRefs = loadedObservations.map((o) => ({ id: o.id, label: obsLabel(o) }));
                let medRefs = loadedMedications.map((m) => ({ id: m.id, label: medLabel(m) }));
                let json = JSON.stringify({ observations: obsRefs, medications: medRefs, snapshotAt: new Date().toISOString() });
                while (json.length > MAX_SNAPSHOT_LENGTH && (obsRefs.length + medRefs.length) > 0) {
                    if (obsRefs.length >= medRefs.length) {
                        obsRefs.pop();
                    }
                    else {
                        medRefs.pop();
                    }
                    json = JSON.stringify({ observations: obsRefs, medications: medRefs, snapshotAt: new Date().toISOString() });
                }
                onDataLoaded === null || onDataLoaded === void 0 ? void 0 : onDataLoaded(json);
            }
            catch (err) {
                setError((err === null || err === void 0 ? void 0 : err.message) || 'Failed to load historical data');
            }
            finally {
                setLoading(false);
            }
        };
        loadData();
    }, [session, enduserId, sources]);
    if (!session)
        return null;
    if (loading) {
        return ((0, jsx_runtime_1.jsx)(index_1.Flex, { style: { padding: 10, justifyContent: 'center' }, children: (0, jsx_runtime_1.jsx)(index_1.CircularProgress, { size: 24 }) }));
    }
    if (error) {
        return ((0, jsx_runtime_1.jsx)(index_1.Typography, { color: "error", style: { padding: 10 }, children: error }));
    }
    const hasObservations = sources.some(s => s.type === 'Observations');
    const hasMedications = sources.some(s => s.type === 'Medications');
    return ((0, jsx_runtime_1.jsxs)("div", { style: { marginTop: 10 }, children: [hasObservations && ((0, jsx_runtime_1.jsxs)("div", { style: { marginBottom: 15 }, children: [!hideHeaders && (0, jsx_runtime_1.jsx)(index_1.Typography, { style: { fontWeight: 'bold', marginBottom: 5 }, children: "Observations" }), observations.length === 0 ? ((0, jsx_runtime_1.jsx)(index_1.Typography, { style: { fontStyle: 'italic', color: '#888' }, children: "No observations found" })) : ((0, jsx_runtime_1.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse', fontSize: 14 }, children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { style: { borderBottom: '2px solid #ccc', textAlign: 'left' }, children: [(0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Date" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Type" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Value" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Category" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Status" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: observations.map((obs) => ((0, jsx_runtime_1.jsxs)("tr", { style: { borderBottom: '1px solid #eee' }, children: [(0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: obs.timestamp ? (0, utilities_1.formatted_date)(new Date(obs.timestamp)) : '-' }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: obs.type || obs.code || '-' }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: obs.measurement ? `${obs.measurement.value} ${obs.measurement.unit}` : obs.qualitativeResult || '-' }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: obs.category || '-' }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: obs.status || '-' })] }, obs.id))) })] }))] })), hasMedications && ((0, jsx_runtime_1.jsxs)("div", { style: { marginBottom: 15 }, children: [!hideHeaders && (0, jsx_runtime_1.jsx)(index_1.Typography, { style: { fontWeight: 'bold', marginBottom: 5 }, children: "Medications" }), medications.length === 0 ? ((0, jsx_runtime_1.jsx)(index_1.Typography, { style: { fontStyle: 'italic', color: '#888' }, children: "No medications found" })) : ((0, jsx_runtime_1.jsxs)("table", { style: { width: '100%', borderCollapse: 'collapse', fontSize: 14 }, children: [(0, jsx_runtime_1.jsx)("thead", { children: (0, jsx_runtime_1.jsxs)("tr", { style: { borderBottom: '2px solid #ccc', textAlign: 'left' }, children: [(0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Medication" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Dosage" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Dispensing" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Pharmacy" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Prescriber" }), (0, jsx_runtime_1.jsx)("th", { style: { padding: '6px 8px' }, children: "Date" })] }) }), (0, jsx_runtime_1.jsx)("tbody", { children: medications.map((med) => {
                                    var _a;
                                    return ((0, jsx_runtime_1.jsxs)("tr", { style: { borderBottom: '1px solid #eee' }, children: [(0, jsx_runtime_1.jsxs)("td", { style: { padding: '6px 8px' }, children: [med.title || '-', med.allergyNote ? (0, jsx_runtime_1.jsxs)("div", { style: { color: 'red', fontSize: 12 }, children: ["Allergies: ", med.allergyNote] }) : null, med.directions ? (0, jsx_runtime_1.jsxs)("div", { style: { color: '#888', fontSize: 12 }, children: ["Directions: ", med.directions] }) : null] }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: med.dosage
                                                    ? med.dosage.description
                                                        ? med.dosage.description
                                                        : `${med.dosage.value || ''}${med.dosage.unit ? ` ${med.dosage.unit}` : ''}${med.dosage.quantity ? ` ${med.dosage.quantity} units` : ''}${med.dosage.frequency ? ` ${!isNaN(parseInt(med.dosage.frequency)) ? `${med.dosage.frequency}x ${((_a = med.dosage) === null || _a === void 0 ? void 0 : _a.frequencyDescriptor) ? `Per ${med.dosage.frequencyDescriptor}` : 'daily'}` : med.dosage.frequency}` : ''}`
                                                    : '-' }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: med.dispensing ? `${med.dispensing.quantity || ''} ${med.dispensing.unit || ''}`.trim() || '-' : '-' }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: med.pharmacyName || med.pharmacyId || '-' }), (0, jsx_runtime_1.jsxs)("td", { style: { padding: '6px 8px' }, children: [med.prescriberName || '-', med.source ? (0, jsx_runtime_1.jsx)("div", { style: { fontStyle: 'italic', fontSize: 12 }, children: med.source }) : null, med.notes ? (0, jsx_runtime_1.jsx)("div", { style: { fontSize: 12 }, children: med.notes }) : null] }), (0, jsx_runtime_1.jsx)("td", { style: { padding: '6px 8px' }, children: (0, utilities_1.formatted_date)(new Date(med.startedTakingAt || med.prescribedAt || med.createdAt)) })] }, med.id));
                                }) })] }))] }))] }));
};
exports.HistoricalDataSection = HistoricalDataSection;
const Description = ({ field, color = "primary", style, enduserId, onFieldChange }) => {
    var _a, _b;
    const existingContent = (!field.htmlDescription && field.description ? ((0, jsx_runtime_1.jsx)(index_1.Typography, { color: color, style: style, children: field.description })) : field.htmlDescription ? ((0, jsx_runtime_1.jsx)("span", { dangerouslySetInnerHTML: {
            // _with_iframes so admins can embed video/scheduling widgets in a question's description.
            // Safe here because the description is admin-authored: any {{enduser.*}} value templated
            // into it is entity-escaped first (escapeHTMLValues in Forms/hooks.tsx).
            __html: (0, utilities_1.sanitize_user_html_with_iframes)(field.htmlDescription)
        } })) : null);
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [existingContent, field.type === 'description' && ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.historicalDataSources) === null || _b === void 0 ? void 0 : _b.length) && enduserId ? ((0, jsx_runtime_1.jsx)(exports.HistoricalDataSection, { sources: field.options.historicalDataSources, enduserId: enduserId, onDataLoaded: onFieldChange ? (jsonString) => onFieldChange(jsonString, field.id) : undefined })) : null] }));
};
exports.Description = Description;
const SCROLLABLE_OVERFLOW = /auto|scroll/;
/**
 * The nearest scrolling ancestor of `node`, resolved with the same rule as fbjs `Style.getScrollParent`
 * (the helper draft-js uses when it snapshots and restores scroll around focus()/restoreEditorDOM()):
 * the first ancestor whose computed `overflow` or `overflow-y` is `auto` or `scroll`. Resolving it the
 * same way means the scroll guard below and draft-js agree on which element is the scroll container.
 * fbjs falls back to the window; the document's scrolling element is the element form of that.
 */
const get_scroll_parent = (node) => {
    var _a, _b;
    const ownerDocument = node === null || node === void 0 ? void 0 : node.ownerDocument;
    const view = ownerDocument === null || ownerDocument === void 0 ? void 0 : ownerDocument.defaultView;
    if (!node || !ownerDocument || !view)
        return null;
    let current = node;
    while (current && current !== ownerDocument.body) {
        let style = null;
        try {
            style = view.getComputedStyle(current);
        }
        catch (err) {
            return null;
        }
        if (style && (SCROLLABLE_OVERFLOW.test(style.overflow) || SCROLLABLE_OVERFLOW.test(style.overflowY))) {
            return current;
        }
        current = current.parentElement;
    }
    return (_b = (_a = ownerDocument.scrollingElement) !== null && _a !== void 0 ? _a : ownerDocument.documentElement) !== null && _b !== void 0 ? _b : null;
};
/** scroll events for the root scroller are dispatched at the Document, not at the element itself */
const scroll_event_target_for = (element) => (element === element.ownerDocument.scrollingElement || element === element.ownerDocument.documentElement
    ? element.ownerDocument
    : element);
const TellescopeSinglePageForm = ({ customInputs, submitErrorMessage, onAddFile, onFieldChange, goToNextField, goToPreviousField, isNextDisabled, isPreviousDisabled, submit, showSubmit, showSaveDraft, submittingStatus, updating, validateField, validateResponsesForFields, formTitle, thanksMessage = exports.DEFAULT_THANKS_MESSAGE, htmlThanksMessage, submitted, style, onSuccess, isPreview, fields, selectedFiles, responses, isInternalNote, existingResponses, repeats, setRepeats, setCustomerId, rootResponseId, parentResponseId, handleDatabaseSelect, submittedAt, updatedAt, otherEnduserIds, onBulkErrors, enduser, groupId, groupInstance, uploadingFiles, setUploadingFiles, handleFileUpload, AddToDatabase, lastNavigationDirectionRef, setBookedAppointmentJoinLink, ...props }) => {
    var _a, _b, _c;
    const list = (0, hooks_1.useListForFormFields)(fields, responses, { form: props.form, gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender });
    // Conditional logic recomputes the rendered field list as answers change, so fields mount and unmount
    // below (and above) the caret while the user is still typing - which moves the content under the
    // viewport and scrolls the note on its own. Hold the scroll container still across those list changes.
    const fieldListRef = (0, react_1.useRef)(null);
    const scrollParentRef = (0, react_1.useRef)(null);
    const scrollTopRef = (0, react_1.useRef)(0);
    const fieldIdsKey = list.map(f => f.id).join('|');
    const previousFieldIdsKeyRef = (0, react_1.useRef)(null);
    // The position to restore has to be tracked as it changes: by the time the field list has changed, the
    // DOM is already committed and the container's own scrollTop may no longer be where the user left it.
    const detachScrollTrackingRef = (0, react_1.useRef)(null);
    const trackScrollParent = (0, react_1.useCallback)(() => {
        var _a;
        (_a = detachScrollTrackingRef.current) === null || _a === void 0 ? void 0 : _a.call(detachScrollTrackingRef);
        detachScrollTrackingRef.current = null;
        const parent = get_scroll_parent(fieldListRef.current);
        scrollParentRef.current = parent;
        if (!parent)
            return null;
        scrollTopRef.current = parent.scrollTop;
        const eventTarget = scroll_event_target_for(parent);
        const onScroll = () => { scrollTopRef.current = parent.scrollTop; };
        eventTarget.addEventListener('scroll', onScroll, { passive: true });
        detachScrollTrackingRef.current = () => eventTarget.removeEventListener('scroll', onScroll);
        return parent;
    }, []);
    (0, react_1.useLayoutEffect)(() => {
        trackScrollParent();
        return () => {
            var _a;
            (_a = detachScrollTrackingRef.current) === null || _a === void 0 ? void 0 : _a.call(detachScrollTrackingRef);
            detachScrollTrackingRef.current = null;
            scrollParentRef.current = null;
        };
    }, [trackScrollParent, submitted]);
    (0, react_1.useLayoutEffect)(() => {
        const previousKey = previousFieldIdsKeyRef.current;
        previousFieldIdsKeyRef.current = fieldIdsKey;
        if (previousKey === null)
            return; // first mount - nothing moved, and nothing to restore
        if (previousKey === fieldIdsKey)
            return; // not a field-list change
        const parent = scrollParentRef.current;
        if (parent && !parent.isConnected) {
            // the container was replaced while the form stayed mounted: re-resolve it and start tracking the new
            // one, whose position is its own baseline - the snapshot from the old container means nothing here
            trackScrollParent();
            return;
        }
        if (!parent)
            return;
        // clamp to the new content height instead of forcing the container to grow: when the list got
        // shorter, settle at the new bottom rather than pinning to a position that no longer exists
        const maxScrollTop = Math.max(0, parent.scrollHeight - parent.clientHeight);
        const target = Math.min(Math.max(0, scrollTopRef.current), maxScrollTop);
        if (Math.abs(parent.scrollTop - target) < 1)
            return;
        parent.scrollTop = target;
        scrollTopRef.current = target;
    }, [fieldIdsKey, trackScrollParent]);
    const includedFieldIds = (Array.from(new Set([
        ...list.map(f => f.id),
        ...(existingResponses !== null && existingResponses !== void 0 ? existingResponses : []).filter(e => !e.isPrepopulatedFromEnduserField).map(e => e.fieldId)
    ])));
    const handleSubmit = (0, react_1.useCallback)(async () => {
        if (isPreview) {
            return onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess({});
        }
        await submit({
            onSuccess,
            includedFieldIds, /* ensures all answers are included and in the correct order */
            otherEnduserIds, onBulkErrors,
        });
    }, [isPreview, onSuccess, submit, otherEnduserIds, onBulkErrors]);
    const errors = (0, react_1.useMemo)(() => {
        const es = [];
        try {
            list.forEach(field => {
                const error = validateField(field);
                if (error && typeof error === 'string')
                    es.push({
                        id: field.id,
                        title: field.title,
                        error,
                    });
            });
        }
        catch (err) {
            console.error(err);
        }
        return es;
    }, [list, validateField]);
    let updatesDisabled = true;
    for (const r of responses !== null && responses !== void 0 ? responses : []) {
        const match = existingResponses === null || existingResponses === void 0 ? void 0 : existingResponses.find(_r => _r.fieldId === r.fieldId);
        if (!match) {
            updatesDisabled = false;
            break;
        }
        if (!(0, utilities_1.objects_equivalent)(r.answer, match.answer)) {
            updatesDisabled = false;
            break;
        }
    }
    // Calculate current score if real-time scoring is enabled
    const currentScores = (0, react_1.useMemo)(() => {
        var _a, _b;
        if (!((_a = props.form) === null || _a === void 0 ? void 0 : _a.realTimeScoring) || !((_b = props.form.scoring) === null || _b === void 0 ? void 0 : _b.length))
            return null;
        return (0, utilities_1.calculate_form_scoring)({
            response: { responses },
            form: { scoring: props.form.scoring }
        });
    }, [(_a = props.form) === null || _a === void 0 ? void 0 : _a.realTimeScoring, (_b = props.form) === null || _b === void 0 ? void 0 : _b.scoring, responses]);
    return ((0, jsx_runtime_1.jsx)(index_1.Flex, { flex: 1, column: true, children: submitted
            ? (0, jsx_runtime_1.jsx)(exports.ThanksMessage, { htmlThanksMessage: htmlThanksMessage, thanksMessage: thanksMessage, showRestartAtEnd: (_c = props === null || props === void 0 ? void 0 : props.customization) === null || _c === void 0 ? void 0 : _c.showRestartAtEnd })
            : ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [currentScores && currentScores.length > 0 && ((0, jsx_runtime_1.jsx)(index_1.Flex, { style: {
                            position: 'sticky',
                            top: 0,
                            zIndex: 1000,
                            backgroundColor: 'white',
                            borderBottom: '1px solid #e0e0e0',
                            padding: '12px 0',
                            marginBottom: '16px',
                            width: '100%',
                            justifyContent: 'center'
                        }, children: currentScores.map((score, index) => ((0, jsx_runtime_1.jsxs)(index_1.Flex, { style: {
                                padding: '10px 14px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: 8,
                                border: `1px solid ${constants_1.PRIMARY_HEX}20`,
                                marginRight: index < currentScores.length - 1 ? 12 : 0,
                                minWidth: 120,
                                flexDirection: 'column',
                                alignItems: 'center'
                            }, children: [(0, jsx_runtime_1.jsx)(index_1.Typography, { style: {
                                        fontSize: 12,
                                        fontWeight: 'medium',
                                        textAlign: 'center',
                                        lineHeight: 1.2,
                                        marginBottom: 4
                                    }, children: score.title }), (0, jsx_runtime_1.jsx)(index_1.Typography, { style: {
                                        fontWeight: 'bold',
                                        color: constants_1.PRIMARY_HEX,
                                        fontSize: 18
                                    }, children: score.value })] }, index))) })), (0, jsx_runtime_1.jsx)("div", { ref: fieldListRef, style: {
                            display: 'flex', flex: 1, flexDirection: 'column', flexWrap: 'wrap',
                            alignContent: 'stretch', justifyContent: 'center', flexShrink: 1, marginBottom: 15,
                        }, children: list.map((activeField) => {
                            const value = responses.find(r => r.fieldId === activeField.id);
                            const file = selectedFiles.find(r => r.fieldId === activeField.id);
                            return ((0, jsx_runtime_1.jsx)(index_1.Flex, { style: { marginBottom: 5 }, children: (0, jsx_runtime_1.jsx)(index_1.Flex, { column: true, flex: 1, children: (0, jsx_runtime_1.jsx)(exports.QuestionForField, { isSinglePage: true, fields: fields, field: activeField, handleDatabaseSelect: handleDatabaseSelect, enduserId: props.enduserId, formResponseId: props.formResponseId, rootResponseId: rootResponseId, submit: submit, enduser: enduser, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, goToNextField: goToNextField, repeats: repeats, onRepeatsChange: setRepeats, setCustomerId: setCustomerId, value: value, file: file, customInputs: customInputs, onAddFile: onAddFile, onFieldChange: onFieldChange, responses: responses, selectedFiles: selectedFiles, validateField: validateField, groupId: groupId, groupInstance: groupInstance, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, handleFileUpload: handleFileUpload, AddToDatabase: AddToDatabase, lastNavigationDirectionRef: lastNavigationDirectionRef, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }) }) }, activeField.id));
                        }) }), (0, jsx_runtime_1.jsx)(index_1.Flex, { flex: 1, wrap: "nowrap", children: updating
                            ? ((0, jsx_runtime_1.jsxs)(index_1.Flex, { flex: 1, column: true, children: [(0, jsx_runtime_1.jsx)(exports.UpdateResponse, { ...props, fields: fields, existingResponses: existingResponses, includedFieldIds: includedFieldIds, 
                                        // style={{ width: 200, marginRight: 5, height: 42 }}
                                        formId: fields[0].formId, responses: responses, selectedFiles: selectedFiles, onSuccess: onSuccess, disabled: updatesDisabled }), submittedAt &&
                                        (0, jsx_runtime_1.jsxs)(index_1.Typography, { style: { marginTop: 5 }, children: ["Originally Submitted: ", (0, utilities_1.formatted_date)(new Date(submittedAt))] }), updatedAt &&
                                        (0, jsx_runtime_1.jsxs)(index_1.Typography, { children: ["Last Updated: ", (0, utilities_1.formatted_date)(new Date(updatedAt))] })] })) : ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [showSaveDraft &&
                                    (0, jsx_runtime_1.jsx)(exports.SaveDraft, { existingResponses: existingResponses, fields: fields, ...props, formTitle: formTitle, isInternalNote: isInternalNote, includedFieldIds: includedFieldIds, style: { width: 200, marginRight: 5, height: 42 }, formId: fields[0].formId, responses: responses, selectedFiles: selectedFiles, onSuccess: onSuccess, rootResponseId: rootResponseId, parentResponseId: parentResponseId }), (0, jsx_runtime_1.jsx)(index_1.LoadingButton, { onClick: handleSubmit, disabled: !!validateResponsesForFields(list), style: { height: 42, width: '100%' }, submitText: "Submit Response", submittingText: submittingStatus === 'uploading-files'
                                        ? 'Uploading files...'
                                        : "Submitting..." })] })) }), (0, jsx_runtime_1.jsx)(index_1.Typography, { color: "error", style: { alignText: 'center', marginTop: 3 }, children: submitErrorMessage }), errors.length > 0 &&
                        (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } }), (0, jsx_runtime_1.jsxs)(index_1.Flex, { alignItems: "center", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(index_1.Typography, { noWrap: true, style: { width: 200 }, children: "Question" }), (0, jsx_runtime_1.jsx)(index_1.Typography, { noWrap: true, style: {}, children: "Error" })] })] }), errors.map(e => ((0, jsx_runtime_1.jsxs)(index_1.Flex, { alignItems: "center", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(index_1.Typography, { noWrap: true, style: { width: 200, textDecoration: 'underline', cursor: 'pointer' }, onClick: () => {
                                    var _a;
                                    try {
                                        (_a = document.getElementById(e.id)) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ behavior: 'smooth' });
                                    }
                                    catch (err) {
                                        console.error(err);
                                    }
                                }, children: (0, utilities_1.truncate_string)(e.title, { length: 50 }) }), (0, jsx_runtime_1.jsx)(index_1.Typography, { color: "error", style: { width: 300 }, children: e.error })] }, e.id)))] })) }));
};
exports.TellescopeSinglePageForm = TellescopeSinglePageForm;
//# sourceMappingURL=forms.js.map