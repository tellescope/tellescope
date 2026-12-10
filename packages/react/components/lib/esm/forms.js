import { createElement as _createElement } from "react";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { Formik } from 'formik';
import * as Yup from 'yup';
import { Button, CircularProgress, TextField, Typography, } from "./mui";
import { Flex, Form, SUPPORTS_FORMS, WithHTMLFormContext, } from "./layout";
import { useHandleError } from "./errors";
// for help with type inference, flexibility to add modifications later
export const create_input_schema = (o) => o;
export const validation_for_input_schema = (schema) => {
    const validationObject = {};
    for (const field in schema) {
        validationObject[field] = schema[field].validator;
    }
    return Yup.object(validationObject);
};
export const initial_values_for_input_schema = (schema, dynamicallySet = {}) => {
    var _a;
    const initial_values = {};
    for (const field in schema) {
        initial_values[field] = (_a = dynamicallySet[field]) !== null && _a !== void 0 ? _a : schema[field].initialValue;
    }
    return initial_values;
};
// formik requires string signature but will cast numbers appropriately
export const initial_values_for_formik = (schema, dynamicallySet = {}) => initial_values_for_input_schema(schema, dynamicallySet);
const stringValidation = (o) => {
    var _a, _b, _c;
    return Yup.string()
        .max((_a = o === null || o === void 0 ? void 0 : o.max) !== null && _a !== void 0 ? _a : 1000)
        .min((_b = o === null || o === void 0 ? void 0 : o.min) !== null && _b !== void 0 ? _b : 0)
        .required((_c = o === null || o === void 0 ? void 0 : o.required) !== null && _c !== void 0 ? _c : "Required");
};
export const validators = {
    firstName: stringValidation({ max: 25 }),
    lastName: stringValidation({ max: 40 }),
    email: stringValidation({ max: 1000 }).email("Invalid email address"),
    password: stringValidation({ min: 8, max: 100, })
        .matches(/[a-z]/, "Must contain a lowercase letter")
        .matches(/[A-Z]/, "Must contain an uppercase letter")
        .matches(/[0-9@#!$%^&*(){}[\];:\\|'",<.>/?]/, "Must contain a number or special character"),
};
export const emailInput = ({ id, name = id, label = id, initialValue = '', required = true, autoComplete = "username", ...props }) => ({
    id, name, label, initialValue,
    validation: validators.email,
    Component: TextField,
    componentProps: {
        autoComplete,
        type: 'email',
        required,
        ...props,
    }
});
export const passwordInput = ({ id, name = id, label = id, initialValue = '', required = true, autoComplete = "current-password", ...props }) => ({
    id, name, label, initialValue,
    validation: validators.password,
    Component: TextField,
    componentProps: {
        autoComplete,
        type: 'password',
        required,
        ...props,
    }
});
export const FormikSubmitButton = ({ formik, enabled, disabledIfUnchanged = true, disabled, onClick, submitText, submittingText, style, muiColor, ...props }) => (_jsx(SubmitButton, { onClick: onClick, submitText: submitText, submittingText: submittingText, disabled: !enabled && (disabled || !formik.isValid || (disabledIfUnchanged && !formik.dirty)), style: style, submitting: formik.isSubmitting, muiColor: muiColor, ...props }));
export const LoadingButton = ({ muiColor, disabled, uniquenessError, throwOnError, variant = "contained", onError, submitting, onClick, submitText = "Submit", submittingText = "Submitting", type, style = { marginTop: 5, width: '100%' } }) => {
    var _a;
    const { errorDisplay, handleAPIError, loading } = useHandleError({ onError, uniquenessError });
    const formLoading = (_a = React.useContext(WithHTMLFormContext)) === null || _a === void 0 ? void 0 : _a.loading;
    return (_jsxs(_Fragment, { children: [_jsxs(Button, { color: muiColor || "primary", variant: variant, type: type, onClick: () => handleAPIError(async () => {
                    if (!onClick)
                        return;
                    await onClick();
                }), style: style, disabled: loading || submitting || disabled || formLoading, children: [_jsx(Typography, { component: "span", children: submitting ? submittingText : submitText }), (submitting || loading) && _jsx(CircularProgress, { size: 11, style: { marginLeft: 5, marginBottom: 1 } })] }), !(onError || throwOnError) && errorDisplay] }));
};
// onClick conditionally disabled, should be child of Form in browser to ensure handleSubmit is used correctly
export const SubmitButton = ({ onClick, ...props }) => (_jsx(LoadingButton, { throwOnError: true, ...props, type: "submit", onClick: SUPPORTS_FORMS ? undefined : onClick }));
export const FormBuilder = ({ fields, onSubmit, onSuccess, onError, style, disabledIfUnchanged, ...options }) => {
    const [error, setError] = React.useState('');
    const validationSchema = {};
    const initialValues = {}; // todo, stricter typing 
    for (const id in fields) {
        validationSchema[id] = fields[id].validation;
        initialValues[id] = fields[id].initialValue;
    }
    return (_jsx(Formik, { initialValues: initialValues, validationSchema: Yup.object(validationSchema), onSubmit: async (v, o) => {
            setError('');
            o.setSubmitting(true);
            try {
                await onSubmit(v);
            }
            catch (e) {
                if (typeof e === 'string')
                    setError(e);
                else if (typeof (e === null || e === void 0 ? void 0 : e.message) === 'string')
                    setError(e.message);
                else
                    setError("An error occurred");
                onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess();
                onError === null || onError === void 0 ? void 0 : onError(e);
            }
        }, children: formik => (_jsx(Flex, { column: true, flex: 1, style: style, children: _jsxs(Form, { onSubmit: formik.handleSubmit, children: [_jsx(Flex, { column: true, children: Object.keys(fields).map(fieldName => {
                            var _a;
                            const id = fieldName;
                            const { Component, label, name, componentProps = {}, } = fields[id];
                            componentProps.style = (_a = componentProps.style) !== null && _a !== void 0 ? _a : {
                                width: '100%',
                                marginTop: 5,
                                marginBottom: 5,
                            };
                            return (_createElement(Component, { ...componentProps, id: id, key: id, name: name !== null && name !== void 0 ? name : id, label: label !== null && label !== void 0 ? label : id, required: !!(componentProps === null || componentProps === void 0 ? void 0 : componentProps.required), value: formik.values[id], onChange: formik.handleChange(id), onBlur: formik.handleBlur(id), error: formik.touched[id] && Boolean(formik.errors[id]), helperText: formik.touched[id] && formik.errors[id] }));
                        }) }), _jsxs(Flex, { column: true, children: [_jsx(Flex, { children: _jsx(FormikSubmitButton, { formik: formik, disabledIfUnchanged: disabledIfUnchanged, onClick: formik.handleSubmit, ...options }) }), _jsx(Flex, { children: error ? _jsx(Typography, { color: "error", children: error === null || error === void 0 ? void 0 : error.toString() }) : null })] })] }) })) }));
};
//# sourceMappingURL=forms.js.map