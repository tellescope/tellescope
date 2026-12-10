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
exports.ConditionsInput = exports.AllergiesInput = exports.EmotiiInput = exports.HiddenValueInput = exports.RedirectInput = exports.include_current_url_parameters_if_templated = exports.HeightInput = exports.AppointmentBookingInput = exports.RelatedContactsInput = exports.contact_is_valid = exports.BelugaPatientPreferenceInput = exports.MedicationsInput = exports.CanvasMedicationsInput = exports.DatabaseSelectInput = exports.DropdownInput = exports.Progress = exports.StripeInput = exports.fill_stripe_custom_price_message = exports.MultipleChoiceInput = exports.FilesInput = exports.safe_create_url = exports.FileInput = exports.ExistingFilePicker = exports.SignatureInput = exports.ESignatureTerms = exports.AddressInput = exports.TimezoneInput = exports.TimeInput = exports.PharmacySearchInput = exports.StediEligibilityInput = exports.CandidEligibilityInput = exports.BridgeEligibilityInput = exports.InsuranceInput = exports.NumberInput = exports.EmailInput = exports.PhoneInput = exports.StringLongInput = exports.StringInput = exports.DateStringInput = exports.AutoFocusTextField = exports.TableInput = exports.DateInput = exports.RankingInput = exports.RatingInput = exports.PdfViewer = exports.defaultButtonStyles = exports.defaultInputProps = exports.LanguageSelect = exports.setBridgeEligibilityUserIds = exports.getBridgeEligibilityUserIds = void 0;
exports.ChargeebeeInput = exports.RichTextInput = void 0;
exports.convertHEIC = convertHEIC;
const react_1 = require("react");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_2 = __importStar(require("react"));
const axios_1 = __importDefault(require("axios"));
const material_1 = require("@mui/material");
const react_dropzone_1 = require("react-dropzone");
const constants_1 = require("@tellescope/constants");
const utilities_1 = require("@tellescope/utilities");
const types_models_1 = require("@tellescope/types-models");
const validation_1 = require("@tellescope/validation");
const Slider_1 = __importDefault(require("@mui/material/Slider"));
const LinearProgress_1 = __importDefault(require("@mui/material/LinearProgress"));
const react_datepicker_1 = __importDefault(require("react-datepicker"));
const react_datepicker_2 = require("./css/react-datepicker"); // avoids build issue with RN
const __1 = require("..");
const css_1 = require("@emotion/css");
const react_beautiful_dnd_1 = require("react-beautiful-dnd");
const DragIndicator_1 = __importDefault(require("@mui/icons-material/DragIndicator"));
const heic2any_1 = __importDefault(require("heic2any"));
const AddPhotoAlternate_1 = __importDefault(require("@mui/icons-material/AddPhotoAlternate"));
const Language_1 = __importDefault(require("@mui/icons-material/Language"));
const react_stripe_js_1 = require("@stripe/react-stripe-js");
const stripe_js_1 = require("@stripe/stripe-js");
const icons_material_1 = require("@mui/icons-material");
const wysiwyg_1 = require("./wysiwyg");
const hooks_1 = require("./hooks");
// Bridge Eligibility - shared variable for storing most recent eligibility userIds
const bridgeEligibilityResult = {
    userIds: [],
};
const getBridgeEligibilityUserIds = () => bridgeEligibilityResult.userIds;
exports.getBridgeEligibilityUserIds = getBridgeEligibilityUserIds;
const setBridgeEligibilityUserIds = (userIds) => {
    bridgeEligibilityResult.userIds = userIds;
};
exports.setBridgeEligibilityUserIds = setBridgeEligibilityUserIds;
// Debounce hook for search functionality
const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = (0, react_2.useState)(value);
    (0, react_2.useEffect)(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
};
const LanguageSelect = ({ value, ...props }) => ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "center", wrap: "nowrap", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(Language_1.default, { color: "primary" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, style: { width: 150 }, children: (0, jsx_runtime_1.jsx)(StringSelector, { ...props, options: ["English", "Español"], size: "small", value: value === 'Spanish' ? 'Español' : value, label: (value === 'Español' || value === 'Spanish') ? 'Idioma'
                    : "Language" }) })] }));
exports.LanguageSelect = LanguageSelect;
exports.defaultInputProps = { sx: {
        borderRadius: 4,
        // boxShadow: '2px 2px 2px #00000033',
    } };
