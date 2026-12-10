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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FormBuilder = exports.SubmitButton = exports.LoadingButton = exports.FormikSubmitButton = exports.passwordInput = exports.emailInput = exports.validators = exports.initial_values_for_formik = exports.initial_values_for_input_schema = exports.validation_for_input_schema = exports.create_input_schema = void 0;
const react_1 = require("react");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_2 = __importDefault(require("react"));
const formik_1 = require("formik");
const Yup = __importStar(require("yup"));
const mui_1 = require("./mui");
const layout_1 = require("./layout");
const errors_1 = require("./errors");
// for help with type inference, flexibility to add modifications later
const create_input_schema = (o) => o;
exports.create_input_schema = create_input_schema;
const validation_for_input_schema = (schema) => {
    const validationObject = {};
    for (const field in schema) {
        validationObject[field] = schema[field].validator;
    }
    return Yup.object(validationObject);
};
exports.validation_for_input_schema = validation_for_input_schema;
const initial_values_for_input_schema = (schema, dynamicallySet = {}) => {
    var _a;
    const initial_values = {};
    for (const field in schema) {
        initial_values[field] = (_a = dynamicallySet[field]) !== null && _a !== void 0 ? _a : schema[field].initialValue;
    }
    return initial_values;
};
exports.initial_values_for_input_schema = initial_values_for_input_schema;
// formik requires string signature but will cast numbers appropriately
const initial_values_for_formik = (schema, dynamicallySet = {}) => (0, exports.initial_values_for_input_schema)(schema, dynamicallySet);
exports.initial_values_for_formik = initial_values_for_formik;
const stringValidation = (o) => {
    var _a, _b, _c;
    return Yup.string()
        .max((_a = o === null || o === void 0 ? void 0 : o.max) !== null && _a !== void 0 ? _a : 1000)
        .min((_b = o === null || o === void 0 ? void 0 : o.min) !== null && _b !== void 0 ? _b : 0)
        .required((_c = o === null || o === void 0 ? void 0 : o.required) !== null && _c !== void 0 ? _c : "Required");
};
exports.validators = {
    firstName: stringValidation({ max: 25 }),
    lastName: stringValidation({ max: 40 }),
    email: stringValidation({ max: 1000 }).email("Invalid email address"),
    password: stringValidation({ min: 8, max: 100, })
        .matches(/[a-z]/, "Must contain a lowercase letter")
        .matches(/[A-Z]/, "Must contain an uppercase letter")
        .matches(/[0-9@#!$%^&*(){}[\];:\\|'",<.>/?]/, "Must contain a number or special character"),
};
const emailInput = ({ id, name = id, label = id, initialValue = '', required = true, autoComplete = "username", ...props }) => ({
    id, name, label, initialValue,
    validation: exports.validators.email,
    Component: mui_1.TextField,
    componentProps: {
        autoComplete,
        type: 'email',
        required,
        ...props,
    }
});
exports.emailInput = emailInput;
const passwordInput = ({ id, name = id, label = id, initialValue = '', required = true, autoComplete = "current-password", ...props }) => ({
    id, name, label, initialValue,
    validation: exports.validators.password,
    Component: mui_1.TextField,
    componentProps: {
        autoComplete,
        type: 'password',
        required,
        ...props,
    }
});
exports.passwordInput = passwordInput;
const FormikSubmitButton = ({ formik, enabled, disabledIfUnchanged = true, disabled, onClick, submitText, submittingText, style, muiColor, ...props }) => ((0, jsx_runtime_1.jsx)(exports.SubmitButton, { onClick: onClick, submitText: submitText, submittingText: submittingText, disabled: !enabled && (disabled || !formik.isValid || (disabledIfUnchanged && !formik.dirty)), style: style, submitting: formik.isSubmitting, muiColor: muiColor, ...props }));
exports.FormikSubmitButton = FormikSubmitButton;
const LoadingButton = ({ muiColor, disabled, uniquenessError, throwOnError, variant = "contained", onError, submitting, onClick, submitText = "Submit", submittingText = "Submitting", type, style = { marginTop: 5, width: '100%' } }) => {
    var _a;
    const { errorDisplay, handleAPIError, loading } = (0, errors_1.useHandleError)({ onError, uniquenessError });
    const formLoading = (_a = react_2.default.useContext(layout_1.WithHTMLFormContext)) === null || _a === void 0 ? void 0 : _a.loading;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)(mui_1.Button, { color: muiColor || "primary", variant: variant, type: type, onClick: () => handleAPIError(async () => {
                    if (!onClick)
                        return;
                    await onClick();
                }), style: style, disabled: loading || submitting || disabled || formLoading, children: [(0, jsx_runtime_1.jsx)(mui_1.Typography, { component: "span", children: submitting ? submittingText : submitText }), (submitting || loading) && (0, jsx_runtime_1.jsx)(mui_1.CircularProgress, { size: 11, style: { marginLeft: 5, marginBottom: 1 } })] }), !(onError || throwOnError) && errorDisplay] }));
};
exports.LoadingButton = LoadingButton;
// onClick conditionally disabled, should be child of Form in browser to ensure handleSubmit is used correctly
const SubmitButton = ({ onClick, ...props }) => ((0, jsx_runtime_1.jsx)(exports.LoadingButton, { throwOnError: true, ...props, type: "submit", onClick: layout_1.SUPPORTS_FORMS ? undefined : onClick }));
exports.SubmitButton = SubmitButton;
const FormBuilder = ({ fields, onSubmit, onSuccess, onError, style, disabledIfUnchanged, ...options }) => {
    const [error, setError] = react_2.default.useState('');
    const validationSchema = {};
    const initialValues = {}; // todo, stricter typing 
    for (const id in fields) {
        validationSchema[id] = fields[id].validation;
        initialValues[id] = fields[id].initialValue;
    }
    return ((0, jsx_runtime_1.jsx)(formik_1.Formik, { initialValues: initialValues, validationSchema: Yup.object(validationSchema), onSubmit: async (v, o) => {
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
        }, children: formik => ((0, jsx_runtime_1.jsx)(layout_1.Flex, { column: true, flex: 1, style: style, children: (0, jsx_runtime_1.jsxs)(layout_1.Form, { onSubmit: formik.handleSubmit, children: [(0, jsx_runtime_1.jsx)(layout_1.Flex, { column: true, children: Object.keys(fields).map(fieldName => {
                            var _a;
                            const id = fieldName;
                            const { Component, label, name, componentProps = {}, } = fields[id];
                            componentProps.style = (_a = componentProps.style) !== null && _a !== void 0 ? _a : {
                                width: '100%',
                                marginTop: 5,
                                marginBottom: 5,
                            };
                            return ((0, react_1.createElement)(Component, { ...componentProps, id: id, key: id, name: name !== null && name !== void 0 ? name : id, label: label !== null && label !== void 0 ? label : id, required: !!(componentProps === null || componentProps === void 0 ? void 0 : componentProps.required), value: formik.values[id], onChange: formik.handleChange(id), onBlur: formik.handleBlur(id), error: formik.touched[id] && Boolean(formik.errors[id]), helperText: formik.touched[id] && formik.errors[id] }));
                        }) }), (0, jsx_runtime_1.jsxs)(layout_1.Flex, { column: true, children: [(0, jsx_runtime_1.jsx)(layout_1.Flex, { children: (0, jsx_runtime_1.jsx)(exports.FormikSubmitButton, { formik: formik, disabledIfUnchanged: disabledIfUnchanged, onClick: formik.handleSubmit, ...options }) }), (0, jsx_runtime_1.jsx)(layout_1.Flex, { children: error ? (0, jsx_runtime_1.jsx)(mui_1.Typography, { color: "error", children: error === null || error === void 0 ? void 0 : error.toString() }) : null })] })] }) })) }));
};
exports.FormBuilder = FormBuilder;
//# sourceMappingURL=forms.js.map