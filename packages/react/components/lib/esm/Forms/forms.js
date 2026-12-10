import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Button, CircularProgress, Flex, LoadingButton, Modal, Paper, Typography, form_display_text_for_language, useFileUpload, useFormResponses, useSession } from "../index";
import { field_with_templated_text, useListForFormFields, useOrganizationTheme, WithOrganizationTheme } from "./hooks";
import { AddressInput, AllergiesInput, AppointmentBookingInput, BelugaPatientPreferenceInput, BridgeEligibilityInput, CandidEligibilityInput, StediEligibilityInput, ChargeebeeInput, ConditionsInput, DatabaseSelectInput, DateInput, DateStringInput, DropdownInput, EmailInput, EmotiiInput, FileInput, FilesInput, HeightInput, HiddenValueInput, InsuranceInput, LanguageSelect, MedicationsInput, MultipleChoiceInput, NumberInput, PharmacySearchInput, PhoneInput, Progress, RankingInput, RatingInput, RedirectInput, RelatedContactsInput, RichTextInput, SignatureInput, StringInput, StringLongInput, StripeInput, TableInput, TimeInput, TimezoneInput, defaultButtonStyles } from "./inputs";
import { PRIMARY_HEX, DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT } from "@tellescope/constants";
import { calculate_form_scoring, chargebee_answer_is_confirmed, field_can_autosubmit, form_response_value_to_string, insurance_relationships_for_field, formatted_date, object_is_empty, objects_equivalent, read_local_storage, read_public_form_restart_url, sanitize_user_html, sanitize_user_html_with_iframes, responses_satisfy_conditions, truncate_string } from "@tellescope/utilities";
import { Divider } from "@mui/material";
export const TellescopeFormContainer = ({ businessId, organizationIds, ...props }) => {
    // if context already is provided, no need to duplicate
    if (props.dontAddContext)
        return (_jsx(TellescopeFormContainerWithTheme, { ...props }));
    return (_jsx(WithOrganizationTheme, { businessId: businessId, organizationIds: organizationIds, children: _jsx(TellescopeFormContainerWithTheme, { ...props }) }));
};
const TellescopeFormContainerWithTheme = ({ paperMinHeight = 575, children, language, onChangeLanguage, style, hideBg, backgroundColor, hideLogo, logoURL, logoHeight, maxWidth }) => {
    var _a;
    const theme = useOrganizationTheme();
    const resolvedLogoURL = logoURL || theme.logoURL;
    const formContent = (_jsxs(Flex, { flex: 1, column: true, children: [hideLogo
                ? null
                : resolvedLogoURL
                    ? (_jsxs(Flex, { alignItems: "center", justifyContent: "center", style: { height: logoHeight || LOGO_HEIGHT, marginTop: 10 }, children: [_jsx("img", { src: resolvedLogoURL, alt: theme.name, style: { height: logoHeight || LOGO_HEIGHT, maxWidth: 225 } }), " "] }))
                    : (_jsx(Typography, { style: { fontSize: 22, marginTop: 10, textAlign: 'center', fontWeight: 600 }, children: theme.name })), language && onChangeLanguage &&
                _jsx(Flex, { style: { marginTop: 22 }, children: _jsx(LanguageSelect, { value: language, onChange: onChangeLanguage }) }), children] }));
    if (hideBg) {
        return (_jsx(Flex, { flex: 1, alignItems: "center", justifyContent: "center", style: style, children: _jsx(Flex, { flex: 1, style: { padding: 20, maxWidth: maxWidth !== null && maxWidth !== void 0 ? maxWidth : 650, minWidth: 250, minHeight: 475 }, children: formContent }) }));
    }
    return (_jsx(Flex, { flex: 1, alignItems: "center", justifyContent: "center", style: { backgroundColor: (_a = backgroundColor !== null && backgroundColor !== void 0 ? backgroundColor : theme.themeColor) !== null && _a !== void 0 ? _a : '#ffffff', ...style }, children: _jsx(Paper, { flex: true, elevation: 3, style: { marginTop: 50, marginBottom: 50, padding: 20, maxWidth: maxWidth !== null && maxWidth !== void 0 ? maxWidth : 650, minWidth: 250, minHeight: paperMinHeight }, children: formContent }) }));
};
const LOGO_HEIGHT = 40;
export const TellescopeForm = (props) => {
    var _a, _b;
    return (_jsx(WithOrganizationTheme, { children: _jsx(TellescopeFormWithContext, { ...props, logoHeight: (props === null || props === void 0 ? void 0 : props.logoHeight) || ((_b = (_a = props === null || props === void 0 ? void 0 : props.form) === null || _a === void 0 ? void 0 : _a.customization) === null || _b === void 0 ? void 0 : _b.logoHeight) }) }));
};
export const QuestionForField = ({ form, value, field, file, responses, selectedFiles, onAddFile, onFieldChange, customInputs, fields, validateField, repeats, onRepeatsChange, setCustomerId, handleDatabaseSelect, enduser, goToPreviousField, isPreviousDisabled, enduserId, formResponseId, submit, groupId, groupInstance, goToNextField, spacing, isSinglePage, rootResponseId, isInQuestionGroup, logicOptions, uploadingFiles, setUploadingFiles, handleFileUpload, groupFields, AddToDatabase, lastNavigationDirectionRef, setBookedAppointmentJoinLink, }) => {
    var _a, _b, _c, _d, _e, _f;
    var _g, _h, _j, _k, _l, _m, _o, _p, _q, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15, _16, _17, _18, _19, _20, _21;
    const String = (_g = customInputs === null || customInputs === void 0 ? void 0 : customInputs['string']) !== null && _g !== void 0 ? _g : StringInput;
    const StringLong = (_h = customInputs === null || customInputs === void 0 ? void 0 : customInputs['stringLong']) !== null && _h !== void 0 ? _h : StringLongInput;
    const Email = (_j = customInputs === null || customInputs === void 0 ? void 0 : customInputs['email']) !== null && _j !== void 0 ? _j : EmailInput;
    const Number = (_k = customInputs === null || customInputs === void 0 ? void 0 : customInputs['number']) !== null && _k !== void 0 ? _k : NumberInput;
    const Phone = (_l = customInputs === null || customInputs === void 0 ? void 0 : customInputs['phone']) !== null && _l !== void 0 ? _l : PhoneInput;
    const ResolvedDateInput = (_m = customInputs === null || customInputs === void 0 ? void 0 : customInputs['date']) !== null && _m !== void 0 ? _m : DateInput;
    const Signature = (_o = customInputs === null || customInputs === void 0 ? void 0 : customInputs['signature']) !== null && _o !== void 0 ? _o : SignatureInput;
    const MultipleChoice = (_p = customInputs === null || customInputs === void 0 ? void 0 : customInputs['multiple_choice']) !== null && _p !== void 0 ? _p : MultipleChoiceInput;
    const Stripe = (_q = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Stripe']) !== null && _q !== void 0 ? _q : StripeInput;
    const Chargebee = (_s = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Chargebee']) !== null && _s !== void 0 ? _s : ChargeebeeInput;
    const File = (_t = customInputs === null || customInputs === void 0 ? void 0 : customInputs['file']) !== null && _t !== void 0 ? _t : FileInput;
    const Files = (_u = customInputs === null || customInputs === void 0 ? void 0 : customInputs['files']) !== null && _u !== void 0 ? _u : FilesInput;
    const Ranking = (_v = customInputs === null || customInputs === void 0 ? void 0 : customInputs['ranking']) !== null && _v !== void 0 ? _v : RankingInput;
    const Rating = (_w = customInputs === null || customInputs === void 0 ? void 0 : customInputs['rating']) !== null && _w !== void 0 ? _w : RatingInput;
    const Address = (_x = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Address']) !== null && _x !== void 0 ? _x : AddressInput;
    const Time = (_y = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Time']) !== null && _y !== void 0 ? _y : TimeInput;
    const TimeZone = (_z = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Timezone']) !== null && _z !== void 0 ? _z : TimezoneInput;
    const Dropdown = (_0 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Dropdown']) !== null && _0 !== void 0 ? _0 : DropdownInput;
    const DatabaseSelect = (_1 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Database Select']) !== null && _1 !== void 0 ? _1 : DatabaseSelectInput;
    const Medications = (_2 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Medications']) !== null && _2 !== void 0 ? _2 : MedicationsInput;
    const RelatedContacts = (_3 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Related Contacts']) !== null && _3 !== void 0 ? _3 : RelatedContactsInput;
    const Insurance = (_4 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Insurance']) !== null && _4 !== void 0 ? _4 : InsuranceInput;
    const BridgeEligibility = (_5 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Bridge Eligibility']) !== null && _5 !== void 0 ? _5 : BridgeEligibilityInput;
    const CandidEligibility = (_6 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Candid Eligibility']) !== null && _6 !== void 0 ? _6 : CandidEligibilityInput;
    const StediEligibility = (_7 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Stedi Eligibility']) !== null && _7 !== void 0 ? _7 : StediEligibilityInput;
    const AppointmentBooking = (_8 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Appointment Booking']) !== null && _8 !== void 0 ? _8 : AppointmentBookingInput;
    const Height = (_9 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Height']) !== null && _9 !== void 0 ? _9 : HeightInput;
    const Redirect = (_10 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Redirect']) !== null && _10 !== void 0 ? _10 : RedirectInput;
    const HiddenValue = (_11 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Hidden Value']) !== null && _11 !== void 0 ? _11 : HiddenValueInput;
    const Emotii = (_12 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Emotii']) !== null && _12 !== void 0 ? _12 : EmotiiInput;
    const Allergies = (_13 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Allergies']) !== null && _13 !== void 0 ? _13 : AllergiesInput;
    const Conditions = (_14 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Conditions']) !== null && _14 !== void 0 ? _14 : ConditionsInput;
    const RichText = (_15 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Rich Text']) !== null && _15 !== void 0 ? _15 : RichTextInput;
    const BelugaPatientPreference = (_16 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Beluga Patient Preference']) !== null && _16 !== void 0 ? _16 : BelugaPatientPreferenceInput;
    const PharmacySearch = (_17 = customInputs === null || customInputs === void 0 ? void 0 : customInputs['Pharmacy Search']) !== null && _17 !== void 0 ? _17 : PharmacySearchInput;
    const validationMessage = validateField(field);
    const feedback = useMemo(() => ((field.feedback || [])
        .filter(({ display, ifEquals }) => (ifEquals === value.answer.value
        || (Array.isArray(value.answer.value) && value.answer.value.includes(ifEquals))))
        .map(v => v.display)), [field.feedback, value]);
    if (!value)
        return null;
    if (isInQuestionGroup
        && field.groupShowCondition && !object_is_empty(field.groupShowCondition)
        && !responses_satisfy_conditions(responses, field.groupShowCondition, logicOptions)) {
        return null;
    }
    return (_jsxs(Flex, { column: true, flex: 1, style: { marginBottom: spacing !== null && spacing !== void 0 ? spacing : 25 }, id: field.id, children: [field.type !== 'Redirect' && field.title &&
                _jsxs(Typography, { component: "h4", style: {
                        marginTop: 15, // ensures PDF display doesn't push description into overlap with logo / title at top of form
                        fontSize: field.titleFontSize || (field.type === 'Question Group' ? 22 : 20),
                        fontWeight: field.type === 'Question Group' ? 'bold' : undefined,
                    }, children: [field.title, !(field.isOptional || field.type === 'description' || field.type === 'Question Group' || field.type === 'Insurance' || field.type === 'Bridge Eligibility' || field.type === 'Candid Eligibility' || field.type === 'Stedi Eligibility') ? '*' : ''] }), !field.title && (field.type === 'Question Group' || field.type === 'signature') && !((_a = form === null || form === void 0 ? void 0 : form.customization) === null || _a === void 0 ? void 0 : _a.hideLogo) &&
                _jsx("div", { style: { marginTop: 15 } }), _jsx(Description, { field: field, style: { fontSize: 16 }, enduserId: enduserId, onFieldChange: onFieldChange }), feedback.length > 0 &&
                _jsx(Flex, { column: true, style: { marginBottom: 11, marginTop: 3, }, children: feedback.map((f, i) => (_jsx(Typography, { color: "error", style: { fontSize: 20 }, children: f }, i))) }), 
            // If field has pre-populated value and is set to be disabled when pre-populated, show as underlined text
            field.disabledWhenPrepopulated && value.answer.value !== undefined && value.answer.value !== null && value.answer.value !== '' ? (_jsx("div", { style: {
                    padding: '8px 0',
                    borderBottom: '1px solid rgba(0, 0, 0, 0.42)',
                    width: '100%'
                }, children: _jsx(Typography, { style: {
                        fontSize: '1rem',
                        color: 'rgba(0, 0, 0, 0.87)',
                        whiteSpace: 'pre-wrap'
                    }, children: form_response_value_to_string(value.answer.value) }) }))
                : field.type === 'file' ? (_jsx(File, { field: field, value: (_b = file.blobs) === null || _b === void 0 ? void 0 : _b[0], onChange: onAddFile, form: form, enduserId: enduserId, existingFileName: value.answer.type === 'file'
                        ? (_c = value.answer.value) === null || _c === void 0 ? void 0 : _c.name
                        : '', handleFileUpload: handleFileUpload, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, onSelectExistingFile: v => onFieldChange(v, field.id) }))
                    : field.type === 'files' ? (_jsx(Files, { field: field, value: file.blobs, onChange: onAddFile, form: form, enduserId: enduserId, 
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
                        : field.type === 'dateString' ? (_jsx(DateStringInput, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                            : field.type === 'Hidden Value' ? (_jsx(HiddenValue, { groupFields: groupFields, isSinglePage: isSinglePage, goToNextField: goToNextField, goToPreviousField: goToPreviousField, field: field, value: value.answer.value, onChange: onFieldChange, form: form, lastNavigationDirectionRef: lastNavigationDirectionRef }))
                                : field.type === 'Address' ? (_jsx(Address, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                    : field.type === 'Emotii' ? (_jsx(Emotii, { enduser: enduser, enduserId: enduserId, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                        : field.type === 'Allergies' ? (_jsx(Allergies, { enduser: enduser, enduserId: enduserId, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                            : field.type === 'Conditions' ? (_jsx(Conditions, { enduser: enduser, enduserId: enduserId, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                : field.type === 'Height' ? (_jsx(Height, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                    : field.type === 'Redirect' ? (_jsx(Redirect, { enduserId: enduserId, rootResponseId: rootResponseId, formResponseId: formResponseId, responses: responses, enduser: enduser, groupId: groupId, groupInsance: groupInstance, submit: submit, field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                        : field.type === 'Related Contacts' ? (_jsx(RelatedContacts, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                            : field.type === 'string' ? (_jsx(String, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                : field.type === 'Appointment Booking' ? (_jsx(AppointmentBooking, { untemplatedTitle: (_d = fields.find(f => f.id === field.id)) === null || _d === void 0 ? void 0 : _d.title, formResponseId: formResponseId, enduserId: enduserId, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, responses: responses, field: field, value: value.answer.value, onChange: onFieldChange, form: form, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }, field.id))
                                                                    : field.type === 'Stripe' ? (_jsx(Stripe, { enduserId: enduserId, field: field, value: value.answer.value, onChange: onFieldChange, setCustomerId: setCustomerId, form: form, responses: responses, enduser: enduser }))
                                                                        : field.type === 'Chargebee' ? (_jsx(Chargebee, { enduserId: enduserId, field: field, value: value.answer.value, onChange: onFieldChange, setCustomerId: setCustomerId, form: form, responses: responses }))
                                                                            : field.type === 'stringLong' ? (_jsx(StringLong, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                : field.type === 'Rich Text' ? (_jsx(RichText, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }, field.id))
                                                                                    : field.type === 'email' ? (_jsx(Email, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                        : field.type === 'number' ? (_jsx(Number, { isSinglePage: isSinglePage, field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                            : field.type === 'phone' ? (_jsx(Phone, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                : field.type === 'date' ? (_jsx(ResolvedDateInput, { field: field, disabled: value.disabled, value: value.answer.value ? new Date(value.answer.value) : undefined, onChange: onFieldChange, form: form }))
                                                                                                    : field.type === 'signature' ? (_jsx(Signature, { isSinglePage: isSinglePage, enduser: enduser, field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                        : field.type === 'multiple_choice' ? (_jsx(MultipleChoice, { field: field, value: value.answer.value, onChange: onFieldChange, form: form, responses: responses, enduser: enduser }))
                                                                                                            : field.type === 'Dropdown' ? (_jsx(Dropdown, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                : field.type === 'Database Select' ? (_jsx(DatabaseSelect, { field: field, disabled: value.disabled, value: value.answer.value, onChange: onFieldChange, onDatabaseSelect: handleDatabaseSelect, responses: responses, form: form, AddToDatabase: AddToDatabase }))
                                                                                                                    : field.type === 'Medications' ? (_jsx(Medications, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                        : field.type === 'Beluga Patient Preference' ? (_jsx(BelugaPatientPreference, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                            : field.type === 'Insurance' ? (_jsx(Insurance, { field: field, value: value.answer.value, form: form, onDatabaseSelect: handleDatabaseSelect, enduser: enduser, responses: responses, onChange: (v, fieldId) => onFieldChange({
                                                                                                                                    ...v,
                                                                                                                                    // Initializes the relationship when the patient fills any other insurance input without
                                                                                                                                    // touching the selector. Reads the SAME derived default the selector displays and
                                                                                                                                    // validateBasicField enforces (CU-1dfjxwuyxmg): with a configured list that excludes
                                                                                                                                    // Self, hard-coding 'Self' here stored Self while the screen said Spouse.
                                                                                                                                    relationship: (v === null || v === void 0 ? void 0 : v.relationship) || insurance_relationships_for_field(field).defaultRelationship,
                                                                                                                                }, fieldId) }))
                                                                                                                                : field.type === 'Bridge Eligibility' ? (_jsx(BridgeEligibility, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, enduserId: enduserId, onChange: onFieldChange }))
                                                                                                                                    : field.type === 'Candid Eligibility' ? (_jsx(CandidEligibility, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, enduserId: enduserId, onChange: onFieldChange }))
                                                                                                                                        : field.type === 'Stedi Eligibility' ? (_jsx(StediEligibility, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, enduserId: enduserId, formResponseId: formResponseId, onChange: onFieldChange }))
                                                                                                                                            : field.type === 'Pharmacy Search' ? (_jsx(PharmacySearch, { field: field, value: value.answer.value, form: form, enduser: enduser, responses: responses, onChange: onFieldChange }))
                                                                                                                                                : field.type === 'rating' ? (_jsx(Rating, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                    : field.type === 'ranking' ? (_jsx(Ranking, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                        : field.type === 'Table Input' ? (_jsx(TableInput, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                            : field.type === 'Timezone' ? (_jsx(TimezoneInput, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                                : field.type === 'Time' ? (_jsx(Time, { field: field, value: value.answer.value, onChange: onFieldChange, form: form }))
                                                                                                                                                                    : field.type === 'Question Group' ? (_jsx(Flex, { column: true, flex: 1, children: ((_18 = (_e = field.options) === null || _e === void 0 ? void 0 : _e.subFields) !== null && _18 !== void 0 ? _18 : []).map(({ id }, indexInGroup) => {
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
                                                                                                                                                                            return (_jsx(Flex, { flex: 1, children: _jsx(QuestionForField, { isSinglePage: isSinglePage, groupId: groupId, groupInstance: groupInstance, customInputs: customInputs, field: field_with_templated_text(match, value), fields: fields, handleDatabaseSelect: handleDatabaseSelect, enduser: enduser, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, goToNextField: goToNextField, form: form, formResponseId: formResponseId, rootResponseId: rootResponseId, submit: submit, repeats: repeats, onRepeatsChange: onRepeatsChange, setCustomerId: setCustomerId, value: value, file: file, onAddFile: onAddFile, onFieldChange: onFieldChange, responses: responses, selectedFiles: selectedFiles, validateField: validateField, enduserId: enduserId, spacing: (_a = field.options) === null || _a === void 0 ? void 0 : _a.groupPadding, logicOptions: logicOptions, isInQuestionGroup: true, groupFields: fields.filter(f => { var _a, _b; return (_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.subFields) === null || _b === void 0 ? void 0 : _b.find(s => s.id === f.id); }), questionGroupSize: (_c = (_b = field.options) === null || _b === void 0 ? void 0 : _b.subFields) === null || _c === void 0 ? void 0 : _c.length, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, handleFileUpload: handleFileUpload, AddToDatabase: AddToDatabase, lastNavigationDirectionRef: lastNavigationDirectionRef, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }) }, id));
                                                                                                                                                                        }) }))
                                                                                                                                                                        : null, ((_f = field.options) === null || _f === void 0 ? void 0 : _f.repeat) && (_jsx(Flex, { style: { marginTop: '8px' }, children: field.type === 'string' ? (_jsx(String, { field: field, label: "Repeat", value: (_19 = repeats[field.id]) !== null && _19 !== void 0 ? _19 : '', onChange: u => onRepeatsChange({ ...repeats, [field.id]: u }), form: form }))
                    : field.type === 'stringLong' ? (_jsx(StringLong, { field: field, label: "Repeat", value: (_20 = repeats[field.id]) !== null && _20 !== void 0 ? _20 : '', onChange: u => onRepeatsChange({ ...repeats, [field.id]: u }), form: form }))
                        : field.type === 'number' ? (_jsx(Number, { isSinglePage: isSinglePage, field: field, label: "Repeat", value: (_21 = repeats[field.id]) !== null && _21 !== void 0 ? _21 : '', onChange: u => onRepeatsChange({ ...repeats, [field.id]: u }), form: form }))
                            : null })), field.type !== 'Question Group' &&
                _jsx(Typography, { color: "error", style: { marginTop: 3, height: 10, fontSize: 14, marginBottom: -10 }, children: (validationMessage === 'A response is required' || validationMessage === 'A value must be checked' || validationMessage === 'A file is required' || 'Enter a valid phone number' || 'Insurer is required')
                        ? value.touched
                            ? form_display_text_for_language(form, validationMessage)
                            : null
                        : form_display_text_for_language(form, validationMessage) })] }));
};
export const TellescopeSingleQuestionFlow = ({ form, activeField, currentFileValue, customInputs, currentValue, submitErrorMessage, onAddFile, onFieldChange, goToNextField, goToPreviousField, isAutoAdvancing, isNextDisabled, isPreviousDisabled, submit, showSubmit, submittingStatus, validateField, thanksMessage = "Your response was successfully recorded", htmlThanksMessage, submitted, onSuccess, isPreview, theme, fields, responses, selectedFiles, inputStyle, repeats, setRepeats, currentPageIndex, getNumberOfRemainingPages, validateCurrentField, handleDatabaseSelect, setCustomerId, customization, enduserId, enduser, formResponseId, groupId, groupInstance, logicOptions, uploadingFiles, setUploadingFiles, handleFileUpload, cancelPendingAutoAdvance, lastNavigationDirectionRef, setBookedAppointmentJoinLink, }) => {
    var _a, _b;
    var _c;
    const beforeunloadHandler = React.useCallback((e) => {
        try {
            e.preventDefault();
            e.returnValue = 'You have unsaved changes';
        }
        catch (err) { }
        return '';
    }, []);
    const [uploading, setUploading] = useState(false);
    const [autosubmitting, setAutoSubmitting] = useState(false);
    useEffect(() => {
        // ensure redirect question doesn't trip this alert
        if (activeField.value.type === 'Redirect') {
            return;
        }
        window.addEventListener('beforeunload', beforeunloadHandler);
        return () => { window.removeEventListener('beforeunload', beforeunloadHandler); };
    }, [beforeunloadHandler, activeField]);
    const handleSubmit = useCallback(async (options) => {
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
    const autoSubmitRef = useRef(false);
    // Which question auto-submit fired for. A later answer on that same question -- a second payment
    // confirmation completing, say -- re-arms auto-advance through onFieldChange, and the early
    // return below would otherwise leave it armed: the submit is already in flight, so nothing else
    // cancels it and the next question flashes up mid-submission. Scoped to the field rather than
    // folded into autoSubmitRef so no OTHER question's legitimate auto-advance is cancelled.
    //
    // Neither ref is reset by a FAILED submission, so a further answer on that question no longer
    // auto-advances where it used to. That is the intended reading of "auto-submit wins" and is not a
    // dead end -- the error is shown and Next stays enabled for the patient to press themselves.
    const autoSubmittedFieldIdRef = useRef(null);
    useEffect(() => {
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
            && field_can_autosubmit(activeField.value)
            && r.answer.value
            && chargebee_answer_is_confirmed(activeField.value, r.answer.value)))) {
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
    const handleKeyPress = useCallback((e) => {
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
    useEffect(() => {
        window.addEventListener('keydown', handleKeyPress);
        return () => { window.removeEventListener('keydown', handleKeyPress); };
    }, [handleKeyPress]);
    const numRemainingPages = getNumberOfRemainingPages();
    // Calculate current score if real-time scoring is enabled
    const currentScores = useMemo(() => {
        var _a;
        if (!(form === null || form === void 0 ? void 0 : form.realTimeScoring) || !((_a = form.scoring) === null || _a === void 0 ? void 0 : _a.length))
            return null;
        return calculate_form_scoring({
            response: { responses },
            form: { scoring: form.scoring }
        });
    }, [form === null || form === void 0 ? void 0 : form.realTimeScoring, form === null || form === void 0 ? void 0 : form.scoring, responses]);
    if (!(currentValue && currentFileValue))
        return _jsx(_Fragment, {});
    // Show loading state while auto-advancing to target question
    if (isAutoAdvancing) {
        return (_jsxs(Flex, { column: true, alignItems: "center", style: { minHeight: 200, justifyContent: 'center' }, children: [_jsx(CircularProgress, { size: 40 }), _jsx(Typography, { style: { marginTop: 16, textAlign: 'center' }, children: "Picking up where you left off..." })] }));
    }
    return (submitted
        ? _jsx(ThanksMessage, { htmlThanksMessage: htmlThanksMessage, thanksMessage: thanksMessage, showRestartAtEnd: customization === null || customization === void 0 ? void 0 : customization.showRestartAtEnd })
        : (_jsxs(Flex, { column: true, flex: 1, children: [_jsx(Flex, { flex: 1, justifyContent: "center", column: true, children: _jsx(Flex, { style: inputStyle, children: _jsx(QuestionForField, { form: form, fields: fields, field: activeField.value, submit: submit, enduserId: enduserId, formResponseId: formResponseId, enduser: enduser, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, goToNextField: goToNextField, handleDatabaseSelect: handleDatabaseSelect, setCustomerId: setCustomerId, repeats: repeats, onRepeatsChange: setRepeats, value: currentValue, file: currentFileValue, customInputs: customInputs, onAddFile: onAddFile, onFieldChange: onFieldChange, responses: responses, selectedFiles: selectedFiles, validateField: validateField, groupId: groupId, groupInstance: groupInstance, logicOptions: logicOptions, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, handleFileUpload: handleFileUpload, lastNavigationDirectionRef: lastNavigationDirectionRef, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }) }) }), _jsxs(Flex, { alignItems: 'center', justifyContent: "space-between", children: [!isPreviousDisabled()
                            ? (_jsx(Button, { variant: "outlined", disabled: isPreviousDisabled(), onClick: goToPreviousField, style: defaultButtonStyles, children: form_display_text_for_language(form, "Previous") }))
                            : _jsx(Flex, {}), uploading &&
                            _jsx(Modal, { open: true, setOpen: () => undefined, children: _jsxs(Flex, { style: {}, justifyContent: "center", children: [_jsx(Typography, { style: { fontSize: 20, width: 250, fontWeight: 'bold', textAlign: 'center' }, children: "Uploading files..." }), _jsx(CircularProgress, { size: 75, style: { marginTop: 10, marginBottom: 10 } }), _jsx(Typography, { style: { fontSize: 20, width: 250, fontWeight: 'bold', textAlign: 'center' }, children: "Please stay on this page until your submission is complete!" })] }) }), showSubmit
                            ? (_jsx(LoadingButton, { onClick: () => {
                                    setUploading(!!selectedFiles.find(r => { var _a; return !!((_a = r.blobs) === null || _a === void 0 ? void 0 : _a.length); }));
                                    return handleSubmit({ onFileUploadsDone: () => setUploading(false) });
                                }, disabled: !!validationMessage || ((_b = (_a = currentValue.field) === null || _a === void 0 ? void 0 : _a.options) === null || _b === void 0 ? void 0 : _b.disableNext) === true || autosubmitting, submitText: form_display_text_for_language(form, "Submit"), submittingText: submittingStatus === 'uploading-files'
                                    ? 'Uploading files...'
                                    : "Submitting...", style: { ...defaultButtonStyles, minWidth: 150, width: '50%', maxWidth: 250 }, 
                                // @ts-ignore
                                color: (_c = theme.themeColor) !== null && _c !== void 0 ? _c : PRIMARY_HEX }))
                            : (_jsx(Button, { variant: "contained", disabled: isNextDisabled(), onClick: () => goToNextField(undefined), style: { ...defaultButtonStyles, width: 100 }, children: form_display_text_for_language(form, "Next") }))] }), !(customization === null || customization === void 0 ? void 0 : customization.hideProgressBar) &&
                    _jsx(Progress, { numerator: currentPageIndex + (validateCurrentField() ? 0 : 1), denominator: currentPageIndex + 1 + numRemainingPages, style: { marginTop: '15px' } }), currentScores && currentScores.length > 0 && (_jsx(Flex, { style: { marginTop: 10, marginBottom: 5, width: '100%' }, children: currentScores.map((score, index) => (_jsxs(Flex, { style: {
                            padding: '10px 14px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: 8,
                            border: `1px solid ${(theme === null || theme === void 0 ? void 0 : theme.themeColor) || PRIMARY_HEX}20`,
                            marginRight: index < currentScores.length - 1 ? 12 : 0,
                            minWidth: 120,
                            flexDirection: 'column',
                            alignItems: 'center'
                        }, children: [_jsx(Typography, { style: {
                                    fontSize: 12,
                                    fontWeight: 'medium',
                                    textAlign: 'center',
                                    lineHeight: 1.2,
                                    marginBottom: 4
                                }, children: score.title }), _jsx(Typography, { style: {
                                    fontWeight: 'bold',
                                    color: (theme === null || theme === void 0 ? void 0 : theme.themeColor) || PRIMARY_HEX,
                                    fontSize: 18
                                }, children: score.value })] }, index))) })), _jsx(Typography, { color: "error", style: { alignText: 'center', marginTop: 3 }, children: submitErrorMessage })] })));
};
export const DEFAULT_THANKS_MESSAGE = "Your response was successfully recorded";
export const ThanksMessage = ({ thanksMessage, htmlThanksMessage, showRestartAtEnd, downloadComponent, }) => {
    // read (which also deletes the legacy key) on every thanks screen, before the showRestartAtEnd test
    const restartURL = read_public_form_restart_url();
    return (_jsxs(Flex, { column: true, children: [htmlThanksMessage
                ? (_jsx("div", { style: { textAlign: 'center' }, dangerouslySetInnerHTML: {
                        __html: sanitize_user_html(htmlThanksMessage)
                    } })) : (_jsx(Typography, { style: { marginTop: 25, alignSelf: 'center' }, children: thanksMessage || DEFAULT_THANKS_MESSAGE })), read_local_storage('redirecting_public_group') === 'true' &&
                _jsx(_Fragment, { children: _jsxs(Typography, { style: { marginTop: 25, alignSelf: 'center' }, children: ["Redirecting to next form... ", _jsx(CircularProgress, { size: 20, color: "primary" })] }) }), downloadComponent &&
                _jsx(Flex, { justifyContent: "center", style: { marginTop: 15, marginBottom: 15 }, children: downloadComponent }), showRestartAtEnd && restartURL &&
                _jsx(Button, { variant: "outlined", style: { ...defaultButtonStyles, maxWidth: 200, marginTop: 25, alignSelf: 'center' }, onClick: () => window.location.href = restartURL, children: "Submit Again" })] }));
};
const TellescopeFormWithContext = (props) => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const theme = useOrganizationTheme();
    return (_jsx(TellescopeFormContainer, { style: props.style, dontAddContext: true, hideBg: props.hideBg || ((_b = (_a = props.form) === null || _a === void 0 ? void 0 : _a.customization) === null || _b === void 0 ? void 0 : _b.hideBg), logoURL: (_d = (_c = props.form) === null || _c === void 0 ? void 0 : _c.customization) === null || _d === void 0 ? void 0 : _d.logoURL, logoHeight: props.logoHeight, backgroundColor: props.backgroundColor, hideLogo: (_e = props === null || props === void 0 ? void 0 : props.customization) === null || _e === void 0 ? void 0 : _e.hideLogo, maxWidth: (_g = (_f = props.form) === null || _f === void 0 ? void 0 : _f.customization) === null || _g === void 0 ? void 0 : _g.maxWidth, children: props.submitted
            ? _jsx(ThanksMessage, { ...props, showRestartAtEnd: (_h = props === null || props === void 0 ? void 0 : props.customization) === null || _h === void 0 ? void 0 : _h.showRestartAtEnd })
            : (_jsx(TellescopeSingleQuestionFlow, { ...props, theme: theme })) }));
};
export const SaveDraft = ({ selectedFiles, enduserId, responses, existingResponses, fields, onSuccess, formResponseId, includedFieldIds, formId, style, disabled, getResponsesWithQuestionGroupAnswers, isInternalNote, formTitle, rootResponseId, parentResponseId, }) => {
    const [, { updateElement: updateFormResponse }] = useFormResponses({ dontFetch: true });
    const session = useSession();
    const { handleUpload } = useFileUpload({});
    return (_jsx(LoadingButton, { style: style, disabled: disabled, variant: 'outlined', onClick: async () => {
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
export const UpdateResponse = ({ selectedFiles, enduserId, responses, onSuccess, formResponseId, includedFieldIds, formId, style, disabled, getResponsesWithQuestionGroupAnswers, existingResponses, fields, }) => {
    const [, { updateElement: updateFormResponse }] = useFormResponses({ dontFetch: true });
    const session = useSession();
    const { handleUpload } = useFileUpload({});
    return (_jsx(LoadingButton, { style: style, disabled: disabled, variant: 'contained', onClick: async () => {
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
export const HistoricalDataSection = ({ sources, enduserId, onDataLoaded, hideHeaders }) => {
    const session = useSession({ throwIfMissingContext: false });
    const [observations, setObservations] = useState([]);
    const [medications, setMedications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const loadedKeyRef = useRef('');
    useEffect(() => {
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
                            limit: (_a = source.limit) !== null && _a !== void 0 ? _a : DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT,
                            sortBy: 'timestamp',
                            sort: 'newFirst',
                        })
                            .then((obs) => { loadedObservations = obs; setObservations(obs); }));
                    }
                    else if (source.type === 'Medications') {
                        promises.push(session.api.enduser_medications.getSome({
                            filter: { enduserId, status: { _ne: 'draft' }, ...source.filter },
                            limit: (_b = source.limit) !== null && _b !== void 0 ? _b : DEFAULT_HISTORICAL_DATA_SOURCE_LIMIT,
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
        return (_jsx(Flex, { style: { padding: 10, justifyContent: 'center' }, children: _jsx(CircularProgress, { size: 24 }) }));
    }
    if (error) {
        return (_jsx(Typography, { color: "error", style: { padding: 10 }, children: error }));
    }
    const hasObservations = sources.some(s => s.type === 'Observations');
    const hasMedications = sources.some(s => s.type === 'Medications');
    return (_jsxs("div", { style: { marginTop: 10 }, children: [hasObservations && (_jsxs("div", { style: { marginBottom: 15 }, children: [!hideHeaders && _jsx(Typography, { style: { fontWeight: 'bold', marginBottom: 5 }, children: "Observations" }), observations.length === 0 ? (_jsx(Typography, { style: { fontStyle: 'italic', color: '#888' }, children: "No observations found" })) : (_jsxs("table", { style: { width: '100%', borderCollapse: 'collapse', fontSize: 14 }, children: [_jsx("thead", { children: _jsxs("tr", { style: { borderBottom: '2px solid #ccc', textAlign: 'left' }, children: [_jsx("th", { style: { padding: '6px 8px' }, children: "Date" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Type" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Value" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Category" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Status" })] }) }), _jsx("tbody", { children: observations.map((obs) => (_jsxs("tr", { style: { borderBottom: '1px solid #eee' }, children: [_jsx("td", { style: { padding: '6px 8px' }, children: obs.timestamp ? formatted_date(new Date(obs.timestamp)) : '-' }), _jsx("td", { style: { padding: '6px 8px' }, children: obs.type || obs.code || '-' }), _jsx("td", { style: { padding: '6px 8px' }, children: obs.measurement ? `${obs.measurement.value} ${obs.measurement.unit}` : obs.qualitativeResult || '-' }), _jsx("td", { style: { padding: '6px 8px' }, children: obs.category || '-' }), _jsx("td", { style: { padding: '6px 8px' }, children: obs.status || '-' })] }, obs.id))) })] }))] })), hasMedications && (_jsxs("div", { style: { marginBottom: 15 }, children: [!hideHeaders && _jsx(Typography, { style: { fontWeight: 'bold', marginBottom: 5 }, children: "Medications" }), medications.length === 0 ? (_jsx(Typography, { style: { fontStyle: 'italic', color: '#888' }, children: "No medications found" })) : (_jsxs("table", { style: { width: '100%', borderCollapse: 'collapse', fontSize: 14 }, children: [_jsx("thead", { children: _jsxs("tr", { style: { borderBottom: '2px solid #ccc', textAlign: 'left' }, children: [_jsx("th", { style: { padding: '6px 8px' }, children: "Medication" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Dosage" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Dispensing" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Pharmacy" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Prescriber" }), _jsx("th", { style: { padding: '6px 8px' }, children: "Date" })] }) }), _jsx("tbody", { children: medications.map((med) => {
                                    var _a;
                                    return (_jsxs("tr", { style: { borderBottom: '1px solid #eee' }, children: [_jsxs("td", { style: { padding: '6px 8px' }, children: [med.title || '-', med.allergyNote ? _jsxs("div", { style: { color: 'red', fontSize: 12 }, children: ["Allergies: ", med.allergyNote] }) : null, med.directions ? _jsxs("div", { style: { color: '#888', fontSize: 12 }, children: ["Directions: ", med.directions] }) : null] }), _jsx("td", { style: { padding: '6px 8px' }, children: med.dosage
                                                    ? med.dosage.description
                                                        ? med.dosage.description
                                                        : `${med.dosage.value || ''}${med.dosage.unit ? ` ${med.dosage.unit}` : ''}${med.dosage.quantity ? ` ${med.dosage.quantity} units` : ''}${med.dosage.frequency ? ` ${!isNaN(parseInt(med.dosage.frequency)) ? `${med.dosage.frequency}x ${((_a = med.dosage) === null || _a === void 0 ? void 0 : _a.frequencyDescriptor) ? `Per ${med.dosage.frequencyDescriptor}` : 'daily'}` : med.dosage.frequency}` : ''}`
                                                    : '-' }), _jsx("td", { style: { padding: '6px 8px' }, children: med.dispensing ? `${med.dispensing.quantity || ''} ${med.dispensing.unit || ''}`.trim() || '-' : '-' }), _jsx("td", { style: { padding: '6px 8px' }, children: med.pharmacyName || med.pharmacyId || '-' }), _jsxs("td", { style: { padding: '6px 8px' }, children: [med.prescriberName || '-', med.source ? _jsx("div", { style: { fontStyle: 'italic', fontSize: 12 }, children: med.source }) : null, med.notes ? _jsx("div", { style: { fontSize: 12 }, children: med.notes }) : null] }), _jsx("td", { style: { padding: '6px 8px' }, children: formatted_date(new Date(med.startedTakingAt || med.prescribedAt || med.createdAt)) })] }, med.id));
                                }) })] }))] }))] }));
};
export const Description = ({ field, color = "primary", style, enduserId, onFieldChange }) => {
    var _a, _b;
    const existingContent = (!field.htmlDescription && field.description ? (_jsx(Typography, { color: color, style: style, children: field.description })) : field.htmlDescription ? (_jsx("span", { dangerouslySetInnerHTML: {
            // _with_iframes so admins can embed video/scheduling widgets in a question's description.
            // Safe here because the description is admin-authored: any {{enduser.*}} value templated
            // into it is entity-escaped first (escapeHTMLValues in Forms/hooks.tsx).
            __html: sanitize_user_html_with_iframes(field.htmlDescription)
        } })) : null);
    return (_jsxs(_Fragment, { children: [existingContent, field.type === 'description' && ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.historicalDataSources) === null || _b === void 0 ? void 0 : _b.length) && enduserId ? (_jsx(HistoricalDataSection, { sources: field.options.historicalDataSources, enduserId: enduserId, onDataLoaded: onFieldChange ? (jsonString) => onFieldChange(jsonString, field.id) : undefined })) : null] }));
};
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
export const TellescopeSinglePageForm = ({ customInputs, submitErrorMessage, onAddFile, onFieldChange, goToNextField, goToPreviousField, isNextDisabled, isPreviousDisabled, submit, showSubmit, showSaveDraft, submittingStatus, updating, validateField, validateResponsesForFields, formTitle, thanksMessage = DEFAULT_THANKS_MESSAGE, htmlThanksMessage, submitted, style, onSuccess, isPreview, fields, selectedFiles, responses, isInternalNote, existingResponses, repeats, setRepeats, setCustomerId, rootResponseId, parentResponseId, handleDatabaseSelect, submittedAt, updatedAt, otherEnduserIds, onBulkErrors, enduser, groupId, groupInstance, uploadingFiles, setUploadingFiles, handleFileUpload, AddToDatabase, lastNavigationDirectionRef, setBookedAppointmentJoinLink, ...props }) => {
    var _a, _b, _c;
    const list = useListForFormFields(fields, responses, { form: props.form, gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender });
    // Conditional logic recomputes the rendered field list as answers change, so fields mount and unmount
    // below (and above) the caret while the user is still typing - which moves the content under the
    // viewport and scrolls the note on its own. Hold the scroll container still across those list changes.
    const fieldListRef = useRef(null);
    const scrollParentRef = useRef(null);
    const scrollTopRef = useRef(0);
    const fieldIdsKey = list.map(f => f.id).join('|');
    const previousFieldIdsKeyRef = useRef(null);
    // The position to restore has to be tracked as it changes: by the time the field list has changed, the
    // DOM is already committed and the container's own scrollTop may no longer be where the user left it.
    const detachScrollTrackingRef = useRef(null);
    const trackScrollParent = useCallback(() => {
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
    useLayoutEffect(() => {
        trackScrollParent();
        return () => {
            var _a;
            (_a = detachScrollTrackingRef.current) === null || _a === void 0 ? void 0 : _a.call(detachScrollTrackingRef);
            detachScrollTrackingRef.current = null;
            scrollParentRef.current = null;
        };
    }, [trackScrollParent, submitted]);
    useLayoutEffect(() => {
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
    const handleSubmit = useCallback(async () => {
        if (isPreview) {
            return onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess({});
        }
        await submit({
            onSuccess,
            includedFieldIds, /* ensures all answers are included and in the correct order */
            otherEnduserIds, onBulkErrors,
        });
    }, [isPreview, onSuccess, submit, otherEnduserIds, onBulkErrors]);
    const errors = useMemo(() => {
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
        if (!objects_equivalent(r.answer, match.answer)) {
            updatesDisabled = false;
            break;
        }
    }
    // Calculate current score if real-time scoring is enabled
    const currentScores = useMemo(() => {
        var _a, _b;
        if (!((_a = props.form) === null || _a === void 0 ? void 0 : _a.realTimeScoring) || !((_b = props.form.scoring) === null || _b === void 0 ? void 0 : _b.length))
            return null;
        return calculate_form_scoring({
            response: { responses },
            form: { scoring: props.form.scoring }
        });
    }, [(_a = props.form) === null || _a === void 0 ? void 0 : _a.realTimeScoring, (_b = props.form) === null || _b === void 0 ? void 0 : _b.scoring, responses]);
    return (_jsx(Flex, { flex: 1, column: true, children: submitted
            ? _jsx(ThanksMessage, { htmlThanksMessage: htmlThanksMessage, thanksMessage: thanksMessage, showRestartAtEnd: (_c = props === null || props === void 0 ? void 0 : props.customization) === null || _c === void 0 ? void 0 : _c.showRestartAtEnd })
            : (_jsxs(_Fragment, { children: [currentScores && currentScores.length > 0 && (_jsx(Flex, { style: {
                            position: 'sticky',
                            top: 0,
                            zIndex: 1000,
                            backgroundColor: 'white',
                            borderBottom: '1px solid #e0e0e0',
                            padding: '12px 0',
                            marginBottom: '16px',
                            width: '100%',
                            justifyContent: 'center'
                        }, children: currentScores.map((score, index) => (_jsxs(Flex, { style: {
                                padding: '10px 14px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: 8,
                                border: `1px solid ${PRIMARY_HEX}20`,
                                marginRight: index < currentScores.length - 1 ? 12 : 0,
                                minWidth: 120,
                                flexDirection: 'column',
                                alignItems: 'center'
                            }, children: [_jsx(Typography, { style: {
                                        fontSize: 12,
                                        fontWeight: 'medium',
                                        textAlign: 'center',
                                        lineHeight: 1.2,
                                        marginBottom: 4
                                    }, children: score.title }), _jsx(Typography, { style: {
                                        fontWeight: 'bold',
                                        color: PRIMARY_HEX,
                                        fontSize: 18
                                    }, children: score.value })] }, index))) })), _jsx("div", { ref: fieldListRef, style: {
                            display: 'flex', flex: 1, flexDirection: 'column', flexWrap: 'wrap',
                            alignContent: 'stretch', justifyContent: 'center', flexShrink: 1, marginBottom: 15,
                        }, children: list.map((activeField) => {
                            const value = responses.find(r => r.fieldId === activeField.id);
                            const file = selectedFiles.find(r => r.fieldId === activeField.id);
                            return (_jsx(Flex, { style: { marginBottom: 5 }, children: _jsx(Flex, { column: true, flex: 1, children: _jsx(QuestionForField, { isSinglePage: true, fields: fields, field: activeField, handleDatabaseSelect: handleDatabaseSelect, enduserId: props.enduserId, formResponseId: props.formResponseId, rootResponseId: rootResponseId, submit: submit, enduser: enduser, goToPreviousField: goToPreviousField, isPreviousDisabled: isPreviousDisabled, goToNextField: goToNextField, repeats: repeats, onRepeatsChange: setRepeats, setCustomerId: setCustomerId, value: value, file: file, customInputs: customInputs, onAddFile: onAddFile, onFieldChange: onFieldChange, responses: responses, selectedFiles: selectedFiles, validateField: validateField, groupId: groupId, groupInstance: groupInstance, uploadingFiles: uploadingFiles, setUploadingFiles: setUploadingFiles, handleFileUpload: handleFileUpload, AddToDatabase: AddToDatabase, lastNavigationDirectionRef: lastNavigationDirectionRef, setBookedAppointmentJoinLink: setBookedAppointmentJoinLink }) }) }, activeField.id));
                        }) }), _jsx(Flex, { flex: 1, wrap: "nowrap", children: updating
                            ? (_jsxs(Flex, { flex: 1, column: true, children: [_jsx(UpdateResponse, { ...props, fields: fields, existingResponses: existingResponses, includedFieldIds: includedFieldIds, 
                                        // style={{ width: 200, marginRight: 5, height: 42 }}
                                        formId: fields[0].formId, responses: responses, selectedFiles: selectedFiles, onSuccess: onSuccess, disabled: updatesDisabled }), submittedAt &&
                                        _jsxs(Typography, { style: { marginTop: 5 }, children: ["Originally Submitted: ", formatted_date(new Date(submittedAt))] }), updatedAt &&
                                        _jsxs(Typography, { children: ["Last Updated: ", formatted_date(new Date(updatedAt))] })] })) : (_jsxs(_Fragment, { children: [showSaveDraft &&
                                    _jsx(SaveDraft, { existingResponses: existingResponses, fields: fields, ...props, formTitle: formTitle, isInternalNote: isInternalNote, includedFieldIds: includedFieldIds, style: { width: 200, marginRight: 5, height: 42 }, formId: fields[0].formId, responses: responses, selectedFiles: selectedFiles, onSuccess: onSuccess, rootResponseId: rootResponseId, parentResponseId: parentResponseId }), _jsx(LoadingButton, { onClick: handleSubmit, disabled: !!validateResponsesForFields(list), style: { height: 42, width: '100%' }, submitText: "Submit Response", submittingText: submittingStatus === 'uploading-files'
                                        ? 'Uploading files...'
                                        : "Submitting..." })] })) }), _jsx(Typography, { color: "error", style: { alignText: 'center', marginTop: 3 }, children: submitErrorMessage }), errors.length > 0 &&
                        _jsxs(_Fragment, { children: [_jsx(Divider, { flexItem: true, sx: { my: 1 } }), _jsxs(Flex, { alignItems: "center", wrap: "nowrap", children: [_jsx(Typography, { noWrap: true, style: { width: 200 }, children: "Question" }), _jsx(Typography, { noWrap: true, style: {}, children: "Error" })] })] }), errors.map(e => (_jsxs(Flex, { alignItems: "center", wrap: "nowrap", children: [_jsx(Typography, { noWrap: true, style: { width: 200, textDecoration: 'underline', cursor: 'pointer' }, onClick: () => {
                                    var _a;
                                    try {
                                        (_a = document.getElementById(e.id)) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ behavior: 'smooth' });
                                    }
                                    catch (err) {
                                        console.error(err);
                                    }
                                }, children: truncate_string(e.title, { length: 50 }) }), _jsx(Typography, { color: "error", style: { width: 300 }, children: e.error })] }, e.id)))] })) }));
};
//# sourceMappingURL=forms.js.map