exports.defaultButtonStyles = {
    borderRadius: '10px',
};
const PdfViewer = ({ url, height = 420 }) => {
    // const [numPages, setNumPages] = useState<number>();
    // const [page, setPage] = useState(1);
    // const parentRef = useRef<HTMLDivElement | null>(null);
    // const canvasRef = useRef<HTMLCanvasElement | null>(null);
    // function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    //   setNumPages(numPages);
    // }
    // const pdfHeight: number | undefined = pdfPage?._pageInfo?.view?.[3]
    // const pdfWidth: number | undefined = pdfPage?._pageInfo?.view?.[2]
    // const parentWidth = parentRef.current?.clientWidth
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", children: [(0, jsx_runtime_1.jsx)("iframe", { src: 
                // url
                // encodeURI(`http://localhost:5173?url=${url}`)
                // encodeURI(`http://tellescope-pdf-renderer.s3-website.us-east-2.amazonaws.com?url=${url}`)
                encodeURI(`https://pdf.tellescope.com?url=${url}`), title: "PDF Viewer", style: {
                    border: 'none',
                    height,
                    width: '100%',
                    marginBottom: '5px'
                } }), (0, jsx_runtime_1.jsx)("a", { href: url, target: "__blank", rel: "noopener noreferrer", style: { marginTop: 5 }, children: "View in new tab or download here" })] }));
};
exports.PdfViewer = PdfViewer;
const RatingInput = ({ field, value, onChange }) => {
    var _a, _b, _d;
    var _e, _f;
    const from = (_e = (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.from) !== null && _e !== void 0 ? _e : 1; // allow 0
    const to = (_f = (_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.to) !== null && _f !== void 0 ? _f : 10; // allow 0
    const step = ((_d = field.options) === null || _d === void 0 ? void 0 : _d.rangeStepSize) || 1;
    const allMarks = [];
    for (let i = from; i <= to; i += (step)) {
        allMarks.push({ value: i, label: i });
    }
    let marks = [...allMarks];
    while (marks.length > 25) {
        marks = marks.filter((_, i) => i % 2 === 0);
    }
    return ((0, jsx_runtime_1.jsx)(Slider_1.default, { min: from, max: to, step: step, marks: marks, valueLabelDisplay: marks.length < allMarks.length ? 'auto' : "off", value: value, onChange: (e, v) => onChange(v, field.id), sx: {
            '& .MuiSlider-thumb': value === undefined ? { display: 'none' } : {}, // Hide thumb until value is set
        } }, field.id));
};
exports.RatingInput = RatingInput;
// a little function to help us with reordering the result
const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
};
const grid = 8;
const getItemStyle = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: "none",
    padding: `${grid * 2}px`,
    margin: `0 0 ${grid}px 0`,
    // change background colour if dragging
    backgroundColor: isDragging ? "#ffffff88" : undefined,
    border: '1px solid',
    borderColor: "primary.main",
    borderRadius: 5,
    // styles we need to apply on draggables
    ...draggableStyle
});
const getListStyle = (isDraggingOver) => ({
// background: isDraggingOver ? "#ffffff44" : undefined,
// padding: `${grid}px`,
// width: '250px'
});
const RankingInput = ({ field, value, onChange, form }) => {
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: 'column', children: [(0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.DragDropContext, { onDragEnd: result => {
                    if (!value)
                        return;
                    if (!result.destination) {
                        return;
                    }
                    onChange(reorder(value, result.source.index, result.destination.index), field.id);
                }, children: (0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.Droppable, { droppableId: "droppable", children: (provided, snapshot) => ((0, jsx_runtime_1.jsxs)(material_1.Box, { ...provided.droppableProps, ref: provided.innerRef, sx: getListStyle(snapshot.isDraggingOver), children: [(value !== null && value !== void 0 ? value : []).map((item, index) => ((0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.Draggable, { draggableId: item, index: index, children: (provided, snapshot) => ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", ref: provided.innerRef, ...provided.draggableProps, ...provided.dragHandleProps, sx: getItemStyle(snapshot.isDragging, provided.draggableProps.style), children: [item, (0, jsx_runtime_1.jsx)(DragIndicator_1.default, { color: "primary" })] })) }, item))), provided.placeholder] })) }) }), (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "primary", style: { marginTop: 3 }, children: (0, __1.form_display_text_for_language)(form, "Drag and drop to re-order the above options") })] }));
};
exports.RankingInput = RankingInput;
const CustomDateInput = (0, react_2.forwardRef)((props, ref) => ((0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: exports.defaultInputProps, fullWidth: true, inputRef: ref, ...props })));
const DateInput = ({ field, value, onChange, placement = 'top', ...props }) => {
    var _a, _b;
    const inputRef = (0, react_2.useRef)(null);
    const minDate = ((_a = field.options) === null || _a === void 0 ? void 0 : _a.minDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.minDateOffsetMs) : undefined;
    const maxDate = ((_b = field.options) === null || _b === void 0 ? void 0 : _b.maxDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.maxDateOffsetMs) : undefined;
    return ((0, jsx_runtime_1.jsx)(react_datepicker_1.default // wrap in item to prevent movement on focused
    , { selected: value, onChange: (d) => onChange === null || onChange === void 0 ? void 0 : onChange(d, field.id), showTimeSelect: true, required: !field.isOptional, dateFormat: "Pp", autoComplete: "off", timeIntervals: 15, popperPlacement: placement, customInput: (0, jsx_runtime_1.jsx)(CustomDateInput, { inputRef: inputRef, ...props }), 
        // className={css`width: 100%;`}
        className: (0, css_1.css) `${react_datepicker_2.datepickerCSS}`, minDate: minDate, maxDate: maxDate }));
};
exports.DateInput = DateInput;
const TableInput = ({ field, value = [], onChange, form, ...props }) => {
    var _a;
    const choices = (_a = field.options) === null || _a === void 0 ? void 0 : _a.tableChoices;
    const handleNewRow = (0, react_2.useCallback)(() => {
        if (!(choices === null || choices === void 0 ? void 0 : choices.length))
            return;
        onChange([...value, choices.map(c => ({
                label: c.label,
                entry: '',
            }))], field.id, true);
    }, [value, field.id]);
    const handleChange = (0, react_2.useCallback)((r, c, u) => {
        onChange(value.map((v, _i) => _i !== r
            ? v
            : v.map((e, _c) => _c === c ? u : e)), field.id, true);
    }, [value, onChange, field.id]);
    const handleRemove = (0, react_2.useCallback)((i) => {
        onChange(value.filter((_, _i) => i !== _i), field.id, true);
    }, [value, onChange, field.id]);
    (0, react_2.useEffect)(() => {
        if (field.isOptional)
            return;
        if (value.length)
            return;
        handleNewRow();
    }, [field.isOptional, value, handleNewRow]);
    if (!(choices === null || choices === void 0 ? void 0 : choices.length)) {
        return (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: (0, __1.form_display_text_for_language)(form, "No input choices available") });
    }
    const length = choices.length || 1;
    const iconWidth = '35px';
    const width = `calc(${(100 / length).toFixed(2)}% - calc(${iconWidth} / ${length}))`;
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", children: [value.map((row, i) => ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", spacing: 1, children: [choices.map((v, columnIndex) => {
                                var _a, _b, _d, _e, _f, _g, _h;
                                return ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width }, children: v.type === 'Text'
                                        ? ((0, jsx_runtime_1.jsx)(material_1.TextField, { label: v.label, size: "small", fullWidth: true, title: v.label, InputProps: exports.defaultInputProps, value: (_a = row.find((c, _i) => columnIndex === _i)) === null || _a === void 0 ? void 0 : _a.entry, onChange: e => handleChange(i, columnIndex, { label: v.label, entry: e.target.value }) }))
                                        : v.type === 'Date' ? ((0, jsx_runtime_1.jsx)(exports.DateStringInput, { label: v.label, size: "small", fullWidth: true, title: v.label, field: field, value: (_b = row.find((c, _i) => columnIndex === _i)) === null || _b === void 0 ? void 0 : _b.entry, onChange: (entry = '') => handleChange(i, columnIndex, { label: v.label, entry }) }))
                                            : v.type === 'Select' ? ((0, jsx_runtime_1.jsxs)(material_1.FormControl, { size: "small", fullWidth: true, children: [(0, jsx_runtime_1.jsx)(material_1.InputLabel, { id: "demo-select-small", children: v.label }), (0, jsx_runtime_1.jsxs)(material_1.Select, { label: v.label, size: "small", title: v.label, sx: exports.defaultInputProps.sx, value: (_d = row.find((c, _i) => columnIndex === _i)) === null || _d === void 0 ? void 0 : _d.entry, onChange: e => handleChange(i, columnIndex, { label: v.label, entry: e.target.value }), children: [(0, jsx_runtime_1.jsx)(material_1.MenuItem, { value: "", children: (0, jsx_runtime_1.jsx)("em", { children: "None" }) }), v.info.choices.map(c => ((0, jsx_runtime_1.jsx)(material_1.MenuItem, { value: c, children: c }, c)))] })] }))
                                                : (v.type === 'Database' && v.info.databaseId && v.info.databaseLabel) ? ((0, jsx_runtime_1.jsx)(exports.DatabaseSelectInput, { responses: [], size: "small", field: {
                                                        ...field,
                                                        options: { databaseId: v.info.databaseId, databaseLabel: v.info.databaseLabel },
                                                        title: v.label,
                                                    }, value: ((_e = row.find((_, _i) => columnIndex === _i)) === null || _e === void 0 ? void 0 : _e.entry) ? [{
                                                            text: JSON.parse(((_f = row.find((_, _i) => columnIndex === _i)) === null || _f === void 0 ? void 0 : _f.entry) || '{}').text || '',
                                                            databaseId: JSON.parse(((_g = row.find((_, _i) => columnIndex === _i)) === null || _g === void 0 ? void 0 : _g.entry) || '{}').databaseId || '',
                                                            recordId: JSON.parse(((_h = row.find((_, _i) => columnIndex === _i)) === null || _h === void 0 ? void 0 : _h.entry) || '{}').recordId || '',
                                                        }] : [], onChange: (records) => { var _a; return handleChange(i, columnIndex, { label: v.label, entry: JSON.stringify((_a = records === null || records === void 0 ? void 0 : records[0]) !== null && _a !== void 0 ? _a : '') }); } }))
                                                    : null }, v.label));
                            }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { ml: 'auto', width: iconWidth }, children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { Icon: __1.CancelIcon, label: (0, __1.form_display_text_for_language)(form, "Remove"), onClick: () => handleRemove(i), disabled: !field.isOptional && value.length === 1 }) })] }, i), (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } })] }))), (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "outlined", size: "small", onClick: handleNewRow, sx: { width: 200 }, children: (0, __1.form_display_text_for_language)(form, "Add new entry") })] }));
};
exports.TableInput = TableInput;
const AutoFocusTextField = (props) => {
    const { inputProps, ...textFieldProps } = props;
    return (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, ...textFieldProps });
};
exports.AutoFocusTextField = AutoFocusTextField;
const CustomDateStringInput = (0, react_2.forwardRef)((props, ref) => {
    const { inputProps, ...textFieldProps } = props;
    return ((0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, fullWidth: true, inputRef: ref, ...textFieldProps }));
});
const DateStringInput = ({ field, value, onChange, form, ...props }) => {
    var _a, _b, _d;
    const inputRef = (0, react_2.useRef)(null);
    const minDate = ((_a = field.options) === null || _a === void 0 ? void 0 : _a.minDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.minDateOffsetMs) : undefined;
    const maxDate = ((_b = field.options) === null || _b === void 0 ? void 0 : _b.maxDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.maxDateOffsetMs) : undefined;
    // if (value && isDateString(value)) {
    //   console.log(value, new Date(
    //     new Date(MM_DD_YYYY_to_YYYY_MM_DD(value)).getTime()
    //   + (new Date().getTimezoneOffset() * 60 * 1000)
    //   ))
    // }
    return (((_d = field.options) === null || _d === void 0 ? void 0 : _d.useDatePicker)
        ? ((0, jsx_runtime_1.jsx)(react_datepicker_1.default // wrap in item to prevent movement on focused
        , { selected: (value && (0, __1.isDateString)(value))
                ? new Date(new Date((0, utilities_1.MM_DD_YYYY_to_YYYY_MM_DD)(value)).getTime()
                    + ((new Date().getTimezoneOffset() + 60) * 60 * 1000) // additional hour (60 minutes) needs to be added for date to line up properly
                )
                : undefined, onChange: (d) => onChange === null || onChange === void 0 ? void 0 : onChange((0, utilities_1.mm_dd_yyyy)(d), field.id), showTimeSelect: false, required: !field.isOptional, autoComplete: "off", dateFormat: "MM-dd-yyyy", customInput: (0, jsx_runtime_1.jsx)(CustomDateStringInput, { inputRef: inputRef, ...props, label: (!field.title && field.placeholder) ? field.placeholder : props.label }), 
            // className={css`width: 100%;`}
            className: (0, css_1.css) `${react_datepicker_2.datepickerCSS}`, minDate: minDate, maxDate: maxDate }))
        : ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, placeholder: (0, __1.form_display_text_for_language)(form, "MM-DD-YYYY"), value: value, label: (!field.title && field.placeholder) ? field.placeholder : props.label, onChange: e => {
                const v = e.target.value || '';
                onChange((v.length === 2 && /\d{2}/.test(v) && (value === null || value === void 0 ? void 0 : value.length) !== 3 // allow deletion
                    ? v + '-'
                    : v.length === 5 && /\d{2}-\d{2}/.test(v) && (value === null || value === void 0 ? void 0 : value.length) !== 6 // allow deletion
                        ? v + '-'
                        : v)
                    .replaceAll('/', '-'), field.id);
            } })));
};
exports.DateStringInput = DateStringInput;
const StringInput = ({ field, value, form, onChange, ...props }) => ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, value: value, onChange: e => onChange(e.target.value, field.id), placeholder: (field.placeholder || (0, __1.form_display_text_for_language)(form, "Answer here...", '')), label: (!field.title && field.placeholder) ? field.placeholder : props.label }));
exports.StringInput = StringInput;
const StringLongInput = ({ field, value, onChange, form, ...props }) => ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, { ...props, multiline: true, minRows: 3, maxRows: 8, required: !field.isOptional, fullWidth: true, value: value, onChange: e => onChange(e.target.value, field.id), placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Answer here...", ''), label: (!field.title && field.placeholder) ? field.placeholder : props.label }));
exports.StringLongInput = StringLongInput;
const PhoneInput = ({ field, value, onChange, form, ...props }) => ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, value: value, onChange: e => onChange(e.target.value, field.id), placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Enter phone...", ''), label: (!field.title && field.placeholder) ? field.placeholder : props.label }));
exports.PhoneInput = PhoneInput;
const EmailInput = ({ field, value, onChange, form, ...props }) => ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, type: "email", value: value, onChange: e => onChange(e.target.value, field.id), placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Enter email...", ''), label: (!field.title && field.placeholder) ? field.placeholder : props.label }));
exports.EmailInput = EmailInput;
const NumberInput = ({ field, value, onChange, form, isSinglePage, autoFocus, ...props }) => {
    // Prevent the default scroll behavior when focused on this input
    const inputRef = (0, react_2.useRef)(null);
    (0, react_2.useEffect)(() => {
        var _a;
        const handleWheel = (e) => {
            var _a;
            (_a = e === null || e === void 0 ? void 0 : e.preventDefault) === null || _a === void 0 ? void 0 : _a.call(e);
        };
        // Get the actual input element inside the TextField
        const inputElement = (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.querySelector('input');
        if (inputElement) {
            inputElement.addEventListener('wheel', handleWheel, { passive: false });
            // Clean up event listener when component unmounts
            return () => {
                inputElement.removeEventListener('wheel', handleWheel);
            };
        }
    }, []);
    return ((0, jsx_runtime_1.jsx)(material_1.TextField, { ref: inputRef, autoFocus: autoFocus !== null && autoFocus !== void 0 ? autoFocus : !isSinglePage, InputProps: exports.defaultInputProps, ...props, required: !field.isOptional, fullWidth: true, type: "number", 
        // fully controlled: React only writes a number input's DOM value when it differs numerically (a loose
        // `node.value != value`), so an in-progress "12." or "12.50" is never overwritten by the parsed answer.
        // Pass the answer through as a number -- stringifying it ("12.5") would make that a strict string compare.
        value: value !== null && value !== void 0 ? value : '', inputProps: { ...props.inputProps, step: 'any' }, onChange: e => {
            const parsed = parseFloat(e.target.value);
            // never emit NaN: it survives the `typeof value === 'number'` answer check and serializes to null
            onChange((isNaN(parsed) ? undefined : parsed), field.id);
        }, label: (!field.title && field.placeholder) ? field.placeholder : props.label, placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Enter a number...", ''), onScroll: e => e.preventDefault(), sx: {
            '& input[type=number]': {
                '-moz-appearance': 'textfield'
            },
            '& input[type=number]::-webkit-outer-spin-button': {
                '-webkit-appearance': 'none',
                margin: 0
            },
            '& input[type=number]::-webkit-inner-spin-button': {
                '-webkit-appearance': 'none',
                margin: 0
            }
        } }));
};
exports.NumberInput = NumberInput;
const insurance_record_column = (record, label) => {
    var _a, _b;
    return (((_b = (_a = record.values.find(v => { var _a, _b; return ((_b = (_a = v.label) === null || _a === void 0 ? void 0 : _a.trim()) === null || _b === void 0 ? void 0 : _b.toLowerCase()) === label; })) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString()) || '');
};
const payer_for_insurance_record = (record) => ({
    id: insurance_record_column(record, 'id'),
    name: insurance_record_column(record, 'name'),
    state: insurance_record_column(record, 'state'),
    type: insurance_record_column(record, 'type'),
    databaseRecord: record,
});
// a payer is offered when its record has no state, when the patient has no state, or when they match
const payer_matches_state = (payer, state) => (!payer.state || !state || payer.state === state);
const insurance_uses_proxy_lookup = (field) => {
    var _a, _b, _d;
    return (((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE
        || ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.BRIDGE_TITLE
        || ((_d = field === null || field === void 0 ? void 0 : field.options) === null || _d === void 0 ? void 0 : _d.dataSource) === constants_1.STEDI_TITLE);
};
// The Insurer field itself. The list of payers and how it is searched differ by data source, so the
// two sources mount as separate children (below) and share this presentation.
const InsurancePayerAutocomplete = ({ field, form, value, onChange, onDatabaseSelect, inputProps, payers, onQueryChange, isSearching, helperText }) => {
    var _a, _b;
    return ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, { freeSolo: !((_a = field.options) === null || _a === void 0 ? void 0 : _a.requirePredefinedInsurer), options: payers.map(p => p.name), value: (value === null || value === void 0 ? void 0 : value.payerName) || '', loading: isSearching, onChange: (e, v) => {
            const matched = payers.find(p => p.name === v);
            if (matched === null || matched === void 0 ? void 0 : matched.databaseRecord) {
                onDatabaseSelect === null || onDatabaseSelect === void 0 ? void 0 : onDatabaseSelect([matched.databaseRecord]);
            }
            onChange({
                ...value,
                payerName: v || '',
                payerId: (matched === null || matched === void 0 ? void 0 : matched.id) || '',
                payerType: (matched === null || matched === void 0 ? void 0 : matched.type) || '',
            }, field.id);
        }, onInputChange: ((_b = field.options) === null || _b === void 0 ? void 0 : _b.requirePredefinedInsurer)
            ? (e, v, reason) => { onQueryChange(v, reason); }
            : (e, v, reason) => {
                var _a, _b, _d;
                onQueryChange(v, reason);
                const databaseRecord = (_a = payers.find(p => p.name === v)) === null || _a === void 0 ? void 0 : _a.databaseRecord;
                if (databaseRecord) {
                    onDatabaseSelect === null || onDatabaseSelect === void 0 ? void 0 : onDatabaseSelect([databaseRecord]);
                }
                // don't lose existing payerId on back-and-forth navigation
                onChange({
                    ...value,
                    payerName: v || '',
                    payerId: ((value === null || value === void 0 ? void 0 : value.payerName) === v && (value === null || value === void 0 ? void 0 : value.payerId) ? value.payerId : '') || ((_b = payers.find(p => p.name === v)) === null || _b === void 0 ? void 0 : _b.id) || '',
                    payerType: ((_d = payers.find(p => p.name === v)) === null || _d === void 0 ? void 0 : _d.type) || '',
                }, field.id);
            }, renderInput: (params) => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: {
                ...params.InputProps,
                sx: (inputProps || exports.defaultInputProps).sx,
                endAdornment: ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [isSearching ? (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { color: "inherit", size: 20 }) : null, params.InputProps.endAdornment] })),
            }, required: !field.isOptional, size: "small", label: (0, __1.form_display_text_for_language)(form, "Insurer"), placeholder: insurance_uses_proxy_lookup(field) ? (0, __1.form_display_text_for_language)(form, "Search insurer...") : (0, __1.form_display_text_for_language)(form, "Insurer"), helperText: helperText })) }));
    // Tellescope Database payers. Loads one page up-front and runs the same debounced server-side search
    // as the Database question (useDatabaseChoices) from MIN_SEARCH_CHARS on, so a payer database of any
    // size never downloads in full. Mounted only on this branch: the hook has no skip flag, so calling it
    // for a Canvas/Bridge/Stedi field would issue a request and write a shared empty-databaseId cache entry.
};
// Tellescope Database payers. Loads one page up-front and runs the same debounced server-side search
// as the Database question (useDatabaseChoices) from MIN_SEARCH_CHARS on, so a payer database of any
// size never downloads in full. Mounted only on this branch: the hook has no skip flag, so calling it
// for a Canvas/Bridge/Stedi field would issue a request and write a shared empty-databaseId cache entry.
const InsuranceDatabasePayerInput = ({ state, ...props }) => {
    var _a;
    const { field, form, value } = props;
    const [typing, setTyping] = (0, react_2.useState)('');
    // The hook sorts what it caches by label_for_database_record, which reads options.databaseLabel --
    // unset on an Insurance field, so what this writes to the shared choicesForDatabase entry stays in
    // server order. A Database Select question pointed at the SAME database and mounted after this one
    // in the same page load therefore reads an unsorted cache. Accepted: setting databaseLabel here
    // would change which column this question's own lookups read.
    const { choices, isSearching, minSearchChars } = useDatabaseChoices({
        databaseId: (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseId,
        field,
        searchQuery: typing,
    });
    // The selected payer has to survive the result set changing under it (a new search, or the search
    // being cleared), or its id/type and its database record are lost on the next keystroke.
    const selectedPayerCache = (0, react_2.useRef)(new Map());
    const selectedName = (value === null || value === void 0 ? void 0 : value.payerName) || '';
    (0, react_2.useEffect)(() => {
        if (!selectedName)
            return;
        const selected = choices.find(c => insurance_record_column(c, 'name') === selectedName);
        if (selected) {
            selectedPayerCache.current.set(selectedName, payer_for_insurance_record(selected));
        }
    }, [choices, selectedName]);
    const payers = (0, react_2.useMemo)(() => {
        // the state rule is applied here, over the current choices, so that answering an Address question
        // after the payers have loaded re-filters the list
        const filtered = (choices
            .map(c => payer_for_insurance_record(c))
            .filter(p => payer_matches_state(p, state)));
        const selected = selectedName ? selectedPayerCache.current.get(selectedName) : undefined;
        return (selected && !filtered.some(p => p.name === selectedName))
            ? [...filtered, selected]
            : filtered;
    }, [choices, state, selectedName]);
    const typed = typing.trim().length;
    return ((0, jsx_runtime_1.jsx)(InsurancePayerAutocomplete, { ...props, payers: payers, isSearching: isSearching, onQueryChange: (v, reason) => {
            // MUI resets the input to the selected option's label on selection (and on a value change
            // while unfocused). Searching for it would replace the results the patient was looking at.
            if (reason === 'reset')
                return;
            setTyping(v);
        }, helperText: (typed > 0 && typed < minSearchChars)
            ? (0, __1.form_display_text_for_language)(form, "Type 3 characters to search")
            : undefined }));
};
// Canvas, Bridge and Stedi payers, looked up against the integration while typing. Unchanged.
const InsuranceProxyPayerInput = (props) => {
    var _a;
    const { field } = props;
    const session = (0, __1.useResolvedSession)();
    const [payers, setPayers] = (0, react_2.useState)([]);
    const [query, setQuery] = (0, react_2.useState)('');
    const searchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(() => {
        var _a, _b, _d;
        if (!query)
            return;
        if (searchRef.current === query)
            return;
        searchRef.current = query;
        const integration = (((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE ? constants_1.CANVAS_TITLE
            : ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.STEDI_TITLE ? constants_1.STEDI_TITLE
                : constants_1.BRIDGE_TITLE);
        const type = ((_d = field === null || field === void 0 ? void 0 : field.options) === null || _d === void 0 ? void 0 : _d.dataSource) === constants_1.CANVAS_TITLE ? 'organizations' : 'payers';
        const t = setTimeout(() => (session.api.integrations.proxy_read({
            integration,
            query,
            type,
        })
            .then(({ data }) => {
            try {
                setPayers(data.map((d) => {
                    var _a, _b;
                    return ({
                        id: ((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE ? d.resource.id : d.id,
                        name: ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.CANVAS_TITLE ? d.resource.name : d.name,
                    });
                }));
            }
            catch (err) {
                console.error;
            }
        })
            .catch(console.error)), 300);
        return () => { clearTimeout(t); };
    }, [session, (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource, query]);
    return ((0, jsx_runtime_1.jsx)(InsurancePayerAutocomplete, { ...props, payers: payers, onQueryChange: v => { if (v) {
            setQuery(v);
        } } }));
};
const InsuranceInput = ({ field, onDatabaseSelect, value, onChange, form, responses, enduser, inputProps, ...props }) => {
    var _a, _b, _d, _e, _f, _g, _h, _j;
    var _k, _l, _m;
    const addressQuestion = (0, react_2.useMemo)(() => responses === null || responses === void 0 ? void 0 : responses.find(r => {
        var _a;
        if (r.answer.type !== 'Address')
            return false;
        if (r.field.intakeField !== 'Address')
            return false;
        // make sure state is actually defined (in case of multiple address questions, where 1+ are blank)
        if (!((_a = r.answer.value) === null || _a === void 0 ? void 0 : _a.state))
            return false;
        return true;
    }), [responses]);
    const state = (0, react_2.useMemo)(() => {
        var _a, _b, _d;
        return ((((_a = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' ? (_d = (_b = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state : undefined) || (enduser === null || enduser === void 0 ? void 0 : enduser.state));
    }, [enduser === null || enduser === void 0 ? void 0 : enduser.state, addressQuestion]);
    // The relationships this question offers, and the relationship in effect before the patient picks.
    //
    // Derived in @tellescope/utilities so the three places that must agree — this selector (its
    // options, its displayed value, and the gate revealing Policy Owner Details below), the
    // `relationship: v?.relationship || ...` stamped onto every write by forms.tsx / forms.v2.tsx, and
    // validateBasicField in hooks.tsx — all read ONE default. When they disagreed, a list that excludes
    // Self displayed Spouse while the stored answer said Self and the required owner details were
    // never enforced.
    const { options: configuredOptions, defaultRelationship } = (0, react_2.useMemo)(() => (0, utilities_1.insurance_relationships_for_field)(field), [(_a = field.options) === null || _a === void 0 ? void 0 : _a.billingProvider, (_b = field.options) === null || _b === void 0 ? void 0 : _b.dataSource, field.settings]);
    const selectedRelationship = (value === null || value === void 0 ? void 0 : value.relationship) || defaultRelationship;
    // An already-answered relationship is always offered, even when the configured list no longer
    // contains it — which happens whenever an admin narrows the list after a patient saved a partial
    // response. The answer is deliberately kept (a display rule must not rewrite a submitted value),
    // and a MUI Select whose value is absent from its options renders BLANK, so without this the
    // patient sees an empty required field and cannot tell what they had chosen.
    const relationshipOptions = (0, react_2.useMemo)(() => (configuredOptions.includes(selectedRelationship)
        ? configuredOptions
        : [...configuredOptions, selectedRelationship]), [configuredOptions, selectedRelationship]);
    const payerInputProps = { field, form, value, onChange, onDatabaseSelect, inputProps };
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, sx: { mt: '0' }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, sm: 6, children: insurance_uses_proxy_lookup(field)
                    ? (0, jsx_runtime_1.jsx)(InsuranceProxyPayerInput, { ...payerInputProps })
                    : (0, jsx_runtime_1.jsx)(InsuranceDatabasePayerInput, { ...payerInputProps, state: state }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, sm: 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, required: !field.isOptional, fullWidth: true, value: (_k = value === null || value === void 0 ? void 0 : value.memberId) !== null && _k !== void 0 ? _k : '', onChange: e => onChange({ ...value, memberId: e.target.value }, field.id), label: (0, __1.form_display_text_for_language)(form, "Member ID", ''), size: "small" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, sm: 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, required: false, fullWidth: true, value: (_l = value === null || value === void 0 ? void 0 : value.planName) !== null && _l !== void 0 ? _l : '', onChange: e => onChange({ ...value, planName: e.target.value }, field.id), label: (0, __1.form_display_text_for_language)(form, "Plan Name", ''), size: "small" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, sm: 6, children: (0, jsx_runtime_1.jsx)(exports.DateStringInput, { size: "small", label: (0, __1.form_display_text_for_language)(form, "Plan Start Date"), inputProps: inputProps, field: {
                        ...field,
                        isOptional: true, //field.isOptional || field.options?.billingProvider === 'Candid'
                    }, value: (value === null || value === void 0 ? void 0 : value.startDate) || '', onChange: startDate => onChange({
                        ...value,
                        startDate,
                    }, field.id) }) }), ((_d = field.options) === null || _d === void 0 ? void 0 : _d.includeGroupNumber) &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, fullWidth: true, value: (_m = value === null || value === void 0 ? void 0 : value.groupNumber) !== null && _m !== void 0 ? _m : '', onChange: e => onChange({ ...value, groupNumber: e.target.value }, field.id), label: (0, __1.form_display_text_for_language)(form, "Group Number", ''), size: "small" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, children: (0, jsx_runtime_1.jsx)(StringSelector, { size: "small", label: (0, __1.form_display_text_for_language)(form, "Relationship to Policy Owner"), inputProps: inputProps, options: relationshipOptions, value: selectedRelationship, onChange: relationship => onChange({ ...value, relationship: relationship || defaultRelationship }, field.id) }) }), selectedRelationship !== 'Self' &&
                (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontWeight: 'bold' }, children: (0, __1.form_display_text_for_language)(form, "Policy Owner Details") }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "First Name"), size: "small", InputProps: inputProps || exports.defaultInputProps, fullWidth: true, value: ((_e = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _e === void 0 ? void 0 : _e.fname) || '', required: !field.isOptional, onChange: e => onChange({
                                    ...value,
                                    relationshipDetails: { ...value === null || value === void 0 ? void 0 : value.relationshipDetails, fname: e.target.value }
                                }, field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Last Name"), size: "small", InputProps: inputProps || exports.defaultInputProps, fullWidth: true, value: ((_f = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _f === void 0 ? void 0 : _f.lname) || '', required: !field.isOptional, onChange: e => onChange({
                                    ...value,
                                    relationshipDetails: { ...value === null || value === void 0 ? void 0 : value.relationshipDetails, lname: e.target.value }
                                }, field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 6, children: (0, jsx_runtime_1.jsx)(StringSelector, { options: constants_1.TELLESCOPE_GENDERS, size: "small", label: (0, __1.form_display_text_for_language)(form, "Gender"), inputProps: inputProps, value: ((_g = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _g === void 0 ? void 0 : _g.gender) || '', required: !field.isOptional, onChange: v => onChange({
                                    ...value,
                                    relationshipDetails: { ...value === null || value === void 0 ? void 0 : value.relationshipDetails, gender: v }
                                }, field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 6, children: (0, jsx_runtime_1.jsx)(exports.DateStringInput, { size: "small", label: (0, __1.form_display_text_for_language)(form, "Date of Birth"), inputProps: inputProps, field: {
                                    ...field,
                                    isOptional: field.isOptional || ((_h = field.options) === null || _h === void 0 ? void 0 : _h.billingProvider) === 'Candid'
                                }, value: ((_j = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _j === void 0 ? void 0 : _j.dateOfBirth) || '', onChange: dateOfBirth => onChange({
                                    ...value,
                                    relationshipDetails: { ...value === null || value === void 0 ? void 0 : value.relationshipDetails, dateOfBirth }
                                }, field.id) }) })] })] }));
};
exports.InsuranceInput = InsuranceInput;
const StringSelector = ({ options, value, onChange, required, getDisplayValue, inputProps, ...props }) => ((0, jsx_runtime_1.jsxs)(material_1.FormControl, { fullWidth: true, size: props.size, required: required, children: [(0, jsx_runtime_1.jsx)(material_1.InputLabel, { children: props.label }), (0, jsx_runtime_1.jsx)(material_1.Select, { ...props, value: value, onChange: e => onChange(e.target.value), fullWidth: true, sx: (inputProps || exports.defaultInputProps).sx, children: options.map((o, i) => {
                var _a;
                return ((0, jsx_runtime_1.jsx)(material_1.MenuItem, { value: o, children: (_a = getDisplayValue === null || getDisplayValue === void 0 ? void 0 : getDisplayValue(o)) !== null && _a !== void 0 ? _a : o }, o || i));
            }) })] }));
const BridgeEligibilityInput = ({ field, value, onChange, responses, enduser, inputProps, enduserId, form, ...props }) => {
    var _a, _b, _d, _e, _f, _g, _h;
    const session = (0, __1.useResolvedSession)();
    const [loading, setLoading] = (0, react_2.useState)(false);
    const [polling, setPolling] = (0, react_2.useState)(false);
    const [error, setError] = (0, react_2.useState)();
    // single-page form must require button-click to check, but 1-page-at-a-time enduser sessions should auto-check
    const isEnduserSession = session.type === 'enduser';
    const eligibilityType = ((_a = field.options) === null || _a === void 0 ? void 0 : _a.bridgeEligibilityType) || 'Soft';
    // Extract payerId from Insurance question response
    const [payerId, memberId, payerName] = (0, react_2.useMemo)(() => {
        var _a, _b, _d, _e;
        const insuranceResponse = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.payerId); });
        if (((_a = insuranceResponse === null || insuranceResponse === void 0 ? void 0 : insuranceResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance') {
            return [
                (_b = insuranceResponse.answer.value) === null || _b === void 0 ? void 0 : _b.payerId,
                (_d = insuranceResponse.answer.value) === null || _d === void 0 ? void 0 : _d.memberId,
                (_e = insuranceResponse.answer.value) === null || _e === void 0 ? void 0 : _e.payerName,
            ];
        }
        // existing payer id is automatically resolved on the backend as default
        // (not on a public form link: there the Insurance answer has to be on this form)
        return [];
    }, [responses]);
    // Extract state from Address question or enduser
    const state = (0, react_2.useMemo)(() => {
        var _a, _b;
        // Find Address field with state value
        const addressResponse = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state); });
        if (((_a = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address') {
            return (_b = addressResponse.answer.value) === null || _b === void 0 ? void 0 : _b.state;
        }
        // enduser state is automatically resolved on the backend as default
    }, [responses]);
    // Soft eligibility check function - supports multiple service type IDs
    const checkProviderEligibility = (0, react_2.useCallback)(async () => {
        var _a, _b;
        const serviceTypeIds = (_a = field.options) === null || _a === void 0 ? void 0 : _a.bridgeServiceTypeIds;
        if (!serviceTypeIds || serviceTypeIds.length === 0) {
            setError('Bridge Service Type IDs not configured');
            return;
        }
        // payerId and state can be automatically resolved on the backend, if already saved on Enduser, so not required here
        // (not on a public form link: payerId, and memberId for a service check, must come from this form)
        setLoading(true);
        setError(undefined);
        try {
            // Fire parallel requests for each service type ID
            const results = await Promise.all(serviceTypeIds.map(async (serviceTypeId) => {
                try {
                    const { data } = await session.api.integrations.proxy_read({
                        id: enduserId,
                        integration: constants_1.BRIDGE_TITLE,
                        type: 'provider-eligibility',
                        query: JSON.stringify({
                            serviceTypeId,
                            payerId,
                            state,
                        }),
                    });
                    return {
                        serviceTypeId,
                        status: (data === null || data === void 0 ? void 0 : data.status) || 'unknown',
                        userIds: (data === null || data === void 0 ? void 0 : data.userIds) || [],
                    };
                }
                catch (err) {
                    console.error(`Provider eligibility check failed for ${serviceTypeId}:`, err);
                    return {
                        serviceTypeId,
                        status: 'error',
                        userIds: [],
                        error: err === null || err === void 0 ? void 0 : err.message,
                    };
                }
            }));
            // Aggregate results - union of userIds across all service types
            const allUserIds = results.flatMap(r => r.userIds);
            const uniqueUserIds = Array.from(new Set(allUserIds));
            // Determine aggregated status (ELIGIBLE if any are eligible, otherwise first non-error status)
            const aggregatedStatus = results.some(r => r.status === 'ELIGIBLE')
                ? 'ELIGIBLE'
                : ((_b = results.find(r => r.status !== 'error')) === null || _b === void 0 ? void 0 : _b.status) || 'unknown';
            // Store aggregated userIds in shared variable for Appointment Booking to use
            (0, exports.setBridgeEligibilityUserIds)(uniqueUserIds);
            // Update the answer with aggregated results
            onChange({
                payerId, // Store payerId to detect changes on remount
                status: aggregatedStatus,
                userIds: uniqueUserIds,
            }, field.id);
        }
        catch (err) {
            setError((err === null || err === void 0 ? void 0 : err.message) || 'Failed to check eligibility');
            console.error('Provider eligibility check failed:', err);
        }
        finally {
            setLoading(false);
        }
    }, [session, field, payerId, state, onChange, enduserId]);
    // Hard eligibility check function with polling - supports multiple service type IDs
    const checkServiceEligibility = (0, react_2.useCallback)(async () => {
        var _a;
        const serviceTypeIds = (_a = field.options) === null || _a === void 0 ? void 0 : _a.bridgeServiceTypeIds;
        if (!serviceTypeIds || serviceTypeIds.length === 0) {
            setError('Bridge Service Type IDs not configured');
            return;
        }
        setLoading(true);
        setError(undefined);
        try {
            // Initiate service eligibility checks for all service type IDs in parallel
            const initiatedChecks = await Promise.all(serviceTypeIds.map(async (serviceTypeId) => {
                try {
                    const { data } = await session.api.integrations.proxy_read({
                        id: enduserId,
                        integration: constants_1.BRIDGE_TITLE,
                        type: 'service-eligibility',
                        query: JSON.stringify({
                            serviceTypeId,
                            payerId,
                            memberId,
                            state,
                        }),
                    });
                    const serviceEligibilityId = data === null || data === void 0 ? void 0 : data.id;
                    if (!serviceEligibilityId) {
                        throw new Error('No service eligibility ID returned');
                    }
                    return {
                        serviceTypeId,
                        serviceEligibilityId,
                        error: undefined,
                    };
                }
                catch (err) {
                    console.error(`Service eligibility check initiation failed for ${serviceTypeId}:`, err);
                    return {
                        serviceTypeId,
                        serviceEligibilityId: null,
                        error: err === null || err === void 0 ? void 0 : err.message,
                    };
                }
            }));
            setLoading(false);
            setPolling(true);
            // Poll for results from all checks in parallel
            const pollForAllResults = async () => {
                const maxAttempts = 60; // Poll for up to 60 attempts (2 minutes at 2s intervals)
                // Track completion status for each check
                const checkStatuses = new Map(initiatedChecks.map(check => [
                    check.serviceTypeId,
                    {
                        completed: check.error !== undefined || check.serviceEligibilityId === null,
                        result: check.error ? { status: 'error', userIds: [], error: check.error } : null,
                        serviceEligibilityId: check.serviceEligibilityId,
                    }
                ]));
                let attempts = 0;
                const pollAll = async () => {
                    var _a;
                    if (attempts >= maxAttempts) {
                        setError('Eligibility check timed out. Please try again.');
                        setPolling(false);
                        return;
                    }
                    attempts++;
                    // Poll all incomplete checks in parallel
                    const pollPromises = initiatedChecks
                        .filter(check => {
                        const status = checkStatuses.get(check.serviceTypeId);
                        return check.serviceEligibilityId && status && !status.completed;
                    })
                        .map(async (check) => {
                        try {
                            const { data: pollData } = await session.api.integrations.proxy_read({
                                id: check.serviceEligibilityId,
                                integration: constants_1.BRIDGE_TITLE,
                                type: 'service-eligibility-poll',
                            });
                            const status = pollData === null || pollData === void 0 ? void 0 : pollData.status;
                            // Check if we're in a terminal state
                            if (status && status !== 'PENDING') {
                                const checkStatus = checkStatuses.get(check.serviceTypeId);
                                checkStatus.completed = true;
                                checkStatus.result = {
                                    status: status || 'unknown',
                                    userIds: (pollData === null || pollData === void 0 ? void 0 : pollData.userIds) || [],
                                    error: undefined,
                                };
                            }
                        }
                        catch (err) {
                            console.error(`Service eligibility polling failed for ${check.serviceTypeId}:`, err);
                            const checkStatus = checkStatuses.get(check.serviceTypeId);
                            checkStatus.completed = true;
                            checkStatus.result = {
                                status: 'error',
                                userIds: [],
                                error: err === null || err === void 0 ? void 0 : err.message,
                            };
                        }
                    });
                    await Promise.all(pollPromises);
                    // Check if all checks are completed
                    const allCompleted = Array.from(checkStatuses.values()).every(s => s.completed);
                    if (allCompleted) {
                        // Aggregate results - union of userIds across all service types
                        const results = Array.from(checkStatuses.entries()).map(([serviceTypeId, status]) => {
                            var _a, _b;
                            return ({
                                serviceTypeId,
                                status: ((_a = status.result) === null || _a === void 0 ? void 0 : _a.status) || 'unknown',
                                userIds: ((_b = status.result) === null || _b === void 0 ? void 0 : _b.userIds) || [],
                            });
                        });
                        const allUserIds = results.flatMap(r => r.userIds);
                        const uniqueUserIds = Array.from(new Set(allUserIds));
                        // Determine aggregated status (ELIGIBLE if any are eligible, otherwise first non-error status)
                        const aggregatedStatus = results.some(r => r.status === 'ELIGIBLE')
                            ? 'ELIGIBLE'
                            : ((_a = results.find(r => r.status !== 'error')) === null || _a === void 0 ? void 0 : _a.status) || 'unknown';
                        // Store aggregated userIds in shared variable for Appointment Booking to use
                        (0, exports.setBridgeEligibilityUserIds)(uniqueUserIds);
                        // Update the answer with aggregated results
                        onChange({
                            payerId, // Store payerId to detect changes on remount
                            status: aggregatedStatus,
                            userIds: uniqueUserIds,
                        }, field.id);
                        setPolling(false);
                        return;
                    }
                    // Still have pending checks, poll again after delay
                    setTimeout(pollAll, 2000); // Poll every 2 seconds
                };
                pollAll();
            };
            pollForAllResults();
        }
        catch (err) {
            setError((err === null || err === void 0 ? void 0 : err.message) || 'Failed to check service eligibility');
            console.error('Service eligibility check failed:', err);
            setLoading(false);
            setPolling(false);
        }
    }, [session, field, payerId, memberId, state, onChange, enduserId]);
    // Auto-check eligibility for enduser sessions
    const autoCheckRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        if (!isEnduserSession)
            return;
        // If we already have a result and the payer hasn't changed, use the cached result
        if ((value === null || value === void 0 ? void 0 : value.status) && (value === null || value === void 0 ? void 0 : value.payerId) === payerId) {
            return;
        }
        if (autoCheckRef.current)
            return;
        autoCheckRef.current = true;
        if (eligibilityType === 'Hard') {
            checkServiceEligibility();
        }
        else {
            checkProviderEligibility();
        }
    }, [isEnduserSession, eligibilityType, checkProviderEligibility, checkServiceEligibility, value, payerId]);
    const errorComponent = (0, react_2.useMemo)(() => ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' }, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Paper, { style: {
                    padding: 16,
                    backgroundColor: '#ffebee',
                    border: '2px solid #f44336'
                }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h2", style: { color: '#f44336' }, children: "\u26A0\uFE0F" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h6", align: "center", color: "error", children: "Unable to Check Eligibility" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", align: "center", style: { color: '#d32f2f' }, children: error }) })] }) }) }) })), [error]);
    const checkingEligibilityComponent = (0, react_2.useMemo)(() => ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: 40 }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body1", children: polling ? 'Verifying eligibility with insurance...' : 'Checking eligibility...' }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "textSecondary", children: polling ? 'This usually takes 15-30 seconds' : 'This may take a few moments' }) })] })), [polling]);
    const resultsComponent = (0, react_2.useMemo)(() => {
        const isEligible = (value === null || value === void 0 ? void 0 : value.status) === 'ELIGIBLE';
        return ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, spacing: 2, direction: "column", children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Paper, { style: {
                        padding: 16,
                        backgroundColor: isEligible ? '#e8f5e9' : '#fff3e0',
                        border: `2px solid ${isEligible ? '#4caf50' : '#ff9800'}`
                    }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: isEligible ? ((0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { style: { fontSize: 48, color: '#4caf50' } })) : ((0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h2", style: { color: '#ff9800' }, children: "\u26A0\uFE0F" })) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h6", align: "center", children: isEligible
                                        ? `${payerName || 'Your insurance provider'} is accepted!`
                                        : 'Eligibility Status: ' + (0, utilities_1.first_letter_capitalized)(((value === null || value === void 0 ? void 0 : value.status) || 'Unknown').toLowerCase()) }) })] }) }) }) }));
    }, [value, payerName]);
    // Loading/polling state for enduser sessions
    if (isEnduserSession) {
        if (loading || polling) {
            return checkingEligibilityComponent;
        }
        if (error) {
            return errorComponent;
        }
        if (value === null || value === void 0 ? void 0 : value.status) {
            return resultsComponent;
        }
        return errorComponent;
    }
    // User/admin interface (non-enduser sessions)
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Eligibility Type: ", eligibilityType] }), (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Service Type IDs: ", ((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.bridgeServiceTypeIds) === null || _d === void 0 ? void 0 : _d.join(', ')) || 'Not configured'] }), state && (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["State: ", state] }), payerId && (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Payer ID: ", payerId] }), memberId && (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Member ID: ", memberId] })] }), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "error", children: error }) })), polling && ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "primary", children: (0, __1.form_display_text_for_language)(form, "Polling for results... (this may take 15-30 seconds)") }) })), (0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, container: true, spacing: 2, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkProviderEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Provider Eligibility (Free)"), submittingText: (0, __1.form_display_text_for_language)(form, "Checking..."), submitting: loading && !polling, disabled: !((_f = (_e = field.options) === null || _e === void 0 ? void 0 : _e.bridgeServiceTypeIds) === null || _f === void 0 ? void 0 : _f.length) || loading || polling }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkServiceEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Service Eligibility (Paid)"), submittingText: polling ? (0, __1.form_display_text_for_language)(form, "Polling...") : (0, __1.form_display_text_for_language)(form, "Initiating..."), submitting: loading || polling, disabled: !((_h = (_g = field.options) === null || _g === void 0 ? void 0 : _g.bridgeServiceTypeIds) === null || _h === void 0 ? void 0 : _h.length) || loading || polling }) })] }), value && ((0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "caption", color: "textSecondary", children: "Current Answer:" }), (0, jsx_runtime_1.jsx)("pre", { style: { fontSize: 11, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }, children: JSON.stringify(value, null, 2) })] }))] }));
};
exports.BridgeEligibilityInput = BridgeEligibilityInput;
const CandidEligibilityInput = ({ field, value, onChange, responses, enduser, inputProps, enduserId, form, ...props }) => {
    var _a, _b;
    const session = (0, __1.useResolvedSession)();
    const [loading, setLoading] = (0, react_2.useState)(false);
    const [error, setError] = (0, react_2.useState)();
    const isEnduserSession = session.type === 'enduser';
    // Extract payerId from Insurance question response
    const [payerId, memberId, payerName] = (0, react_2.useMemo)(() => {
        var _a, _b, _d, _e;
        const insuranceResponse = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.payerId); });
        if (((_a = insuranceResponse === null || insuranceResponse === void 0 ? void 0 : insuranceResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance') {
            return [
                (_b = insuranceResponse.answer.value) === null || _b === void 0 ? void 0 : _b.payerId,
                (_d = insuranceResponse.answer.value) === null || _d === void 0 ? void 0 : _d.memberId,
                (_e = insuranceResponse.answer.value) === null || _e === void 0 ? void 0 : _e.payerName,
            ];
        }
        return [];
    }, [responses]);
    const checkEligibility = (0, react_2.useCallback)(async () => {
        var _a, _b;
        setLoading(true);
        setError(undefined);
        try {
            // Single synchronous eligibility check
            const { data } = await session.api.integrations.proxy_read({
                id: enduserId,
                integration: constants_1.CANDID_TITLE,
                type: 'candid-eligibility',
                query: JSON.stringify({
                    serviceCode: (_a = field.options) === null || _a === void 0 ? void 0 : _a.candidServiceCode,
                    npi: (_b = field.options) === null || _b === void 0 ? void 0 : _b.candidNPI,
                    payerId,
                    memberId,
                    payerName,
                }),
            });
            onChange({
                payerId,
                status: data === null || data === void 0 ? void 0 : data.status,
                benefits: data === null || data === void 0 ? void 0 : data.benefits,
                planMetadata: data === null || data === void 0 ? void 0 : data.planMetadata,
            }, field.id);
            setLoading(false);
        }
        catch (err) {
            setError((err === null || err === void 0 ? void 0 : err.message) || 'Failed to check eligibility');
            console.error('Candid eligibility check failed:', err);
            setLoading(false);
        }
    }, [session, field, payerId, memberId, payerName, onChange, enduserId]);
    // Auto-check eligibility for enduser sessions
    const autoCheckRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        if (!isEnduserSession)
            return;
        // If we already have a result and the payer hasn't changed, use the cached result
        if ((value === null || value === void 0 ? void 0 : value.status) && (value === null || value === void 0 ? void 0 : value.payerId) === payerId) {
            return;
        }
        if (autoCheckRef.current)
            return;
        autoCheckRef.current = true;
        checkEligibility();
    }, [isEnduserSession, checkEligibility, value, payerId]);
    const errorComponent = (0, react_2.useMemo)(() => ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' }, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Paper, { style: {
                    padding: 16,
                    backgroundColor: '#ffebee',
                    border: '2px solid #f44336'
                }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h2", style: { color: '#f44336' }, children: "!" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h6", align: "center", color: "error", children: "Unable to Check Eligibility" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", align: "center", style: { color: '#d32f2f' }, children: error }) })] }) }) }) })), [error]);
    const checkingEligibilityComponent = (0, react_2.useMemo)(() => ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: 40 }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body1", children: "Checking eligibility..." }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "textSecondary", children: "This may take a few moments" }) })] })), []);
    const resultsComponent = (0, react_2.useMemo)(() => {
        const isActive = (value === null || value === void 0 ? void 0 : value.status) === 'ACTIVE';
        return ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, spacing: 2, direction: "column", children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Paper, { style: {
                        padding: 16,
                        backgroundColor: isActive ? '#e8f5e9' : '#fff8e1',
                        border: `2px solid ${isActive ? '#4caf50' : '#ffa000'}`
                    }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: isActive ? ((0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { style: { fontSize: 48, color: '#4caf50' } })) : ((0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h2", style: { color: '#ffa000' }, children: "!" })) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h6", align: "center", children: isActive
                                        ? `${payerName || 'Insurance'} eligibility verified`
                                        : 'Eligibility Status: ' + (0, utilities_1.first_letter_capitalized)(((value === null || value === void 0 ? void 0 : value.status) || 'Unknown').toLowerCase()) }) })] }) }) }) }));
    }, [value, payerName]);
    // Loading state for enduser sessions
    if (isEnduserSession) {
        if (loading) {
            return checkingEligibilityComponent;
        }
        if (error) {
            return errorComponent;
        }
        if (value === null || value === void 0 ? void 0 : value.status) {
            return resultsComponent;
        }
        return errorComponent;
    }
    // User/admin interface (non-enduser sessions)
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Service Code: ", ((_a = field.options) === null || _a === void 0 ? void 0 : _a.candidServiceCode) || 'Not configured'] }), (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Provider NPI: ", ((_b = field.options) === null || _b === void 0 ? void 0 : _b.candidNPI) || 'Not configured'] }), payerId && (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Payer ID: ", payerId] }), memberId && (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Member ID: ", memberId] })] }), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "error", children: error }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, container: true, spacing: 2, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Eligibility"), submittingText: (0, __1.form_display_text_for_language)(form, "Checking..."), submitting: loading, disabled: loading }) }) }), value && ((0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "caption", color: "textSecondary", children: "Current Answer:" }), (0, jsx_runtime_1.jsx)("pre", { style: { fontSize: 11, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }, children: JSON.stringify(value, null, 2) })] }))] }));
};
exports.CandidEligibilityInput = CandidEligibilityInput;
const StediEligibilityInput = ({ field, value, onChange, responses, enduser, inputProps, enduserId, form, formResponseId, ...props }) => {
    var _a, _b;
    const session = (0, __1.useResolvedSession)();
    const [loading, setLoading] = (0, react_2.useState)(false);
    const [error, setError] = (0, react_2.useState)();
    const isEnduserSession = session.type === 'enduser';
    // Extract payerId from Insurance question response
    const [payerId, memberId, payerName] = (0, react_2.useMemo)(() => {
        var _a, _b, _d, _e;
        const insuranceResponse = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.payerId); });
        if (((_a = insuranceResponse === null || insuranceResponse === void 0 ? void 0 : insuranceResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance') {
            return [
                (_b = insuranceResponse.answer.value) === null || _b === void 0 ? void 0 : _b.payerId,
                (_d = insuranceResponse.answer.value) === null || _d === void 0 ? void 0 : _d.memberId,
                (_e = insuranceResponse.answer.value) === null || _e === void 0 ? void 0 : _e.payerName,
            ];
        }
        return [];
    }, [responses]);
    const checkEligibility = (0, react_2.useCallback)(async () => {
        var _a, _b;
        setLoading(true);
        setError(undefined);
        try {
            // Single synchronous eligibility check
            const { data } = await session.api.integrations.proxy_read({
                id: enduserId,
                integration: constants_1.STEDI_TITLE,
                type: 'stedi-eligibility',
                query: JSON.stringify({
                    serviceCode: (_a = field.options) === null || _a === void 0 ? void 0 : _a.stediServiceCode,
                    npi: (_b = field.options) === null || _b === void 0 ? void 0 : _b.stediNPI,
                    payerId,
                    memberId,
                    payerName,
                    formResponseId, // links the server-side credit-usage ledger row to this form response
                }),
            });
            onChange({
                payerId,
                status: data === null || data === void 0 ? void 0 : data.status,
                benefits: data === null || data === void 0 ? void 0 : data.benefits,
                planMetadata: data === null || data === void 0 ? void 0 : data.planMetadata,
            }, field.id);
            setLoading(false);
        }
        catch (err) {
            setError((err === null || err === void 0 ? void 0 : err.message) || 'Failed to check eligibility');
            console.error('Stedi eligibility check failed:', err);
            setLoading(false);
        }
    }, [session, field, payerId, memberId, payerName, onChange, enduserId, formResponseId]);
    // Auto-check eligibility for enduser sessions
    const autoCheckRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        if (!isEnduserSession)
            return;
        // If we already have a result and the payer hasn't changed, use the cached result
        if ((value === null || value === void 0 ? void 0 : value.status) && (value === null || value === void 0 ? void 0 : value.payerId) === payerId) {
            return;
        }
        if (autoCheckRef.current)
            return;
        autoCheckRef.current = true;
        checkEligibility();
    }, [isEnduserSession, checkEligibility, value, payerId]);
    const errorComponent = (0, react_2.useMemo)(() => ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' }, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Paper, { style: {
                    padding: 16,
                    backgroundColor: '#ffebee',
                    border: '2px solid #f44336'
                }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h2", style: { color: '#f44336' }, children: "!" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h6", align: "center", color: "error", children: "Unable to Check Eligibility" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", align: "center", style: { color: '#d32f2f' }, children: error }) })] }) }) }) })), [error]);
    const checkingEligibilityComponent = (0, react_2.useMemo)(() => ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: 40 }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body1", children: "Checking eligibility..." }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "textSecondary", children: "This may take a few moments" }) })] })), []);
    const resultsComponent = (0, react_2.useMemo)(() => {
        const isActive = (value === null || value === void 0 ? void 0 : value.status) === 'ACTIVE';
        return ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, spacing: 2, direction: "column", children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Paper, { style: {
                        padding: 16,
                        backgroundColor: isActive ? '#e8f5e9' : '#fff8e1',
                        border: `2px solid ${isActive ? '#4caf50' : '#ffa000'}`
                    }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: isActive ? ((0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { style: { fontSize: 48, color: '#4caf50' } })) : ((0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h2", style: { color: '#ffa000' }, children: "!" })) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "h6", align: "center", children: isActive
                                        ? `${payerName || 'Insurance'} eligibility verified`
                                        : 'Eligibility Status: ' + (0, utilities_1.first_letter_capitalized)(((value === null || value === void 0 ? void 0 : value.status) || 'Unknown').toLowerCase()) }) })] }) }) }) }));
    }, [value, payerName]);
    // Loading state for enduser sessions
    if (isEnduserSession) {
        if (loading) {
            return checkingEligibilityComponent;
        }
        if (error) {
            return errorComponent;
        }
        if (value === null || value === void 0 ? void 0 : value.status) {
            return resultsComponent;
        }
        return errorComponent;
    }
    // User/admin interface (non-enduser sessions)
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, direction: "column", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Service Code: ", ((_a = field.options) === null || _a === void 0 ? void 0 : _a.stediServiceCode) || 'Not configured'] }), (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Provider NPI: ", ((_b = field.options) === null || _b === void 0 ? void 0 : _b.stediNPI) || 'Not configured'] }), payerId && (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Payer ID: ", payerId] }), memberId && (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "textSecondary", children: ["Member ID: ", memberId] })] }), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "error", children: error }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, container: true, spacing: 2, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Eligibility"), submittingText: (0, __1.form_display_text_for_language)(form, "Checking..."), submitting: loading, disabled: loading }) }) }), value && ((0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "caption", color: "textSecondary", children: "Current Answer:" }), (0, jsx_runtime_1.jsx)("pre", { style: { fontSize: 11, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }, children: JSON.stringify(value, null, 2) })] }))] }));
};
exports.StediEligibilityInput = StediEligibilityInput;
const PharmacySearchInput = ({ field, value: rawValue, onChange, responses, enduser, form, ...props }) => {
    const value = rawValue;
    const session = (0, __1.useResolvedSession)();
    // Get initial ZIP code from responses or enduser data
    const getInitialZipCode = () => {
        var _a;
        // Check Address field responses first
        const addressResponse = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.zipCode); });
        if (((_a = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address') {
            const addressValue = addressResponse.answer.value;
            if (addressValue === null || addressValue === void 0 ? void 0 : addressValue.zipCode) {
                return addressValue.zipCode;
            }
        }
        // Fall back to enduser.zipCode
        return (enduser === null || enduser === void 0 ? void 0 : enduser.zipCode) || '';
    };
    const [zipCode, setZipCode] = (0, react_2.useState)(getInitialZipCode());
    const [loading, setLoading] = (0, react_2.useState)(false);
    const [error, setError] = (0, react_2.useState)();
    const [pharmacies, setPharmacies] = (0, react_2.useState)([]);
    const [hasSearched, setHasSearched] = (0, react_2.useState)(false);
    const searchPharmacies = (0, react_2.useCallback)(async () => {
        if (!zipCode || zipCode.length !== 5) {
            setError((0, __1.form_display_text_for_language)(form, 'Please enter a valid 5-digit ZIP code'));
            return;
        }
        setLoading(true);
        setError(undefined);
        setHasSearched(true);
        try {
            const { data } = await session.api.integrations.proxy_read({
                integration: 'ScriptSure',
                type: 'pharmacy-search',
                query: JSON.stringify({ zipCode }),
            });
            setPharmacies(data || []);
            if (!(data === null || data === void 0 ? void 0 : data.length)) {
                setError((0, __1.form_display_text_for_language)(form, 'No pharmacies found for this ZIP code'));
            }
        }
        catch (err) {
            setError((err === null || err === void 0 ? void 0 : err.message) || (0, __1.form_display_text_for_language)(form, 'Failed to search pharmacies'));
            setPharmacies([]);
        }
        finally {
            setLoading(false);
        }
    }, [session, zipCode, form]);
    const handleSelectPharmacy = (pharmacy) => {
        onChange({
            npi: pharmacy.npi,
            ncpdpId: pharmacy.ncpdpId,
            businessName: pharmacy.businessName,
            primaryTelephone: pharmacy.primaryTelephone || '',
            addressLine1: pharmacy.addressLine1,
            city: pharmacy.city,
            stateProvince: pharmacy.stateProvince,
            postalCode: pharmacy.postalCode,
        }, field.id);
    };
    const formatPharmacyAddress = (p) => {
        const parts = [p.addressLine1, p.city, p.stateProvince, p.postalCode].filter(Boolean);
        return parts.join(', ');
    };
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 2, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 2, alignItems: "flex-end", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 8, sm: 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "ZIP Code"), value: zipCode, onChange: (e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5)), InputProps: exports.defaultInputProps, placeholder: "12345", required: !field.isOptional }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, sm: 6, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "contained", onClick: searchPharmacies, submitText: (0, __1.form_display_text_for_language)(form, "Search"), submittingText: (0, __1.form_display_text_for_language)(form, "Searching..."), submitting: loading, disabled: zipCode.length !== 5 || loading, style: { width: '100%', marginTop: 0 } }) })] }) }), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", sx: { fontSize: 14 }, children: error }) })), value && ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Paper, { elevation: 2, sx: { p: 2, backgroundColor: '#e8f5e9' }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, xs: true, children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "subtitle1", fontWeight: "bold", children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { sx: { color: 'success.main', mr: 1, verticalAlign: 'middle' } }), value.businessName] }), (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "text.secondary", children: formatPharmacyAddress(value) }), value.primaryTelephone && ((0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "text.secondary", children: value.primaryTelephone }))] }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.IconButton, { onClick: () => onChange(undefined, field.id), size: "small", children: (0, jsx_runtime_1.jsx)(__1.CancelIcon, {}) }) })] }) }) })), !value && hasSearched && pharmacies.length > 0 && ((0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "subtitle2", sx: { mb: 1 }, children: [pharmacies.length, " ", (0, __1.form_display_text_for_language)(form, pharmacies.length === 1 ? 'pharmacy found' : 'pharmacies found')] }), (0, jsx_runtime_1.jsx)(material_1.Box, { sx: { maxHeight: 300, overflow: 'auto' }, children: pharmacies.map((pharmacy, index) => ((0, jsx_runtime_1.jsxs)(material_1.Paper, { elevation: 1, sx: {
                                p: 1.5,
                                mb: 1,
                                cursor: 'pointer',
                                '&:hover': { backgroundColor: '#f5f5f5' },
                            }, onClick: () => handleSelectPharmacy(pharmacy), children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "subtitle2", fontWeight: "medium", children: pharmacy.businessName }), (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "text.secondary", children: formatPharmacyAddress(pharmacy) }), pharmacy.primaryTelephone && ((0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "caption", color: "text.secondary", children: pharmacy.primaryTelephone }))] }, `${pharmacy.ncpdpId}-${index}`))) })] })), loading && ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {}) }))] }));
};
exports.PharmacySearchInput = PharmacySearchInput;
const HourSelector = (props) => ((0, jsx_runtime_1.jsx)(StringSelector, { ...props, options: Array(12).fill('').map((_, i) => (i + 1) <= 9 ? `0${i + 1}` : (i + 1).toString()) }));
const MinuteSelector = (props) => ((0, jsx_runtime_1.jsx)(StringSelector, { ...props, options: Array(60).fill('').map((_, i) => i <= 9 ? `0${i}` : i.toString()) }));
const AmPmSelector = (props) => ((0, jsx_runtime_1.jsx)(StringSelector, { ...props, options: ['AM', 'PM'] }));
const TimeInput = ({ field, value, onChange, ...props }) => {
    const [hour, rest = ''] = (value || '').split(':');
    const [minute, amPm, zone = (0, utilities_1.getLocalTimezone)()] = rest.split(' ');
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: 'center', spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: 100 }, children: (0, jsx_runtime_1.jsx)(HourSelector, { value: hour, onChange: hour => onChange(`${hour}:${minute} ${amPm} ${zone}`, field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: 100 }, children: (0, jsx_runtime_1.jsx)(MinuteSelector, { value: minute, onChange: minute => onChange(`${hour}:${minute} ${amPm} ${zone}`, field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: 100 }, children: (0, jsx_runtime_1.jsx)(AmPmSelector, { value: amPm, onChange: amPm => onChange(`${hour}:${minute} ${amPm} ${zone}`, field.id) }) })] }));
};
exports.TimeInput = TimeInput;
const TimezoneInput = ({ value = '', field, onChange, ...props }) => ((0, jsx_runtime_1.jsx)(StringSelector, { ...props, value: value, options: types_models_1.TIMEZONES_USA, onChange: v => onChange(v, field.id) }));
exports.TimezoneInput = TimezoneInput;
const AddressInput = ({ field, form, value, onChange, ...props }) => {
    var _a, _b, _d, _e, _f, _g;
    var _h, _j, _k, _l, _m;
    return (
    // state only
    ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.addressFields) === null || _b === void 0 ? void 0 : _b.includes('state'))
        ? ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, { value: (value === null || value === void 0 ? void 0 : value.state) || '', options: ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.validStates) === null || _e === void 0 ? void 0 : _e.length) ? field.options.validStates : validation_1.VALID_STATES, disablePortal: true, onChange: (e, v) => v &&
                onChange({
                    ...value,
                    state: v !== null && v !== void 0 ? v : '',
                }, field.id), renderInput: (params) => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, required: !field.isOptional, 
                // don't use 'small' so as to be consistent with other text fields, in case this is used in a group
                // size={'small'} 
                label: (0, __1.form_display_text_for_language)(form, "State") })), ...props }))
        : ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 2, sx: { mt: 0 }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, { ...props, size: "small", required: !field.isOptional, fullWidth: true, value: (_h = value === null || value === void 0 ? void 0 : value.addressLineOne) !== null && _h !== void 0 ? _h : '', label: (0, __1.form_display_text_for_language)(form, "Address Line 1"), placeholder: (0, __1.form_display_text_for_language)(form, "Address Line 1"), onChange: e => {
                            var _a;
                            return onChange({
                                ...value,
                                addressLineOne: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                            }, field.id);
                        } }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { ...props, size: "small", required: false, fullWidth: true, InputProps: exports.defaultInputProps, value: (_j = value === null || value === void 0 ? void 0 : value.addressLineTwo) !== null && _j !== void 0 ? _j : '', label: (0, __1.form_display_text_for_language)(form, "Address Line 2"), placeholder: (0, __1.form_display_text_for_language)(form, "Address Line 2"), onChange: e => {
                            var _a;
                            return onChange({
                                ...value,
                                addressLineTwo: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                            }, field.id);
                        } }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, sm: field.fullZIP ? 5 : 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { ...props, size: "small", required: !field.isOptional, InputProps: exports.defaultInputProps, fullWidth: true, value: (_k = value === null || value === void 0 ? void 0 : value.city) !== null && _k !== void 0 ? _k : '', label: (0, __1.form_display_text_for_language)(form, "City"), placeholder: (0, __1.form_display_text_for_language)(form, "City"), onChange: e => {
                                        var _a;
                                        return onChange({
                                            ...value,
                                            city: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                                        }, field.id);
                                    } }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: field.fullZIP ? 4 : 6, sm: field.fullZIP ? 2 : 3, children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { value: (value === null || value === void 0 ? void 0 : value.state) || '', fullWidth: true, options: ((_g = (_f = field.options) === null || _f === void 0 ? void 0 : _f.validStates) === null || _g === void 0 ? void 0 : _g.length) ? field.options.validStates : validation_1.VALID_STATES, disablePortal: true, onChange: (e, v) => v &&
                                        onChange({
                                            ...value,
                                            state: v !== null && v !== void 0 ? v : '',
                                        }, field.id), renderInput: (params) => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, size: 'small', required: !field.isOptional, label: (0, __1.form_display_text_for_language)(form, "State") })), ...props }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: field.fullZIP ? 5 : 6, sm: field.fullZIP ? 2 : 3, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { ...props, size: "small", required: !field.isOptional, InputProps: exports.defaultInputProps, fullWidth: true, value: (_l = value === null || value === void 0 ? void 0 : value.zipCode) !== null && _l !== void 0 ? _l : '', label: (0, __1.form_display_text_for_language)(form, "ZIP Code"), placeholder: (0, __1.form_display_text_for_language)(form, "ZIP Code"), onChange: e => {
                                        var _a;
                                        return onChange({
                                            ...value,
                                            zipCode: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                                        }, field.id);
                                    } }) }), field.fullZIP &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 3, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { ...props, size: "small", label: (0, __1.form_display_text_for_language)(form, "ZIP+4"), required: !field.isOptional && field.fullZIP, InputProps: exports.defaultInputProps, value: (_m = value === null || value === void 0 ? void 0 : value.zipPlusFour) !== null && _m !== void 0 ? _m : '', placeholder: (0, __1.form_display_text_for_language)(form, "ZIP + 4"), onChange: e => {
                                            var _a;
                                            return onChange({
                                                ...value,
                                                zipPlusFour: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                                            }, field.id);
                                        } }) })] }) })] })));
};
exports.AddressInput = AddressInput;
const ESignatureTerms = () => {
    let companyName = 'Tellescope';
    try {
        const indexOfName = window.location.href.indexOf('name=');
        if (indexOfName !== -1) {
            companyName = (decodeURIComponent(window.location.href.substring(indexOfName + 5))
                || companyName);
        }
    }
    catch (err) {
        console.error(err);
    }
    return ((0, jsx_runtime_1.jsxs)("div", { style: { paddingLeft: 10 }, children: [(0, jsx_runtime_1.jsxs)("h1", { children: [companyName, " Electronic Signature Terms"] }), (0, jsx_runtime_1.jsxs)("p", { children: ["By selecting the \"I consent to use electronic signatures\" checkbox, you are signing this Agreement electronically. You agree your electronic signature is the legal equivalent of your manual/handwritten signature on this Agreement. By selecting \"I consent to use electronic signatures\" using any device, means or action, you consent to the legally binding terms and conditions of this Agreement. You further agree that your signature on this document (hereafter referred to as your \"E-Signature\") is as valid as if you signed the document in writing. You also agree that no certification authority or other third party verification is necessary to validate your E-Signature, and that the lack of such certification or third party verification will not in any way affect the enforceability of your E-Signature or any resulting agreement between you and", companyName, " or between you and a customer of ", companyName, "."] })] }));
};
exports.ESignatureTerms = ESignatureTerms;
const SignatureInput = ({ value, field, autoFocus, isSinglePage, enduser, onChange, form }) => {
    var _a, _b, _d, _e, _f;
    // see NumberInput: autoFocus only in the one-question-at-a-time wizard, default unchanged (true) for
    // callers that pass neither flag
    const resolvedAutoFocus = autoFocus !== null && autoFocus !== void 0 ? autoFocus : !isSinglePage;
    const prefill = (((_a = field.options) === null || _a === void 0 ? void 0 : _a.prefillSignature) && (enduser === null || enduser === void 0 ? void 0 : enduser.fname) && enduser.lname
        ? `${enduser.fname} ${enduser.lname}`
        : undefined);
    const handleConsentChange = () => {
        var _a, _b;
        var _d, _e;
        const newConsent = !(value === null || value === void 0 ? void 0 : value.signed);
        onChange({
            pdfAttachment: (_a = field.options) === null || _a === void 0 ? void 0 : _a.pdfAttachment,
            fullName: (_e = (_d = value === null || value === void 0 ? void 0 : value.fullName) !== null && _d !== void 0 ? _d : prefill) !== null && _e !== void 0 ? _e : '',
            signed: newConsent,
            url: (_b = field.options) === null || _b === void 0 ? void 0 : _b.signatureUrl,
        }, field.id);
    };
    const handleNameChange = (newName) => {
        var _a, _b;
        var _d;
        onChange({
            pdfAttachment: (_a = field.options) === null || _a === void 0 ? void 0 : _a.pdfAttachment,
            signed: (_d = value === null || value === void 0 ? void 0 : value.signed) !== null && _d !== void 0 ? _d : false,
            fullName: newName,
            url: (_b = field.options) === null || _b === void 0 ? void 0 : _b.signatureUrl,
        }, field.id);
    };
    // the document frame and link render only for an absolute https:// address, and render exactly it
    const signatureUrl = (_b = field.options) === null || _b === void 0 ? void 0 : _b.signatureUrl;
    const documentUrl = !((_d = field.options) === null || _d === void 0 ? void 0 : _d.pdfAttachment) && (0, utilities_1.is_https_embed_url)(signatureUrl) ? signatureUrl : undefined;
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", children: [((_e = field.options) === null || _e === void 0 ? void 0 : _e.pdfAttachment) &&
                (0, jsx_runtime_1.jsx)(exports.PdfViewer, { url: (0, utilities_1.getPublicFileURL)({ businessId: field.businessId, name: field.options.pdfAttachment }) }), documentUrl &&
                (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", sx: { mb: 2 }, children: [(0, jsx_runtime_1.jsx)("iframe", { src: documentUrl, style: {
                                border: 'none',
                                height: 400,
                                width: '100%',
                                marginBottom: '5px'
                            } }), (0, jsx_runtime_1.jsx)("a", { href: documentUrl, target: "_blank", rel: "noopener noreferrer", children: (0, __1.form_display_text_for_language)(form, "View document in new tab") })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, xs: 12, children: [(0, jsx_runtime_1.jsx)(material_1.Checkbox, { style: { margin: 0, marginTop: 5, padding: 0, paddingRight: 3 }, color: "primary", checked: !!(value === null || value === void 0 ? void 0 : value.signed), onClick: () => handleConsentChange(), inputProps: { 'aria-label': 'consent to e-signature checkbox' } }), (0, jsx_runtime_1.jsxs)(material_1.Typography, { component: "span", style: { position: 'relative', top: 5, left: 2 }, children: [(0, __1.form_display_text_for_language)(form, "I consent to use"), " ", (0, jsx_runtime_1.jsxs)("a", { href: `/e-signature-terms?name=${((_f = field.options) === null || _f === void 0 ? void 0 : _f.esignatureTermsCompanyName) || ''}`, target: "_blank", rel: "noopener noreferrer", children: [" ", (0, __1.form_display_text_for_language)(form, "electronic signatures"), " "] })] })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, xs: 12, style: { marginTop: 12 }, children: [(0, jsx_runtime_1.jsx)(material_1.TextField, { disabled: !(value === null || value === void 0 ? void 0 : value.signed), autoFocus: resolvedAutoFocus, style: { width: '100%' }, size: "small", "aria-label": (0, __1.form_display_text_for_language)(form, "Full Name"), value: value === null || value === void 0 ? void 0 : value.fullName, placeholder: prefill || (0, __1.form_display_text_for_language)(form, "Full Name"), variant: "outlined", onChange: e => handleNameChange(e.target.value), InputProps: exports.defaultInputProps }), (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "primary", style: { fontSize: 15, marginTop: 2 }, children: (0, __1.form_display_text_for_language)(form, "Enter your legal full name to complete the signature") })] })] }));
};
exports.SignatureInput = SignatureInput;
const formatBytes = (bytes) => {
    if (bytes === 0)
        return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};
async function convertHEIC(file) {
    // get image as blob url
    let blobURL = (typeof file === 'string' ? file : URL.createObjectURL(file));
    // convert "fetch" the new blob url
    let blobRes = await fetch(blobURL);
    // convert response to blob
    let blob = await blobRes.blob();
    // convert to PNG - response is blob
    let conversionResult = await (0, heic2any_1.default)({ blob });
    // convert to blob url
    var url = URL.createObjectURL(Array.isArray(conversionResult) ? conversionResult[0] : conversionResult);
    return url;
}
;
const value_is_image = (f) => { var _a; return (_a = f === null || f === void 0 ? void 0 : f.type) === null || _a === void 0 ? void 0 : _a.includes('image'); };
const fileMatchesValidTypes = (file, validFileTypes) => {
    if (!(validFileTypes === null || validFileTypes === void 0 ? void 0 : validFileTypes.length))
        return true;
    if (!file.type)
        return false;
    return !!validFileTypes.find(t => file.type.includes(t.toLowerCase()));
};
const ExistingFilePicker = ({ enduserId, excludedSecureNames, validFileTypes, onSelect, form, label }) => {
    const session = (0, __1.useResolvedSession)();
    const isEnduserSession = session.type === 'enduser';
    const [, { filtered: getFiltered }] = (0, __1.useFiles)({
        loadFilter: { enduserId },
        dontFetch: !enduserId || isEnduserSession,
    });
    const filesLoading = getFiltered(e => (!!enduserId) && (e.enduserId === enduserId));
    const filtered = (0, react_2.useMemo)(() => {
        if (!(0, __1.value_is_loaded)(filesLoading))
            return [];
        return filesLoading.value.filter(f => (!!f.confirmedAt
            && fileMatchesValidTypes(f, validFileTypes)
            && !(excludedSecureNames === null || excludedSecureNames === void 0 ? void 0 : excludedSecureNames.includes(f.secureName))));
    }, [filesLoading, validFileTypes, excludedSecureNames]);
    // Only available in User (staff) sessions — endusers must upload.
    if (isEnduserSession)
        return null;
    if (!enduserId)
        return null;
    if (filtered.length === 0)
        return null;
    return ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { mt: 1 }, children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { size: "small", options: filtered, getOptionLabel: f => f.name, renderOption: (props, option) => ((0, react_1.createElement)("li", { ...props, key: option.id },
                (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontSize: 14 }, children: option.name }), option.timestamp && ((0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontSize: 12, color: '#666' }, children: new Date(option.timestamp).toLocaleDateString() }))] }))), onChange: (_, value) => {
                if (value)
                    onSelect(value);
            }, value: null, blurOnSelect: true, clearOnBlur: true, renderInput: params => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, label: label || (0, __1.form_display_text_for_language)(form, "Or select an existing file from this patient") })) }) }));
};
exports.ExistingFilePicker = ExistingFilePicker;
const FileInput = ({ value, onChange, field, existingFileName, uploadingFiles, handleFileUpload, setUploadingFiles, form, enduserId, onSelectExistingFile }) => {
    var _a, _b;
    const [error, setError] = (0, react_2.useState)('');
    const { getRootProps, getInputProps, isDragActive } = (0, react_dropzone_1.useDropzone)({
        onDrop: (0, react_2.useCallback)((acceptedFiles) => {
            var _a, _b, _d, _e;
            const file = acceptedFiles.pop();
            if (!file)
                return;
            if (((_a = field.options) === null || _a === void 0 ? void 0 : _a.maxFileSize) && file.size > field.options.maxFileSize) {
                return setError(`File size must be less than ${formatBytes(field.options.maxFileSize)}`);
            }
            if ((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes) === null || _d === void 0 ? void 0 : _d.length) {
                const match = field.options.validFileTypes.find(t => file.type.includes(t.toLowerCase()));
                if (!match) {
                    return setError(`File must have type: ${field.options.validFileTypes.join(', ')}`);
                }
            }
            setError('');
            onChange(file, field.id);
            if (((_e = field.options) === null || _e === void 0 ? void 0 : _e.autoUploadFiles) && handleFileUpload) {
                setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(fs => [...fs, { fieldId: field.id }]);
                handleFileUpload(file, field.id)
                    .finally(() => setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(fs => fs.filter(f => f.fieldId !== field.id)));
            }
        }, [onChange, (_a = field.options) === null || _a === void 0 ? void 0 : _a.validFileTypes, handleFileUpload, setUploadingFiles]),
    });
    const [preview, setPreview] = (0, react_2.useState)('');
    (0, react_2.useEffect)(() => {
        if (!value_is_image(value))
            return;
        if ((value.type.includes('heif') || value.type.includes('heic'))) {
            convertHEIC(value).then(setPreview).catch(console.error);
            return;
        }
        try {
            setPreview(URL.createObjectURL(value));
        }
        catch (err) {
            console.error(err);
        }
    }, [value]);
    if (uploadingFiles === null || uploadingFiles === void 0 ? void 0 : uploadingFiles.find(f => f.fieldId === field.id)) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, ...getRootProps(), sx: {
                    width: "100%",
                    border: "1px dashed #000000",
                    borderRadius: 10,
                    padding: (preview && !isDragActive) ? 0 : 6,
                    '&:hover': {
                        border: `1px solid ${constants_1.PRIMARY_HEX}`,
                        cursor: 'pointer',
                    }
                }, alignItems: "center", justifyContent: "center", children: [(0, jsx_runtime_1.jsx)("input", { ...getInputProps({ multiple: false }) }), (0, jsx_runtime_1.jsx)("p", { children: isDragActive ? "Drop to select file"
                            : value
                                ? (preview
                                    ? (0, jsx_runtime_1.jsx)("img", { src: preview, style: { paddingLeft: '10%', width: '80%', maxHeight: 200 } })
                                    : `${(0, utilities_1.truncate_string)(value.name, { length: 30, showEllipsis: true })} selected!`)
                                : (0, utilities_1.capture_is_supported)()
                                    ? ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(AddPhotoAlternate_1.default, { color: "primary" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontSize: 14, textAlign: 'center' }, children: (0, __1.form_display_text_for_language)(form, "Select file or take picture") }) })] }))
                                    : (0, __1.form_display_text_for_language)(form, "Select a File") })] }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, alignSelf: "center", sx: { mt: 0.5 }, children: (!(value === null || value === void 0 ? void 0 : value.name) && existingFileName) &&
                    (0, jsx_runtime_1.jsxs)(material_1.Typography, { children: [existingFileName, " selected!"] }) }), !value && onSelectExistingFile && ((0, jsx_runtime_1.jsx)(exports.ExistingFilePicker, { enduserId: enduserId, validFileTypes: (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes, form: form, onSelect: file => {
                    setError('');
                    onSelectExistingFile({ secureName: file.secureName, name: file.name, type: file.type });
                } })), error &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, alignSelf: "center", sx: { mt: 0.5 }, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: error }) })] }));
};
exports.FileInput = FileInput;
const safe_create_url = (file) => {
    try {
        return URL.createObjectURL(file);
    }
    catch (err) {
        console.error('safe_create_url error:', err);
        return null;
    }
};
exports.safe_create_url = safe_create_url;
const FilesInput = ({ value, onChange, field, existingFileName, uploadingFiles, handleFileUpload, setUploadingFiles, form, enduserId, existingSelections, onSelectExistingFile, onRemoveExistingFile }) => {
    var _a, _b;
    const [error, setError] = (0, react_2.useState)('');
    const safeExistingSelections = Array.isArray(existingSelections) ? existingSelections : undefined;
    const excludedSecureNames = (0, react_2.useMemo)(() => (safeExistingSelections === null || safeExistingSelections === void 0 ? void 0 : safeExistingSelections.map(s => s.secureName)), [safeExistingSelections]);
    const { getRootProps, getInputProps, isDragActive } = (0, react_dropzone_1.useDropzone)({
        onDrop: (0, react_2.useCallback)(async (acceptedFiles) => {
            var _a, _b, _d;
            setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(fs => [...fs, { fieldId: field.id }]);
            for (const file of acceptedFiles) {
                if ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.validFileTypes) === null || _b === void 0 ? void 0 : _b.length) {
                    const match = field.options.validFileTypes.find(t => file.type.includes(t.toLowerCase()));
                    if (!match) {
                        return setError(`File must have type: ${field.options.validFileTypes.join(', ')}`);
                    }
                }
                if (((_d = field.options) === null || _d === void 0 ? void 0 : _d.autoUploadFiles) && handleFileUpload) {
                    await handleFileUpload(file, field.id).catch(console.error);
                }
            }
            setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(fs => fs.filter(f => f.fieldId !== field.id));
            setError('');
            onChange([...(value !== null && value !== void 0 ? value : []), ...acceptedFiles], field.id);
        }, [onChange, value, (_a = field.options) === null || _a === void 0 ? void 0 : _a.validFileTypes, handleFileUpload, setUploadingFiles]),
    });
    const previews = (0, react_2.useMemo)(() => ((value !== null && value !== void 0 ? value : []).map(v => {
        return value_is_image(v) ? (0, exports.safe_create_url)(v) : null;
    })), [value]);
    if (uploadingFiles === null || uploadingFiles === void 0 ? void 0 : uploadingFiles.find(f => f.fieldId === field.id)) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, ...getRootProps(), sx: {
                    width: "100%",
                    border: "1px dashed #000000",
                    borderRadius: 10,
                    padding: 2,
                    '&:hover': {
                        border: `1px solid ${constants_1.PRIMARY_HEX}`,
                        cursor: 'pointer',
                    }
                }, alignItems: "center", justifyContent: "center", children: [(0, jsx_runtime_1.jsx)("input", { ...getInputProps({ multiple: false }) }), (0, jsx_runtime_1.jsx)("p", { children: isDragActive
                            ? (0, __1.form_display_text_for_language)(form, "Drop to select files")
                            : (0, utilities_1.capture_is_supported)()
                                ? ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(AddPhotoAlternate_1.default, { color: "primary" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontSize: 14, textAlign: 'center' }, children: (0, __1.form_display_text_for_language)(form, "Select files or take pictures") }) })] }))
                                : (0, __1.form_display_text_for_language)(form, "Select Files") })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", sx: { overflowY: 'auto', maxHeight: '250px', mt: 1 }, wrap: "nowrap", children: [value === null || value === void 0 ? void 0 : value.map((file, i) => {
                        var _a;
                        return ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { mt: 0.5 }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { mr: 1 }, children: file.name }), ((_a = file.type) === null || _a === void 0 ? void 0 : _a.includes('image')) && previews[i] &&
                                                    (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)("img", { src: previews[i], style: { maxWidth: '45%', maxHeight: 80, height: '100%' } }) })] }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { label: (0, __1.form_display_text_for_language)(form, "Remove"), Icon: icons_material_1.Delete, onClick: () => onChange(value.filter((f, _i) => i !== _i), field.id) }) })] }) }, i));
                    }), safeExistingSelections === null || safeExistingSelections === void 0 ? void 0 : safeExistingSelections.map((selection, i) => ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { mt: 0.5 }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { mr: 1 }, children: selection.name }) }), onRemoveExistingFile &&
                                    (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { label: (0, __1.form_display_text_for_language)(form, "Remove"), Icon: icons_material_1.Delete, onClick: () => onRemoveExistingFile(selection.secureName) }) })] }) }, `existing-${selection.secureName}-${i}`)))] }), onSelectExistingFile && ((0, jsx_runtime_1.jsx)(exports.ExistingFilePicker, { enduserId: enduserId, excludedSecureNames: excludedSecureNames, validFileTypes: (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes, form: form, onSelect: file => {
                    setError('');
                    onSelectExistingFile({ secureName: file.secureName, name: file.name, type: file.type });
                } })), error &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, alignSelf: "center", sx: { mt: 0.5 }, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: error }) })] }));
};
exports.FilesInput = FilesInput;
const multipleChoiceItemSx = {
    border: '1px solid #888888',
    py: 0.25,
    borderRadius: 2.5,
    mb: 0.5,
    cursor: 'pointer',
    // Gated to devices with a real hover: touch browsers keep :hover on the last tapped element ("sticky hover"),
    // which made an unselected option look pre-selected after auto-advance (CU-1dfjxwv6pxa)
    '@media (hover: hover)': {
        '&:hover': {
            backgroundColor: '#f0f0f0',
        },
    },
};
const MultipleChoiceInput = ({ field, form, value: _value, onChange, responses, enduser }) => {
    var _a;
    const value = typeof _value === 'string' ? [_value] : _value; // if loading existingResponses, allows them to be a string
    const { choices, radio, other, optionDetails } = field.options;
    const [expandedDescriptions, setExpandedDescriptions] = (0, react_2.useState)({});
    // current other string
    const enteringOtherStringRef = react_2.default.useRef(''); // if typing otherString as prefix of a checkbox value, don't auto-select
    const otherString = (_a = value === null || value === void 0 ? void 0 : value.find(v => { var _a; return v === enteringOtherStringRef.current || !((_a = (choices !== null && choices !== void 0 ? choices : [])) === null || _a === void 0 ? void 0 : _a.find(c => c === v)); })) !== null && _a !== void 0 ? _a : '';
    // Conditional visibility for choices
    const { visibleChoices, handleChange } = (0, hooks_1.useConditionalChoices)({
        choices,
        optionDetails,
        responses: responses,
        enduser,
        form,
        onChange,
        fieldId: field.id,
        otherString,
    });
    const getDescriptionForChoice = (0, react_2.useCallback)((choice) => {
        var _a;
        return (_a = optionDetails === null || optionDetails === void 0 ? void 0 : optionDetails.find(detail => detail.option === choice)) === null || _a === void 0 ? void 0 : _a.description;
    }, [optionDetails]);
    const toggleDescription = (0, react_2.useCallback)((index) => {
        setExpandedDescriptions(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    }, []);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", children: [radio
                ? ((0, jsx_runtime_1.jsxs)(material_1.FormControl, { fullWidth: true, children: [(0, jsx_runtime_1.jsx)(material_1.FormLabel, { id: `radio-group-${field.id}-label`, children: (0, __1.form_display_text_for_language)(form, "Select One") }), (0, jsx_runtime_1.jsx)(material_1.RadioGroup, { "aria-labelledby": `radio-group-${field.id}-label`, defaultValue: "female", name: `radio-group-${field.id}`, children: visibleChoices.map((c, i) => {
                                const description = getDescriptionForChoice(c);
                                const hasDescription = !!description;
                                const isExpanded = expandedDescriptions[i];
                                return ((0, jsx_runtime_1.jsxs)(material_1.Box, { sx: { width: '100%' }, children: [(0, jsx_runtime_1.jsx)(material_1.Box, { sx: { display: 'flex', alignItems: 'center', width: '100%' }, children: (0, jsx_runtime_1.jsx)(material_1.FormControlLabel, { sx: { ...multipleChoiceItemSx, flex: 1, marginLeft: '0px' }, checked: !!(value === null || value === void 0 ? void 0 : value.includes(c)) && c !== otherString, control: (0, jsx_runtime_1.jsx)(material_1.Radio, { onClick: () => handleChange((value === null || value === void 0 ? void 0 : value.includes(c)) ? [] : [c], field.id) }), label: (0, jsx_runtime_1.jsxs)(material_1.Box, { sx: { display: 'flex', alignItems: 'center', width: '100%' }, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { component: "span", sx: { flex: 1 }, children: c }), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.IconButton, { size: "small", onClick: (e) => {
                                                                e.stopPropagation();
                                                                toggleDescription(i);
                                                            }, sx: {
                                                                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                                                transition: 'transform 0.2s',
                                                                ml: 1
                                                            }, children: (0, jsx_runtime_1.jsx)(icons_material_1.ExpandMore, { fontSize: "small" }) }))] }) }) }), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.Collapse, { in: isExpanded, children: (0, jsx_runtime_1.jsx)(material_1.Box, { sx: { pl: '42px', pr: 2, pb: 1 }, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "text.secondary", children: description }) }) }))] }, `${field.id}-${i}`));
                            }) })] })) : (visibleChoices.map((c, i) => {
                const description = getDescriptionForChoice(c);
                const hasDescription = !!description;
                const isExpanded = expandedDescriptions[i];
                return ((0, jsx_runtime_1.jsx)(material_1.Grid, { xs: 12, children: (0, jsx_runtime_1.jsxs)(material_1.Box, { sx: { width: '100%' }, children: [(0, jsx_runtime_1.jsxs)(material_1.Box, { sx: {
                                    ...multipleChoiceItemSx,
                                    display: 'flex',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    width: '100%'
                                }, onClick: (e) => {
                                    var _a, _b, _d, _e;
                                    // Don't trigger selection if clicking on the expand button
                                    if (e.target.closest('.expand-button')) {
                                        return;
                                    }
                                    handleChange(((value === null || value === void 0 ? void 0 : value.includes(c))
                                        ? ((radio || ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.radioChoices) === null || _b === void 0 ? void 0 : _b.includes(c)))
                                            ? []
                                            : value.filter(v => v !== c))
                                        : ((radio || ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.radioChoices) === null || _e === void 0 ? void 0 : _e.includes(c)))
                                            ? [c]
                                            : [...(value !== null && value !== void 0 ? value : []).filter(x => { var _a, _b; return !((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.radioChoices) === null || _b === void 0 ? void 0 : _b.includes(x)); }), c])), field.id);
                                }, children: [(0, jsx_runtime_1.jsx)(material_1.Checkbox, { color: "primary", checked: !!(value === null || value === void 0 ? void 0 : value.includes(c)) && c !== otherString, inputProps: { 'aria-label': 'primary checkbox' } }), (0, jsx_runtime_1.jsx)(material_1.Typography, { component: "span", sx: { flex: 1 }, children: c }), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.IconButton, { className: "expand-button", size: "small", onClick: (e) => {
                                            e.stopPropagation();
                                            toggleDescription(i);
                                        }, sx: {
                                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                            transition: 'transform 0.2s',
                                            ml: 1
                                        }, children: (0, jsx_runtime_1.jsx)(icons_material_1.ExpandMore, { fontSize: "small" }) }))] }), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.Collapse, { in: isExpanded, children: (0, jsx_runtime_1.jsx)(material_1.Box, { sx: { pl: '42px', pr: 2, pb: 1 }, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "text.secondary", children: description }) }) }))] }) }, `${field.id}-${i}`));
            })), other &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, children: (0, jsx_runtime_1.jsx)(material_1.TextField // className={classes.textField}
                    , { InputProps: { sx: { borderRadius: 2.5 } }, sx: { width: radio ? `calc(100% - 15px)` : '100%' }, size: "small", "aria-label": (0, __1.form_display_text_for_language)(form, "Other"), value: otherString, placeholder: (0, __1.form_display_text_for_language)(form, "Other"), variant: "outlined", 
                        // onClick={() => !otherChecked && handleOtherChecked()} // allow click to enable when disabled
                        onChange: e => {
                            enteringOtherStringRef.current = e.target.value;
                            handleChange((radio
                                ? (e.target.value.trim()
                                    ? [e.target.value]
                                    : [])
                                : (e.target.value.trim()
                                    // remove existing other string (if exists) and append new one
                                    ? [...(value !== null && value !== void 0 ? value : []).filter(v => v !== otherString), e.target.value]
                                    : (value !== null && value !== void 0 ? value : []).filter(v => v !== otherString))), field.id);
                        } }) })] }));
};
exports.MultipleChoiceInput = MultipleChoiceInput;
// Helper to emit GTM purchase event for Stripe payments (single source of truth)
const emitStripePurchaseEvent = (field, purchase) => {
    var _a;
    const dollars = Number((purchase.amount / 100).toFixed(2)); // NB: /100 assumes a 2-decimal currency
    (0, utilities_1.emit_gtm_event)({
        event: 'form_purchase',
        productIds: ((_a = field.options) === null || _a === void 0 ? void 0 : _a.productIds) || [],
        fieldId: field.id,
        value: dollars,
        currency: (purchase.currency || 'USD').toUpperCase(),
        purchaseName: purchase.name || '',
        purchaseCost: dollars,
    });
};
/** A Stripe question's custom price message with every {{PRICE}} replaced by `amount` (in cents) as dollars */
const fill_stripe_custom_price_message = (message, amount) => (message.replaceAll('{{PRICE}}', `$${(amount / 100).toFixed(2)}`));
exports.fill_stripe_custom_price_message = fill_stripe_custom_price_message;
const StripeInput = ({ field, value, onChange, setCustomerId, enduserId, form, responses, enduser }) => {
    var _a, _b, _d, _e, _f, _g;
    const session = (0, __1.useResolvedSession)();
    const [clientSecret, setClientSecret] = (0, react_2.useState)('');
    const [businessName, setBusinessName] = (0, react_2.useState)('');
    const [isCheckout, setIsCheckout] = (0, react_2.useState)(false);
    const [stripePromise, setStripePromise] = (0, react_2.useState)();
    const [answertext, setAnswertext] = (0, react_2.useState)('');
    // separate from answertext: only populated when the form opts in (Form.sendProductNamesToGTM), so
    // product/medication titles reach the GTM purchase event only when explicitly enabled
    const [gtmPurchaseName, setGtmPurchaseName] = (0, react_2.useState)('');
    // set only when the server reports an amount for a real charge, which is what gates the GTM purchase event
    const [purchase, setPurchase] = (0, react_2.useState)();
    const [error, setError] = (0, react_2.useState)('');
    const [selectedProducts, setSelectedProducts] = (0, react_2.useState)([]);
    const [showProductSelection, setShowProductSelection] = (0, react_2.useState)(false);
    const [availableProducts, setAvailableProducts] = (0, react_2.useState)([]);
    const [loadingProducts, setLoadingProducts] = (0, react_2.useState)(false);
    // Compute visible products based on conditional logic
    const visibleProducts = (0, react_2.useMemo)(() => {
        if (!showProductSelection || availableProducts.length === 0) {
            return availableProducts;
        }
        return availableProducts.filter(product => {
            var _a, _b;
            // Find condition for this product
            const productCondition = (_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.productConditions) === null || _b === void 0 ? void 0 : _b.find(c => c.productId === product._id);
            // If no condition defined, show by default
            if (!(productCondition === null || productCondition === void 0 ? void 0 : productCondition.showCondition) || (0, utilities_1.object_is_empty)(productCondition.showCondition)) {
                return true;
            }
            // Evaluate condition against current form responses
            return (0, utilities_1.responses_satisfy_conditions)(responses || [], productCondition.showCondition, {
                dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
                gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
                state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
                form,
                activeResponses: responses,
            });
        });
    }, [availableProducts, (_a = field.options) === null || _a === void 0 ? void 0 : _a.productConditions, responses, showProductSelection, enduser, form]);
    // Automatically deselect products that become hidden
    (0, react_2.useEffect)(() => {
        const visibleProductIds = visibleProducts.map(p => p._id);
        setSelectedProducts(prev => prev.filter(id => visibleProductIds.includes(id)));
    }, [visibleProducts]);
    const fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        var _a, _b, _d;
        if (fetchRef.current)
            return;
        if (value && ((_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.stripeCustomerId)) {
            return setCustomerId(c => { var _a; return c ? c : (_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.stripeCustomerId; }); // already paid or saved card
        }
        // Check if product selection mode is enabled
        if (((_b = field.options) === null || _b === void 0 ? void 0 : _b.stripeProductSelectionMode) && (((_d = field.options) === null || _d === void 0 ? void 0 : _d.productIds) || []).length > 1) {
            setShowProductSelection(true);
            setLoadingProducts(true);
            // Fetch product data with real-time Stripe pricing via proxy_read
            const productIds = (field.options.productIds || []).join(',');
            session.api.integrations.proxy_read({
                integration: 'Stripe',
                type: 'product-prices',
                id: productIds,
                query: field.options.stripeKey
            })
                .then(({ data }) => {
                setAvailableProducts(data.products || []);
                setLoadingProducts(false);
            })
                .catch((e) => {
                var _a, _b;
                console.error('Error loading product data:', e);
                const errorMessage = ((_b = (_a = e === null || e === void 0 ? void 0 : e.message) === null || _a === void 0 ? void 0 : _a.includes) === null || _b === void 0 ? void 0 : _b.call(_a, 'Stripe pricing error:'))
                    ? e.message.replace('Stripe pricing error: ', '')
                    : 'Failed to load product information from Stripe';
                setError(`Product configuration error: ${errorMessage}`);
                setLoadingProducts(false);
            });
            return;
        }
        fetchRef.current = true;
        session.api.form_responses.stripe_details({ fieldId: field.id, enduserId })
            .then(({ clientSecret, publishableKey, stripeAccount, businessName, customerId, isCheckout, answerText, amount, currency, gtmPurchaseName }) => {
            setAnswertext(answerText || '');
            setGtmPurchaseName(gtmPurchaseName || '');
            setPurchase(typeof amount === 'number' ? { amount, currency } : undefined);
            setIsCheckout(!!isCheckout);
            setClientSecret(clientSecret);
            setStripePromise((0, stripe_js_1.loadStripe)(publishableKey, { stripeAccount }));
            setBusinessName(businessName);
            setCustomerId(customerId);
        })
            .catch((e) => {
            console.error(e);
            if (typeof (e === null || e === void 0 ? void 0 : e.message) === 'string') {
                setError(e.message);
            }
        });
    }, [session, value, field.id, enduserId]);
    const cost = (showProductSelection
        ? selectedProducts.reduce((total, productId) => {
            var _a;
            const product = availableProducts.find(p => p._id === productId);
            if (product === null || product === void 0 ? void 0 : product.currentPrice) {
                return total + (product.currentPrice.amount || 0);
            }
            return total + (((_a = product === null || product === void 0 ? void 0 : product.cost) === null || _a === void 0 ? void 0 : _a.amount) || 0);
        }, 0)
        : 0 // Will be calculated by existing Stripe flow when not in selection mode
    );
    // blank (or whitespace-only) means no message at all
    const customPriceMessage = ((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.customPriceMessage) === null || _d === void 0 ? void 0 : _d.trim()) ? field.options.customPriceMessage : '';
    // The card form is only reached once product selection is over, so `cost` is 0 there. When the field has a
    // custom price message, fall back to the amount the server reported for the charge (Charge Immediately
    // PaymentIntent path; the SetupIntent path reports none). Without a custom message the card form is unchanged.
    const cardFormCost = (cost > 0 ? cost
        : (customPriceMessage && ((_e = field.options) === null || _e === void 0 ? void 0 : _e.chargeImmediately) && typeof (purchase === null || purchase === void 0 ? void 0 : purchase.amount) === 'number') ? purchase.amount
            : 0);
    // Emit the GTM purchase event from the payment success callbacks, so it fires exactly once per real charge
    const purchaseEmittedRef = (0, react_2.useRef)(false);
    const handlePaymentSuccess = (fallbackText) => {
        var _a;
        // purchase is only set when the server reported an amount for a real charge, so a saved card or a
        // misconfigured field (chargeImmediately with no products) doesn't emit
        if (((_a = field.options) === null || _a === void 0 ? void 0 : _a.chargeImmediately) && purchase && !purchaseEmittedRef.current) {
            purchaseEmittedRef.current = true;
            emitStripePurchaseEvent(field, { ...purchase, name: gtmPurchaseName });
        }
        onChange(answertext || fallbackText, field.id);
    };
    // Handle product selection step
    if (showProductSelection) {
        if (error) {
            return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 2, alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", variant: "h6", children: "Product Configuration Error" }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", sx: { textAlign: 'center' }, children: error }) })] }));
        }
        if (loadingProducts) {
            return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 2, alignItems: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {}) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { children: (0, __1.form_display_text_for_language)(form, "Loading product information...") }) })] }));
        }
        // Check if all products are filtered out by conditional logic
        if (visibleProducts.length === 0) {
            return ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, direction: "column", spacing: 2, alignItems: "center", children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "textSecondary", children: "No products are available based on your previous answers." }) }) }));
        }
        const isSingleSelection = ((_f = field.options) === null || _f === void 0 ? void 0 : _f.radio) === true;
        const handleProductSelection = (productId) => {
            if (isSingleSelection) {
                setSelectedProducts([productId]);
            }
            else {
                setSelectedProducts(prev => prev.includes(productId)
                    ? prev.filter(id => id !== productId)
                    : [...prev, productId]);
            }
        };
        const handleContinueToPayment = () => {
            if (selectedProducts.length === 0)
                return;
            setShowProductSelection(false);
            fetchRef.current = true;
            // Now fetch Stripe details with selected products
            session.api.form_responses.stripe_details({
                fieldId: field.id,
                enduserId,
                ...(selectedProducts.length > 0 && { selectedProductIds: selectedProducts }) // Pass selected products to Stripe checkout
            })
                .then(({ clientSecret, publishableKey, stripeAccount, businessName, customerId, isCheckout, answerText, amount, currency, gtmPurchaseName }) => {
                setAnswertext(answerText || '');
                setGtmPurchaseName(gtmPurchaseName || '');
                setPurchase(typeof amount === 'number' ? { amount, currency } : undefined);
                setIsCheckout(!!isCheckout);
                setClientSecret(clientSecret);
                setStripePromise((0, stripe_js_1.loadStripe)(publishableKey, { stripeAccount }));
                setBusinessName(businessName);
                setCustomerId(customerId);
            })
                .catch((e) => {
                console.error(e);
                if (typeof (e === null || e === void 0 ? void 0 : e.message) === 'string') {
                    setError(e.message);
                }
            });
        };
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 2, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "h6", children: ["Select Product", isSingleSelection ? '' : 's'] }) }), visibleProducts.map((product) => {
                    var _a, _b, _d;
                    // Use real-time Stripe pricing if available, fallback to Tellescope pricing
                    const price = product.currentPrice || product.cost;
                    const priceAmount = (price === null || price === void 0 ? void 0 : price.amount) || 0;
                    const priceCurrency = (price === null || price === void 0 ? void 0 : price.currency) || 'USD';
                    return ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.FormControlLabel, { control: isSingleSelection ? ((0, jsx_runtime_1.jsx)(material_1.Radio, { checked: selectedProducts.includes(product._id), onChange: () => handleProductSelection(product._id) })) : ((0, jsx_runtime_1.jsx)(material_1.Checkbox, { checked: selectedProducts.includes(product._id), onChange: () => handleProductSelection(product._id) })), label: (0, jsx_runtime_1.jsxs)(material_1.Box, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body1", fontWeight: "bold", children: product.title }), product.description && ((0, jsx_runtime_1.jsx)(material_1.Typography, { variant: "body2", color: "textSecondary", children: product.description })), (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "primary", children: ["$", (priceAmount / 100).toFixed(2), " ", priceCurrency.toUpperCase(), ((_a = product.currentPrice) === null || _a === void 0 ? void 0 : _a.isSubscription) && ((0, jsx_runtime_1.jsx)(material_1.Typography, { component: "span", variant: "caption", sx: { ml: 0.5 }, children: (0, utilities_1.format_stripe_subscription_interval)((_b = product.currentPrice) === null || _b === void 0 ? void 0 : _b.interval, (_d = product.currentPrice) === null || _d === void 0 ? void 0 : _d.interval_count) }))] })] }) }) }, product._id));
                }), customPriceMessage && selectedProducts.length > 0 &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { mt: 1 }, children: (0, exports.fill_stripe_custom_price_message)(customPriceMessage, cost) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", onClick: handleContinueToPayment, disabled: selectedProducts.length === 0, sx: { mt: 2 }, children: "Continue to Payment" }) })] }));
    }
    if (error) {
        return ((0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: error }));
    }
    if (value) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { ml: 1, fontSize: 20 }, children: ((_g = field.options) === null || _g === void 0 ? void 0 : _g.chargeImmediately) ? 'Your purchase was successful' : "Your payment details have been saved!" })] }));
    }
    if (!(clientSecret && stripePromise))
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    if (isCheckout && stripePromise)
        return ((0, jsx_runtime_1.jsx)(react_stripe_js_1.EmbeddedCheckoutProvider, { stripe: stripePromise, options: {
                clientSecret,
                onComplete: () => handlePaymentSuccess('Completed checkout'),
            }, children: (0, jsx_runtime_1.jsx)(react_stripe_js_1.EmbeddedCheckout, {}) }));
    return ((0, jsx_runtime_1.jsx)(react_stripe_js_1.Elements, { stripe: stripePromise, options: {
            clientSecret,
        }, children: (0, jsx_runtime_1.jsx)(StripeForm, { businessName: businessName, onSuccess: () => handlePaymentSuccess('Saved card details'), cost: cardFormCost, field: field, form: form }) }));
};
exports.StripeInput = StripeInput;
const StripeForm = ({ businessName, onSuccess, field, cost, form }) => {
    var _a, _b, _d;
    const stripe = (0, react_stripe_js_1.useStripe)();
    const elements = (0, react_stripe_js_1.useElements)();
    const [ready, setReady] = (0, react_2.useState)(false);
    const [errorMessage, setErrorMessage] = (0, react_2.useState)('');
    const handleSubmit = async (event) => {
        var _a;
        var _b;
        // We don't want to let default form submission happen here,
        // which would refresh the page.
        event === null || event === void 0 ? void 0 : event.preventDefault();
        if (!stripe || !elements) {
            // Stripe.js hasn't yet loaded.
            // Make sure to disable form submission until Stripe.js has loaded.
            return null;
        }
        const { error } = await (((_a = field.options) === null || _a === void 0 ? void 0 : _a.chargeImmediately) ? stripe.confirmPayment : stripe.confirmSetup)({
            //`Elements` instance that was used to create the Payment Element
            elements,
            confirmParams: {
                return_url: window.location.href,
            },
            redirect: 'if_required', //  ensures the redirect url won't be used, unless the Bank redirect payment type is enabled (it's not, just card)
        });
        if (error) {
            // This point will only be reached if there is an immediate error when
            // confirming the payment. Show error to your customer (for example, payment
            // details incomplete)
            setErrorMessage((_b = error === null || error === void 0 ? void 0 : error.message) !== null && _b !== void 0 ? _b : '');
        }
        else {
            onSuccess();
            // Your customer will be redirected to your `return_url`. For some payment
            // methods like iDEAL, your customer will be redirected to an intermediate
            // site first to authorize the payment, then redirected to the `return_url`.
        }
    };
    return ((0, jsx_runtime_1.jsxs)("form", { onSubmit: handleSubmit, children: [(0, jsx_runtime_1.jsx)(react_stripe_js_1.PaymentElement, { onReady: () => setReady(true), options: {
                    business: { name: businessName },
                } }), (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", color: "primary", type: "submit", sx: { mt: 1 }, disabled: !(stripe && ready), children: ((_a = field.options) === null || _a === void 0 ? void 0 : _a.chargeImmediately) ? (0, __1.form_display_text_for_language)(form, 'Make Payment') : (0, __1.form_display_text_for_language)(form, 'Save Payment Details') }), cost > 0 &&
                (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { mt: 0.5 }, children: ((_b = field.options) === null || _b === void 0 ? void 0 : _b.customPriceMessage)
                        ? (0, exports.fill_stripe_custom_price_message)(field.options.customPriceMessage, cost)
                        : `You will be charged $${(cost / 100).toFixed(2)} ${((_d = field.options) === null || _d === void 0 ? void 0 : _d.chargeImmediately) ? '' : 'on form submission'}` }), errorMessage &&
                (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", sx: { mt: 0.5 }, children: errorMessage })] }));
};
const Progress = ({ numerator, denominator, style }) => ((0, jsx_runtime_1.jsxs)(material_1.Box, { sx: { display: 'flex', alignItems: 'center', ...style }, children: [(0, jsx_runtime_1.jsx)(material_1.Box, { sx: { width: '100%', mr: 1 }, children: (0, jsx_runtime_1.jsx)(LinearProgress_1.default, { variant: "determinate", style: { height: '10px' }, value: (numerator / (denominator || 1)) * 100 }) }), (0, jsx_runtime_1.jsx)(material_1.Box, { sx: { minWidth: 35 }, children: (0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "body2", color: "text.secondary", children: [(numerator / (denominator || 1) * 100).toFixed(0), "%"] }) })] }));
exports.Progress = Progress;
const DropdownInput = ({ field, value, onChange }) => {
    var _a, _b, _d, _e, _f;
    var _g, _h;
    const [typing, setTyping] = (0, react_2.useState)('');
    // this should run only once, even if the field updates but the id is unchanged, otherwise will overwrite input
    const typingRef = (0, react_2.useRef)('');
    (0, react_2.useEffect)(() => {
        if (typingRef.current === field.id)
            return;
        typingRef.current = field.id;
        setTyping('');
    }, [field]);
    return ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, { id: field.id, style: { marginTop: 5 }, multiple: !((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio), freeSolo: !!((_b = field.options) === null || _b === void 0 ? void 0 : _b.other), value: ((_d = field.options) === null || _d === void 0 ? void 0 : _d.radio)
            ? ((_g = value === null || value === void 0 ? void 0 : value[0]) !== null && _g !== void 0 ? _g : '')
            : (value !== null && value !== void 0 ? value : []), onChange: (_, v) => (onChange((typeof v === 'string' || v === null) ? [v !== null && v !== void 0 ? v : ''] : v, field.id)), options: (_h = (_e = field.options) === null || _e === void 0 ? void 0 : _e.choices) !== null && _h !== void 0 ? _h : [], inputValue: ((_f = field.options) === null || _f === void 0 ? void 0 : _f.radio) && Array.isArray(value) && value[0]
            ? value[0]
            : typing, onInputChange: (e, value) => setTyping(value), renderInput: params => {
            var _a, _b;
            return (0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, onChange: e => {
                    var _a;
                    return ((((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio) && field.options.other)
                        ? onChange(e.target.value ? [e.target.value] : [], field.id)
                        : undefined);
                }, placeholder: field.placeholder
                    ? field.placeholder + ((!field.title && !field.isOptional) ? '*' : '')
                    : undefined, label: (!((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio) && ((_b = field.options) === null || _b === void 0 ? void 0 : _b.other))
                    ? "Press enter to save a custom value"
                    : '' });
        } }));
};
exports.DropdownInput = DropdownInput;
const choicesForDatabase = {};
const preventRefetch = {};
const LOAD_CHOICES_LIMIT = 500;
const MIN_SEARCH_CHARS = 3;
const SEARCH_DEBOUNCE_MS = 300;
const useDatabaseChoices = ({ databaseId = '', field, otherAnswers, searchQuery = '' }) => {
    var _a;
    var _b;
    const session = (0, __1.useResolvedSession)();
    const [isSearching, setIsSearching] = (0, react_2.useState)(false);
    const [searchResults, setSearchResults] = (0, react_2.useState)([]);
    const [initialLoadComplete, setInitialLoadComplete] = (0, react_2.useState)(false);
    const debouncedSearch = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS);
    // Load initial page on mount (only once, not recursively)
    const initialLoadRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        var _a, _b, _d;
        if (initialLoadRef.current)
            return;
        if (((_a = choicesForDatabase[databaseId]) === null || _a === void 0 ? void 0 : _a.done) || ((_d = (_b = choicesForDatabase[databaseId]) === null || _b === void 0 ? void 0 : _b.records) === null || _d === void 0 ? void 0 : _d.length)) {
            setInitialLoadComplete(true);
            return;
        }
        initialLoadRef.current = true;
        preventRefetch[databaseId + field.id] = true;
        session.api.form_fields.load_choices_from_database({
            fieldId: field.id,
            limit: LOAD_CHOICES_LIMIT,
            databaseId, // overrides fieldId, supports using Database question in Table Input
        })
            .then(({ choices: newChoices }) => {
            var _a;
            choicesForDatabase[databaseId] = {
                lastId: (_a = newChoices === null || newChoices === void 0 ? void 0 : newChoices[newChoices.length - 1]) === null || _a === void 0 ? void 0 : _a.id,
                records: newChoices.sort((c1, c2) => (label_for_database_record(field, c1)
                    .localeCompare(label_for_database_record(field, c2)))),
                done: true, // Don't load more pages automatically
            };
            setInitialLoadComplete(true);
        })
            .catch(err => {
            console.error(err);
            preventRefetch[databaseId + field.id] = false;
            setInitialLoadComplete(true); // Mark as complete even on error to avoid infinite loading
        });
    }, [session, field, databaseId]);
    // Handle debounced search
    const searchRef = (0, react_2.useRef)(debouncedSearch);
    (0, react_2.useEffect)(() => {
        const trimmed = debouncedSearch.trim();
        // If search is cleared, return to initial results
        if (!trimmed) {
            setSearchResults([]);
            setIsSearching(false);
            searchRef.current = debouncedSearch;
            return;
        }
        // Only search if meets minimum character requirement
        if (trimmed.length < MIN_SEARCH_CHARS) {
            setSearchResults([]);
            setIsSearching(false);
            return;
        }
        // Avoid duplicate searches
        if (searchRef.current === debouncedSearch)
            return;
        searchRef.current = debouncedSearch;
        setIsSearching(true);
        session.api.form_fields.load_choices_from_database({
            fieldId: field.id,
            limit: LOAD_CHOICES_LIMIT,
            databaseId,
            search: trimmed,
        })
            .then(({ choices: newChoices }) => {
            var _a;
            var _b;
            // Add search results to the same cache as initial load
            // This ensures selected search results persist even after search is cleared
            const existingRecords = (_b = (_a = choicesForDatabase[databaseId]) === null || _a === void 0 ? void 0 : _a.records) !== null && _b !== void 0 ? _b : [];
            const existingIds = new Set(existingRecords.map(r => r.id));
            const uniqueNewChoices = newChoices.filter(c => !existingIds.has(c.id));
            if (uniqueNewChoices.length > 0) {
                choicesForDatabase[databaseId] = {
                    ...choicesForDatabase[databaseId],
                    records: [...existingRecords, ...uniqueNewChoices].sort((c1, c2) => (label_for_database_record(field, c1)
                        .localeCompare(label_for_database_record(field, c2)))),
                    done: true, // Mark as done since we're not paginating search results
                };
            }
            setSearchResults(newChoices.sort((c1, c2) => (label_for_database_record(field, c1)
                .localeCompare(label_for_database_record(field, c2)))));
            setIsSearching(false);
        })
            .catch(err => {
            console.error(err);
            setIsSearching(false);
        });
    }, [session, field, databaseId, debouncedSearch]);
    const addChoice = (0, react_2.useCallback)((record) => {
        if (!choicesForDatabase[databaseId]) {
            choicesForDatabase[databaseId] = {
                done: false,
                records: [],
            };
        }
        choicesForDatabase[databaseId].records.push(record);
    }, [choicesForDatabase, databaseId]);
    // Use search results if searching, otherwise use cached initial results
    const activeChoices = debouncedSearch.trim().length >= MIN_SEARCH_CHARS
        ? searchResults
        : ((_b = (_a = choicesForDatabase[databaseId]) === null || _a === void 0 ? void 0 : _a.records) !== null && _b !== void 0 ? _b : []);
    return {
        addChoice,
        doneLoading: initialLoadComplete,
        isSearching,
        choices: [
            ...activeChoices,
            ...(otherAnswers || []).map(v => {
                var _a;
                return ({
                    id: v.text,
                    databaseId,
                    values: [{ label: ((_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseLabel) || '', type: 'Text', value: v.text }],
                });
            })
        ],
        minSearchChars: MIN_SEARCH_CHARS,
    };
};
const label_for_database_record = (field, record) => {
    var _a, _b, _d;
    var _e;
    if (!record)
        return '';
    const addedLabels = ((((_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseLabels) || [])
        .map(l => { var _a, _b; return (_b = (_a = record.values.find(v => v.label === l)) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString(); })
        .filter(v => v === null || v === void 0 ? void 0 : v.trim()));
    return (((_e = (_d = (_b = record.values.find(v => { var _a; return v.label === ((_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseLabel); })) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.toString()) !== null && _e !== void 0 ? _e : '')
        + (addedLabels.length
            ? ` (${addedLabels.join(', ')})`
            : ''));
};
const get_other_answers = (_value, typing) => {
    try {
        const existing = ((_value || [])
            .filter(v => typeof v === 'string' || v.recordId === v.text)
            .map(v => typeof v === 'string' ? { databaseId: '', recordId: v, text: v } : v));
        if (typing) {
            existing.push({ text: typing, databaseId: '', recordId: typing });
        }
        return existing;
    }
    catch (err) {
        console.error(err);
    }
    return [];
};
const DatabaseSelectInput = ({ AddToDatabase, field, value: _value, onChange, onDatabaseSelect, responses, size, disabled, enduser, inputProps }) => {
    var _a, _b, _d, _e, _f, _g, _h, _j;
    const [typing, setTyping] = (0, react_2.useState)('');
    const [open, setOpen] = (0, react_2.useState)(false);
    const selectedRecordsCache = (0, react_2.useRef)(new Map());
    const { addChoice, choices, doneLoading, isSearching, minSearchChars } = useDatabaseChoices({
        databaseId: (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseId,
        field,
        otherAnswers: get_other_answers(_value, ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.other) ? typing : undefined),
        searchQuery: typing,
    });
    const value = react_2.default.useMemo(() => {
        try {
            // if the value is a string (some single answer that was saved), make sure we coerce to array
            const __value = typeof _value === 'string' ? [_value] : _value;
            const result = [];
            for (const v of (__value !== null && __value !== void 0 ? __value : [])) {
                const recordId = typeof v === 'string' ? v : v.recordId;
                // First try to find in current choices
                const found = choices.find(c => c.id === recordId || (typeof v === 'string' && label_for_database_record(field, c) === v));
                if (found) {
                    // Update cache with found record
                    selectedRecordsCache.current.set(found.id, found);
                    result.push(found);
                }
                else if (recordId && selectedRecordsCache.current.has(recordId)) {
                    // Use cached record if not in current choices (e.g., during search)
                    result.push(selectedRecordsCache.current.get(recordId));
                }
            }
            return result;
        }
        catch (err) {
            console.error('Error resolving database answers for _value', err);
            return [];
        }
    }, [_value, choices, field]);
    const filterResponse = (0, react_2.useMemo)(() => {
        var _a, _b, _d, _e;
        return (((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.fieldId)
            ? (_e = (_d = responses.find(r => { var _a, _b; return r.fieldId === ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.fieldId); })) === null || _d === void 0 ? void 0 : _d.answer) === null || _e === void 0 ? void 0 : _e.value
            : undefined);
    }, [responses, (_d = field.options) === null || _d === void 0 ? void 0 : _d.databaseFilter]);
    // State filtering logic similar to Insurance component
    const addressQuestion = (0, react_2.useMemo)(() => responses === null || responses === void 0 ? void 0 : responses.find(r => {
        var _a;
        if (r.answer.type !== 'Address')
            return false;
        if (r.field.intakeField !== 'Address')
            return false;
        // make sure state is actually defined (in case of multiple address questions, where 1+ are blank)
        if (!((_a = r.answer.value) === null || _a === void 0 ? void 0 : _a.state))
            return false;
        return true;
    }), [responses]);
    const state = (0, react_2.useMemo)(() => {
        var _a, _b, _d, _e;
        return (((_a = field.options) === null || _a === void 0 ? void 0 : _a.filterByEnduserState)
            ? ((((_b = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _b === void 0 ? void 0 : _b.type) === 'Address' ? (_e = (_d = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _d === void 0 ? void 0 : _d.value) === null || _e === void 0 ? void 0 : _e.state : undefined) || (enduser === null || enduser === void 0 ? void 0 : enduser.state))
            : undefined);
    }, [enduser === null || enduser === void 0 ? void 0 : enduser.state, addressQuestion, (_e = field.options) === null || _e === void 0 ? void 0 : _e.filterByEnduserState]);
    const filteredChoicesWithPotentialDuplicates = (0, react_2.useMemo)(() => {
        var _a, _b;
        if (!choices)
            return [];
        if (!filterResponse)
            return choices;
        if (!((_b = (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.databaseLabel))
            if (!value || value.length === 0)
                return choices;
        return (choices
            .filter(c => {
            var _a;
            const v = (_a = c.values.find(_v => { var _a, _b; return _v.label === ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.databaseLabel); })) === null || _a === void 0 ? void 0 : _a.value;
            if (!v)
                return true;
            // use .text on r values to handle Database Select types as filter source (in addition to basic text and list of text)
            if (typeof v === 'object') {
                return !!(Object.values(v).find(oVal => (typeof oVal === 'string' || typeof oVal === 'number'
                    ? (Array.isArray(filterResponse)
                        ? filterResponse.find(r => r === oVal.toString() || (typeof r === 'object' && r.text === oVal))
                        : (typeof filterResponse === 'string' || typeof filterResponse === 'number')
                            ? filterResponse.toString() === oVal.toString()
                            : false)
                    : false)));
            }
            if (typeof v === 'string' || typeof v === 'number') {
                return !!(Array.isArray(filterResponse)
                    ? filterResponse.find(r => r === v.toString() || (typeof r === 'object' && r.text === v))
                    : (typeof filterResponse === 'string' || typeof filterResponse === 'number')
                        ? filterResponse.toString() === v.toString()
                        : (typeof filterResponse === 'object' && filterResponse.city === v.toString()) ? true
                            : (typeof filterResponse === 'object' && filterResponse.state === v.toString()) ? true
                                : (typeof filterResponse === 'object' && filterResponse.zipCode === v.toString()) ? true
                                    : false);
            }
            return false;
        }));
    }, [choices, filterResponse, (_f = field.options) === null || _f === void 0 ? void 0 : _f.databaseFilter, value]);
    // Apply state filtering as a secondary filter (doesn't modify existing logic)
    const stateFilteredChoices = (0, react_2.useMemo)(() => {
        var _a;
        if (!((_a = field.options) === null || _a === void 0 ? void 0 : _a.filterByEnduserState) || !state) {
            return filteredChoicesWithPotentialDuplicates;
        }
        return filteredChoicesWithPotentialDuplicates.filter(c => {
            var _a, _b;
            const recordState = ((_b = (_a = c.values.find(v => { var _a, _b; return ((_b = (_a = v.label) === null || _a === void 0 ? void 0 : _a.trim()) === null || _b === void 0 ? void 0 : _b.toLowerCase()) === 'state'; })) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString()) || '';
            return !recordState || recordState === state;
        });
    }, [filteredChoicesWithPotentialDuplicates, (_g = field.options) === null || _g === void 0 ? void 0 : _g.filterByEnduserState, state]);
    const filteredChoices = (0, react_2.useMemo)(() => {
        const filtered = [];
        const uniques = new Set([]);
        for (const c of stateFilteredChoices) {
            const text = label_for_database_record(field, c);
            if (uniques.has(text))
                continue; // duplicate found
            uniques.add(text);
            filtered.push(c);
        }
        return filtered;
    }, [field, stateFilteredChoices]);
    // Show placeholder when typing but below minimum search characters
    const charsNeeded = typing.trim().length > 0 && typing.trim().length < minSearchChars
        ? minSearchChars - typing.trim().length
        : 0;
    if (!doneLoading)
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Autocomplete, { id: field.id, freeSolo: false, size: size, componentsProps: { popper: { sx: { wordBreak: "break-word" } } }, options: filteredChoices, multiple: true, loading: isSearching, open: open, onOpen: () => setOpen(true), onClose: () => setOpen(false), getOptionLabel: o => (Array.isArray(o) // edge case
                    ? ''
                    : label_for_database_record(field, o)), value: value, disabled: disabled, onChange: (_, v) => {
                    var _a, _b, _d, _e;
                    var _f;
                    if (v.length && onDatabaseSelect) {
                        onDatabaseSelect(((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio)
                            ? [v[v.length - 1]] // if radio, only last selected
                            : v);
                    }
                    return onChange((!((_b = field.options) === null || _b === void 0 ? void 0 : _b.radio)
                        ? v.map(_v => {
                            var _a;
                            return ({
                                databaseId: (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseId,
                                recordId: _v.id,
                                text: label_for_database_record(field, _v),
                            });
                        })
                        : [{
                                databaseId: (_d = field.options) === null || _d === void 0 ? void 0 : _d.databaseId,
                                recordId: (_f = (_e = v[v.length - 1]) === null || _e === void 0 ? void 0 : _e.id) !== null && _f !== void 0 ? _f : '',
                                text: label_for_database_record(field, v[v.length - 1]),
                            }]), field.id);
                }, inputValue: typing, onInputChange: (e, v) => e && setTyping(v), renderInput: params => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: {
                        ...params.InputProps,
                        sx: (inputProps || exports.defaultInputProps).sx,
                        endAdornment: ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [isSearching ? (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { color: "inherit", size: 20 }) : null, params.InputProps.endAdornment] })),
                    }, placeholder: charsNeeded > 0 ? `Type ${charsNeeded} more character${charsNeeded > 1 ? 's' : ''} to search...` : undefined, helperText: charsNeeded > 0 ? `Type ${charsNeeded} more character${charsNeeded > 1 ? 's' : ''} to search` : undefined })), 
                // use custom Chip to ensure very long entries break properly (whitespace: normal)
                renderTags: (value, getTagProps) => value.map((value, index) => ((0, jsx_runtime_1.jsx)(material_1.Chip, { label: (0, jsx_runtime_1.jsx)(material_1.Typography, { style: { whiteSpace: 'normal' }, children: Array.isArray(value) ? '' : label_for_database_record(field, value) }), ...getTagProps({ index }), sx: { height: "100%", py: 0.5 } }))) }), AddToDatabase && ((_h = field === null || field === void 0 ? void 0 : field.options) === null || _h === void 0 ? void 0 : _h.allowAddToDatabase) && ((0, jsx_runtime_1.jsx)(AddToDatabase, { databaseId: (_j = field.options) === null || _j === void 0 ? void 0 : _j.databaseId, onAdd: addChoice }))] }));
};
exports.DatabaseSelectInput = DatabaseSelectInput;
let displayTermsCache = undefined;
const DRUGS_FOR_DISPLAY_TERM = {};
const RX_NORM_CODE_FOR_DRUG = {};
const NDC_CODES_FOR_RX_NORM_CODE = {};
const useMedications = ({ dontFetch }) => {
    const [displayTerms, setDisplayTerms] = (0, react_2.useState)(displayTermsCache);
    const fetchRef = (0, react_2.useRef)(displayTerms !== undefined);
    (0, react_2.useEffect)(() => {
        if (dontFetch)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        // thankfully, this endpoint has cache control, so repeated requests should fetch from disk anyway
        axios_1.default.get('https://rxnav.nlm.nih.gov/REST/displaynames.json')
            .then(result => {
            var _a, _b, _d;
            return setDisplayTerms({
                displayTermsList: {
                    term: ((_d = (_b = (_a = result.data) === null || _a === void 0 ? void 0 : _a.displayTermsList) === null || _b === void 0 ? void 0 : _b.term) === null || _d === void 0 ? void 0 : _d.filter((t) => {
                        try {
                            // parse out some of the not immediately useful / non-human-readable options
                            if (t.startsWith('('))
                                return false;
                            if (t.startsWith('.'))
                                return false;
                            if (!isNaN(parseInt(t.charAt(0))))
                                return false; // starts with a number
                            return true;
                        }
                        catch (err) {
                            return false;
                        }
                    }))
                }
            });
        })
            .catch(console.error);
    }, [dontFetch]);
    const getDrugsForDisplayTerm = (0, react_2.useCallback)(async (s) => {
        var _a, _b, _d, _e;
        const drugs = DRUGS_FOR_DISPLAY_TERM[s] || ((_e = (_d = (_b = (_a = (await axios_1.default.get(`https://rxnav.nlm.nih.gov/REST/drugs.json?name=${s}`))
            .data) === null || _a === void 0 ? void 0 : _a.drugGroup) === null || _b === void 0 ? void 0 : _b.conceptGroup) === null || _d === void 0 ? void 0 : _d.find((v) => v.conceptProperties)) === null || _e === void 0 ? void 0 : _e.conceptProperties);
        if (!DRUGS_FOR_DISPLAY_TERM[s]) {
            DRUGS_FOR_DISPLAY_TERM[s] = drugs; // cache for future lookups
        }
        return drugs;
    }, []);
    const getCodesForDrug = (0, react_2.useCallback)(async (s) => {
        var _a, _b, _d, _e, _f, _g;
        var _h;
        // console.log(
        //   (await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${s}&allsrc=1`)).data
        // )
        const rxNormCode = RX_NORM_CODE_FOR_DRUG[s] || ((_d = (_b = (_a = (await axios_1.default.get(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${s}&allsrc=1`))
            .data) === null || _a === void 0 ? void 0 : _a.idGroup) === null || _b === void 0 ? void 0 : _b.rxnormId) === null || _d === void 0 ? void 0 : _d[0]);
        RX_NORM_CODE_FOR_DRUG[s] = rxNormCode; // cache for future lookups
        // console.log(
        //   `https://rxnav.nlm.nih.gov/REST/rxcui/${rxNormCode}/ndcs.json`,
        //   (await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxNormCode}/ndcs.json`)).data
        // )
        const NDCs = NDC_CODES_FOR_RX_NORM_CODE[rxNormCode] || ((_h = (_g = (_f = (_e = (await axios_1.default.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxNormCode}/ndcs.json`))
            .data) === null || _e === void 0 ? void 0 : _e.ndcGroup) === null || _f === void 0 ? void 0 : _f.ndcList) === null || _g === void 0 ? void 0 : _g.ndc) !== null && _h !== void 0 ? _h : []);
        NDC_CODES_FOR_RX_NORM_CODE[rxNormCode] = NDCs; // cache for future lookups
        return {
            rxNormCode,
            NDCs,
        };
    }, []);
    if (displayTerms === undefined) {
        return {
            displayTerms: undefined,
            doneLoading: false,
            getDrugsForDisplayTerm,
            getCodesForDrug,
        };
    }
    return {
        displayTerms,
        doneLoading: true,
        getDrugsForDisplayTerm,
        getCodesForDrug,
    };
};
const filterOptions = (options, { inputValue }) => ((inputValue
    ? (options
        .filter(o => o.toLowerCase().includes(inputValue.toLowerCase()))
        // show shorter matches first (tends to promote exact match and simpler medications)
        .sort((v1, v2) => v1.length - v2.length)
    // .reverse()
    ) : (options))
    .slice(0, 100) // dramatic performance improvement (when not virtualized) to show a subset like this
);
const FDB_URL = "http://www.fdbhealth.com/";
const CanvasMedicationsInput = ({ field, value = [], onChange, form }) => {
    var _a;
    const session = (0, __1.useResolvedSession)();
    const [query, setQuery] = (0, react_2.useState)('');
    const [results, setResults] = (0, react_2.useState)([]);
    // if two Medications questions shown in a row, reset state
    (0, react_2.useEffect)(() => {
        setQuery('');
        setResults([]);
    }, [field.id]);
    const fetchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(() => {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        const t = setTimeout(() => {
            session.api.integrations
                .proxy_read({
                integration: constants_1.CANVAS_TITLE,
                type: 'medications',
                query,
            })
                .then((r) => {
                var _a;
                setResults((((_a = r.data) === null || _a === void 0 ? void 0 : _a.entry) || [])
                    .map(v => {
                    const fdbCode = v.resource.code.coding.find(c => c.system === FDB_URL);
                    return {
                        displayTerm: (fdbCode === null || fdbCode === void 0 ? void 0 : fdbCode.display) || '',
                        drugName: (fdbCode === null || fdbCode === void 0 ? void 0 : fdbCode.display) || '',
                        fdbCode: (fdbCode === null || fdbCode === void 0 ? void 0 : fdbCode.code) || '',
                    };
                }));
            });
        }, 200);
        return () => { clearTimeout(t); };
    }, [session, query, (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { multiple: true, value: value, options: results, style: { marginTop: 5 }, noOptionsText: query.length ? (0, __1.form_display_text_for_language)(form, 'No results found') : (0, __1.form_display_text_for_language)(form, 'Type to start search'), onChange: (e, v) => {
                        if (!v) {
                            return;
                        }
                        onChange(v, field.id);
                        setResults([]);
                    }, getOptionLabel: v => (0, utilities_1.first_letter_capitalized)(v.displayTerm), filterOptions: o => o, inputValue: query, onInputChange: (e, v) => e && setQuery(v), renderInput: (params) => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, required: !field.isOptional, size: "small", label: "", placeholder: (0, __1.form_display_text_for_language)(form, "Search medications...") })), renderTags: (value, getTagProps) => value.map((value, index) => ((0, jsx_runtime_1.jsx)(material_1.Chip, { label: (0, jsx_runtime_1.jsx)(material_1.Typography, { style: { whiteSpace: 'normal' }, children: value.displayTerm }), ...getTagProps({ index }), sx: { height: "100%", py: 0.5 } }))) }) }), (value || []).map((medication, i) => {
                var _a;
                return ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 0.75, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { noWrap: true, sx: { fontSize: 14 }, children: medication.drugName }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: { sx: exports.defaultInputProps.sx }, fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Medication instructions: how much you take, how often, and when"), value: ((_a = medication.dosage) === null || _a === void 0 ? void 0 : _a.description) || '', onChange: e => (onChange((value || []).map((v, _i) => i === _i
                                        ? { ...v, dosage: { ...v.dosage, description: e.target.value } }
                                        : v), field.id)) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 0.5 } }) })] }) }, i));
            })] }));
};
exports.CanvasMedicationsInput = CanvasMedicationsInput;
const MedicationsInput = ({ field, value, onChange, form, ...props }) => {
    var _a, _b;
    const { displayTerms, doneLoading, getCodesForDrug, getDrugsForDisplayTerm } = useMedications({
        dontFetch: ((_a = field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE
    });
    const [drugs, setDrugs] = (0, react_2.useState)({});
    // uncomment to load data after initial typing
    // const [query, setQuery] = useState('')
    // useEffect(() => {
    //   if (!value?.length) return
    //   Promise.all((value ?? []).map(v => (
    //     v.displayTerm ? getDrugsForDisplayTerm(v.displayTerm) : null
    //   )))
    //   .then(values => {
    //     const toSet: typeof drugs = {}
    //     values.forEach((v, i) => {
    //       toSet[value[i].displayTerm] = v ?? []
    //       if (!v?.length) {
    //         // drug is unknown, and previously looked-up NDCs and rxNormCode should be reset
    //         value[i].drugName = "Unknown"
    //         value[i].NDCs = []
    //         value[i].rxNormCode = ''
    //       }
    //     })
    //     setDrugs(toSet)
    //   })
    //   .catch(console.error)
    // }, [value, getDrugsForDisplayTerm])
    if (((_b = field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.CANVAS_TITLE) {
        return (0, jsx_runtime_1.jsx)(exports.CanvasMedicationsInput, { field: field, value: value, onChange: onChange, ...props });
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", sx: { mt: 2 }, children: [(value !== null && value !== void 0 ? value : []).map((v, i) => {
                var _a, _b, _d, _e;
                var _f, _g, _h, _j, _k, _l;
                return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: '100%' }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { freeSolo: false, multiple: false, loading: !doneLoading, options: 
                                                    // uncomment to load data after initial typing
                                                    // query.length === 0 ? [] :
                                                    ((_f = (_a = displayTerms === null || displayTerms === void 0 ? void 0 : displayTerms.displayTermsList) === null || _a === void 0 ? void 0 : _a.term) !== null && _f !== void 0 ? _f : []), 
                                                    // uncomment to load data after initial typing
                                                    // noOptionsText={query.length === 0 ? "Start typing..." : undefined}
                                                    // uncomment to load data after initial typing
                                                    // inputValue={query} onInputChange={(e, v) => setQuery(v)}
                                                    getOptionLabel: utilities_1.first_letter_capitalized, filterOptions: filterOptions, value: v.displayTerm, onChange: async (_, displayTerm) => {
                                                        const drugs = displayTerm ? await getDrugsForDisplayTerm(displayTerm) : null;
                                                        if (displayTerm) {
                                                            setDrugs((ds) => ({
                                                                ...ds,
                                                                [displayTerm]: drugs !== null && drugs !== void 0 ? drugs : [],
                                                            }));
                                                        }
                                                        onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                            ? {
                                                                ..._v,
                                                                displayTerm: displayTerm || '',
                                                                drugName: (drugs === null || drugs === void 0 ? void 0 : drugs.length) ? '' : "Unknown",
                                                                drugSynonym: '',
                                                                reasonForTaking: '',
                                                                dosage: {
                                                                    unit: '',
                                                                    value: '',
                                                                    quantity: '',
                                                                    frequency: '',
                                                                },
                                                                // reset these on new search term to avoid stale data
                                                                NDCs: [],
                                                                rxNormCode: '',
                                                            }
                                                            : _v)), field.id);
                                                    }, renderInput: params => (0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, required: !field.isOptional, label: (0, __1.form_display_text_for_language)(form, "Search"), size: "small", fullWidth: true }) }) }), v.displayTerm && v.drugName !== "Unknown" && !v.otherDrug &&
                                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { mt: 1.5 }, children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { freeSolo: false, options: drugs[v.displayTerm]
                                                            ? drugs[v.displayTerm].length
                                                                ? drugs[v.displayTerm]
                                                                : [{ name: 'Unknown', rxcui: '' }]
                                                            : [] // still loading
                                                        , multiple: false, getOptionLabel: d => (d === null || d === void 0 ? void 0 : d.synonym) ? d.synonym : ((d === null || d === void 0 ? void 0 : d.name) || ''), value: (_h = [...(_g = drugs[v.displayTerm]) !== null && _g !== void 0 ? _g : [], { name: "Unknown", rxcui: '' }]
                                                            .find(d => d.name === v.drugName)) !== null && _h !== void 0 ? _h : null, onChange: async (_, drug) => {
                                                            if (!drug)
                                                                return;
                                                            const info = (drug.name === 'Unknown'
                                                                ? await getCodesForDrug(v.displayTerm) // might get us a value, better than searching Unknown or keeping a prior value
                                                                : await getCodesForDrug(drug.name));
                                                            onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                                ? {
                                                                    ..._v,
                                                                    drugName: drug.name,
                                                                    drugSynonym: drug.synonym || '',
                                                                    ...info,
                                                                }
                                                                : _v)), field.id);
                                                        }, renderInput: params => (0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, required: !field.isOptional, label: (0, __1.form_display_text_for_language)(form, "Drug Select"), size: "small", fullWidth: true }) }) }), v.displayTerm && (v.drugName === "Unknown" || !v.drugName) &&
                                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { mt: 1 }, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, 'Other Drug'), fullWidth: true, size: "small", required: true, InputProps: exports.defaultInputProps, value: (_j = (_b = value === null || value === void 0 ? void 0 : value.find((v, _i) => _i === i)) === null || _b === void 0 ? void 0 : _b.otherDrug) !== null && _j !== void 0 ? _j : '', onChange: e => (onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                            ? {
                                                                ..._v,
                                                                otherDrug: e.target.value
                                                            }
                                                            : _v)), field.id)) }) }), v.displayTerm &&
                                                (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 1, sx: { mt: 0 }, children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, xs: 12, md: 6, children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { fontSize: 13.5 }, children: "Units (e.g. capsule, table, puff) per dose?" }), (0, jsx_runtime_1.jsx)(material_1.TextField, { type: "number", size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: (_d = v.dosage) === null || _d === void 0 ? void 0 : _d.quantity, onChange: e => onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                                        ? {
                                                                            ..._v,
                                                                            dosage: {
                                                                                ..._v.dosage,
                                                                                quantity: e.target.value,
                                                                            },
                                                                        }
                                                                        : _v)), field.id), 
                                                                    // hide arrows for number input, which continue to increase after initial press
                                                                    sx: {
                                                                        '& input[type=number]': {
                                                                            '-moz-appearance': 'textfield'
                                                                        },
                                                                        '& input[type=number]::-webkit-outer-spin-button': {
                                                                            '-webkit-appearance': 'none',
                                                                            margin: 0
                                                                        },
                                                                        '& input[type=number]::-webkit-inner-spin-button': {
                                                                            '-webkit-appearance': 'none',
                                                                            margin: 0
                                                                        }
                                                                    } })] }), (0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, xs: 12, md: 6, children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, { sx: { fontSize: 13.5 }, children: ["How many times per ", (0, jsx_runtime_1.jsx)("strong", { children: "day" }), "?"] }), (0, jsx_runtime_1.jsx)(StringSelector, { size: "small", options: ["1", "2", "3", "4", "5", "6", "As Needed"], value: (_k = (_e = v.dosage) === null || _e === void 0 ? void 0 : _e.frequency) !== null && _k !== void 0 ? _k : '', onChange: async (frequency) => {
                                                                        onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                                            ? {
                                                                                ..._v,
                                                                                dosage: {
                                                                                    ..._v.dosage,
                                                                                    frequency: frequency || ''
                                                                                }
                                                                            }
                                                                            : _v)), field.id);
                                                                    } })] })] }), v.displayTerm &&
                                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { mt: 1.25 }, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Reason for taking medication"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: (_l = v.reasonForTaking) !== null && _l !== void 0 ? _l : '', onChange: e => onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                            ? {
                                                                ..._v,
                                                                reasonForTaking: e.target.value,
                                                            }
                                                            : _v)), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "primary", sx: { textDecoration: 'underline', cursor: 'pointer' }, onClick: () => onChange((value !== null && value !== void 0 ? value : []).filter((_, _i) => i !== _i), field.id), children: (0, __1.form_display_text_for_language)(form, "Remove medication") }) }), window.location.origin.includes(':300') && i === 0 &&
                                                (0, jsx_runtime_1.jsxs)(material_1.Grid, { item: true, sx: { mt: 3 }, children: [(0, jsx_runtime_1.jsx)("strong", { children: "DEBUG:" }), " ", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("pre", { style: { wordWrap: 'break-word' }, children: JSON.stringify(value !== null && value !== void 0 ? value : {}, null, 2) })] }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { container: true }) })] }) }) }) }, i), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } }) })] }));
            }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Button, { color: "primary", variant: "outlined", onClick: () => onChange([...(value !== null && value !== void 0 ? value : []), { displayTerm: '', drugName: '' }], field.id), children: (0, __1.form_display_text_for_language)(form, "Add Medication") }) })] }));
};
exports.MedicationsInput = MedicationsInput;
const BelugaPatientPreferenceInput = ({ field, value: _value, onChange, form }) => {
    const value = Array.isArray(_value) ? _value : [];
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", sx: { mt: 2 }, children: [value.map((v, i) => {
                var _a, _b, _d, _e, _f, _g, _h, _j;
                return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", children: (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: '100%' }, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1.5, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Medication Name"), size: "small", fullWidth: true, required: true, value: (_a = v.name) !== null && _a !== void 0 ? _a : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, name: e.target.value } : _v)), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, md: 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Strength"), size: "small", fullWidth: true, required: true, value: (_b = v.strength) !== null && _b !== void 0 ? _b : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, strength: e.target.value } : _v)), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, md: 6, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Dispense Unit"), size: "small", fullWidth: true, required: true, value: (_d = v.dispenseUnit) !== null && _d !== void 0 ? _d : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, dispenseUnit: e.target.value } : _v)), field.id) }) })] }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, md: 4, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Quantity"), size: "small", fullWidth: true, required: true, value: (_e = v.quantity) !== null && _e !== void 0 ? _e : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, quantity: e.target.value } : _v)), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, md: 4, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Refills"), size: "small", fullWidth: true, required: true, value: (_f = v.refills) !== null && _f !== void 0 ? _f : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, refills: e.target.value } : _v)), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 12, md: 4, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Days Supply"), size: "small", fullWidth: true, required: true, value: (_g = v.daysSupply) !== null && _g !== void 0 ? _g : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, daysSupply: e.target.value } : _v)), field.id) }) })] }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Sig (Instructions)"), size: "small", fullWidth: true, required: true, multiline: true, rows: 2, value: (_h = v.sig) !== null && _h !== void 0 ? _h : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, sig: e.target.value } : _v)), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Med ID (NDC11)"), size: "small", fullWidth: true, required: true, value: (_j = v.medId) !== null && _j !== void 0 ? _j : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, medId: e.target.value } : _v)), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "primary", sx: { textDecoration: 'underline', cursor: 'pointer' }, onClick: () => onChange(value.filter((_, _i) => i !== _i), field.id), children: (0, __1.form_display_text_for_language)(form, "Remove medication") }) })] }) }) }) }, i), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } }) })] }));
            }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Button, { color: "primary", variant: "outlined", onClick: () => onChange([
                        ...value,
                        { name: '', strength: '', quantity: '', refills: '', daysSupply: '', sig: '', dispenseUnit: '', medId: '' }
                    ], field.id), children: (0, __1.form_display_text_for_language)(form, "Add Medication") }) })] }));
};
exports.BelugaPatientPreferenceInput = BelugaPatientPreferenceInput;
const contact_is_valid = (e) => {
    if (e.email) {
        try {
            validation_1.emailValidator.validate()(e.email);
        }
        catch (err) {
            return "Email is invalid";
        }
    }
    if (e.phone) {
        try {
            validation_1.phoneValidator.validate()(e.phone);
        }
        catch (err) {
            return "Phone is invalid";
        }
    }
    if (e.dateOfBirth && !(0, __1.isDateString)(e.dateOfBirth)) {
        return "Date of birth should be MM-DD-YYYY";
    }
};
exports.contact_is_valid = contact_is_valid;
const RelatedContactsInput = ({ field, value: _value, onChange, error: parentError, form, ...props }) => {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u;
    var _w;
    // safeguard against any rogue values like empty string
    const value = Array.isArray(_value) ? _value : [];
    const [editing, setEditing] = (0, react_2.useState)(value.length === 1 ? 0 : -1);
    const handleAddContact = (0, react_2.useCallback)(() => {
        var _a, _b;
        onChange([
            ...value,
            { relationships: ((_b = (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.relatedContactTypes) === null || _b === void 0 ? void 0 : _b.length) === 1 ? [{ type: field.options.relatedContactTypes[0], id: '' }] : [] }
        ], field.id, true);
        setEditing(value.length);
    }, [onChange, value, field === null || field === void 0 ? void 0 : field.id, (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.relatedContactTypes]);
    if (value[editing]) {
        const { fname, lname, email, phone, fields = {}, dateOfBirth = '', relationships } = value[editing];
        const errorMessage = (0, exports.contact_is_valid)(value[editing]);
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", spacing: 1, children: [!((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.hiddenDefaultFields) === null || _d === void 0 ? void 0 : _d.includes('First Name')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "First Name"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: fname, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, fname: e.target.value } : v), field.id) }) }), !((_f = (_e = field.options) === null || _e === void 0 ? void 0 : _e.hiddenDefaultFields) === null || _f === void 0 ? void 0 : _f.includes('Last Name')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Last Name"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: lname, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, lname: e.target.value } : v), field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, children: (0, jsx_runtime_1.jsx)(StringSelector, { options: ((_h = (_g = field.options) === null || _g === void 0 ? void 0 : _g.relatedContactTypes) === null || _h === void 0 ? void 0 : _h.length) ? field.options.relatedContactTypes : constants_1.RELATIONSHIP_TYPES, label: (0, __1.form_display_text_for_language)(form, "Relationship"), size: "small", disabled: ((_k = (_j = field === null || field === void 0 ? void 0 : field.options) === null || _j === void 0 ? void 0 : _j.relatedContactTypes) === null || _k === void 0 ? void 0 : _k.length) === 1, value: (_w = (_l = relationships === null || relationships === void 0 ? void 0 : relationships[0]) === null || _l === void 0 ? void 0 : _l.type) !== null && _w !== void 0 ? _w : '', onChange: type => onChange(value.map((v, i) => i === editing ? { ...v, relationships: [{ type: type, id: '' /* to be filled on server-side */ }] } : v), field.id) }) })] }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", spacing: 1, children: [!((_o = (_m = field.options) === null || _m === void 0 ? void 0 : _m.hiddenDefaultFields) === null || _o === void 0 ? void 0 : _o.includes('Date of Birth')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, children: (0, jsx_runtime_1.jsx)(exports.DateStringInput, { value: dateOfBirth, field: { ...field, isOptional: true }, size: "small", label: (0, __1.form_display_text_for_language)(form, "Date of Birth (MM-DD-YYYY)"), onChange: dateOfBirth => onChange(value.map((v, i) => i === editing ? { ...v, dateOfBirth } : v), field.id) }) }), !((_q = (_p = field.options) === null || _p === void 0 ? void 0 : _p.hiddenDefaultFields) === null || _q === void 0 ? void 0 : _q.includes('Email')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Email"), size: "small", fullWidth: true, type: "email", InputProps: exports.defaultInputProps, value: email, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, email: e.target.value } : v), field.id) }) }), !((_s = (_r = field.options) === null || _r === void 0 ? void 0 : _r.hiddenDefaultFields) === null || _s === void 0 ? void 0 : _s.includes('Phone Number')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 4, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Phone Number"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: phone, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, phone: e.target.value.trim() } : v), field.id) }) })] }) }), (((_t = field.options) === null || _t === void 0 ? void 0 : _t.tableChoices) || []).length > 0 &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, spacing: 1, children: (((_u = field.options) === null || _u === void 0 ? void 0 : _u.tableChoices) || []).map(({ info, label, type }, i) => ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: 6, children: type === 'Text'
                                    ? ((0, jsx_runtime_1.jsx)(material_1.TextField, { label: label, size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: fields[label] || '', onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, fields: { ...fields, [label]: e.target.value } } : v), field.id) }))
                                    : type === 'Date' ? ((0, jsx_runtime_1.jsx)(exports.DateStringInput, { label: label, size: "small", fullWidth: true, field: { ...field, isOptional: true }, value: fields[label] || '', onChange: (e = '') => onChange(value.map((v, i) => i === editing ? { ...v, fields: { ...fields, [label]: e } } : v), field.id) }))
                                        : type === 'Select' ? ((0, jsx_runtime_1.jsxs)(material_1.FormControl, { size: "small", fullWidth: true, children: [(0, jsx_runtime_1.jsx)(material_1.InputLabel, { id: "demo-select-small", children: label }), (0, jsx_runtime_1.jsxs)(material_1.Select, { label: label, size: "small", sx: exports.defaultInputProps.sx, value: fields[label] || '', onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, fields: { ...fields, [label]: e.target.value } } : v), field.id), children: [(0, jsx_runtime_1.jsx)(material_1.MenuItem, { value: "", children: (0, jsx_runtime_1.jsx)("em", { children: "None" }) }), info.choices.map(c => ((0, jsx_runtime_1.jsx)(material_1.MenuItem, { value: c, children: c }, c)))] })] }))
                                            : null }, i))) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { my: 0.75 }, children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "outlined", onClick: () => setEditing(-1), size: "small", disabled: !!errorMessage || !!parentError, children: (0, __1.form_display_text_for_language)(form, "Save Contact") }) }), errorMessage &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: errorMessage }) })] }));
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: value.map((contact, i) => ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", children: [(0, jsx_runtime_1.jsx)(__1.IconButton, { onClick: () => setEditing(i), color: "primary", size: "small", children: (0, jsx_runtime_1.jsx)(icons_material_1.Edit, {}) }), (0, jsx_runtime_1.jsx)(material_1.Typography, { noWrap: true, children: (0, utilities_1.user_display_name)(contact) || `${(0, __1.form_display_text_for_language)(form, "Unnamed Contact")} ${i + 1}` })] }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { Icon: icons_material_1.Delete, label: (0, __1.form_display_text_for_language)(form, "Remove"), onClick: () => onChange(value.filter((v, _i) => i !== _i), field.id) }) })] }) }, i))) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", onClick: handleAddContact, children: (0, __1.form_display_text_for_language)(form, "Add Contact") }) })] }));
};
exports.RelatedContactsInput = RelatedContactsInput;
const AppointmentBookingInput = ({ formResponseId, field, untemplatedTitle, value, onChange, form, responses, goToPreviousField, isPreviousDisabled, enduserId, setBookedAppointmentJoinLink, ...props }) => {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l;
    const session = (0, __1.useResolvedSession)();
    const [loaded, setLoaded] = (0, react_2.useState)();
    const [error, setError] = (0, react_2.useState)('');
    const [acknowledgedWarning, setAcknowledgedWarning] = (0, react_2.useState)(false);
    const [height, setHeight] = (0, react_2.useState)(450);
    const [confirming, setConfirming] = (0, react_2.useState)(false);
    const bookingPageId = (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.bookingPageId;
    const downloadICS = (0, react_2.useCallback)(async (event) => {
        try {
            (0, utilities_1.downloadFile)(await session.api.calendar_events.download_ics_file({ calendarEventId: event.id, excludeAttendee: true }), { name: "event.ics", dataIsURL: true, type: 'text/calendar' });
        }
        catch (err) {
            console.error(err);
        }
    }, [session]);
    const addressQuestion = (0, react_2.useMemo)(() => responses === null || responses === void 0 ? void 0 : responses.find(r => {
        var _a;
        if (r.answer.type !== 'Address')
            return false;
        if (r.field.intakeField !== 'Address')
            return false;
        // make sure state is actually defined (in case of multiple address questions, where 1+ are blank)
        if (!((_a = r.answer.value) === null || _a === void 0 ? void 0 : _a.state))
            return false;
        return true;
    }), [responses]);
    const state = (0, react_2.useMemo)(() => {
        var _a, _b, _d;
        return (((_a = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' ? (_d = (_b = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state : undefined);
    }, [addressQuestion]);
    const loadBookingInfo = (0, react_2.useCallback)(() => {
        if (!bookingPageId)
            return;
        setError('');
        session.api.form_fields.booking_info({
            enduserId,
            bookingPageId,
            enduserFields: { state }
        })
            .then(setLoaded)
            .catch(e => setError((e === null || e === void 0 ? void 0 : e.message) || (e === null || e === void 0 ? void 0 : e.toString()) || 'Error loading appointment details'));
    }, [enduserId, bookingPageId, session, state]);
    const fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        if (value)
            return;
        if (!bookingPageId)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        loadBookingInfo();
    }, [bookingPageId, loadBookingInfo, value]);
    (0, react_2.useEffect)(() => {
        const handleMessage = (m) => {
            var _a, _b, _d, _e, _f, _g, _h, _j, _k;
            // entropy to separate from other booking pages rendered on the same screen
            if (((_a = m === null || m === void 0 ? void 0 : m.data) === null || _a === void 0 ? void 0 : _a.type) === 'Booking Success'
                && typeof ((_b = m === null || m === void 0 ? void 0 : m.data) === null || _b === void 0 ? void 0 : _b.bookedEventId) === 'string'
                && (!((_d = m === null || m === void 0 ? void 0 : m.data) === null || _d === void 0 ? void 0 : _d.entropy) || ((_e = m === null || m === void 0 ? void 0 : m.data) === null || _e === void 0 ? void 0 : _e.entropy) === (loaded === null || loaded === void 0 ? void 0 : loaded.entropy))) {
                onChange(m.data.bookedEventId, field.id);
                // the untemplated title, matching the form_progress event in hooks.tsx: `field` here is the
                // hook's templated copy, so field.title would carry whatever {{enduser.*}} or
                // {{form_response.score.*}} resolved to -- patient data this analytics sink must not receive.
                (0, utilities_1.emit_gtm_event)({ event: 'form_progress', fieldId: field.id, formId: field.formId, title: untemplatedTitle !== null && untemplatedTitle !== void 0 ? untemplatedTitle : field.title, status: "Appointment Booked" });
            }
            if (((_f = m === null || m === void 0 ? void 0 : m.data) === null || _f === void 0 ? void 0 : _f.type) === 'CalendarPicker') {
                setHeight(750);
            }
            if (((_g = m === null || m === void 0 ? void 0 : m.data) === null || _g === void 0 ? void 0 : _g.type) === 'UsersPicker') {
                setHeight(450);
            }
            if (((_h = m === null || m === void 0 ? void 0 : m.data) === null || _h === void 0 ? void 0 : _h.type) === 'Confirmation') {
                setConfirming(true);
            }
            if (((_j = m === null || m === void 0 ? void 0 : m.data) === null || _j === void 0 ? void 0 : _j.type) === 'Join Link' && typeof ((_k = m === null || m === void 0 ? void 0 : m.data) === null || _k === void 0 ? void 0 : _k.link) === 'string' && m.data.link) {
                setBookedAppointmentJoinLink === null || setBookedAppointmentJoinLink === void 0 ? void 0 : setBookedAppointmentJoinLink(m.data.link);
            }
            else {
                setConfirming(false);
            }
        };
        window.addEventListener('message', handleMessage);
        return () => { window.removeEventListener('message', handleMessage); };
    }, [field === null || field === void 0 ? void 0 : field.id, field === null || field === void 0 ? void 0 : field.formId, field === null || field === void 0 ? void 0 : field.title, untemplatedTitle, onChange, acknowledgedWarning, value, loaded === null || loaded === void 0 ? void 0 : loaded.entropy, setBookedAppointmentJoinLink]);
    if (value) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { ml: 1, fontSize: 20 }, children: (0, __1.form_display_text_for_language)(form, "Your appointment has been booked") })] }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { maxWidth: 250 }, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "contained", style: { maxWidth: 250 }, submitText: (0, __1.form_display_text_for_language)(form, "Add to Calendar"), submittingText: (0, __1.form_display_text_for_language)(form, "Downloading..."), onClick: () => downloadICS({ id: value }) }) })] }));
    }
    if (!bookingPageId) {
        return (0, jsx_runtime_1.jsx)(material_1.Typography, { children: (0, __1.form_display_text_for_language)(form, "No booking page specified") });
    }
    if (error) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Typography, { color: "error", children: ["Error: ", error] }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { disabled: !bookingPageId, style: { maxWidth: 300 }, variant: "contained", onClick: loadBookingInfo, submitText: "Try Again", submittingText: "Loading..." }) })] }));
    }
    if (!(loaded === null || loaded === void 0 ? void 0 : loaded.bookingURL)) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    let bookingURL = loaded.bookingURL;
    if ((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.userTags) === null || _d === void 0 ? void 0 : _d.length) {
        bookingURL += `&userTags=${field.options.userTags
            .flatMap(t => {
            var _a, _b;
            // set dynamic tags if found
            if (t === '{{logic}}') {
                return new URL(window.location.href).searchParams.get('logic') || '{{logic}}';
            }
            if (t.startsWith("{{field.") && t.endsWith(".value}}")) {
                const fieldId = t.replace('{{field.', '').replace(".value}}", '');
                const answer = (_a = responses === null || responses === void 0 ? void 0 : responses.find(r => r.fieldId === fieldId)) === null || _a === void 0 ? void 0 : _a.answer;
                if (!(answer === null || answer === void 0 ? void 0 : answer.value))
                    return t;
                if (answer.type === 'Insurance') {
                    return answer.value.payerName || '';
                }
                if (Array.isArray(answer.value) && typeof ((_b = answer.value) === null || _b === void 0 ? void 0 : _b[0]) === 'string') {
                    return answer.value;
                }
                return (0, utilities_1.form_response_value_to_string)(answer.value);
            }
            return t;
        })
            .join(',')}`;
    }
    if ((_f = (_e = field.options) === null || _e === void 0 ? void 0 : _e.userFilterTags) === null || _f === void 0 ? void 0 : _f.length) {
        bookingURL += `&userFilterTags=${field.options.userFilterTags
            .flatMap(t => {
            var _a, _b;
            // set dynamic tags if found
            if (t === '{{logic}}') {
                return new URL(window.location.href).searchParams.get('logic') || '{{logic}}';
            }
            if (t.startsWith("{{field.") && t.endsWith(".value}}")) {
                const fieldId = t.replace('{{field.', '').replace(".value}}", '');
                const answer = (_a = responses === null || responses === void 0 ? void 0 : responses.find(r => r.fieldId === fieldId)) === null || _a === void 0 ? void 0 : _a.answer;
                if (!(answer === null || answer === void 0 ? void 0 : answer.value))
                    return t;
                if (answer.type === 'Insurance') {
                    return answer.value.payerName || '';
                }
                if (Array.isArray(answer.value) && typeof ((_b = answer.value) === null || _b === void 0 ? void 0 : _b[0]) === 'string') {
                    return answer.value;
                }
                return (0, utilities_1.form_response_value_to_string)(answer.value);
            }
            return t;
        })
            .join(',')}`;
    }
    // Filter to Bridge eligibility userIds if option is enabled
    if ((_g = field.options) === null || _g === void 0 ? void 0 : _g.useBridgeEligibilityResult) {
        const bridgeUserIds = (0, exports.getBridgeEligibilityUserIds)();
        if (bridgeUserIds.length === 0) {
            return (0, jsx_runtime_1.jsx)(material_1.Typography, { children: (0, __1.form_display_text_for_language)(form, "No eligible users found for booking") });
        }
        bookingURL += `&userIds=${bridgeUserIds.join(',')}`;
    }
    // need to use form?.id for internally-submitted forms because formResponseId isn't generated until initial submission or saved draft
    if (((_h = field.options) === null || _h === void 0 ? void 0 : _h.holdAppointmentMinutes) && (formResponseId || (field === null || field === void 0 ? void 0 : field.id))) {
        bookingURL += `&formResponseId=${formResponseId || (field === null || field === void 0 ? void 0 : field.id)}`;
        bookingURL += `&holdAppointmentMinutes=${field.options.holdAppointmentMinutes}`;
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1, sx: { mt: 1 }, children: [!!((_k = (_j = field.options) === null || _j === void 0 ? void 0 : _j.userFilterTags) === null || _k === void 0 ? void 0 : _k.length) && !((_l = field.options.userTags) === null || _l === void 0 ? void 0 : _l.length) && !(isPreviousDisabled === null || isPreviousDisabled === void 0 ? void 0 : isPreviousDisabled()) && !confirming &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, alignSelf: "flex-start", children: (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "outlined", onClick: goToPreviousField, sx: { height: 25, p: 0.5, px: 1 }, children: (0, __1.form_display_text_for_language)(form, "Back") }) }), loaded.warningMessage &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", sx: { fontSize: 20, fontWeight: 'bold' }, children: loaded.warningMessage }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (!loaded.warningMessage || acknowledgedWarning)
                    ? ((0, jsx_runtime_1.jsx)("iframe", { title: "Appointment Booking Embed", src: bookingURL, style: { border: 'none', width: '100%', height } }))
                    : ((0, jsx_runtime_1.jsx)(material_1.Button, { variant: "outlined", onClick: () => setAcknowledgedWarning(true), children: "Show Booking Page Preview" })) })] }));
};
exports.AppointmentBookingInput = AppointmentBookingInput;
const HeightInput = ({ field, value = {}, onChange, form, ...props }) => {
    var _a;
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: 'center', wrap: "nowrap", spacing: 1, style: { marginTop: 5 }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: '100%' }, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Feet"), type: "number", value: (value === null || value === void 0 ? void 0 : value.feet) || '', onChange: e => onChange({ ...value, feet: parseInt(e.target.value) }, field.id) }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: '100%' }, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Inches"), type: "number", value: (_a = value === null || value === void 0 ? void 0 : value.inches) !== null && _a !== void 0 ? _a : '', onChange: e => onChange({ ...value, inches: parseInt(e.target.value) }, field.id) }) })] }));
};
exports.HeightInput = HeightInput;
const include_current_url_parameters_if_templated = (url) => {
    try {
        // get parameters from the current URL, and replace all values where {{URL_PARAM.paramName}} is used
        const params = new URL(window.location.href).searchParams;
        return url.replace(/{{URL_PARAM\.(.*?)}}/g, (_, paramName) => {
            const value = params.get(paramName);
            console.log(paramName, value);
            if (value === null)
                return '';
            return value;
        });
    }
    catch (err) {
        console.error(err);
    }
    return url;
};
exports.include_current_url_parameters_if_templated = include_current_url_parameters_if_templated;
const RedirectInput = ({ enduserId, groupId, groupInsance, rootResponseId, formResponseId, field, submit, value = {}, onChange, responses, enduser, ...props }) => {
    var _a, _b, _d, _e, _f, _g;
    const session = (0, __1.useResolvedSession)();
    /** Guards the form-group redirect against a second fire — see the note at its call below. */
    const startedFormGroupRef = (0, react_2.useRef)(false);
    let eId = '';
    try {
        eId = new URL(window.location.href).searchParams.get('eId') || enduserId || (enduser === null || enduser === void 0 ? void 0 : enduser.id) || '';
    }
    catch (err) { }
    // Helper function to find the first answered intake field response
    // This handles cases where duplicate intake fields exist across conditional branches
    const findAnsweredIntakeField = (intakeField) => {
        var _a, _b;
        return (_b = (_a = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a; return r.intakeField === intakeField && ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.value); })) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value;
    };
    const email = (findAnsweredIntakeField('email')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.email)
        || session.userInfo.email);
    const phone = (findAnsweredIntakeField('phone')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.phone)
        || session.userInfo.phone);
    const fname = (findAnsweredIntakeField('fname')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.fname)
        || ((_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.fname));
    const lname = (findAnsweredIntakeField('lname')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.lname)
        || ((_b = session.userInfo) === null || _b === void 0 ? void 0 : _b.lname));
    const state = (findAnsweredIntakeField('state')
        // Handle Address field - find first Address with an actual state value
        // (in case of multiple address questions where some are blank)
        || ((_f = (_e = (_d = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a, _b, _d; return r.intakeField === 'Address' && ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state); })) === null || _d === void 0 ? void 0 : _d.answer) === null || _e === void 0 ? void 0 : _e.value) === null || _f === void 0 ? void 0 : _f.state)
        || (enduser === null || enduser === void 0 ? void 0 : enduser.state)
        || ((_g = session.userInfo) === null || _g === void 0 ? void 0 : _g.state));
    (0, react_2.useEffect)(() => {
        var _a, _b, _d;
        if (session.type === 'user') {
            return;
        }
        if ((_a = field.options) === null || _a === void 0 ? void 0 : _a.redirectExternalUrl) {
            submit === null || submit === void 0 ? void 0 : submit().finally(() => {
                var _a;
                if (!((_a = field.options) === null || _a === void 0 ? void 0 : _a.redirectExternalUrl)) {
                    return;
                }
                window.location.href = ((0, exports.include_current_url_parameters_if_templated)((0, utilities_1.replace_enduser_template_values)(field.options.redirectExternalUrl, {
                    ...session.userInfo,
                    id: eId, email, fname, lname, state, phone,
                })));
            }).catch(console.error);
            return;
        }
        // Precedence is redirectExternalUrl (above) > redirectFormGroupId > redirectFormId: a group
        // picked on a question that already names a single form would otherwise do nothing at all.
        if ((_b = field.options) === null || _b === void 0 ? void 0 : _b.redirectFormGroupId) {
            // The server reuses an unsubmitted package for this patient and group rather than minting a
            // fresh one, but that is a plain read, so this ref is what actually stops a settling re-render
            // (the effect's deps are patient fields, which arrive asynchronously) from firing it twice.
            if (startedFormGroupRef.current) {
                return;
            }
            startedFormGroupRef.current = true;
            session.api.form_responses.prepare_form_group_response({
                enduserId: session.userInfo.id || eId,
                formGroupId: field.options.redirectFormGroupId,
                rootResponseId: rootResponseId || formResponseId,
                parentResponseId: formResponseId,
            })
                .then(({ fullURL }) => (
            // we should still redirect even if submission fails
            submit === null || submit === void 0 ? void 0 : submit().catch(console.error).finally(() => {
                // An empty or fully-deleted group: submit normally and show the form's own thanks message.
                if (!fullURL) {
                    return;
                }
                // No `back=` branch here, unlike the single-form case below: for a portal (unconfined)
                // caller fullURL IS a /documents URL already, and for a public-form caller the chaining in
                // submit_form_response walks the rest of the group.
                //
                // This also runs AFTER the submit above has set window.location for a source form that is
                // itself in a group (submit_form_response's nextFormGroupPublicURL), so the redirect the
                // admin configured here wins over that one.
                window.location.replace(fullURL);
            })))
                .catch(err => {
                var _a;
                startedFormGroupRef.current = false; // let a retry through
                console.error(err);
                // The group was deleted, or is unreadable for this session. Submit anyway and show the
                // form's own thanks message, exactly as the empty-group path above does — otherwise the
                // patient is parked on the Redirect question with their answers unsent and nothing to click.
                (_a = submit === null || submit === void 0 ? void 0 : submit()) === null || _a === void 0 ? void 0 : _a.catch(console.error);
            });
            return;
        }
        if (!((_d = field.options) === null || _d === void 0 ? void 0 : _d.redirectFormId)) {
            return;
        }
        session.api.form_responses.prepare_form_response({
            enduserId: session.userInfo.id || eId,
            formId: field.options.redirectFormId,
            rootResponseId: rootResponseId || formResponseId,
            parentResponseId: formResponseId,
        })
            .then(({ fullURL }) => (
        // we should still redirect even if submission fails
        submit === null || submit === void 0 ? void 0 : submit().catch(console.error).finally(() => {
            // if accessing form group in portal
            if (window.location.href.includes('/documents') && groupId && groupInsance) {
                const toRedirect = `${window.location.origin}/documents?groupId=${groupId}&groupInstance=${groupInsance}`;
                if (fullURL.endsWith('&')) {
                    window.location.replace(fullURL + `back=${toRedirect}&`);
                }
                else {
                    window.location.replace(fullURL + `&back=${toRedirect}`);
                }
            }
            else {
                window.location.replace(fullURL);
            }
        })))
            .catch(console.error);
    }, [session, email, fname, lname, state, phone]);
    if (session.type === 'user') {
        return ((0, jsx_runtime_1.jsx)(material_1.Typography, { children: "Redirect is for patient-facing forms only" }));
    }
    return null;
};
exports.RedirectInput = RedirectInput;
const HiddenValueInput = ({ goToNextField, goToPreviousField, field, value, onChange, isSinglePage, groupFields, lastNavigationDirectionRef }) => {
    let lastRef = (0, react_2.useRef)(0);
    let lastIdRef = (0, react_2.useRef)('');
    // in a Question Group, only the first Hidden Value should navigate
    // AND, it should only navigate if the group only contains hidden values
    const firstHiddenValue = groupFields === null || groupFields === void 0 ? void 0 : groupFields.find(v => v.type === 'Hidden Value');
    const dontNavigate = ((firstHiddenValue && (firstHiddenValue === null || firstHiddenValue === void 0 ? void 0 : firstHiddenValue.id) !== field.id) // is in a group, but not the first hidden value
        || !!(groupFields === null || groupFields === void 0 ? void 0 : groupFields.find(v => v.type !== 'Hidden Value')) // group contains at least 1 non-hidden value
    );
    const publicIdentifier = (0, react_2.useMemo)(() => {
        try {
            return new URL(window.location.href).searchParams.get('publicIdentifier') || '';
        }
        catch (err) {
            return '';
        }
    }, []);
    const valueToSet = (0, react_2.useMemo)(() => ((field.title === "{{PUBLIC_IDENTIFIER}}" && publicIdentifier) ? publicIdentifier
        : field.title), [field.title, publicIdentifier]);
    (0, react_2.useEffect)(() => {
        if (lastRef.current > Date.now() - 1000 && lastIdRef.current === field.id)
            return;
        lastRef.current = Date.now();
        lastIdRef.current = field.id;
        // Only collapse backward through a chain of hidden fields when actually navigating backward.
        // On forward nav (including form resume where existingResponses pre-populate the value),
        // fall through to the else branch so we re-set and advance instead of bouncing back.
        if (value && (lastNavigationDirectionRef === null || lastNavigationDirectionRef === void 0 ? void 0 : lastNavigationDirectionRef.current) === 'backward') {
            if (isSinglePage)
                return;
            onChange('', field.id);
            if (dontNavigate)
                return;
            goToPreviousField === null || goToPreviousField === void 0 ? void 0 : goToPreviousField();
        }
        else {
            // Avoid redundant setResponses when value is already correct — prevents the effect
            // from cascading into every keystroke on sibling text fields in single-page forms.
            if (value !== valueToSet) {
                onChange(valueToSet, field.id);
            }
            if (isSinglePage)
                return;
            if (dontNavigate)
                return;
            // pass value that is set after above onChange
            goToNextField === null || goToNextField === void 0 ? void 0 : goToNextField({ type: 'Hidden Value', value: valueToSet });
        }
    }, [value, onChange, field.id, valueToSet, goToNextField, goToPreviousField, isSinglePage, dontNavigate, lastNavigationDirectionRef]);
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, {});
};
exports.HiddenValueInput = HiddenValueInput;
const EmotiiInput = ({ goToNextField, goToPreviousField, field, value, onChange, form, formResponseId, ...props }) => {
    const session = (0, __1.useResolvedSession)();
    const requestIdRef = (0, react_2.useRef)(value || `${field.id}${formResponseId || Date.now()}`);
    const [data, setData] = (0, react_2.useState)();
    const [loadCount, setLoadCount] = (0, react_2.useState)(0);
    const fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        if (value)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        session.api.integrations
            .proxy_read({
            integration: constants_1.EMOTII_TITLE,
            type: 'get_survey',
            id: props === null || props === void 0 ? void 0 : props.enduserId, // defaults to session id when not defined
            query: requestIdRef.current,
        })
            .then(r => setData(r.data));
    }, [session, value, props === null || props === void 0 ? void 0 : props.enduserId]);
    const loadAnswerRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        if (loadCount !== 2)
            return;
        if (loadAnswerRef.current)
            return;
        loadAnswerRef.current = true;
        onChange(requestIdRef.current, field.id);
    }, [loadCount]);
    if (value || loadCount === 2)
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { ml: 1, fontSize: 20 }, children: (0, __1.form_display_text_for_language)(form, "Please click Next or Submit to continue.") })] }));
    if (!data) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    return ((0, jsx_runtime_1.jsx)("iframe", { src: data.surveyUrl, style: { border: 'none', height: 650, width: '100%' }, onLoad: () => setLoadCount(l => l + 1) }));
};
exports.EmotiiInput = EmotiiInput;
const AllergiesInput = ({ goToNextField, goToPreviousField, field, value, onChange, form, formResponseId, ...props }) => {
    var _a;
    const session = (0, __1.useResolvedSession)();
    const [query, setQuery] = (0, react_2.useState)('');
    const [results, setResults] = (0, react_2.useState)([]);
    // if two allergy questions shown in a row, reset state
    (0, react_2.useEffect)(() => {
        setQuery('');
        setResults([]);
    }, [field.id]);
    const fetchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(() => {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        const t = setTimeout(() => {
            var _a;
            if (((_a = field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE) {
                session.api.integrations
                    .proxy_read({
                    integration: constants_1.CANVAS_TITLE,
                    type: 'allergies',
                    query,
                })
                    .then((r) => {
                    const deduped = [];
                    const totalResults = ((r.data.entry || [])
                        .flatMap(v => { var _a, _b; return ((_b = (_a = v === null || v === void 0 ? void 0 : v.resource) === null || _a === void 0 ? void 0 : _a.code) === null || _b === void 0 ? void 0 : _b.coding) || []; })
                        .filter(v => v.system.includes('fdbhealth'))
                        .map(v => ({ code: v.code, display: v.display, system: v.system })));
                    for (const v of totalResults) {
                        if (deduped.find(d => d.display === v.display)) {
                            continue;
                        }
                        deduped.push(v);
                    }
                    setResults(deduped);
                });
            }
            else {
                session.api.allergy_codes.getSome({ search: { query } })
                    .then(results => {
                    const deduped = [];
                    for (const v of results) {
                        if (deduped.find(d => d.display === v.display)) {
                            continue;
                        }
                        deduped.push(v);
                    }
                    setResults(deduped);
                });
            }
        }, 200);
        return () => { clearTimeout(t); };
    }, [session, query, (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", spacing: 1, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { multiple: true, value: value || [], options: results, style: { marginTop: 5 }, noOptionsText: query.length ? (0, __1.form_display_text_for_language)(form, 'No results found') : (0, __1.form_display_text_for_language)(form, 'Type to start search'), onChange: (e, v) => {
                        if (!v) {
                            return;
                        }
                        onChange(v, field.id);
                        setResults([]);
                    }, getOptionLabel: v => (0, utilities_1.first_letter_capitalized)(v.display), filterOptions: o => o, inputValue: query, onInputChange: (e, v) => e && setQuery(v), renderInput: (params) => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, required: !field.isOptional, size: "small", label: "", placeholder: (0, __1.form_display_text_for_language)(form, "Search allergies...") })), renderTags: (value, getTagProps) => value.map((value, index) => ((0, jsx_runtime_1.jsx)(material_1.Chip, { label: (0, jsx_runtime_1.jsx)(material_1.Typography, { style: { whiteSpace: 'normal' }, children: value.display }), ...getTagProps({ index }), sx: { height: "100%", py: 0.5 } }))) }) }), (value || []).map((allergy, i) => ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", columnGap: 0.5, justifyContent: "space-between", children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { noWrap: true, sx: { width: 85, fontSize: 14 }, children: allergy.display }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: 140 }, children: (0, jsx_runtime_1.jsx)(StringSelector, { options: ['mild', 'moderate', 'severe'], size: "small", label: (0, __1.form_display_text_for_language)(form, "Severity"), value: allergy.severity || '', onChange: severity => onChange((value || []).map((v, _i) => i === _i ? { ...v, severity } : v), field.id), getDisplayValue: utilities_1.first_letter_capitalized }) }), (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: "50%" }, children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: { sx: exports.defaultInputProps.sx }, fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Note"), value: allergy.note || '', onChange: e => onChange((value || []).map((v, _i) => i === _i ? { ...v, note: e.target.value } : v), field.id) }) })] }) }, i)))] }));
};
exports.AllergiesInput = AllergiesInput;
const display_with_code = (v) => `${v.code}: ${(0, utilities_1.first_letter_capitalized)(v.display)}`;
const ConditionsInput = ({ goToNextField, goToPreviousField, field, value, onChange, form, formResponseId, ...props }) => {
    const session = (0, __1.useResolvedSession)();
    const [query, setQuery] = (0, react_2.useState)('');
    const [results, setResults] = (0, react_2.useState)([]);
    const fetchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(() => {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        const t = setTimeout(() => {
            session.api.diagnosis_codes.getSome({ search: { query } })
                .then(codes => {
                const deduped = [];
                for (const v of codes) {
                    if (deduped.find(d => d.display === v.display)) {
                        continue;
                    }
                    deduped.push(v);
                }
                setResults(deduped);
            });
        }, 200);
        return () => { clearTimeout(t); };
    }, [session, query]);
    return ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, { multiple: true, value: value || [], options: results, style: { marginTop: 5 }, noOptionsText: query.length ? (0, __1.form_display_text_for_language)(form, 'No results found') : (0, __1.form_display_text_for_language)(form, 'Type to start search'), onChange: (e, v) => {
            if (!v) {
                return;
            }
            onChange(v, field.id);
            setResults([]);
        }, getOptionLabel: display_with_code, filterOptions: o => o, inputValue: query, onInputChange: (e, v) => e && setQuery(v), renderInput: (params) => ((0, jsx_runtime_1.jsx)(material_1.TextField, { ...params, InputProps: { ...params.InputProps, sx: exports.defaultInputProps.sx }, required: !field.isOptional, size: "small", label: "", placeholder: (0, __1.form_display_text_for_language)(form, "Search conditions...") })), renderTags: (value, getTagProps) => value.map((value, index) => ((0, jsx_runtime_1.jsx)(material_1.Chip, { label: (0, jsx_runtime_1.jsx)(material_1.Typography, { style: { whiteSpace: 'normal' }, children: display_with_code(value) }), ...getTagProps({ index }), sx: { height: "100%", py: 0.5 } }))) }));
};
exports.ConditionsInput = ConditionsInput;
const RichTextInput = ({ field, value, onChange }) => ((0, jsx_runtime_1.jsx)(wysiwyg_1.WYSIWYG, { stopEnterPropagation: true, initialHTML: value, onChange: v => onChange(v, field.id), style: { width: '100%' }, editorStyle: { width: '100%' } }));
exports.RichTextInput = RichTextInput;
const ChargeebeeInput = ({ field, value, onChange, setCustomerId, responses, enduserId }) => {
    var _a;
    const session = (0, __1.useResolvedSession)();
    const [url, setUrl] = (0, react_2.useState)('');
    const [error, setError] = (0, react_2.useState)('');
    const [verifying, setVerifying] = (0, react_2.useState)(false);
    const [loadCount, setLoadCount] = (0, react_2.useState)(0);
    const collectOnly = !!((_a = field.options) === null || _a === void 0 ? void 0 : _a.chargebeeCollectPaymentMethodOnly);
    const fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        var _a, _b;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        const addressResponse = responses === null || responses === void 0 ? void 0 : responses.find(r => { var _a, _b; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_b = r.answer) === null || _b === void 0 ? void 0 : _b.value); });
        const billingAddress = ((_a = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_b = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _b === void 0 ? void 0 : _b.value)
            ? addressResponse.answer.value
            : undefined;
        const PUBLIC_FORM_ADDRESS_ERROR = 'A complete address question is required before a Chargebee payment field on public forms';
        session.api.form_responses.chargebee_details({ fieldId: field.id, billingAddress, enduserId })
            .then(({ url }) => setUrl(url !== null && url !== void 0 ? url : ''))
            .catch((err) => {
            var _a, _b;
            const message = typeof err === 'string' ? err : ((_b = (_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : err === null || err === void 0 ? void 0 : err.toString()) !== null && _b !== void 0 ? _b : '');
            if (message === PUBLIC_FORM_ADDRESS_ERROR) {
                setError(PUBLIC_FORM_ADDRESS_ERROR);
            }
            else {
                console.error('[ChargebeeInput] failed to load checkout:', err);
                setError('Something went wrong loading the payment form. Please try again.');
            }
        });
    }, [session]);
    // A check is in flight, or one has already recorded the answer. Both of this component's two
    // triggers -- the Done button and the second hosted-page load below -- can fire for one checkout:
    // pressing Done before that load leaves a check running when the load starts another. Without
    // this guard both complete and record the answer separately, and the second one re-arms an
    // auto-advance that the form's auto-submit had already cancelled, flashing the next question up
    // mid-submission. Released again on failure, so Done stays a usable retry.
    //
    // Deliberately NOT released after a success: the recorded answer is what ends this component's
    // life, and a Done button that could re-run the check after it is the double-record this guard
    // exists to stop. That relies on the answer coming back as `value` (collect-only renders its
    // success on `value` alone) -- it always does, because useTellescopeForm seeds a response row for
    // every field up front (initializeFields) and onFieldChange patches that row, so there is no case
    // where the write lands nowhere and leaves the patient on an inert Done button.
    const verifyingRef = (0, react_2.useRef)(false);
    const handleVerify = (0, react_2.useCallback)(async () => {
        var _a;
        if (verifyingRef.current)
            return;
        verifyingRef.current = true;
        setVerifying(true);
        setError('');
        try {
            const { hasPaymentMethod } = await session.api.form_responses.chargebee_details({ fieldId: field.id, verify: true, enduserId });
            if (hasPaymentMethod) {
                onChange({ url: 'verified' }, field.id); // answer recorded: verifyingRef stays set for good
            }
            else {
                setError('No payment method found. Please add a card and try again.');
                verifyingRef.current = false;
            }
        }
        catch (err) {
            setError((_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : 'Failed to verify payment method');
            verifyingRef.current = false;
        }
        finally {
            setVerifying(false);
        }
    }, [session, field.id, enduserId, onChange]);
    // The second iframe load is the hosted page's only completion signal.
    //
    // In purchase mode it is all there is, so it records the answer directly. In collect-payment-
    // method-only mode it instead runs the same server check the Done button runs: the hosted page
    // reaching its final screen does NOT prove a card was saved (navigating within it also loads
    // twice), and recording an answer on it alone was a false success. Until the check comes back the
    // iframe stays up with no success text; if it fails, the error and the still-usable iframe remain,
    // and the patient can retry with Done.
    const loadAnswerRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(() => {
        if (loadCount !== 2)
            return;
        if (loadAnswerRef.current)
            return;
        loadAnswerRef.current = true;
        if (collectOnly) {
            handleVerify();
            return;
        }
        onChange({ url }, field.id);
        // loadAnswerRef holds this to the first load that reaches 2, so none of these re-run the body --
        // which is why handleVerify changing identity with its own deps is harmless here.
    }, [loadCount, url, collectOnly, handleVerify, onChange, field.id]);
    // Collect-only shows success on a recorded answer alone. An unconfirmed loadCount === 2 no longer
    // counts for it, since that is the case the server check above exists to rule out.
    if (collectOnly ? !!value : (value || loadCount === 2)) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, { sx: { ml: 1, fontSize: 20 }, children: collectOnly
                        ? 'Your payment method was saved successfully'
                        : 'Your purchase was successful' })] }));
    }
    if (!url && error)
        return (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: error });
    if (!url)
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("iframe", { src: url, title: "Checkout", style: { border: 'none', width: '100%', height: 700 }, onLoad: () => setLoadCount(l => l + 1) }), collectOnly &&
                (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", alignItems: "center", spacing: 1, sx: { mt: 1 }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "contained", onClick: handleVerify, submitting: verifying, submitText: "Done" }) }), error && typeof error === 'string' &&
                            (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: error }) })] }), !collectOnly && error && typeof error === 'string' &&
                (0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", children: error })] }));
};
exports.ChargeebeeInput = ChargeebeeInput;
//# sourceMappingURL=inputs.js.map