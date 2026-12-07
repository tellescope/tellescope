"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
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
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.AllergiesInput = exports.EmotiiInput = exports.HiddenValueInput = exports.RedirectInput = exports.include_current_url_parameters_if_templated = exports.HeightInput = exports.AppointmentBookingInput = exports.RelatedContactsInput = exports.contact_is_valid = exports.BelugaPatientPreferenceInput = exports.MedicationsInput = exports.CanvasMedicationsInput = exports.DatabaseSelectInput = exports.DropdownInput = exports.Progress = exports.StripeInput = exports.fill_stripe_custom_price_message = exports.MultipleChoiceInput = exports.FilesInput = exports.safe_create_url = exports.FileInput = exports.ExistingFilePicker = exports.convertHEIC = exports.SignatureInput = exports.ESignatureTerms = exports.AddressInput = exports.TimezoneInput = exports.TimeInput = exports.PharmacySearchInput = exports.StediEligibilityInput = exports.CandidEligibilityInput = exports.BridgeEligibilityInput = exports.InsuranceInput = exports.NumberInput = exports.EmailInput = exports.PhoneInput = exports.StringLongInput = exports.StringInput = exports.DateStringInput = exports.AutoFocusTextField = exports.TableInput = exports.DateInput = exports.RankingInput = exports.RatingInput = exports.PdfViewer = exports.defaultButtonStyles = exports.defaultInputProps = exports.LanguageSelect = exports.setBridgeEligibilityUserIds = exports.getBridgeEligibilityUserIds = void 0;
exports.ChargeebeeInput = exports.RichTextInput = exports.ConditionsInput = void 0;
var react_1 = require("react");
var jsx_runtime_1 = require("react/jsx-runtime");
var react_2 = __importStar(require("react"));
var axios_1 = __importDefault(require("axios"));
var material_1 = require("@mui/material");
var react_dropzone_1 = require("react-dropzone");
var constants_1 = require("@tellescope/constants");
var utilities_1 = require("@tellescope/utilities");
var types_models_1 = require("@tellescope/types-models");
var validation_1 = require("@tellescope/validation");
var Slider_1 = __importDefault(require("@mui/material/Slider"));
var LinearProgress_1 = __importDefault(require("@mui/material/LinearProgress"));
var react_datepicker_1 = __importDefault(require("react-datepicker"));
var react_datepicker_2 = require("./css/react-datepicker"); // avoids build issue with RN
var __1 = require("..");
var css_1 = require("@emotion/css");
var react_beautiful_dnd_1 = require("react-beautiful-dnd");
var DragIndicator_1 = __importDefault(require("@mui/icons-material/DragIndicator"));
var heic2any_1 = __importDefault(require("heic2any"));
var AddPhotoAlternate_1 = __importDefault(require("@mui/icons-material/AddPhotoAlternate"));
var Language_1 = __importDefault(require("@mui/icons-material/Language"));
var react_stripe_js_1 = require("@stripe/react-stripe-js");
var stripe_js_1 = require("@stripe/stripe-js");
var icons_material_1 = require("@mui/icons-material");
var wysiwyg_1 = require("./wysiwyg");
var hooks_1 = require("./hooks");
// Bridge Eligibility - shared variable for storing most recent eligibility userIds
var bridgeEligibilityResult = {
    userIds: [],
};
var getBridgeEligibilityUserIds = function () { return bridgeEligibilityResult.userIds; };
exports.getBridgeEligibilityUserIds = getBridgeEligibilityUserIds;
var setBridgeEligibilityUserIds = function (userIds) {
    bridgeEligibilityResult.userIds = userIds;
};
exports.setBridgeEligibilityUserIds = setBridgeEligibilityUserIds;
// Debounce hook for search functionality
var useDebounce = function (value, delay) {
    var _a = (0, react_2.useState)(value), debouncedValue = _a[0], setDebouncedValue = _a[1];
    (0, react_2.useEffect)(function () {
        var handler = setTimeout(function () { return setDebouncedValue(value); }, delay);
        return function () { return clearTimeout(handler); };
    }, [value, delay]);
    return debouncedValue;
};
var LanguageSelect = function (_a) {
    var value = _a.value, props = __rest(_a, ["value"]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", justifyContent: "center", wrap: "nowrap", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(Language_1.default, { color: "primary" }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, style: { width: 150 } }, { children: (0, jsx_runtime_1.jsx)(StringSelector, __assign({}, props, { options: ["English", "Español"], size: "small", value: value === 'Spanish' ? 'Español' : value, label: (value === 'Español' || value === 'Spanish') ? 'Idioma'
                        : "Language" })) }))] })));
};
exports.LanguageSelect = LanguageSelect;
exports.defaultInputProps = { sx: {
        borderRadius: 4,
        // boxShadow: '2px 2px 2px #00000033',
    } };
exports.defaultButtonStyles = {
    borderRadius: '10px',
};
var PdfViewer = function (_a) {
    // const [numPages, setNumPages] = useState<number>();
    // const [page, setPage] = useState(1);
    var url = _a.url, _b = _a.height, height = _b === void 0 ? 420 : _b;
    // const parentRef = useRef<HTMLDivElement | null>(null);
    // const canvasRef = useRef<HTMLCanvasElement | null>(null);
    // function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    //   setNumPages(numPages);
    // }
    // const pdfHeight: number | undefined = pdfPage?._pageInfo?.view?.[3]
    // const pdfWidth: number | undefined = pdfPage?._pageInfo?.view?.[2]
    // const parentWidth = parentRef.current?.clientWidth
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column" }, { children: [(0, jsx_runtime_1.jsx)("iframe", { src: 
                // url
                // encodeURI(`http://localhost:5173?url=${url}`)
                // encodeURI(`http://tellescope-pdf-renderer.s3-website.us-east-2.amazonaws.com?url=${url}`)
                encodeURI("https://pdf.tellescope.com?url=".concat(url)), title: "PDF Viewer", style: {
                    border: 'none',
                    height: height,
                    width: '100%',
                    marginBottom: '5px'
                } }), (0, jsx_runtime_1.jsx)("a", __assign({ href: url, target: "__blank", rel: "noopener noreferrer", style: { marginTop: 5 } }, { children: "View in new tab or download here" }))] })));
};
exports.PdfViewer = PdfViewer;
var RatingInput = function (_a) {
    var _b, _d, _e, _f, _g;
    var field = _a.field, value = _a.value, onChange = _a.onChange;
    var from = (_d = (_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.from) !== null && _d !== void 0 ? _d : 1; // allow 0
    var to = (_f = (_e = field === null || field === void 0 ? void 0 : field.options) === null || _e === void 0 ? void 0 : _e.to) !== null && _f !== void 0 ? _f : 10; // allow 0
    var step = ((_g = field.options) === null || _g === void 0 ? void 0 : _g.rangeStepSize) || 1;
    var allMarks = [];
    for (var i = from; i <= to; i += (step)) {
        allMarks.push({ value: i, label: i });
    }
    var marks = __spreadArray([], allMarks, true);
    while (marks.length > 25) {
        marks = marks.filter(function (_, i) { return i % 2 === 0; });
    }
    return ((0, jsx_runtime_1.jsx)(Slider_1.default, { min: from, max: to, step: step, marks: marks, valueLabelDisplay: marks.length < allMarks.length ? 'auto' : "off", value: value, onChange: function (e, v) { return onChange(v, field.id); }, sx: {
            '& .MuiSlider-thumb': value === undefined ? { display: 'none' } : {}, // Hide thumb until value is set
        } }, field.id));
};
exports.RatingInput = RatingInput;
// a little function to help us with reordering the result
var reorder = function (list, startIndex, endIndex) {
    var result = Array.from(list);
    var removed = result.splice(startIndex, 1)[0];
    result.splice(endIndex, 0, removed);
    return result;
};
var grid = 8;
var getItemStyle = function (isDragging, draggableStyle) { return (__assign({ 
    // some basic styles to make the items look a bit nicer
    userSelect: "none", padding: "".concat(grid * 2, "px"), margin: "0 0 ".concat(grid, "px 0"), 
    // change background colour if dragging
    backgroundColor: isDragging ? "#ffffff88" : undefined, border: '1px solid', borderColor: "primary.main", borderRadius: 5 }, draggableStyle)); };
var getListStyle = function (isDraggingOver) { return ({
// background: isDraggingOver ? "#ffffff44" : undefined,
// padding: `${grid}px`,
// width: '250px'
}); };
var RankingInput = function (_a) {
    var field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form;
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: 'column' }, { children: [(0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.DragDropContext, __assign({ onDragEnd: function (result) {
                    if (!value)
                        return;
                    if (!result.destination) {
                        return;
                    }
                    onChange(reorder(value, result.source.index, result.destination.index), field.id);
                } }, { children: (0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.Droppable, __assign({ droppableId: "droppable" }, { children: function (provided, snapshot) { return ((0, jsx_runtime_1.jsxs)(material_1.Box, __assign({}, provided.droppableProps, { ref: provided.innerRef, sx: getListStyle(snapshot.isDraggingOver) }, { children: [(value !== null && value !== void 0 ? value : []).map(function (item, index) { return ((0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.Draggable, __assign({ draggableId: item, index: index }, { children: function (provided, snapshot) { return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", justifyContent: "space-between", ref: provided.innerRef }, provided.draggableProps, provided.dragHandleProps, { sx: getItemStyle(snapshot.isDragging, provided.draggableProps.style) }, { children: [item, (0, jsx_runtime_1.jsx)(DragIndicator_1.default, { color: "primary" })] }))); } }), item)); }), provided.placeholder] }))); } })) })), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "primary", style: { marginTop: 3 } }, { children: (0, __1.form_display_text_for_language)(form, "Drag and drop to re-order the above options") }))] })));
};
exports.RankingInput = RankingInput;
var CustomDateInput = (0, react_2.forwardRef)(function (props, ref) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({ InputProps: exports.defaultInputProps, fullWidth: true, inputRef: ref }, props))); });
var DateInput = function (_a) {
    var _b, _d;
    var field = _a.field, value = _a.value, onChange = _a.onChange, _e = _a.placement, placement = _e === void 0 ? 'top' : _e, props = __rest(_a, ["field", "value", "onChange", "placement"]);
    var inputRef = (0, react_2.useRef)(null);
    var minDate = ((_b = field.options) === null || _b === void 0 ? void 0 : _b.minDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.minDateOffsetMs) : undefined;
    var maxDate = ((_d = field.options) === null || _d === void 0 ? void 0 : _d.maxDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.maxDateOffsetMs) : undefined;
    return ((0, jsx_runtime_1.jsx)(react_datepicker_1.default // wrap in item to prevent movement on focused
    , { selected: value, onChange: function (d) { return onChange === null || onChange === void 0 ? void 0 : onChange(d, field.id); }, showTimeSelect: true, required: !field.isOptional, dateFormat: "Pp", autoComplete: "off", timeIntervals: 15, popperPlacement: placement, customInput: (0, jsx_runtime_1.jsx)(CustomDateInput, __assign({ inputRef: inputRef }, props)), 
        // className={css`width: 100%;`}
        className: (0, css_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["", ""], ["", ""])), react_datepicker_2.datepickerCSS), minDate: minDate, maxDate: maxDate }));
};
exports.DateInput = DateInput;
var TableInput = function (_a) {
    var _b;
    var field = _a.field, _d = _a.value, value = _d === void 0 ? [] : _d, onChange = _a.onChange, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "form"]);
    var choices = (_b = field.options) === null || _b === void 0 ? void 0 : _b.tableChoices;
    var handleNewRow = (0, react_2.useCallback)(function () {
        if (!(choices === null || choices === void 0 ? void 0 : choices.length))
            return;
        onChange(__spreadArray(__spreadArray([], value, true), [choices.map(function (c) { return ({
                label: c.label,
                entry: '',
            }); })], false), field.id, true);
    }, [value, field.id]);
    var handleChange = (0, react_2.useCallback)(function (r, c, u) {
        onChange(value.map(function (v, _i) {
            return _i !== r
                ? v
                : v.map(function (e, _c) { return _c === c ? u : e; });
        }), field.id, true);
    }, [value, onChange, field.id]);
    var handleRemove = (0, react_2.useCallback)(function (i) {
        onChange(value.filter(function (_, _i) { return i !== _i; }), field.id, true);
    }, [value, onChange, field.id]);
    (0, react_2.useEffect)(function () {
        if (field.isOptional)
            return;
        if (value.length)
            return;
        handleNewRow();
    }, [field.isOptional, value, handleNewRow]);
    if (!(choices === null || choices === void 0 ? void 0 : choices.length)) {
        return (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: (0, __1.form_display_text_for_language)(form, "No input choices available") }));
    }
    var length = choices.length || 1;
    var iconWidth = '35px';
    var width = "calc(".concat((100 / length).toFixed(2), "% - calc(").concat(iconWidth, " / ").concat(length, "))");
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column" }, { children: [value.map(function (row, i) { return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", spacing: 1 }, { children: [choices.map(function (v, columnIndex) {
                                var _a, _b, _d, _e, _f, _g, _h;
                                return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: width } }, { children: v.type === 'Text'
                                        ? ((0, jsx_runtime_1.jsx)(material_1.TextField, { label: v.label, size: "small", fullWidth: true, title: v.label, InputProps: exports.defaultInputProps, value: (_a = row.find(function (c, _i) { return columnIndex === _i; })) === null || _a === void 0 ? void 0 : _a.entry, onChange: function (e) { return handleChange(i, columnIndex, { label: v.label, entry: e.target.value }); } }))
                                        : v.type === 'Date' ? ((0, jsx_runtime_1.jsx)(exports.DateStringInput, { label: v.label, size: "small", fullWidth: true, title: v.label, field: field, value: (_b = row.find(function (c, _i) { return columnIndex === _i; })) === null || _b === void 0 ? void 0 : _b.entry, onChange: function (entry) {
                                                if (entry === void 0) { entry = ''; }
                                                return handleChange(i, columnIndex, { label: v.label, entry: entry });
                                            } }))
                                            : v.type === 'Select' ? ((0, jsx_runtime_1.jsxs)(material_1.FormControl, __assign({ size: "small", fullWidth: true }, { children: [(0, jsx_runtime_1.jsx)(material_1.InputLabel, __assign({ id: "demo-select-small" }, { children: v.label })), (0, jsx_runtime_1.jsxs)(material_1.Select, __assign({ label: v.label, size: "small", title: v.label, sx: exports.defaultInputProps.sx, value: (_d = row.find(function (c, _i) { return columnIndex === _i; })) === null || _d === void 0 ? void 0 : _d.entry, onChange: function (e) { return handleChange(i, columnIndex, { label: v.label, entry: e.target.value }); } }, { children: [(0, jsx_runtime_1.jsx)(material_1.MenuItem, __assign({ value: "" }, { children: (0, jsx_runtime_1.jsx)("em", { children: "None" }) })), v.info.choices.map(function (c) { return ((0, jsx_runtime_1.jsx)(material_1.MenuItem, __assign({ value: c }, { children: c }), c)); })] }))] })))
                                                : (v.type === 'Database' && v.info.databaseId && v.info.databaseLabel) ? ((0, jsx_runtime_1.jsx)(exports.DatabaseSelectInput, { responses: [], size: "small", field: __assign(__assign({}, field), { options: { databaseId: v.info.databaseId, databaseLabel: v.info.databaseLabel }, title: v.label }), value: ((_e = row.find(function (_, _i) { return columnIndex === _i; })) === null || _e === void 0 ? void 0 : _e.entry) ? [{
                                                            text: JSON.parse(((_f = row.find(function (_, _i) { return columnIndex === _i; })) === null || _f === void 0 ? void 0 : _f.entry) || '{}').text || '',
                                                            databaseId: JSON.parse(((_g = row.find(function (_, _i) { return columnIndex === _i; })) === null || _g === void 0 ? void 0 : _g.entry) || '{}').databaseId || '',
                                                            recordId: JSON.parse(((_h = row.find(function (_, _i) { return columnIndex === _i; })) === null || _h === void 0 ? void 0 : _h.entry) || '{}').recordId || '',
                                                        }] : [], onChange: function (records) { var _a; return handleChange(i, columnIndex, { label: v.label, entry: JSON.stringify((_a = records === null || records === void 0 ? void 0 : records[0]) !== null && _a !== void 0 ? _a : '') }); } }))
                                                    : null }), v.label));
                            }), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { ml: 'auto', width: iconWidth } }, { children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { Icon: __1.CancelIcon, label: (0, __1.form_display_text_for_language)(form, "Remove"), onClick: function () { return handleRemove(i); }, disabled: !field.isOptional && value.length === 1 }) }))] }), i), (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } })] })); }), (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "outlined", size: "small", onClick: handleNewRow, sx: { width: 200 } }, { children: (0, __1.form_display_text_for_language)(form, "Add new entry") }))] })));
};
exports.TableInput = TableInput;
var AutoFocusTextField = function (props) {
    var inputProps = props.inputProps, textFieldProps = __rest(props, ["inputProps"]);
    return (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({ InputProps: inputProps || exports.defaultInputProps }, textFieldProps));
};
exports.AutoFocusTextField = AutoFocusTextField;
var CustomDateStringInput = (0, react_2.forwardRef)(function (props, ref) {
    var inputProps = props.inputProps, textFieldProps = __rest(props, ["inputProps"]);
    return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({ InputProps: inputProps || exports.defaultInputProps, fullWidth: true, inputRef: ref }, textFieldProps)));
});
var DateStringInput = function (_a) {
    var _b, _d, _e;
    var field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "form"]);
    var inputRef = (0, react_2.useRef)(null);
    var minDate = ((_b = field.options) === null || _b === void 0 ? void 0 : _b.minDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.minDateOffsetMs) : undefined;
    var maxDate = ((_d = field.options) === null || _d === void 0 ? void 0 : _d.maxDateOffsetMs) !== undefined ? (0, hooks_1.dateFromOffsetMs)(field.options.maxDateOffsetMs) : undefined;
    // if (value && isDateString(value)) {
    //   console.log(value, new Date(
    //     new Date(MM_DD_YYYY_to_YYYY_MM_DD(value)).getTime()
    //   + (new Date().getTimezoneOffset() * 60 * 1000)
    //   ))
    // }
    return (((_e = field.options) === null || _e === void 0 ? void 0 : _e.useDatePicker)
        ? ((0, jsx_runtime_1.jsx)(react_datepicker_1.default // wrap in item to prevent movement on focused
        , { selected: (value && (0, __1.isDateString)(value))
                ? new Date(new Date((0, utilities_1.MM_DD_YYYY_to_YYYY_MM_DD)(value)).getTime()
                    + ((new Date().getTimezoneOffset() + 60) * 60 * 1000) // additional hour (60 minutes) needs to be added for date to line up properly
                )
                : undefined, onChange: function (d) { return onChange === null || onChange === void 0 ? void 0 : onChange((0, utilities_1.mm_dd_yyyy)(d), field.id); }, showTimeSelect: false, required: !field.isOptional, autoComplete: "off", dateFormat: "MM-dd-yyyy", customInput: (0, jsx_runtime_1.jsx)(CustomDateStringInput, __assign({ inputRef: inputRef }, props, { label: (!field.title && field.placeholder) ? field.placeholder : props.label })), 
            // className={css`width: 100%;`}
            className: (0, css_1.css)(templateObject_2 || (templateObject_2 = __makeTemplateObject(["", ""], ["", ""])), react_datepicker_2.datepickerCSS), minDate: minDate, maxDate: maxDate }))
        : ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, __assign({}, props, { required: !field.isOptional, fullWidth: true, placeholder: (0, __1.form_display_text_for_language)(form, "MM-DD-YYYY"), value: value, label: (!field.title && field.placeholder) ? field.placeholder : props.label, onChange: function (e) {
                var v = e.target.value || '';
                onChange((v.length === 2 && /\d{2}/.test(v) && (value === null || value === void 0 ? void 0 : value.length) !== 3 // allow deletion
                    ? v + '-'
                    : v.length === 5 && /\d{2}-\d{2}/.test(v) && (value === null || value === void 0 ? void 0 : value.length) !== 6 // allow deletion
                        ? v + '-'
                        : v)
                    .replaceAll('/', '-'), field.id);
            } }))));
};
exports.DateStringInput = DateStringInput;
var StringInput = function (_a) {
    var field = _a.field, value = _a.value, form = _a.form, onChange = _a.onChange, props = __rest(_a, ["field", "value", "form", "onChange"]);
    return ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, __assign({}, props, { required: !field.isOptional, fullWidth: true, value: value, onChange: function (e) { return onChange(e.target.value, field.id); }, placeholder: (field.placeholder || (0, __1.form_display_text_for_language)(form, "Answer here...", '')), label: (!field.title && field.placeholder) ? field.placeholder : props.label })));
};
exports.StringInput = StringInput;
var StringLongInput = function (_a) {
    var field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "form"]);
    return ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, __assign({}, props, { multiline: true, minRows: 3, maxRows: 8, required: !field.isOptional, fullWidth: true, value: value, onChange: function (e) { return onChange(e.target.value, field.id); }, placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Answer here...", ''), label: (!field.title && field.placeholder) ? field.placeholder : props.label })));
};
exports.StringLongInput = StringLongInput;
var PhoneInput = function (_a) {
    var field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "form"]);
    return ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, __assign({}, props, { required: !field.isOptional, fullWidth: true, value: value, onChange: function (e) { return onChange(e.target.value, field.id); }, placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Enter phone...", ''), label: (!field.title && field.placeholder) ? field.placeholder : props.label })));
};
exports.PhoneInput = PhoneInput;
var EmailInput = function (_a) {
    var field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "form"]);
    return ((0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, __assign({}, props, { required: !field.isOptional, fullWidth: true, type: "email", value: value, onChange: function (e) { return onChange(e.target.value, field.id); }, placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Enter email...", ''), label: (!field.title && field.placeholder) ? field.placeholder : props.label })));
};
exports.EmailInput = EmailInput;
var NumberInput = function (_a) {
    var field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, isSinglePage = _a.isSinglePage, autoFocus = _a.autoFocus, props = __rest(_a, ["field", "value", "onChange", "form", "isSinglePage", "autoFocus"]);
    // Prevent the default scroll behavior when focused on this input
    var inputRef = (0, react_2.useRef)(null);
    (0, react_2.useEffect)(function () {
        var _a;
        var handleWheel = function (e) {
            var _a;
            (_a = e === null || e === void 0 ? void 0 : e.preventDefault) === null || _a === void 0 ? void 0 : _a.call(e);
        };
        // Get the actual input element inside the TextField
        var inputElement = (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.querySelector('input');
        if (inputElement) {
            inputElement.addEventListener('wheel', handleWheel, { passive: false });
            // Clean up event listener when component unmounts
            return function () {
                inputElement.removeEventListener('wheel', handleWheel);
            };
        }
    }, []);
    return (
    // autoFocus only in the one-question-at-a-time wizard: on a single-page form this input can mount below
    // the caret (conditional logic revealing it mid-edit) and steal focus, scrolling itself into view.
    // Callers that pass neither isSinglePage nor autoFocus keep today's behavior.
    (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({ ref: inputRef, autoFocus: autoFocus !== null && autoFocus !== void 0 ? autoFocus : !isSinglePage, InputProps: exports.defaultInputProps }, props, { required: !field.isOptional, fullWidth: true, type: "number", 
        // fully controlled: React only writes a number input's DOM value when it differs numerically (a loose
        // `node.value != value`), so an in-progress "12." or "12.50" is never overwritten by the parsed answer.
        // Pass the answer through as a number -- stringifying it ("12.5") would make that a strict string compare.
        value: value !== null && value !== void 0 ? value : '', inputProps: __assign(__assign({}, props.inputProps), { step: 'any' }), onChange: function (e) {
            var parsed = parseFloat(e.target.value);
            // never emit NaN: it survives the `typeof value === 'number'` answer check and serializes to null
            onChange((isNaN(parsed) ? undefined : parsed), field.id);
        }, label: (!field.title && field.placeholder) ? field.placeholder : props.label, placeholder: field.placeholder || (0, __1.form_display_text_for_language)(form, "Enter a number...", ''), onScroll: function (e) { return e.preventDefault(); }, sx: {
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
        } })));
};
exports.NumberInput = NumberInput;
var insurance_record_column = function (record, label) {
    var _a, _b;
    return (((_b = (_a = record.values.find(function (v) { var _a, _b; return ((_b = (_a = v.label) === null || _a === void 0 ? void 0 : _a.trim()) === null || _b === void 0 ? void 0 : _b.toLowerCase()) === label; })) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString()) || '');
};
var payer_for_insurance_record = function (record) { return ({
    id: insurance_record_column(record, 'id'),
    name: insurance_record_column(record, 'name'),
    state: insurance_record_column(record, 'state'),
    type: insurance_record_column(record, 'type'),
    databaseRecord: record,
}); };
// a payer is offered when its record has no state, when the patient has no state, or when they match
var payer_matches_state = function (payer, state) { return (!payer.state || !state || payer.state === state); };
var insurance_uses_proxy_lookup = function (field) {
    var _a, _b, _d;
    return (((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE
        || ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.BRIDGE_TITLE
        || ((_d = field === null || field === void 0 ? void 0 : field.options) === null || _d === void 0 ? void 0 : _d.dataSource) === constants_1.STEDI_TITLE);
};
// The Insurer field itself. The list of payers and how it is searched differ by data source, so the
// two sources mount as separate children (below) and share this presentation.
var InsurancePayerAutocomplete = function (_a) {
    var _b, _d;
    var field = _a.field, form = _a.form, value = _a.value, onChange = _a.onChange, onDatabaseSelect = _a.onDatabaseSelect, inputProps = _a.inputProps, payers = _a.payers, onQueryChange = _a.onQueryChange, isSearching = _a.isSearching, helperText = _a.helperText;
    return ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, { freeSolo: !((_b = field.options) === null || _b === void 0 ? void 0 : _b.requirePredefinedInsurer), options: payers.map(function (p) { return p.name; }), value: (value === null || value === void 0 ? void 0 : value.payerName) || '', loading: isSearching, onChange: function (e, v) {
            var matched = payers.find(function (p) { return p.name === v; });
            if (matched === null || matched === void 0 ? void 0 : matched.databaseRecord) {
                onDatabaseSelect === null || onDatabaseSelect === void 0 ? void 0 : onDatabaseSelect([matched.databaseRecord]);
            }
            onChange(__assign(__assign({}, value), { payerName: v || '', payerId: (matched === null || matched === void 0 ? void 0 : matched.id) || '', payerType: (matched === null || matched === void 0 ? void 0 : matched.type) || '' }), field.id);
        }, onInputChange: ((_d = field.options) === null || _d === void 0 ? void 0 : _d.requirePredefinedInsurer)
            ? function (e, v, reason) { onQueryChange(v, reason); }
            : function (e, v, reason) {
                var _a, _b, _d;
                onQueryChange(v, reason);
                var databaseRecord = (_a = payers.find(function (p) { return p.name === v; })) === null || _a === void 0 ? void 0 : _a.databaseRecord;
                if (databaseRecord) {
                    onDatabaseSelect === null || onDatabaseSelect === void 0 ? void 0 : onDatabaseSelect([databaseRecord]);
                }
                // don't lose existing payerId on back-and-forth navigation
                onChange(__assign(__assign({}, value), { payerName: v || '', payerId: ((value === null || value === void 0 ? void 0 : value.payerName) === v && (value === null || value === void 0 ? void 0 : value.payerId) ? value.payerId : '') || ((_b = payers.find(function (p) { return p.name === v; })) === null || _b === void 0 ? void 0 : _b.id) || '', payerType: ((_d = payers.find(function (p) { return p.name === v; })) === null || _d === void 0 ? void 0 : _d.type) || '' }), field.id);
            }, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: (inputProps || exports.defaultInputProps).sx, endAdornment: ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [isSearching ? (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { color: "inherit", size: 20 }) : null, params.InputProps.endAdornment] })) }), required: !field.isOptional, size: "small", label: (0, __1.form_display_text_for_language)(form, "Insurer"), placeholder: insurance_uses_proxy_lookup(field) ? (0, __1.form_display_text_for_language)(form, "Search insurer...") : (0, __1.form_display_text_for_language)(form, "Insurer"), helperText: helperText }))); } }));
};
// Tellescope Database payers. Loads one page up-front and runs the same debounced server-side search
// as the Database question (useDatabaseChoices) from MIN_SEARCH_CHARS on, so a payer database of any
// size never downloads in full. Mounted only on this branch: the hook has no skip flag, so calling it
// for a Canvas/Bridge/Stedi field would issue a request and write a shared empty-databaseId cache entry.
var InsuranceDatabasePayerInput = function (_a) {
    var _b;
    var state = _a.state, props = __rest(_a, ["state"]);
    var field = props.field, form = props.form, value = props.value;
    var _d = (0, react_2.useState)(''), typing = _d[0], setTyping = _d[1];
    // The hook sorts what it caches by label_for_database_record, which reads options.databaseLabel --
    // unset on an Insurance field, so what this writes to the shared choicesForDatabase entry stays in
    // server order. A Database Select question pointed at the SAME database and mounted after this one
    // in the same page load therefore reads an unsorted cache. Accepted: setting databaseLabel here
    // would change which column this question's own lookups read.
    var _e = useDatabaseChoices({
        databaseId: (_b = field.options) === null || _b === void 0 ? void 0 : _b.databaseId,
        field: field,
        searchQuery: typing,
    }), choices = _e.choices, isSearching = _e.isSearching, minSearchChars = _e.minSearchChars;
    // The selected payer has to survive the result set changing under it (a new search, or the search
    // being cleared), or its id/type and its database record are lost on the next keystroke.
    var selectedPayerCache = (0, react_2.useRef)(new Map());
    var selectedName = (value === null || value === void 0 ? void 0 : value.payerName) || '';
    (0, react_2.useEffect)(function () {
        if (!selectedName)
            return;
        var selected = choices.find(function (c) { return insurance_record_column(c, 'name') === selectedName; });
        if (selected) {
            selectedPayerCache.current.set(selectedName, payer_for_insurance_record(selected));
        }
    }, [choices, selectedName]);
    var payers = (0, react_2.useMemo)(function () {
        // the state rule is applied here, over the current choices, so that answering an Address question
        // after the payers have loaded re-filters the list
        var filtered = (choices
            .map(function (c) { return payer_for_insurance_record(c); })
            .filter(function (p) { return payer_matches_state(p, state); }));
        var selected = selectedName ? selectedPayerCache.current.get(selectedName) : undefined;
        return (selected && !filtered.some(function (p) { return p.name === selectedName; }))
            ? __spreadArray(__spreadArray([], filtered, true), [selected], false) : filtered;
    }, [choices, state, selectedName]);
    var typed = typing.trim().length;
    return ((0, jsx_runtime_1.jsx)(InsurancePayerAutocomplete, __assign({}, props, { payers: payers, isSearching: isSearching, onQueryChange: function (v, reason) {
            // MUI resets the input to the selected option's label on selection (and on a value change
            // while unfocused). Searching for it would replace the results the patient was looking at.
            if (reason === 'reset')
                return;
            setTyping(v);
        }, helperText: (typed > 0 && typed < minSearchChars)
            ? (0, __1.form_display_text_for_language)(form, "Type 3 characters to search")
            : undefined })));
};
// Canvas, Bridge and Stedi payers, looked up against the integration while typing. Unchanged.
var InsuranceProxyPayerInput = function (props) {
    var _a;
    var field = props.field;
    var session = (0, __1.useResolvedSession)();
    var _b = (0, react_2.useState)([]), payers = _b[0], setPayers = _b[1];
    var _d = (0, react_2.useState)(''), query = _d[0], setQuery = _d[1];
    var searchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(function () {
        var _a, _b, _d;
        if (!query)
            return;
        if (searchRef.current === query)
            return;
        searchRef.current = query;
        var integration = (((_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE ? constants_1.CANVAS_TITLE
            : ((_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.STEDI_TITLE ? constants_1.STEDI_TITLE
                : constants_1.BRIDGE_TITLE);
        var type = ((_d = field === null || field === void 0 ? void 0 : field.options) === null || _d === void 0 ? void 0 : _d.dataSource) === constants_1.CANVAS_TITLE ? 'organizations' : 'payers';
        var t = setTimeout(function () { return (session.api.integrations.proxy_read({
            integration: integration,
            query: query,
            type: type,
        })
            .then(function (_a) {
            var data = _a.data;
            try {
                setPayers(data.map(function (d) {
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
            .catch(console.error)); }, 300);
        return function () { clearTimeout(t); };
    }, [session, (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.dataSource, query]);
    return ((0, jsx_runtime_1.jsx)(InsurancePayerAutocomplete, __assign({}, props, { payers: payers, onQueryChange: function (v) { if (v) {
            setQuery(v);
        } } })));
};
var InsuranceInput = function (_a) {
    var _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
    var field = _a.field, onDatabaseSelect = _a.onDatabaseSelect, value = _a.value, onChange = _a.onChange, form = _a.form, responses = _a.responses, enduser = _a.enduser, inputProps = _a.inputProps, props = __rest(_a, ["field", "onDatabaseSelect", "value", "onChange", "form", "responses", "enduser", "inputProps"]);
    var addressQuestion = (0, react_2.useMemo)(function () { return responses === null || responses === void 0 ? void 0 : responses.find(function (r) {
        var _a;
        if (r.answer.type !== 'Address')
            return false;
        if (r.field.intakeField !== 'Address')
            return false;
        // make sure state is actually defined (in case of multiple address questions, where 1+ are blank)
        if (!((_a = r.answer.value) === null || _a === void 0 ? void 0 : _a.state))
            return false;
        return true;
    }); }, [responses]);
    var state = (0, react_2.useMemo)(function () {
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
    var _p = (0, react_2.useMemo)(function () { return (0, utilities_1.insurance_relationships_for_field)(field); }, [(_b = field.options) === null || _b === void 0 ? void 0 : _b.billingProvider, (_d = field.options) === null || _d === void 0 ? void 0 : _d.dataSource, field.settings]), configuredOptions = _p.options, defaultRelationship = _p.defaultRelationship;
    var selectedRelationship = (value === null || value === void 0 ? void 0 : value.relationship) || defaultRelationship;
    // An already-answered relationship is always offered, even when the configured list no longer
    // contains it — which happens whenever an admin narrows the list after a patient saved a partial
    // response. The answer is deliberately kept (a display rule must not rewrite a submitted value),
    // and a MUI Select whose value is absent from its options renders BLANK, so without this the
    // patient sees an empty required field and cannot tell what they had chosen.
    var relationshipOptions = (0, react_2.useMemo)(function () { return (configuredOptions.includes(selectedRelationship)
        ? configuredOptions
        : __spreadArray(__spreadArray([], configuredOptions, true), [selectedRelationship], false)); }, [configuredOptions, selectedRelationship]);
    var payerInputProps = { field: field, form: form, value: value, onChange: onChange, onDatabaseSelect: onDatabaseSelect, inputProps: inputProps };
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, sx: { mt: '0' } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, sm: 6 }, { children: insurance_uses_proxy_lookup(field)
                    ? (0, jsx_runtime_1.jsx)(InsuranceProxyPayerInput, __assign({}, payerInputProps))
                    : (0, jsx_runtime_1.jsx)(InsuranceDatabasePayerInput, __assign({}, payerInputProps, { state: state })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, sm: 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, required: !field.isOptional, fullWidth: true, value: (_e = value === null || value === void 0 ? void 0 : value.memberId) !== null && _e !== void 0 ? _e : '', onChange: function (e) { return onChange(__assign(__assign({}, value), { memberId: e.target.value }), field.id); }, label: (0, __1.form_display_text_for_language)(form, "Member ID", ''), size: "small" }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, sm: 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, required: false, fullWidth: true, value: (_f = value === null || value === void 0 ? void 0 : value.planName) !== null && _f !== void 0 ? _f : '', onChange: function (e) { return onChange(__assign(__assign({}, value), { planName: e.target.value }), field.id); }, label: (0, __1.form_display_text_for_language)(form, "Plan Name", ''), size: "small" }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, sm: 6 }, { children: (0, jsx_runtime_1.jsx)(exports.DateStringInput, { size: "small", label: (0, __1.form_display_text_for_language)(form, "Plan Start Date"), inputProps: inputProps, field: __assign(__assign({}, field), { isOptional: true }), value: (value === null || value === void 0 ? void 0 : value.startDate) || '', onChange: function (startDate) {
                        return onChange(__assign(__assign({}, value), { startDate: startDate }), field.id);
                    } }) })), ((_g = field.options) === null || _g === void 0 ? void 0 : _g.includeGroupNumber) &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: inputProps || exports.defaultInputProps, fullWidth: true, value: (_h = value === null || value === void 0 ? void 0 : value.groupNumber) !== null && _h !== void 0 ? _h : '', onChange: function (e) { return onChange(__assign(__assign({}, value), { groupNumber: e.target.value }), field.id); }, label: (0, __1.form_display_text_for_language)(form, "Group Number", ''), size: "small" }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12 }, { children: (0, jsx_runtime_1.jsx)(StringSelector, { size: "small", label: (0, __1.form_display_text_for_language)(form, "Relationship to Policy Owner"), inputProps: inputProps, options: relationshipOptions, value: selectedRelationship, onChange: function (relationship) {
                        return onChange(__assign(__assign({}, value), { relationship: relationship || defaultRelationship }), field.id);
                    } }) })), selectedRelationship !== 'Self' &&
                (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12 }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { fontWeight: 'bold' } }, { children: (0, __1.form_display_text_for_language)(form, "Policy Owner Details") })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "First Name"), size: "small", InputProps: inputProps || exports.defaultInputProps, fullWidth: true, value: ((_j = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _j === void 0 ? void 0 : _j.fname) || '', required: !field.isOptional, onChange: function (e) {
                                    return onChange(__assign(__assign({}, value), { relationshipDetails: __assign(__assign({}, value === null || value === void 0 ? void 0 : value.relationshipDetails), { fname: e.target.value }) }), field.id);
                                } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Last Name"), size: "small", InputProps: inputProps || exports.defaultInputProps, fullWidth: true, value: ((_k = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _k === void 0 ? void 0 : _k.lname) || '', required: !field.isOptional, onChange: function (e) {
                                    return onChange(__assign(__assign({}, value), { relationshipDetails: __assign(__assign({}, value === null || value === void 0 ? void 0 : value.relationshipDetails), { lname: e.target.value }) }), field.id);
                                } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 6 }, { children: (0, jsx_runtime_1.jsx)(StringSelector, { options: constants_1.TELLESCOPE_GENDERS, size: "small", label: (0, __1.form_display_text_for_language)(form, "Gender"), inputProps: inputProps, value: ((_l = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _l === void 0 ? void 0 : _l.gender) || '', required: !field.isOptional, onChange: function (v) {
                                    return onChange(__assign(__assign({}, value), { relationshipDetails: __assign(__assign({}, value === null || value === void 0 ? void 0 : value.relationshipDetails), { gender: v }) }), field.id);
                                } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 6 }, { children: (0, jsx_runtime_1.jsx)(exports.DateStringInput, { size: "small", label: (0, __1.form_display_text_for_language)(form, "Date of Birth"), inputProps: inputProps, field: __assign(__assign({}, field), { isOptional: field.isOptional || ((_m = field.options) === null || _m === void 0 ? void 0 : _m.billingProvider) === 'Candid' }), value: ((_o = value === null || value === void 0 ? void 0 : value.relationshipDetails) === null || _o === void 0 ? void 0 : _o.dateOfBirth) || '', onChange: function (dateOfBirth) {
                                    return onChange(__assign(__assign({}, value), { relationshipDetails: __assign(__assign({}, value === null || value === void 0 ? void 0 : value.relationshipDetails), { dateOfBirth: dateOfBirth }) }), field.id);
                                } }) }))] })] })));
};
exports.InsuranceInput = InsuranceInput;
var StringSelector = function (_a) {
    var options = _a.options, value = _a.value, onChange = _a.onChange, required = _a.required, getDisplayValue = _a.getDisplayValue, inputProps = _a.inputProps, props = __rest(_a, ["options", "value", "onChange", "required", "getDisplayValue", "inputProps"]);
    return ((0, jsx_runtime_1.jsxs)(material_1.FormControl, __assign({ fullWidth: true, size: props.size, required: required }, { children: [(0, jsx_runtime_1.jsx)(material_1.InputLabel, { children: props.label }), (0, jsx_runtime_1.jsx)(material_1.Select, __assign({}, props, { value: value, onChange: function (e) { return onChange(e.target.value); }, fullWidth: true, sx: (inputProps || exports.defaultInputProps).sx }, { children: options.map(function (o, i) {
                    var _a;
                    return ((0, jsx_runtime_1.jsx)(material_1.MenuItem, __assign({ value: o }, { children: (_a = getDisplayValue === null || getDisplayValue === void 0 ? void 0 : getDisplayValue(o)) !== null && _a !== void 0 ? _a : o }), o || i));
                }) }))] })));
};
var BridgeEligibilityInput = function (_a) {
    var _b, _d, _e, _f, _g, _h, _j;
    var field = _a.field, value = _a.value, onChange = _a.onChange, responses = _a.responses, enduser = _a.enduser, inputProps = _a.inputProps, enduserId = _a.enduserId, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "responses", "enduser", "inputProps", "enduserId", "form"]);
    var session = (0, __1.useResolvedSession)();
    var _k = (0, react_2.useState)(false), loading = _k[0], setLoading = _k[1];
    var _l = (0, react_2.useState)(false), polling = _l[0], setPolling = _l[1];
    var _m = (0, react_2.useState)(), error = _m[0], setError = _m[1];
    // single-page form must require button-click to check, but 1-page-at-a-time enduser sessions should auto-check
    var isEnduserSession = session.type === 'enduser';
    var eligibilityType = ((_b = field.options) === null || _b === void 0 ? void 0 : _b.bridgeEligibilityType) || 'Soft';
    // Extract payerId from Insurance question response
    var _o = (0, react_2.useMemo)(function () {
        var _a, _b, _d, _e;
        var insuranceResponse = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.payerId); });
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
    }, [responses]), payerId = _o[0], memberId = _o[1], payerName = _o[2];
    // Extract state from Address question or enduser
    var state = (0, react_2.useMemo)(function () {
        var _a, _b;
        // Find Address field with state value
        var addressResponse = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state); });
        if (((_a = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address') {
            return (_b = addressResponse.answer.value) === null || _b === void 0 ? void 0 : _b.state;
        }
        // enduser state is automatically resolved on the backend as default
    }, [responses]);
    // Soft eligibility check function - supports multiple service type IDs
    var checkProviderEligibility = (0, react_2.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var serviceTypeIds, results, allUserIds, uniqueUserIds, aggregatedStatus, err_1;
        var _a, _b;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    serviceTypeIds = (_a = field.options) === null || _a === void 0 ? void 0 : _a.bridgeServiceTypeIds;
                    if (!serviceTypeIds || serviceTypeIds.length === 0) {
                        setError('Bridge Service Type IDs not configured');
                        return [2 /*return*/];
                    }
                    // payerId and state can be automatically resolved on the backend, if already saved on Enduser, so not required here
                    // (not on a public form link: payerId, and memberId for a service check, must come from this form)
                    setLoading(true);
                    setError(undefined);
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, Promise.all(serviceTypeIds.map(function (serviceTypeId) { return __awaiter(void 0, void 0, void 0, function () {
                            var data, err_2;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        _a.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, session.api.integrations.proxy_read({
                                                id: enduserId,
                                                integration: constants_1.BRIDGE_TITLE,
                                                type: 'provider-eligibility',
                                                query: JSON.stringify({
                                                    serviceTypeId: serviceTypeId,
                                                    payerId: payerId,
                                                    state: state,
                                                }),
                                            })];
                                    case 1:
                                        data = (_a.sent()).data;
                                        return [2 /*return*/, {
                                                serviceTypeId: serviceTypeId,
                                                status: (data === null || data === void 0 ? void 0 : data.status) || 'unknown',
                                                userIds: (data === null || data === void 0 ? void 0 : data.userIds) || [],
                                            }];
                                    case 2:
                                        err_2 = _a.sent();
                                        console.error("Provider eligibility check failed for ".concat(serviceTypeId, ":"), err_2);
                                        return [2 /*return*/, {
                                                serviceTypeId: serviceTypeId,
                                                status: 'error',
                                                userIds: [],
                                                error: err_2 === null || err_2 === void 0 ? void 0 : err_2.message,
                                            }];
                                    case 3: return [2 /*return*/];
                                }
                            });
                        }); }))
                        // Aggregate results - union of userIds across all service types
                    ];
                case 2:
                    results = _d.sent();
                    allUserIds = results.flatMap(function (r) { return r.userIds; });
                    uniqueUserIds = Array.from(new Set(allUserIds));
                    aggregatedStatus = results.some(function (r) { return r.status === 'ELIGIBLE'; })
                        ? 'ELIGIBLE'
                        : ((_b = results.find(function (r) { return r.status !== 'error'; })) === null || _b === void 0 ? void 0 : _b.status) || 'unknown';
                    // Store aggregated userIds in shared variable for Appointment Booking to use
                    (0, exports.setBridgeEligibilityUserIds)(uniqueUserIds);
                    // Update the answer with aggregated results
                    onChange({
                        payerId: payerId,
                        status: aggregatedStatus,
                        userIds: uniqueUserIds,
                    }, field.id);
                    return [3 /*break*/, 5];
                case 3:
                    err_1 = _d.sent();
                    setError((err_1 === null || err_1 === void 0 ? void 0 : err_1.message) || 'Failed to check eligibility');
                    console.error('Provider eligibility check failed:', err_1);
                    return [3 /*break*/, 5];
                case 4:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); }, [session, field, payerId, state, onChange, enduserId]);
    // Hard eligibility check function with polling - supports multiple service type IDs
    var checkServiceEligibility = (0, react_2.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var serviceTypeIds, initiatedChecks_1, pollForAllResults, err_3;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    serviceTypeIds = (_a = field.options) === null || _a === void 0 ? void 0 : _a.bridgeServiceTypeIds;
                    if (!serviceTypeIds || serviceTypeIds.length === 0) {
                        setError('Bridge Service Type IDs not configured');
                        return [2 /*return*/];
                    }
                    setLoading(true);
                    setError(undefined);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, Promise.all(serviceTypeIds.map(function (serviceTypeId) { return __awaiter(void 0, void 0, void 0, function () {
                            var data, serviceEligibilityId, err_4;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        _a.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, session.api.integrations.proxy_read({
                                                id: enduserId,
                                                integration: constants_1.BRIDGE_TITLE,
                                                type: 'service-eligibility',
                                                query: JSON.stringify({
                                                    serviceTypeId: serviceTypeId,
                                                    payerId: payerId,
                                                    memberId: memberId,
                                                    state: state,
                                                }),
                                            })];
                                    case 1:
                                        data = (_a.sent()).data;
                                        serviceEligibilityId = data === null || data === void 0 ? void 0 : data.id;
                                        if (!serviceEligibilityId) {
                                            throw new Error('No service eligibility ID returned');
                                        }
                                        return [2 /*return*/, {
                                                serviceTypeId: serviceTypeId,
                                                serviceEligibilityId: serviceEligibilityId,
                                                error: undefined,
                                            }];
                                    case 2:
                                        err_4 = _a.sent();
                                        console.error("Service eligibility check initiation failed for ".concat(serviceTypeId, ":"), err_4);
                                        return [2 /*return*/, {
                                                serviceTypeId: serviceTypeId,
                                                serviceEligibilityId: null,
                                                error: err_4 === null || err_4 === void 0 ? void 0 : err_4.message,
                                            }];
                                    case 3: return [2 /*return*/];
                                }
                            });
                        }); }))];
                case 2:
                    initiatedChecks_1 = _b.sent();
                    setLoading(false);
                    setPolling(true);
                    pollForAllResults = function () { return __awaiter(void 0, void 0, void 0, function () {
                        var maxAttempts, checkStatuses, attempts, pollAll;
                        return __generator(this, function (_a) {
                            maxAttempts = 60 // Poll for up to 60 attempts (2 minutes at 2s intervals)
                            ;
                            checkStatuses = new Map(initiatedChecks_1.map(function (check) { return [
                                check.serviceTypeId,
                                {
                                    completed: check.error !== undefined || check.serviceEligibilityId === null,
                                    result: check.error ? { status: 'error', userIds: [], error: check.error } : null,
                                    serviceEligibilityId: check.serviceEligibilityId,
                                }
                            ]; }));
                            attempts = 0;
                            pollAll = function () { return __awaiter(void 0, void 0, void 0, function () {
                                var pollPromises, allCompleted, results, allUserIds, uniqueUserIds, aggregatedStatus;
                                var _a;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            if (attempts >= maxAttempts) {
                                                setError('Eligibility check timed out. Please try again.');
                                                setPolling(false);
                                                return [2 /*return*/];
                                            }
                                            attempts++;
                                            pollPromises = initiatedChecks_1
                                                .filter(function (check) {
                                                var status = checkStatuses.get(check.serviceTypeId);
                                                return check.serviceEligibilityId && status && !status.completed;
                                            })
                                                .map(function (check) { return __awaiter(void 0, void 0, void 0, function () {
                                                var pollData, status_1, checkStatus, err_5, checkStatus;
                                                return __generator(this, function (_a) {
                                                    switch (_a.label) {
                                                        case 0:
                                                            _a.trys.push([0, 2, , 3]);
                                                            return [4 /*yield*/, session.api.integrations.proxy_read({
                                                                    id: check.serviceEligibilityId,
                                                                    integration: constants_1.BRIDGE_TITLE,
                                                                    type: 'service-eligibility-poll',
                                                                })];
                                                        case 1:
                                                            pollData = (_a.sent()).data;
                                                            status_1 = pollData === null || pollData === void 0 ? void 0 : pollData.status;
                                                            // Check if we're in a terminal state
                                                            if (status_1 && status_1 !== 'PENDING') {
                                                                checkStatus = checkStatuses.get(check.serviceTypeId);
                                                                checkStatus.completed = true;
                                                                checkStatus.result = {
                                                                    status: status_1 || 'unknown',
                                                                    userIds: (pollData === null || pollData === void 0 ? void 0 : pollData.userIds) || [],
                                                                    error: undefined,
                                                                };
                                                            }
                                                            return [3 /*break*/, 3];
                                                        case 2:
                                                            err_5 = _a.sent();
                                                            console.error("Service eligibility polling failed for ".concat(check.serviceTypeId, ":"), err_5);
                                                            checkStatus = checkStatuses.get(check.serviceTypeId);
                                                            checkStatus.completed = true;
                                                            checkStatus.result = {
                                                                status: 'error',
                                                                userIds: [],
                                                                error: err_5 === null || err_5 === void 0 ? void 0 : err_5.message,
                                                            };
                                                            return [3 /*break*/, 3];
                                                        case 3: return [2 /*return*/];
                                                    }
                                                });
                                            }); });
                                            return [4 /*yield*/, Promise.all(pollPromises)
                                                // Check if all checks are completed
                                            ];
                                        case 1:
                                            _b.sent();
                                            allCompleted = Array.from(checkStatuses.values()).every(function (s) { return s.completed; });
                                            if (allCompleted) {
                                                results = Array.from(checkStatuses.entries()).map(function (_a) {
                                                    var _b, _d;
                                                    var serviceTypeId = _a[0], status = _a[1];
                                                    return ({
                                                        serviceTypeId: serviceTypeId,
                                                        status: ((_b = status.result) === null || _b === void 0 ? void 0 : _b.status) || 'unknown',
                                                        userIds: ((_d = status.result) === null || _d === void 0 ? void 0 : _d.userIds) || [],
                                                    });
                                                });
                                                allUserIds = results.flatMap(function (r) { return r.userIds; });
                                                uniqueUserIds = Array.from(new Set(allUserIds));
                                                aggregatedStatus = results.some(function (r) { return r.status === 'ELIGIBLE'; })
                                                    ? 'ELIGIBLE'
                                                    : ((_a = results.find(function (r) { return r.status !== 'error'; })) === null || _a === void 0 ? void 0 : _a.status) || 'unknown';
                                                // Store aggregated userIds in shared variable for Appointment Booking to use
                                                (0, exports.setBridgeEligibilityUserIds)(uniqueUserIds);
                                                // Update the answer with aggregated results
                                                onChange({
                                                    payerId: payerId,
                                                    status: aggregatedStatus,
                                                    userIds: uniqueUserIds,
                                                }, field.id);
                                                setPolling(false);
                                                return [2 /*return*/];
                                            }
                                            // Still have pending checks, poll again after delay
                                            setTimeout(pollAll, 2000); // Poll every 2 seconds
                                            return [2 /*return*/];
                                    }
                                });
                            }); };
                            pollAll();
                            return [2 /*return*/];
                        });
                    }); };
                    pollForAllResults();
                    return [3 /*break*/, 4];
                case 3:
                    err_3 = _b.sent();
                    setError((err_3 === null || err_3 === void 0 ? void 0 : err_3.message) || 'Failed to check service eligibility');
                    console.error('Service eligibility check failed:', err_3);
                    setLoading(false);
                    setPolling(false);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); }, [session, field, payerId, memberId, state, onChange, enduserId]);
    // Auto-check eligibility for enduser sessions
    var autoCheckRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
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
    var errorComponent = (0, react_2.useMemo)(function () { return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' } }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Paper, __assign({ style: {
                    padding: 16,
                    backgroundColor: '#ffebee',
                    border: '2px solid #f44336'
                } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h2", style: { color: '#f44336' } }, { children: "\u26A0\uFE0F" })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h6", align: "center", color: "error" }, { children: "Unable to Check Eligibility" })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", align: "center", style: { color: '#d32f2f' } }, { children: error })) }))] })) })) })) }))); }, [error]);
    var checkingEligibilityComponent = (0, react_2.useMemo)(function () { return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: 40 }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body1" }, { children: polling ? 'Verifying eligibility with insurance...' : 'Checking eligibility...' })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: polling ? 'This usually takes 15-30 seconds' : 'This may take a few moments' })) }))] }))); }, [polling]);
    var resultsComponent = (0, react_2.useMemo)(function () {
        var isEligible = (value === null || value === void 0 ? void 0 : value.status) === 'ELIGIBLE';
        return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column" }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Paper, __assign({ style: {
                        padding: 16,
                        backgroundColor: isEligible ? '#e8f5e9' : '#fff3e0',
                        border: "2px solid ".concat(isEligible ? '#4caf50' : '#ff9800')
                    } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: isEligible ? ((0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { style: { fontSize: 48, color: '#4caf50' } })) : ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h2", style: { color: '#ff9800' } }, { children: "\u26A0\uFE0F" }))) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h6", align: "center" }, { children: isEligible
                                        ? "".concat(payerName || 'Your insurance provider', " is accepted!")
                                        : 'Eligibility Status: ' + (0, utilities_1.first_letter_capitalized)(((value === null || value === void 0 ? void 0 : value.status) || 'Unknown').toLowerCase()) })) }))] })) })) })) })));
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
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column" }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Eligibility Type: ", eligibilityType] })), (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Service Type IDs: ", ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.bridgeServiceTypeIds) === null || _e === void 0 ? void 0 : _e.join(', ')) || 'Not configured'] })), state && (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["State: ", state] })), payerId && (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Payer ID: ", payerId] })), memberId && (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Member ID: ", memberId] }))] })), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "error" }, { children: error })) }))), polling && ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "primary" }, { children: (0, __1.form_display_text_for_language)(form, "Polling for results... (this may take 15-30 seconds)") })) }))), (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true, container: true, spacing: 2 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkProviderEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Provider Eligibility (Free)"), submittingText: (0, __1.form_display_text_for_language)(form, "Checking..."), submitting: loading && !polling, disabled: !((_g = (_f = field.options) === null || _f === void 0 ? void 0 : _f.bridgeServiceTypeIds) === null || _g === void 0 ? void 0 : _g.length) || loading || polling }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkServiceEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Service Eligibility (Paid)"), submittingText: polling ? (0, __1.form_display_text_for_language)(form, "Polling...") : (0, __1.form_display_text_for_language)(form, "Initiating..."), submitting: loading || polling, disabled: !((_j = (_h = field.options) === null || _h === void 0 ? void 0 : _h.bridgeServiceTypeIds) === null || _j === void 0 ? void 0 : _j.length) || loading || polling }) }))] })), value && ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "caption", color: "textSecondary" }, { children: "Current Answer:" })), (0, jsx_runtime_1.jsx)("pre", __assign({ style: { fontSize: 11, whiteSpace: 'pre-wrap', wordBreak: 'break-word' } }, { children: JSON.stringify(value, null, 2) }))] })))] })));
};
exports.BridgeEligibilityInput = BridgeEligibilityInput;
var CandidEligibilityInput = function (_a) {
    var _b, _d;
    var field = _a.field, value = _a.value, onChange = _a.onChange, responses = _a.responses, enduser = _a.enduser, inputProps = _a.inputProps, enduserId = _a.enduserId, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "responses", "enduser", "inputProps", "enduserId", "form"]);
    var session = (0, __1.useResolvedSession)();
    var _e = (0, react_2.useState)(false), loading = _e[0], setLoading = _e[1];
    var _f = (0, react_2.useState)(), error = _f[0], setError = _f[1];
    var isEnduserSession = session.type === 'enduser';
    // Extract payerId from Insurance question response
    var _g = (0, react_2.useMemo)(function () {
        var _a, _b, _d, _e;
        var insuranceResponse = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.payerId); });
        if (((_a = insuranceResponse === null || insuranceResponse === void 0 ? void 0 : insuranceResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance') {
            return [
                (_b = insuranceResponse.answer.value) === null || _b === void 0 ? void 0 : _b.payerId,
                (_d = insuranceResponse.answer.value) === null || _d === void 0 ? void 0 : _d.memberId,
                (_e = insuranceResponse.answer.value) === null || _e === void 0 ? void 0 : _e.payerName,
            ];
        }
        return [];
    }, [responses]), payerId = _g[0], memberId = _g[1], payerName = _g[2];
    var checkEligibility = (0, react_2.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var data, err_6;
        var _a, _b;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    setLoading(true);
                    setError(undefined);
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, session.api.integrations.proxy_read({
                            id: enduserId,
                            integration: constants_1.CANDID_TITLE,
                            type: 'candid-eligibility',
                            query: JSON.stringify({
                                serviceCode: (_a = field.options) === null || _a === void 0 ? void 0 : _a.candidServiceCode,
                                npi: (_b = field.options) === null || _b === void 0 ? void 0 : _b.candidNPI,
                                payerId: payerId,
                                memberId: memberId,
                                payerName: payerName,
                            }),
                        })];
                case 2:
                    data = (_d.sent()).data;
                    onChange({
                        payerId: payerId,
                        status: data === null || data === void 0 ? void 0 : data.status,
                        benefits: data === null || data === void 0 ? void 0 : data.benefits,
                        planMetadata: data === null || data === void 0 ? void 0 : data.planMetadata,
                    }, field.id);
                    setLoading(false);
                    return [3 /*break*/, 4];
                case 3:
                    err_6 = _d.sent();
                    setError((err_6 === null || err_6 === void 0 ? void 0 : err_6.message) || 'Failed to check eligibility');
                    console.error('Candid eligibility check failed:', err_6);
                    setLoading(false);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); }, [session, field, payerId, memberId, payerName, onChange, enduserId]);
    // Auto-check eligibility for enduser sessions
    var autoCheckRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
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
    var errorComponent = (0, react_2.useMemo)(function () { return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' } }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Paper, __assign({ style: {
                    padding: 16,
                    backgroundColor: '#ffebee',
                    border: '2px solid #f44336'
                } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h2", style: { color: '#f44336' } }, { children: "!" })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h6", align: "center", color: "error" }, { children: "Unable to Check Eligibility" })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", align: "center", style: { color: '#d32f2f' } }, { children: error })) }))] })) })) })) }))); }, [error]);
    var checkingEligibilityComponent = (0, react_2.useMemo)(function () { return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: 40 }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body1" }, { children: "Checking eligibility..." })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: "This may take a few moments" })) }))] }))); }, []);
    var resultsComponent = (0, react_2.useMemo)(function () {
        var isActive = (value === null || value === void 0 ? void 0 : value.status) === 'ACTIVE';
        return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column" }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Paper, __assign({ style: {
                        padding: 16,
                        backgroundColor: isActive ? '#e8f5e9' : '#fff8e1',
                        border: "2px solid ".concat(isActive ? '#4caf50' : '#ffa000')
                    } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: isActive ? ((0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { style: { fontSize: 48, color: '#4caf50' } })) : ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h2", style: { color: '#ffa000' } }, { children: "!" }))) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h6", align: "center" }, { children: isActive
                                        ? "".concat(payerName || 'Insurance', " eligibility verified")
                                        : 'Eligibility Status: ' + (0, utilities_1.first_letter_capitalized)(((value === null || value === void 0 ? void 0 : value.status) || 'Unknown').toLowerCase()) })) }))] })) })) })) })));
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
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column" }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Service Code: ", ((_b = field.options) === null || _b === void 0 ? void 0 : _b.candidServiceCode) || 'Not configured'] })), (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Provider NPI: ", ((_d = field.options) === null || _d === void 0 ? void 0 : _d.candidNPI) || 'Not configured'] })), payerId && (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Payer ID: ", payerId] })), memberId && (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Member ID: ", memberId] }))] })), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "error" }, { children: error })) }))), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, container: true, spacing: 2 }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Eligibility"), submittingText: (0, __1.form_display_text_for_language)(form, "Checking..."), submitting: loading, disabled: loading }) })) })), value && ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "caption", color: "textSecondary" }, { children: "Current Answer:" })), (0, jsx_runtime_1.jsx)("pre", __assign({ style: { fontSize: 11, whiteSpace: 'pre-wrap', wordBreak: 'break-word' } }, { children: JSON.stringify(value, null, 2) }))] })))] })));
};
exports.CandidEligibilityInput = CandidEligibilityInput;
var StediEligibilityInput = function (_a) {
    var _b, _d;
    var field = _a.field, value = _a.value, onChange = _a.onChange, responses = _a.responses, enduser = _a.enduser, inputProps = _a.inputProps, enduserId = _a.enduserId, form = _a.form, formResponseId = _a.formResponseId, props = __rest(_a, ["field", "value", "onChange", "responses", "enduser", "inputProps", "enduserId", "form", "formResponseId"]);
    var session = (0, __1.useResolvedSession)();
    var _e = (0, react_2.useState)(false), loading = _e[0], setLoading = _e[1];
    var _f = (0, react_2.useState)(), error = _f[0], setError = _f[1];
    var isEnduserSession = session.type === 'enduser';
    // Extract payerId from Insurance question response
    var _g = (0, react_2.useMemo)(function () {
        var _a, _b, _d, _e;
        var insuranceResponse = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.payerId); });
        if (((_a = insuranceResponse === null || insuranceResponse === void 0 ? void 0 : insuranceResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Insurance') {
            return [
                (_b = insuranceResponse.answer.value) === null || _b === void 0 ? void 0 : _b.payerId,
                (_d = insuranceResponse.answer.value) === null || _d === void 0 ? void 0 : _d.memberId,
                (_e = insuranceResponse.answer.value) === null || _e === void 0 ? void 0 : _e.payerName,
            ];
        }
        return [];
    }, [responses]), payerId = _g[0], memberId = _g[1], payerName = _g[2];
    var checkEligibility = (0, react_2.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var data, err_7;
        var _a, _b;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    setLoading(true);
                    setError(undefined);
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, session.api.integrations.proxy_read({
                            id: enduserId,
                            integration: constants_1.STEDI_TITLE,
                            type: 'stedi-eligibility',
                            query: JSON.stringify({
                                serviceCode: (_a = field.options) === null || _a === void 0 ? void 0 : _a.stediServiceCode,
                                npi: (_b = field.options) === null || _b === void 0 ? void 0 : _b.stediNPI,
                                payerId: payerId,
                                memberId: memberId,
                                payerName: payerName,
                                formResponseId: formResponseId,
                            }),
                        })];
                case 2:
                    data = (_d.sent()).data;
                    onChange({
                        payerId: payerId,
                        status: data === null || data === void 0 ? void 0 : data.status,
                        benefits: data === null || data === void 0 ? void 0 : data.benefits,
                        planMetadata: data === null || data === void 0 ? void 0 : data.planMetadata,
                    }, field.id);
                    setLoading(false);
                    return [3 /*break*/, 4];
                case 3:
                    err_7 = _d.sent();
                    setError((err_7 === null || err_7 === void 0 ? void 0 : err_7.message) || 'Failed to check eligibility');
                    console.error('Stedi eligibility check failed:', err_7);
                    setLoading(false);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); }, [session, field, payerId, memberId, payerName, onChange, enduserId, formResponseId]);
    // Auto-check eligibility for enduser sessions
    var autoCheckRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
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
    var errorComponent = (0, react_2.useMemo)(function () { return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' } }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Paper, __assign({ style: {
                    padding: 16,
                    backgroundColor: '#ffebee',
                    border: '2px solid #f44336'
                } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h2", style: { color: '#f44336' } }, { children: "!" })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h6", align: "center", color: "error" }, { children: "Unable to Check Eligibility" })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", align: "center", style: { color: '#d32f2f' } }, { children: error })) }))] })) })) })) }))); }, [error]);
    var checkingEligibilityComponent = (0, react_2.useMemo)(function () { return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center", style: { padding: '20px 0' } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: 40 }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body1" }, { children: "Checking eligibility..." })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: "This may take a few moments" })) }))] }))); }, []);
    var resultsComponent = (0, react_2.useMemo)(function () {
        var isActive = (value === null || value === void 0 ? void 0 : value.status) === 'ACTIVE';
        return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column" }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Paper, __assign({ style: {
                        padding: 16,
                        backgroundColor: isActive ? '#e8f5e9' : '#fff8e1',
                        border: "2px solid ".concat(isActive ? '#4caf50' : '#ffa000')
                    } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: isActive ? ((0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { style: { fontSize: 48, color: '#4caf50' } })) : ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h2", style: { color: '#ffa000' } }, { children: "!" }))) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "h6", align: "center" }, { children: isActive
                                        ? "".concat(payerName || 'Insurance', " eligibility verified")
                                        : 'Eligibility Status: ' + (0, utilities_1.first_letter_capitalized)(((value === null || value === void 0 ? void 0 : value.status) || 'Unknown').toLowerCase()) })) }))] })) })) })) })));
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
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, direction: "column" }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Service Code: ", ((_b = field.options) === null || _b === void 0 ? void 0 : _b.stediServiceCode) || 'Not configured'] })), (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Provider NPI: ", ((_d = field.options) === null || _d === void 0 ? void 0 : _d.stediNPI) || 'Not configured'] })), payerId && (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Payer ID: ", payerId] })), memberId && (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: ["Member ID: ", memberId] }))] })), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "error" }, { children: error })) }))), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, container: true, spacing: 2 }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "outlined", onClick: checkEligibility, submitText: (0, __1.form_display_text_for_language)(form, "Check Eligibility"), submittingText: (0, __1.form_display_text_for_language)(form, "Checking..."), submitting: loading, disabled: loading }) })) })), value && ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "caption", color: "textSecondary" }, { children: "Current Answer:" })), (0, jsx_runtime_1.jsx)("pre", __assign({ style: { fontSize: 11, whiteSpace: 'pre-wrap', wordBreak: 'break-word' } }, { children: JSON.stringify(value, null, 2) }))] })))] })));
};
exports.StediEligibilityInput = StediEligibilityInput;
var PharmacySearchInput = function (_a) {
    var field = _a.field, rawValue = _a.value, onChange = _a.onChange, responses = _a.responses, enduser = _a.enduser, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "responses", "enduser", "form"]);
    var value = rawValue;
    var session = (0, __1.useResolvedSession)();
    // Get initial ZIP code from responses or enduser data
    var getInitialZipCode = function () {
        var _a;
        // Check Address field responses first
        var addressResponse = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a, _b, _d; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.zipCode); });
        if (((_a = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address') {
            var addressValue = addressResponse.answer.value;
            if (addressValue === null || addressValue === void 0 ? void 0 : addressValue.zipCode) {
                return addressValue.zipCode;
            }
        }
        // Fall back to enduser.zipCode
        return (enduser === null || enduser === void 0 ? void 0 : enduser.zipCode) || '';
    };
    var _b = (0, react_2.useState)(getInitialZipCode()), zipCode = _b[0], setZipCode = _b[1];
    var _d = (0, react_2.useState)(false), loading = _d[0], setLoading = _d[1];
    var _e = (0, react_2.useState)(), error = _e[0], setError = _e[1];
    var _f = (0, react_2.useState)([]), pharmacies = _f[0], setPharmacies = _f[1];
    var _g = (0, react_2.useState)(false), hasSearched = _g[0], setHasSearched = _g[1];
    var searchPharmacies = (0, react_2.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var data, err_8;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!zipCode || zipCode.length !== 5) {
                        setError((0, __1.form_display_text_for_language)(form, 'Please enter a valid 5-digit ZIP code'));
                        return [2 /*return*/];
                    }
                    setLoading(true);
                    setError(undefined);
                    setHasSearched(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, session.api.integrations.proxy_read({
                            integration: 'ScriptSure',
                            type: 'pharmacy-search',
                            query: JSON.stringify({ zipCode: zipCode }),
                        })];
                case 2:
                    data = (_a.sent()).data;
                    setPharmacies(data || []);
                    if (!(data === null || data === void 0 ? void 0 : data.length)) {
                        setError((0, __1.form_display_text_for_language)(form, 'No pharmacies found for this ZIP code'));
                    }
                    return [3 /*break*/, 5];
                case 3:
                    err_8 = _a.sent();
                    setError((err_8 === null || err_8 === void 0 ? void 0 : err_8.message) || (0, __1.form_display_text_for_language)(form, 'Failed to search pharmacies'));
                    setPharmacies([]);
                    return [3 /*break*/, 5];
                case 4:
                    setLoading(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); }, [session, zipCode, form]);
    var handleSelectPharmacy = function (pharmacy) {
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
    var formatPharmacyAddress = function (p) {
        var parts = [p.addressLine1, p.city, p.stateProvince, p.postalCode].filter(Boolean);
        return parts.join(', ');
    };
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 2 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 2, alignItems: "flex-end" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 8, sm: 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "ZIP Code"), value: zipCode, onChange: function (e) { return setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5)); }, InputProps: exports.defaultInputProps, placeholder: "12345", required: !field.isOptional }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 4, sm: 6 }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "contained", onClick: searchPharmacies, submitText: (0, __1.form_display_text_for_language)(form, "Search"), submittingText: (0, __1.form_display_text_for_language)(form, "Searching..."), submitting: loading, disabled: zipCode.length !== 5 || loading, style: { width: '100%', marginTop: 0 } }) }))] })) })), error && ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error", sx: { fontSize: 14 } }, { children: error })) }))), value && ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Paper, __assign({ elevation: 2, sx: { p: 2, backgroundColor: '#e8f5e9' } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", justifyContent: "space-between" }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true, xs: true }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "subtitle1", fontWeight: "bold" }, { children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { sx: { color: 'success.main', mr: 1, verticalAlign: 'middle' } }), value.businessName] })), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "text.secondary" }, { children: formatPharmacyAddress(value) })), value.primaryTelephone && ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "text.secondary" }, { children: value.primaryTelephone })))] })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.IconButton, __assign({ onClick: function () { return onChange(undefined, field.id); }, size: "small" }, { children: (0, jsx_runtime_1.jsx)(__1.CancelIcon, {}) })) }))] })) })) }))), !value && hasSearched && pharmacies.length > 0 && ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "subtitle2", sx: { mb: 1 } }, { children: [pharmacies.length, " ", (0, __1.form_display_text_for_language)(form, pharmacies.length === 1 ? 'pharmacy found' : 'pharmacies found')] })), (0, jsx_runtime_1.jsx)(material_1.Box, __assign({ sx: { maxHeight: 300, overflow: 'auto' } }, { children: pharmacies.map(function (pharmacy, index) { return ((0, jsx_runtime_1.jsxs)(material_1.Paper, __assign({ elevation: 1, sx: {
                                p: 1.5,
                                mb: 1,
                                cursor: 'pointer',
                                '&:hover': { backgroundColor: '#f5f5f5' },
                            }, onClick: function () { return handleSelectPharmacy(pharmacy); } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "subtitle2", fontWeight: "medium" }, { children: pharmacy.businessName })), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "text.secondary" }, { children: formatPharmacyAddress(pharmacy) })), pharmacy.primaryTelephone && ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "caption", color: "text.secondary" }, { children: pharmacy.primaryTelephone })))] }), "".concat(pharmacy.ncpdpId, "-").concat(index))); }) }))] }))), loading && ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {}) })))] })));
};
exports.PharmacySearchInput = PharmacySearchInput;
var HourSelector = function (props) { return ((0, jsx_runtime_1.jsx)(StringSelector, __assign({}, props, { options: Array(12).fill('').map(function (_, i) { return (i + 1) <= 9 ? "0".concat(i + 1) : (i + 1).toString(); }) }))); };
var MinuteSelector = function (props) { return ((0, jsx_runtime_1.jsx)(StringSelector, __assign({}, props, { options: Array(60).fill('').map(function (_, i) { return i <= 9 ? "0".concat(i) : i.toString(); }) }))); };
var AmPmSelector = function (props) { return ((0, jsx_runtime_1.jsx)(StringSelector, __assign({}, props, { options: ['AM', 'PM'] }))); };
var TimeInput = function (_a) {
    var field = _a.field, value = _a.value, onChange = _a.onChange, props = __rest(_a, ["field", "value", "onChange"]);
    var _b = (value || '').split(':'), hour = _b[0], _d = _b[1], rest = _d === void 0 ? '' : _d;
    var _e = rest.split(' '), minute = _e[0], amPm = _e[1], _f = _e[2], zone = _f === void 0 ? (0, utilities_1.getLocalTimezone)() : _f;
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: 'center', spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: 100 } }, { children: (0, jsx_runtime_1.jsx)(HourSelector, { value: hour, onChange: function (hour) { return onChange("".concat(hour, ":").concat(minute, " ").concat(amPm, " ").concat(zone), field.id); } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: 100 } }, { children: (0, jsx_runtime_1.jsx)(MinuteSelector, { value: minute, onChange: function (minute) { return onChange("".concat(hour, ":").concat(minute, " ").concat(amPm, " ").concat(zone), field.id); } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: 100 } }, { children: (0, jsx_runtime_1.jsx)(AmPmSelector, { value: amPm, onChange: function (amPm) { return onChange("".concat(hour, ":").concat(minute, " ").concat(amPm, " ").concat(zone), field.id); } }) }))] })));
};
exports.TimeInput = TimeInput;
var TimezoneInput = function (_a) {
    var _b = _a.value, value = _b === void 0 ? '' : _b, field = _a.field, onChange = _a.onChange, props = __rest(_a, ["value", "field", "onChange"]);
    return ((0, jsx_runtime_1.jsx)(StringSelector, __assign({}, props, { value: value, options: types_models_1.TIMEZONES_USA, onChange: function (v) { return onChange(v, field.id); } })));
};
exports.TimezoneInput = TimezoneInput;
var AddressInput = function (_a) {
    var _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
    var field = _a.field, form = _a.form, value = _a.value, onChange = _a.onChange, props = __rest(_a, ["field", "form", "value", "onChange"]);
    return (
    // state only
    ((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.addressFields) === null || _d === void 0 ? void 0 : _d.includes('state'))
        ? ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, __assign({ value: (value === null || value === void 0 ? void 0 : value.state) || '', options: ((_f = (_e = field.options) === null || _e === void 0 ? void 0 : _e.validStates) === null || _f === void 0 ? void 0 : _f.length) ? field.options.validStates : validation_1.VALID_STATES, disablePortal: true, onChange: function (e, v) { return v &&
                onChange(__assign(__assign({}, value), { state: v !== null && v !== void 0 ? v : '' }), field.id); }, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), required: !field.isOptional, 
                // don't use 'small' so as to be consistent with other text fields, in case this is used in a group
                // size={'small'} 
                label: (0, __1.form_display_text_for_language)(form, "State") }))); } }, props)))
        : ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 2, sx: { mt: 0 } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(exports.AutoFocusTextField, __assign({}, props, { size: "small", required: !field.isOptional, fullWidth: true, value: (_g = value === null || value === void 0 ? void 0 : value.addressLineOne) !== null && _g !== void 0 ? _g : '', label: (0, __1.form_display_text_for_language)(form, "Address Line 1"), placeholder: (0, __1.form_display_text_for_language)(form, "Address Line 1"), onChange: function (e) {
                            var _a;
                            return onChange(__assign(__assign({}, value), { addressLineOne: (_a = e.target.value) !== null && _a !== void 0 ? _a : '' }), field.id);
                        } })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, props, { size: "small", required: false, fullWidth: true, InputProps: exports.defaultInputProps, value: (_h = value === null || value === void 0 ? void 0 : value.addressLineTwo) !== null && _h !== void 0 ? _h : '', label: (0, __1.form_display_text_for_language)(form, "Address Line 2"), placeholder: (0, __1.form_display_text_for_language)(form, "Address Line 2"), onChange: function (e) {
                            var _a;
                            return onChange(__assign(__assign({}, value), { addressLineTwo: (_a = e.target.value) !== null && _a !== void 0 ? _a : '' }), field.id);
                        } })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", justifyContent: "space-between", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, sm: field.fullZIP ? 5 : 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, props, { size: "small", required: !field.isOptional, InputProps: exports.defaultInputProps, fullWidth: true, value: (_j = value === null || value === void 0 ? void 0 : value.city) !== null && _j !== void 0 ? _j : '', label: (0, __1.form_display_text_for_language)(form, "City"), placeholder: (0, __1.form_display_text_for_language)(form, "City"), onChange: function (e) {
                                        var _a;
                                        return onChange(__assign(__assign({}, value), { city: (_a = e.target.value) !== null && _a !== void 0 ? _a : '' }), field.id);
                                    } })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: field.fullZIP ? 4 : 6, sm: field.fullZIP ? 2 : 3 }, { children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, __assign({ value: (value === null || value === void 0 ? void 0 : value.state) || '', fullWidth: true, options: ((_l = (_k = field.options) === null || _k === void 0 ? void 0 : _k.validStates) === null || _l === void 0 ? void 0 : _l.length) ? field.options.validStates : validation_1.VALID_STATES, disablePortal: true, onChange: function (e, v) { return v &&
                                        onChange(__assign(__assign({}, value), { state: v !== null && v !== void 0 ? v : '' }), field.id); }, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), size: 'small', required: !field.isOptional, label: (0, __1.form_display_text_for_language)(form, "State") }))); } }, props)) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: field.fullZIP ? 5 : 6, sm: field.fullZIP ? 2 : 3 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, props, { size: "small", required: !field.isOptional, InputProps: exports.defaultInputProps, fullWidth: true, value: (_m = value === null || value === void 0 ? void 0 : value.zipCode) !== null && _m !== void 0 ? _m : '', label: (0, __1.form_display_text_for_language)(form, "ZIP Code"), placeholder: (0, __1.form_display_text_for_language)(form, "ZIP Code"), onChange: function (e) {
                                        var _a;
                                        return onChange(__assign(__assign({}, value), { zipCode: (_a = e.target.value) !== null && _a !== void 0 ? _a : '' }), field.id);
                                    } })) })), field.fullZIP &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 3 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, props, { size: "small", label: (0, __1.form_display_text_for_language)(form, "ZIP+4"), required: !field.isOptional && field.fullZIP, InputProps: exports.defaultInputProps, value: (_o = value === null || value === void 0 ? void 0 : value.zipPlusFour) !== null && _o !== void 0 ? _o : '', placeholder: (0, __1.form_display_text_for_language)(form, "ZIP + 4"), onChange: function (e) {
                                            var _a;
                                            return onChange(__assign(__assign({}, value), { zipPlusFour: (_a = e.target.value) !== null && _a !== void 0 ? _a : '' }), field.id);
                                        } })) }))] })) }))] }))));
};
exports.AddressInput = AddressInput;
var ESignatureTerms = function () {
    var companyName = 'Tellescope';
    try {
        var indexOfName = window.location.href.indexOf('name=');
        if (indexOfName !== -1) {
            companyName = (decodeURIComponent(window.location.href.substring(indexOfName + 5))
                || companyName);
        }
    }
    catch (err) {
        console.error(err);
    }
    return ((0, jsx_runtime_1.jsxs)("div", __assign({ style: { paddingLeft: 10 } }, { children: [(0, jsx_runtime_1.jsxs)("h1", { children: [companyName, " Electronic Signature Terms"] }), (0, jsx_runtime_1.jsxs)("p", { children: ["By selecting the \"I consent to use electronic signatures\" checkbox, you are signing this Agreement electronically. You agree your electronic signature is the legal equivalent of your manual/handwritten signature on this Agreement. By selecting \"I consent to use electronic signatures\" using any device, means or action, you consent to the legally binding terms and conditions of this Agreement. You further agree that your signature on this document (hereafter referred to as your \"E-Signature\") is as valid as if you signed the document in writing. You also agree that no certification authority or other third party verification is necessary to validate your E-Signature, and that the lack of such certification or third party verification will not in any way affect the enforceability of your E-Signature or any resulting agreement between you and", companyName, " or between you and a customer of ", companyName, "."] })] })));
};
exports.ESignatureTerms = ESignatureTerms;
var SignatureInput = function (_a) {
    var _b, _d, _e, _f, _g;
    var value = _a.value, field = _a.field, autoFocus = _a.autoFocus, isSinglePage = _a.isSinglePage, enduser = _a.enduser, onChange = _a.onChange, form = _a.form;
    // see NumberInput: autoFocus only in the one-question-at-a-time wizard, default unchanged (true) for
    // callers that pass neither flag
    var resolvedAutoFocus = autoFocus !== null && autoFocus !== void 0 ? autoFocus : !isSinglePage;
    var prefill = (((_b = field.options) === null || _b === void 0 ? void 0 : _b.prefillSignature) && (enduser === null || enduser === void 0 ? void 0 : enduser.fname) && enduser.lname
        ? "".concat(enduser.fname, " ").concat(enduser.lname)
        : undefined);
    var handleConsentChange = function () {
        var _a, _b, _d, _e;
        var newConsent = !(value === null || value === void 0 ? void 0 : value.signed);
        onChange({
            pdfAttachment: (_a = field.options) === null || _a === void 0 ? void 0 : _a.pdfAttachment,
            fullName: (_d = (_b = value === null || value === void 0 ? void 0 : value.fullName) !== null && _b !== void 0 ? _b : prefill) !== null && _d !== void 0 ? _d : '',
            signed: newConsent,
            url: (_e = field.options) === null || _e === void 0 ? void 0 : _e.signatureUrl,
        }, field.id);
    };
    var handleNameChange = function (newName) {
        var _a, _b, _d;
        onChange({
            pdfAttachment: (_a = field.options) === null || _a === void 0 ? void 0 : _a.pdfAttachment,
            signed: (_b = value === null || value === void 0 ? void 0 : value.signed) !== null && _b !== void 0 ? _b : false,
            fullName: newName,
            url: (_d = field.options) === null || _d === void 0 ? void 0 : _d.signatureUrl,
        }, field.id);
    };
    // the document frame and link render only for an absolute https:// address, and render exactly it
    var signatureUrl = (_d = field.options) === null || _d === void 0 ? void 0 : _d.signatureUrl;
    var documentUrl = !((_e = field.options) === null || _e === void 0 ? void 0 : _e.pdfAttachment) && (0, utilities_1.is_https_embed_url)(signatureUrl) ? signatureUrl : undefined;
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center" }, { children: [((_f = field.options) === null || _f === void 0 ? void 0 : _f.pdfAttachment) &&
                (0, jsx_runtime_1.jsx)(exports.PdfViewer, { url: (0, utilities_1.getPublicFileURL)({ businessId: field.businessId, name: field.options.pdfAttachment }) }), documentUrl &&
                (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", sx: { mb: 2 } }, { children: [(0, jsx_runtime_1.jsx)("iframe", { src: documentUrl, style: {
                                border: 'none',
                                height: 400,
                                width: '100%',
                                marginBottom: '5px'
                            } }), (0, jsx_runtime_1.jsx)("a", __assign({ href: documentUrl, target: "_blank", rel: "noopener noreferrer" }, { children: (0, __1.form_display_text_for_language)(form, "View document in new tab") }))] })), (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true, xs: 12 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Checkbox, { style: { margin: 0, marginTop: 5, padding: 0, paddingRight: 3 }, color: "primary", checked: !!(value === null || value === void 0 ? void 0 : value.signed), onClick: function () { return handleConsentChange(); }, inputProps: { 'aria-label': 'consent to e-signature checkbox' } }), (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ component: "span", style: { position: 'relative', top: 5, left: 2 } }, { children: [(0, __1.form_display_text_for_language)(form, "I consent to use"), " ", (0, jsx_runtime_1.jsxs)("a", __assign({ href: "/e-signature-terms?name=".concat(((_g = field.options) === null || _g === void 0 ? void 0 : _g.esignatureTermsCompanyName) || ''), target: "_blank", rel: "noopener noreferrer" }, { children: [" ", (0, __1.form_display_text_for_language)(form, "electronic signatures"), " "] }))] }))] })), (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true, xs: 12, style: { marginTop: 12 } }, { children: [(0, jsx_runtime_1.jsx)(material_1.TextField, { disabled: !(value === null || value === void 0 ? void 0 : value.signed), autoFocus: resolvedAutoFocus, style: { width: '100%' }, size: "small", "aria-label": (0, __1.form_display_text_for_language)(form, "Full Name"), value: value === null || value === void 0 ? void 0 : value.fullName, placeholder: prefill || (0, __1.form_display_text_for_language)(form, "Full Name"), variant: "outlined", onChange: function (e) { return handleNameChange(e.target.value); }, InputProps: exports.defaultInputProps }), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "primary", style: { fontSize: 15, marginTop: 2 } }, { children: (0, __1.form_display_text_for_language)(form, "Enter your legal full name to complete the signature") }))] }))] })));
};
exports.SignatureInput = SignatureInput;
var formatBytes = function (bytes) {
    if (bytes === 0)
        return '0 Bytes';
    var k = 1024;
    var sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return "".concat(parseFloat((bytes / Math.pow(k, i)).toFixed(2)), " ").concat(sizes[i]);
};
function convertHEIC(file) {
    return __awaiter(this, void 0, void 0, function () {
        var blobURL, blobRes, blob, conversionResult, url;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    blobURL = (typeof file === 'string' ? file : URL.createObjectURL(file));
                    return [4 /*yield*/, fetch(blobURL)
                        // convert response to blob
                    ];
                case 1:
                    blobRes = _a.sent();
                    return [4 /*yield*/, blobRes.blob()
                        // convert to PNG - response is blob
                    ];
                case 2:
                    blob = _a.sent();
                    return [4 /*yield*/, (0, heic2any_1.default)({ blob: blob })
                        // convert to blob url
                    ];
                case 3:
                    conversionResult = _a.sent();
                    url = URL.createObjectURL(Array.isArray(conversionResult) ? conversionResult[0] : conversionResult);
                    return [2 /*return*/, url];
            }
        });
    });
}
exports.convertHEIC = convertHEIC;
;
var value_is_image = function (f) { var _a; return (_a = f === null || f === void 0 ? void 0 : f.type) === null || _a === void 0 ? void 0 : _a.includes('image'); };
var fileMatchesValidTypes = function (file, validFileTypes) {
    if (!(validFileTypes === null || validFileTypes === void 0 ? void 0 : validFileTypes.length))
        return true;
    if (!file.type)
        return false;
    return !!validFileTypes.find(function (t) { return file.type.includes(t.toLowerCase()); });
};
var ExistingFilePicker = function (_a) {
    var enduserId = _a.enduserId, excludedSecureNames = _a.excludedSecureNames, validFileTypes = _a.validFileTypes, onSelect = _a.onSelect, form = _a.form, label = _a.label;
    var session = (0, __1.useResolvedSession)();
    var isEnduserSession = session.type === 'enduser';
    var _b = (0, __1.useFiles)({
        loadFilter: { enduserId: enduserId },
        dontFetch: !enduserId || isEnduserSession,
    }), getFiltered = _b[1].filtered;
    var filesLoading = getFiltered(function (e) { return (!!enduserId) && (e.enduserId === enduserId); });
    var filtered = (0, react_2.useMemo)(function () {
        if (!(0, __1.value_is_loaded)(filesLoading))
            return [];
        return filesLoading.value.filter(function (f) { return (!!f.confirmedAt
            && fileMatchesValidTypes(f, validFileTypes)
            && !(excludedSecureNames === null || excludedSecureNames === void 0 ? void 0 : excludedSecureNames.includes(f.secureName))); });
    }, [filesLoading, validFileTypes, excludedSecureNames]);
    // Only available in User (staff) sessions — endusers must upload.
    if (isEnduserSession)
        return null;
    if (!enduserId)
        return null;
    if (filtered.length === 0)
        return null;
    return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { mt: 1 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { size: "small", options: filtered, getOptionLabel: function (f) { return f.name; }, renderOption: function (props, option) { return ((0, react_1.createElement)("li", __assign({}, props, { key: option.id }),
                (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { fontSize: 14 } }, { children: option.name })), option.timestamp && ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { fontSize: 12, color: '#666' } }, { children: new Date(option.timestamp).toLocaleDateString() })))] })))); }, onChange: function (_, value) {
                if (value)
                    onSelect(value);
            }, value: null, blurOnSelect: true, clearOnBlur: true, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { label: label || (0, __1.form_display_text_for_language)(form, "Or select an existing file from this patient") }))); } }) })));
};
exports.ExistingFilePicker = ExistingFilePicker;
var FileInput = function (_a) {
    var _b, _d;
    var value = _a.value, onChange = _a.onChange, field = _a.field, existingFileName = _a.existingFileName, uploadingFiles = _a.uploadingFiles, handleFileUpload = _a.handleFileUpload, setUploadingFiles = _a.setUploadingFiles, form = _a.form, enduserId = _a.enduserId, onSelectExistingFile = _a.onSelectExistingFile;
    var _e = (0, react_2.useState)(''), error = _e[0], setError = _e[1];
    var _f = (0, react_dropzone_1.useDropzone)({
        onDrop: (0, react_2.useCallback)(function (acceptedFiles) {
            var _a, _b, _d, _e;
            var file = acceptedFiles.pop();
            if (!file)
                return;
            if (((_a = field.options) === null || _a === void 0 ? void 0 : _a.maxFileSize) && file.size > field.options.maxFileSize) {
                return setError("File size must be less than ".concat(formatBytes(field.options.maxFileSize)));
            }
            if ((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes) === null || _d === void 0 ? void 0 : _d.length) {
                var match = field.options.validFileTypes.find(function (t) { return file.type.includes(t.toLowerCase()); });
                if (!match) {
                    return setError("File must have type: ".concat(field.options.validFileTypes.join(', ')));
                }
            }
            setError('');
            onChange(file, field.id);
            if (((_e = field.options) === null || _e === void 0 ? void 0 : _e.autoUploadFiles) && handleFileUpload) {
                setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(function (fs) { return __spreadArray(__spreadArray([], fs, true), [{ fieldId: field.id }], false); });
                handleFileUpload(file, field.id)
                    .finally(function () { return setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(function (fs) { return fs.filter(function (f) { return f.fieldId !== field.id; }); }); });
            }
        }, [onChange, (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes, handleFileUpload, setUploadingFiles]),
    }), getRootProps = _f.getRootProps, getInputProps = _f.getInputProps, isDragActive = _f.isDragActive;
    var _g = (0, react_2.useState)(''), preview = _g[0], setPreview = _g[1];
    (0, react_2.useEffect)(function () {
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
    if (uploadingFiles === null || uploadingFiles === void 0 ? void 0 : uploadingFiles.find(function (f) { return f.fieldId === field.id; })) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column" }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true }, getRootProps(), { sx: {
                    width: "100%",
                    border: "1px dashed #000000",
                    borderRadius: 10,
                    padding: (preview && !isDragActive) ? 0 : 6,
                    '&:hover': {
                        border: "1px solid ".concat(constants_1.PRIMARY_HEX),
                        cursor: 'pointer',
                    }
                }, alignItems: "center", justifyContent: "center" }, { children: [(0, jsx_runtime_1.jsx)("input", __assign({}, getInputProps({ multiple: false }))), (0, jsx_runtime_1.jsx)("p", { children: isDragActive ? "Drop to select file"
                            : value
                                ? (preview
                                    ? (0, jsx_runtime_1.jsx)("img", { src: preview, style: { paddingLeft: '10%', width: '80%', maxHeight: 200 } })
                                    : "".concat((0, utilities_1.truncate_string)(value.name, { length: 30, showEllipsis: true }), " selected!"))
                                : (0, utilities_1.capture_is_supported)()
                                    ? ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(AddPhotoAlternate_1.default, { color: "primary" }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { fontSize: 14, textAlign: 'center' } }, { children: (0, __1.form_display_text_for_language)(form, "Select file or take picture") })) }))] })))
                                    : (0, __1.form_display_text_for_language)(form, "Select a File") })] })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, alignSelf: "center", sx: { mt: 0.5 } }, { children: (!(value === null || value === void 0 ? void 0 : value.name) && existingFileName) &&
                    (0, jsx_runtime_1.jsxs)(material_1.Typography, { children: [existingFileName, " selected!"] }) })), !value && onSelectExistingFile && ((0, jsx_runtime_1.jsx)(exports.ExistingFilePicker, { enduserId: enduserId, validFileTypes: (_d = field.options) === null || _d === void 0 ? void 0 : _d.validFileTypes, form: form, onSelect: function (file) {
                    setError('');
                    onSelectExistingFile({ secureName: file.secureName, name: file.name, type: file.type });
                } })), error &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, alignSelf: "center", sx: { mt: 0.5 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: error })) }))] })));
};
exports.FileInput = FileInput;
var safe_create_url = function (file) {
    try {
        return URL.createObjectURL(file);
    }
    catch (err) {
        console.error('safe_create_url error:', err);
        return null;
    }
};
exports.safe_create_url = safe_create_url;
var FilesInput = function (_a) {
    var _b, _d;
    var value = _a.value, onChange = _a.onChange, field = _a.field, existingFileName = _a.existingFileName, uploadingFiles = _a.uploadingFiles, handleFileUpload = _a.handleFileUpload, setUploadingFiles = _a.setUploadingFiles, form = _a.form, enduserId = _a.enduserId, existingSelections = _a.existingSelections, onSelectExistingFile = _a.onSelectExistingFile, onRemoveExistingFile = _a.onRemoveExistingFile;
    var _e = (0, react_2.useState)(''), error = _e[0], setError = _e[1];
    var safeExistingSelections = Array.isArray(existingSelections) ? existingSelections : undefined;
    var excludedSecureNames = (0, react_2.useMemo)(function () { return (safeExistingSelections === null || safeExistingSelections === void 0 ? void 0 : safeExistingSelections.map(function (s) { return s.secureName; })); }, [safeExistingSelections]);
    var _f = (0, react_dropzone_1.useDropzone)({
        onDrop: (0, react_2.useCallback)(function (acceptedFiles) { return __awaiter(void 0, void 0, void 0, function () {
            var _loop_1, _a, acceptedFiles_1, file, state_1;
            var _b, _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(function (fs) { return __spreadArray(__spreadArray([], fs, true), [{ fieldId: field.id }], false); });
                        _loop_1 = function (file) {
                            var match;
                            return __generator(this, function (_g) {
                                switch (_g.label) {
                                    case 0:
                                        if ((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes) === null || _d === void 0 ? void 0 : _d.length) {
                                            match = field.options.validFileTypes.find(function (t) { return file.type.includes(t.toLowerCase()); });
                                            if (!match) {
                                                return [2 /*return*/, { value: setError("File must have type: ".concat(field.options.validFileTypes.join(', '))) }];
                                            }
                                        }
                                        if (!(((_e = field.options) === null || _e === void 0 ? void 0 : _e.autoUploadFiles) && handleFileUpload)) return [3 /*break*/, 2];
                                        return [4 /*yield*/, handleFileUpload(file, field.id).catch(console.error)];
                                    case 1:
                                        _g.sent();
                                        _g.label = 2;
                                    case 2: return [2 /*return*/];
                                }
                            });
                        };
                        _a = 0, acceptedFiles_1 = acceptedFiles;
                        _f.label = 1;
                    case 1:
                        if (!(_a < acceptedFiles_1.length)) return [3 /*break*/, 4];
                        file = acceptedFiles_1[_a];
                        return [5 /*yield**/, _loop_1(file)];
                    case 2:
                        state_1 = _f.sent();
                        if (typeof state_1 === "object")
                            return [2 /*return*/, state_1.value];
                        _f.label = 3;
                    case 3:
                        _a++;
                        return [3 /*break*/, 1];
                    case 4:
                        setUploadingFiles === null || setUploadingFiles === void 0 ? void 0 : setUploadingFiles(function (fs) { return fs.filter(function (f) { return f.fieldId !== field.id; }); });
                        setError('');
                        onChange(__spreadArray(__spreadArray([], (value !== null && value !== void 0 ? value : []), true), acceptedFiles, true), field.id);
                        return [2 /*return*/];
                }
            });
        }); }, [onChange, value, (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes, handleFileUpload, setUploadingFiles]),
    }), getRootProps = _f.getRootProps, getInputProps = _f.getInputProps, isDragActive = _f.isDragActive;
    var previews = (0, react_2.useMemo)(function () { return ((value !== null && value !== void 0 ? value : []).map(function (v) {
        return value_is_image(v) ? (0, exports.safe_create_url)(v) : null;
    })); }, [value]);
    if (uploadingFiles === null || uploadingFiles === void 0 ? void 0 : uploadingFiles.find(function (f) { return f.fieldId === field.id; })) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column" }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true }, getRootProps(), { sx: {
                    width: "100%",
                    border: "1px dashed #000000",
                    borderRadius: 10,
                    padding: 2,
                    '&:hover': {
                        border: "1px solid ".concat(constants_1.PRIMARY_HEX),
                        cursor: 'pointer',
                    }
                }, alignItems: "center", justifyContent: "center" }, { children: [(0, jsx_runtime_1.jsx)("input", __assign({}, getInputProps({ multiple: false }))), (0, jsx_runtime_1.jsx)("p", { children: isDragActive
                            ? (0, __1.form_display_text_for_language)(form, "Drop to select files")
                            : (0, utilities_1.capture_is_supported)()
                                ? ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(AddPhotoAlternate_1.default, { color: "primary" }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { fontSize: 14, textAlign: 'center' } }, { children: (0, __1.form_display_text_for_language)(form, "Select files or take pictures") })) }))] })))
                                : (0, __1.form_display_text_for_language)(form, "Select Files") })] })), (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", sx: { overflowY: 'auto', maxHeight: '250px', mt: 1 }, wrap: "nowrap" }, { children: [value === null || value === void 0 ? void 0 : value.map(function (file, i) {
                        var _a;
                        return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { mt: 0.5 } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { mr: 1 } }, { children: file.name })), ((_a = file.type) === null || _a === void 0 ? void 0 : _a.includes('image')) && previews[i] &&
                                                    (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)("img", { src: previews[i], style: { maxWidth: '45%', maxHeight: 80, height: '100%' } }) }))] })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { label: (0, __1.form_display_text_for_language)(form, "Remove"), Icon: icons_material_1.Delete, onClick: function () { return onChange(value.filter(function (f, _i) { return i !== _i; }), field.id); } }) }))] })) }), i));
                    }), safeExistingSelections === null || safeExistingSelections === void 0 ? void 0 : safeExistingSelections.map(function (selection, i) { return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { mt: 0.5 } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { mr: 1 } }, { children: selection.name })) })), onRemoveExistingFile &&
                                    (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { label: (0, __1.form_display_text_for_language)(form, "Remove"), Icon: icons_material_1.Delete, onClick: function () { return onRemoveExistingFile(selection.secureName); } }) }))] })) }), "existing-".concat(selection.secureName, "-").concat(i))); })] })), onSelectExistingFile && ((0, jsx_runtime_1.jsx)(exports.ExistingFilePicker, { enduserId: enduserId, excludedSecureNames: excludedSecureNames, validFileTypes: (_d = field.options) === null || _d === void 0 ? void 0 : _d.validFileTypes, form: form, onSelect: function (file) {
                    setError('');
                    onSelectExistingFile({ secureName: file.secureName, name: file.name, type: file.type });
                } })), error &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, alignSelf: "center", sx: { mt: 0.5 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: error })) }))] })));
};
exports.FilesInput = FilesInput;
var multipleChoiceItemSx = {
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
var MultipleChoiceInput = function (_a) {
    var _b;
    var field = _a.field, form = _a.form, _value = _a.value, onChange = _a.onChange, responses = _a.responses, enduser = _a.enduser;
    var value = typeof _value === 'string' ? [_value] : _value; // if loading existingResponses, allows them to be a string
    var _d = field.options, choices = _d.choices, radio = _d.radio, other = _d.other, optionDetails = _d.optionDetails;
    var _e = (0, react_2.useState)({}), expandedDescriptions = _e[0], setExpandedDescriptions = _e[1];
    // current other string
    var enteringOtherStringRef = react_2.default.useRef(''); // if typing otherString as prefix of a checkbox value, don't auto-select
    var otherString = (_b = value === null || value === void 0 ? void 0 : value.find(function (v) { var _a; return v === enteringOtherStringRef.current || !((_a = (choices !== null && choices !== void 0 ? choices : [])) === null || _a === void 0 ? void 0 : _a.find(function (c) { return c === v; })); })) !== null && _b !== void 0 ? _b : '';
    // Conditional visibility for choices
    var _f = (0, hooks_1.useConditionalChoices)({
        choices: choices,
        optionDetails: optionDetails,
        responses: responses,
        enduser: enduser,
        form: form,
        onChange: onChange,
        fieldId: field.id,
        otherString: otherString,
    }), visibleChoices = _f.visibleChoices, handleChange = _f.handleChange;
    var getDescriptionForChoice = (0, react_2.useCallback)(function (choice) {
        var _a;
        return (_a = optionDetails === null || optionDetails === void 0 ? void 0 : optionDetails.find(function (detail) { return detail.option === choice; })) === null || _a === void 0 ? void 0 : _a.description;
    }, [optionDetails]);
    var toggleDescription = (0, react_2.useCallback)(function (index) {
        setExpandedDescriptions(function (prev) {
            var _a;
            return (__assign(__assign({}, prev), (_a = {}, _a[index] = !prev[index], _a)));
        });
    }, []);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center" }, { children: [radio
                ? ((0, jsx_runtime_1.jsxs)(material_1.FormControl, __assign({ fullWidth: true }, { children: [(0, jsx_runtime_1.jsx)(material_1.FormLabel, __assign({ id: "radio-group-".concat(field.id, "-label") }, { children: (0, __1.form_display_text_for_language)(form, "Select One") })), (0, jsx_runtime_1.jsx)(material_1.RadioGroup, __assign({ "aria-labelledby": "radio-group-".concat(field.id, "-label"), defaultValue: "female", name: "radio-group-".concat(field.id) }, { children: visibleChoices.map(function (c, i) {
                                var description = getDescriptionForChoice(c);
                                var hasDescription = !!description;
                                var isExpanded = expandedDescriptions[i];
                                return ((0, jsx_runtime_1.jsxs)(material_1.Box, __assign({ sx: { width: '100%' } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Box, __assign({ sx: { display: 'flex', alignItems: 'center', width: '100%' } }, { children: (0, jsx_runtime_1.jsx)(material_1.FormControlLabel, { sx: __assign(__assign({}, multipleChoiceItemSx), { flex: 1, marginLeft: '0px' }), checked: !!(value === null || value === void 0 ? void 0 : value.includes(c)) && c !== otherString, control: (0, jsx_runtime_1.jsx)(material_1.Radio, { onClick: function () { return handleChange((value === null || value === void 0 ? void 0 : value.includes(c)) ? [] : [c], field.id); } }), label: (0, jsx_runtime_1.jsxs)(material_1.Box, __assign({ sx: { display: 'flex', alignItems: 'center', width: '100%' } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ component: "span", sx: { flex: 1 } }, { children: c })), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.IconButton, __assign({ size: "small", onClick: function (e) {
                                                                e.stopPropagation();
                                                                toggleDescription(i);
                                                            }, sx: {
                                                                transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                                                transition: 'transform 0.2s',
                                                                ml: 1
                                                            } }, { children: (0, jsx_runtime_1.jsx)(icons_material_1.ExpandMore, { fontSize: "small" }) })))] })) }) })), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.Collapse, __assign({ in: isExpanded }, { children: (0, jsx_runtime_1.jsx)(material_1.Box, __assign({ sx: { pl: '42px', pr: 2, pb: 1 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "text.secondary" }, { children: description })) })) })))] }), "".concat(field.id, "-").concat(i)));
                            }) }))] }))) : (visibleChoices.map(function (c, i) {
                var description = getDescriptionForChoice(c);
                var hasDescription = !!description;
                var isExpanded = expandedDescriptions[i];
                return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ xs: 12 }, { children: (0, jsx_runtime_1.jsxs)(material_1.Box, __assign({ sx: { width: '100%' } }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Box, __assign({ sx: __assign(__assign({}, multipleChoiceItemSx), { display: 'flex', alignItems: 'center', cursor: 'pointer', width: '100%' }), onClick: function (e) {
                                    var _a, _b, _d, _e;
                                    // Don't trigger selection if clicking on the expand button
                                    if (e.target.closest('.expand-button')) {
                                        return;
                                    }
                                    handleChange(((value === null || value === void 0 ? void 0 : value.includes(c))
                                        ? ((radio || ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.radioChoices) === null || _b === void 0 ? void 0 : _b.includes(c)))
                                            ? []
                                            : value.filter(function (v) { return v !== c; }))
                                        : ((radio || ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.radioChoices) === null || _e === void 0 ? void 0 : _e.includes(c)))
                                            ? [c]
                                            : __spreadArray(__spreadArray([], (value !== null && value !== void 0 ? value : []).filter(function (x) { var _a, _b; return !((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.radioChoices) === null || _b === void 0 ? void 0 : _b.includes(x)); }), true), [c], false))), field.id);
                                } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Checkbox, { color: "primary", checked: !!(value === null || value === void 0 ? void 0 : value.includes(c)) && c !== otherString, inputProps: { 'aria-label': 'primary checkbox' } }), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ component: "span", sx: { flex: 1 } }, { children: c })), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.IconButton, __assign({ className: "expand-button", size: "small", onClick: function (e) {
                                            e.stopPropagation();
                                            toggleDescription(i);
                                        }, sx: {
                                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                            transition: 'transform 0.2s',
                                            ml: 1
                                        } }, { children: (0, jsx_runtime_1.jsx)(icons_material_1.ExpandMore, { fontSize: "small" }) })))] })), hasDescription && ((0, jsx_runtime_1.jsx)(material_1.Collapse, __assign({ in: isExpanded }, { children: (0, jsx_runtime_1.jsx)(material_1.Box, __assign({ sx: { pl: '42px', pr: 2, pb: 1 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "text.secondary" }, { children: description })) })) })))] })) }), "".concat(field.id, "-").concat(i)));
            })), other &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField // className={classes.textField}
                    , { InputProps: { sx: { borderRadius: 2.5 } }, sx: { width: radio ? "calc(100% - 15px)" : '100%' }, size: "small", "aria-label": (0, __1.form_display_text_for_language)(form, "Other"), value: otherString, placeholder: (0, __1.form_display_text_for_language)(form, "Other"), variant: "outlined", 
                        // onClick={() => !otherChecked && handleOtherChecked()} // allow click to enable when disabled
                        onChange: function (e) {
                            enteringOtherStringRef.current = e.target.value;
                            handleChange((radio
                                ? (e.target.value.trim()
                                    ? [e.target.value]
                                    : [])
                                : (e.target.value.trim()
                                    // remove existing other string (if exists) and append new one
                                    ? __spreadArray(__spreadArray([], (value !== null && value !== void 0 ? value : []).filter(function (v) { return v !== otherString; }), true), [e.target.value], false) : (value !== null && value !== void 0 ? value : []).filter(function (v) { return v !== otherString; }))), field.id);
                        } }) }))] })));
};
exports.MultipleChoiceInput = MultipleChoiceInput;
// Helper to emit GTM purchase event for Stripe payments (single source of truth)
var emitStripePurchaseEvent = function (field, purchase) {
    var _a;
    var dollars = Number((purchase.amount / 100).toFixed(2)); // NB: /100 assumes a 2-decimal currency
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
var fill_stripe_custom_price_message = function (message, amount) { return (message.replaceAll('{{PRICE}}', "$".concat((amount / 100).toFixed(2)))); };
exports.fill_stripe_custom_price_message = fill_stripe_custom_price_message;
var StripeInput = function (_a) {
    var _b, _d, _e, _f, _g, _h;
    var field = _a.field, value = _a.value, onChange = _a.onChange, setCustomerId = _a.setCustomerId, enduserId = _a.enduserId, form = _a.form, responses = _a.responses, enduser = _a.enduser;
    var session = (0, __1.useResolvedSession)();
    var _j = (0, react_2.useState)(''), clientSecret = _j[0], setClientSecret = _j[1];
    var _k = (0, react_2.useState)(''), businessName = _k[0], setBusinessName = _k[1];
    var _l = (0, react_2.useState)(false), isCheckout = _l[0], setIsCheckout = _l[1];
    var _m = (0, react_2.useState)(), stripePromise = _m[0], setStripePromise = _m[1];
    var _o = (0, react_2.useState)(''), answertext = _o[0], setAnswertext = _o[1];
    // separate from answertext: only populated when the form opts in (Form.sendProductNamesToGTM), so
    // product/medication titles reach the GTM purchase event only when explicitly enabled
    var _p = (0, react_2.useState)(''), gtmPurchaseName = _p[0], setGtmPurchaseName = _p[1];
    // set only when the server reports an amount for a real charge, which is what gates the GTM purchase event
    var _q = (0, react_2.useState)(), purchase = _q[0], setPurchase = _q[1];
    var _r = (0, react_2.useState)(''), error = _r[0], setError = _r[1];
    var _s = (0, react_2.useState)([]), selectedProducts = _s[0], setSelectedProducts = _s[1];
    var _t = (0, react_2.useState)(false), showProductSelection = _t[0], setShowProductSelection = _t[1];
    var _u = (0, react_2.useState)([]), availableProducts = _u[0], setAvailableProducts = _u[1];
    var _w = (0, react_2.useState)(false), loadingProducts = _w[0], setLoadingProducts = _w[1];
    // Compute visible products based on conditional logic
    var visibleProducts = (0, react_2.useMemo)(function () {
        if (!showProductSelection || availableProducts.length === 0) {
            return availableProducts;
        }
        return availableProducts.filter(function (product) {
            var _a, _b;
            // Find condition for this product
            var productCondition = (_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.productConditions) === null || _b === void 0 ? void 0 : _b.find(function (c) { return c.productId === product._id; });
            // If no condition defined, show by default
            if (!(productCondition === null || productCondition === void 0 ? void 0 : productCondition.showCondition) || (0, utilities_1.object_is_empty)(productCondition.showCondition)) {
                return true;
            }
            // Evaluate condition against current form responses
            return (0, utilities_1.responses_satisfy_conditions)(responses || [], productCondition.showCondition, {
                dateOfBirth: enduser === null || enduser === void 0 ? void 0 : enduser.dateOfBirth,
                gender: enduser === null || enduser === void 0 ? void 0 : enduser.gender,
                state: enduser === null || enduser === void 0 ? void 0 : enduser.state,
                form: form,
                activeResponses: responses,
            });
        });
    }, [availableProducts, (_b = field.options) === null || _b === void 0 ? void 0 : _b.productConditions, responses, showProductSelection, enduser, form]);
    // Automatically deselect products that become hidden
    (0, react_2.useEffect)(function () {
        var visibleProductIds = visibleProducts.map(function (p) { return p._id; });
        setSelectedProducts(function (prev) { return prev.filter(function (id) { return visibleProductIds.includes(id); }); });
    }, [visibleProducts]);
    var fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
        var _a, _b, _d;
        if (fetchRef.current)
            return;
        if (value && ((_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.stripeCustomerId)) {
            return setCustomerId(function (c) { var _a; return c ? c : (_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.stripeCustomerId; }); // already paid or saved card
        }
        // Check if product selection mode is enabled
        if (((_b = field.options) === null || _b === void 0 ? void 0 : _b.stripeProductSelectionMode) && (((_d = field.options) === null || _d === void 0 ? void 0 : _d.productIds) || []).length > 1) {
            setShowProductSelection(true);
            setLoadingProducts(true);
            // Fetch product data with real-time Stripe pricing via proxy_read
            var productIds = (field.options.productIds || []).join(',');
            session.api.integrations.proxy_read({
                integration: 'Stripe',
                type: 'product-prices',
                id: productIds,
                query: field.options.stripeKey
            })
                .then(function (_a) {
                var data = _a.data;
                setAvailableProducts(data.products || []);
                setLoadingProducts(false);
            })
                .catch(function (e) {
                var _a, _b;
                console.error('Error loading product data:', e);
                var errorMessage = ((_b = (_a = e === null || e === void 0 ? void 0 : e.message) === null || _a === void 0 ? void 0 : _a.includes) === null || _b === void 0 ? void 0 : _b.call(_a, 'Stripe pricing error:'))
                    ? e.message.replace('Stripe pricing error: ', '')
                    : 'Failed to load product information from Stripe';
                setError("Product configuration error: ".concat(errorMessage));
                setLoadingProducts(false);
            });
            return;
        }
        fetchRef.current = true;
        session.api.form_responses.stripe_details({ fieldId: field.id, enduserId: enduserId })
            .then(function (_a) {
            var clientSecret = _a.clientSecret, publishableKey = _a.publishableKey, stripeAccount = _a.stripeAccount, businessName = _a.businessName, customerId = _a.customerId, isCheckout = _a.isCheckout, answerText = _a.answerText, amount = _a.amount, currency = _a.currency, gtmPurchaseName = _a.gtmPurchaseName;
            setAnswertext(answerText || '');
            setGtmPurchaseName(gtmPurchaseName || '');
            setPurchase(typeof amount === 'number' ? { amount: amount, currency: currency } : undefined);
            setIsCheckout(!!isCheckout);
            setClientSecret(clientSecret);
            setStripePromise((0, stripe_js_1.loadStripe)(publishableKey, { stripeAccount: stripeAccount }));
            setBusinessName(businessName);
            setCustomerId(customerId);
        })
            .catch(function (e) {
            console.error(e);
            if (typeof (e === null || e === void 0 ? void 0 : e.message) === 'string') {
                setError(e.message);
            }
        });
    }, [session, value, field.id, enduserId]);
    var cost = (showProductSelection
        ? selectedProducts.reduce(function (total, productId) {
            var _a;
            var product = availableProducts.find(function (p) { return p._id === productId; });
            if (product === null || product === void 0 ? void 0 : product.currentPrice) {
                return total + (product.currentPrice.amount || 0);
            }
            return total + (((_a = product === null || product === void 0 ? void 0 : product.cost) === null || _a === void 0 ? void 0 : _a.amount) || 0);
        }, 0)
        : 0 // Will be calculated by existing Stripe flow when not in selection mode
    );
    // blank (or whitespace-only) means no message at all
    var customPriceMessage = ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.customPriceMessage) === null || _e === void 0 ? void 0 : _e.trim()) ? field.options.customPriceMessage : '';
    // The card form is only reached once product selection is over, so `cost` is 0 there. When the field has a
    // custom price message, fall back to the amount the server reported for the charge (Charge Immediately
    // PaymentIntent path; the SetupIntent path reports none). Without a custom message the card form is unchanged.
    var cardFormCost = (cost > 0 ? cost
        : (customPriceMessage && ((_f = field.options) === null || _f === void 0 ? void 0 : _f.chargeImmediately) && typeof (purchase === null || purchase === void 0 ? void 0 : purchase.amount) === 'number') ? purchase.amount
            : 0);
    // Emit the GTM purchase event from the payment success callbacks, so it fires exactly once per real charge
    var purchaseEmittedRef = (0, react_2.useRef)(false);
    var handlePaymentSuccess = function (fallbackText) {
        var _a;
        // purchase is only set when the server reported an amount for a real charge, so a saved card or a
        // misconfigured field (chargeImmediately with no products) doesn't emit
        if (((_a = field.options) === null || _a === void 0 ? void 0 : _a.chargeImmediately) && purchase && !purchaseEmittedRef.current) {
            purchaseEmittedRef.current = true;
            emitStripePurchaseEvent(field, __assign(__assign({}, purchase), { name: gtmPurchaseName }));
        }
        onChange(answertext || fallbackText, field.id);
    };
    // Handle product selection step
    if (showProductSelection) {
        if (error) {
            return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 2, alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error", variant: "h6" }, { children: "Product Configuration Error" })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error", sx: { textAlign: 'center' } }, { children: error })) }))] })));
        }
        if (loadingProducts) {
            return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 2, alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {}) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, { children: (0, __1.form_display_text_for_language)(form, "Loading product information...") }) }))] })));
        }
        // Check if all products are filtered out by conditional logic
        if (visibleProducts.length === 0) {
            return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 2, alignItems: "center" }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "textSecondary" }, { children: "No products are available based on your previous answers." })) })) })));
        }
        var isSingleSelection_1 = ((_g = field.options) === null || _g === void 0 ? void 0 : _g.radio) === true;
        var handleProductSelection_1 = function (productId) {
            if (isSingleSelection_1) {
                setSelectedProducts([productId]);
            }
            else {
                setSelectedProducts(function (prev) {
                    return prev.includes(productId)
                        ? prev.filter(function (id) { return id !== productId; })
                        : __spreadArray(__spreadArray([], prev, true), [productId], false);
                });
            }
        };
        var handleContinueToPayment = function () {
            if (selectedProducts.length === 0)
                return;
            setShowProductSelection(false);
            fetchRef.current = true;
            // Now fetch Stripe details with selected products
            session.api.form_responses.stripe_details(__assign({ fieldId: field.id, enduserId: enduserId }, (selectedProducts.length > 0 && { selectedProductIds: selectedProducts }) // Pass selected products to Stripe checkout
            ))
                .then(function (_a) {
                var clientSecret = _a.clientSecret, publishableKey = _a.publishableKey, stripeAccount = _a.stripeAccount, businessName = _a.businessName, customerId = _a.customerId, isCheckout = _a.isCheckout, answerText = _a.answerText, amount = _a.amount, currency = _a.currency, gtmPurchaseName = _a.gtmPurchaseName;
                setAnswertext(answerText || '');
                setGtmPurchaseName(gtmPurchaseName || '');
                setPurchase(typeof amount === 'number' ? { amount: amount, currency: currency } : undefined);
                setIsCheckout(!!isCheckout);
                setClientSecret(clientSecret);
                setStripePromise((0, stripe_js_1.loadStripe)(publishableKey, { stripeAccount: stripeAccount }));
                setBusinessName(businessName);
                setCustomerId(customerId);
            })
                .catch(function (e) {
                console.error(e);
                if (typeof (e === null || e === void 0 ? void 0 : e.message) === 'string') {
                    setError(e.message);
                }
            });
        };
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 2 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "h6" }, { children: ["Select Product", isSingleSelection_1 ? '' : 's'] })) })), visibleProducts.map(function (product) {
                    var _a, _b, _d;
                    // Use real-time Stripe pricing if available, fallback to Tellescope pricing
                    var price = product.currentPrice || product.cost;
                    var priceAmount = (price === null || price === void 0 ? void 0 : price.amount) || 0;
                    var priceCurrency = (price === null || price === void 0 ? void 0 : price.currency) || 'USD';
                    return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.FormControlLabel, { control: isSingleSelection_1 ? ((0, jsx_runtime_1.jsx)(material_1.Radio, { checked: selectedProducts.includes(product._id), onChange: function () { return handleProductSelection_1(product._id); } })) : ((0, jsx_runtime_1.jsx)(material_1.Checkbox, { checked: selectedProducts.includes(product._id), onChange: function () { return handleProductSelection_1(product._id); } })), label: (0, jsx_runtime_1.jsxs)(material_1.Box, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body1", fontWeight: "bold" }, { children: product.title })), product.description && ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ variant: "body2", color: "textSecondary" }, { children: product.description }))), (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "primary" }, { children: ["$", (priceAmount / 100).toFixed(2), " ", priceCurrency.toUpperCase(), ((_a = product.currentPrice) === null || _a === void 0 ? void 0 : _a.isSubscription) && ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ component: "span", variant: "caption", sx: { ml: 0.5 } }, { children: (0, utilities_1.format_stripe_subscription_interval)((_b = product.currentPrice) === null || _b === void 0 ? void 0 : _b.interval, (_d = product.currentPrice) === null || _d === void 0 ? void 0 : _d.interval_count) })))] }))] }) }) }), product._id));
                }), customPriceMessage && selectedProducts.length > 0 &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { mt: 1 } }, { children: (0, exports.fill_stripe_custom_price_message)(customPriceMessage, cost) })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "contained", onClick: handleContinueToPayment, disabled: selectedProducts.length === 0, sx: { mt: 2 } }, { children: "Continue to Payment" })) }))] })));
    }
    if (error) {
        return ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: error })));
    }
    if (value) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap" }, { children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { ml: 1, fontSize: 20 } }, { children: ((_h = field.options) === null || _h === void 0 ? void 0 : _h.chargeImmediately) ? 'Your purchase was successful' : "Your payment details have been saved!" }))] })));
    }
    if (!(clientSecret && stripePromise))
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    if (isCheckout && stripePromise)
        return ((0, jsx_runtime_1.jsx)(react_stripe_js_1.EmbeddedCheckoutProvider, __assign({ stripe: stripePromise, options: {
                clientSecret: clientSecret,
                onComplete: function () { return handlePaymentSuccess('Completed checkout'); },
            } }, { children: (0, jsx_runtime_1.jsx)(react_stripe_js_1.EmbeddedCheckout, {}) })));
    return ((0, jsx_runtime_1.jsx)(react_stripe_js_1.Elements, __assign({ stripe: stripePromise, options: {
            clientSecret: clientSecret,
        } }, { children: (0, jsx_runtime_1.jsx)(StripeForm, { businessName: businessName, onSuccess: function () { return handlePaymentSuccess('Saved card details'); }, cost: cardFormCost, field: field, form: form }) })));
};
exports.StripeInput = StripeInput;
var StripeForm = function (_a) {
    var _b, _d, _e;
    var businessName = _a.businessName, onSuccess = _a.onSuccess, field = _a.field, cost = _a.cost, form = _a.form;
    var stripe = (0, react_stripe_js_1.useStripe)();
    var elements = (0, react_stripe_js_1.useElements)();
    var _f = (0, react_2.useState)(false), ready = _f[0], setReady = _f[1];
    var _g = (0, react_2.useState)(''), errorMessage = _g[0], setErrorMessage = _g[1];
    var handleSubmit = function (event) { return __awaiter(void 0, void 0, void 0, function () {
        var error;
        var _a, _b;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    // We don't want to let default form submission happen here,
                    // which would refresh the page.
                    event === null || event === void 0 ? void 0 : event.preventDefault();
                    if (!stripe || !elements) {
                        // Stripe.js hasn't yet loaded.
                        // Make sure to disable form submission until Stripe.js has loaded.
                        return [2 /*return*/, null];
                    }
                    return [4 /*yield*/, (((_a = field.options) === null || _a === void 0 ? void 0 : _a.chargeImmediately) ? stripe.confirmPayment : stripe.confirmSetup)({
                            //`Elements` instance that was used to create the Payment Element
                            elements: elements,
                            confirmParams: {
                                return_url: window.location.href,
                            },
                            redirect: 'if_required', //  ensures the redirect url won't be used, unless the Bank redirect payment type is enabled (it's not, just card)
                        })];
                case 1:
                    error = (_d.sent()).error;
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
                    return [2 /*return*/];
            }
        });
    }); };
    return ((0, jsx_runtime_1.jsxs)("form", __assign({ onSubmit: handleSubmit }, { children: [(0, jsx_runtime_1.jsx)(react_stripe_js_1.PaymentElement, { onReady: function () { return setReady(true); }, options: {
                    business: { name: businessName },
                } }), (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "contained", color: "primary", type: "submit", sx: { mt: 1 }, disabled: !(stripe && ready) }, { children: ((_b = field.options) === null || _b === void 0 ? void 0 : _b.chargeImmediately) ? (0, __1.form_display_text_for_language)(form, 'Make Payment') : (0, __1.form_display_text_for_language)(form, 'Save Payment Details') })), cost > 0 &&
                (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { mt: 0.5 } }, { children: ((_d = field.options) === null || _d === void 0 ? void 0 : _d.customPriceMessage)
                        ? (0, exports.fill_stripe_custom_price_message)(field.options.customPriceMessage, cost)
                        : "You will be charged $".concat((cost / 100).toFixed(2), " ").concat(((_e = field.options) === null || _e === void 0 ? void 0 : _e.chargeImmediately) ? '' : 'on form submission') })), errorMessage &&
                (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error", sx: { mt: 0.5 } }, { children: errorMessage }))] })));
};
var Progress = function (_a) {
    var numerator = _a.numerator, denominator = _a.denominator, style = _a.style;
    return ((0, jsx_runtime_1.jsxs)(material_1.Box, __assign({ sx: __assign({ display: 'flex', alignItems: 'center' }, style) }, { children: [(0, jsx_runtime_1.jsx)(material_1.Box, __assign({ sx: { width: '100%', mr: 1 } }, { children: (0, jsx_runtime_1.jsx)(LinearProgress_1.default, { variant: "determinate", style: { height: '10px' }, value: (numerator / (denominator || 1)) * 100 }) })), (0, jsx_runtime_1.jsx)(material_1.Box, __assign({ sx: { minWidth: 35 } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ variant: "body2", color: "text.secondary" }, { children: [(numerator / (denominator || 1) * 100).toFixed(0), "%"] })) }))] })));
};
exports.Progress = Progress;
var DropdownInput = function (_a) {
    var _b, _d, _e, _f, _g, _h, _j;
    var field = _a.field, value = _a.value, onChange = _a.onChange;
    var _k = (0, react_2.useState)(''), typing = _k[0], setTyping = _k[1];
    // this should run only once, even if the field updates but the id is unchanged, otherwise will overwrite input
    var typingRef = (0, react_2.useRef)('');
    (0, react_2.useEffect)(function () {
        if (typingRef.current === field.id)
            return;
        typingRef.current = field.id;
        setTyping('');
    }, [field]);
    return ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, { id: field.id, style: { marginTop: 5 }, multiple: !((_b = field.options) === null || _b === void 0 ? void 0 : _b.radio), freeSolo: !!((_d = field.options) === null || _d === void 0 ? void 0 : _d.other), value: ((_e = field.options) === null || _e === void 0 ? void 0 : _e.radio)
            ? ((_f = value === null || value === void 0 ? void 0 : value[0]) !== null && _f !== void 0 ? _f : '')
            : (value !== null && value !== void 0 ? value : []), onChange: function (_, v) { return (onChange((typeof v === 'string' || v === null) ? [v !== null && v !== void 0 ? v : ''] : v, field.id)); }, options: (_h = (_g = field.options) === null || _g === void 0 ? void 0 : _g.choices) !== null && _h !== void 0 ? _h : [], inputValue: ((_j = field.options) === null || _j === void 0 ? void 0 : _j.radio) && Array.isArray(value) && value[0]
            ? value[0]
            : typing, onInputChange: function (e, value) { return setTyping(value); }, renderInput: function (params) {
            var _a, _b;
            return (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), onChange: function (e) {
                    var _a;
                    return ((((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio) && field.options.other)
                        ? onChange(e.target.value ? [e.target.value] : [], field.id)
                        : undefined);
                }, placeholder: field.placeholder
                    ? field.placeholder + ((!field.title && !field.isOptional) ? '*' : '')
                    : undefined, label: (!((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio) && ((_b = field.options) === null || _b === void 0 ? void 0 : _b.other))
                    ? "Press enter to save a custom value"
                    : '' }));
        } }));
};
exports.DropdownInput = DropdownInput;
var choicesForDatabase = {};
var preventRefetch = {};
var LOAD_CHOICES_LIMIT = 500;
var MIN_SEARCH_CHARS = 3;
var SEARCH_DEBOUNCE_MS = 300;
var useDatabaseChoices = function (_a) {
    var _b, _d;
    var _e = _a.databaseId, databaseId = _e === void 0 ? '' : _e, field = _a.field, otherAnswers = _a.otherAnswers, _f = _a.searchQuery, searchQuery = _f === void 0 ? '' : _f;
    var session = (0, __1.useResolvedSession)();
    var _g = (0, react_2.useState)(false), isSearching = _g[0], setIsSearching = _g[1];
    var _h = (0, react_2.useState)([]), searchResults = _h[0], setSearchResults = _h[1];
    var _j = (0, react_2.useState)(false), initialLoadComplete = _j[0], setInitialLoadComplete = _j[1];
    var debouncedSearch = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS);
    // Load initial page on mount (only once, not recursively)
    var initialLoadRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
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
            databaseId: databaseId,
        })
            .then(function (_a) {
            var _b;
            var newChoices = _a.choices;
            choicesForDatabase[databaseId] = {
                lastId: (_b = newChoices === null || newChoices === void 0 ? void 0 : newChoices[newChoices.length - 1]) === null || _b === void 0 ? void 0 : _b.id,
                records: newChoices.sort(function (c1, c2) { return (label_for_database_record(field, c1)
                    .localeCompare(label_for_database_record(field, c2))); }),
                done: true, // Don't load more pages automatically
            };
            setInitialLoadComplete(true);
        })
            .catch(function (err) {
            console.error(err);
            preventRefetch[databaseId + field.id] = false;
            setInitialLoadComplete(true); // Mark as complete even on error to avoid infinite loading
        });
    }, [session, field, databaseId]);
    // Handle debounced search
    var searchRef = (0, react_2.useRef)(debouncedSearch);
    (0, react_2.useEffect)(function () {
        var trimmed = debouncedSearch.trim();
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
            databaseId: databaseId,
            search: trimmed,
        })
            .then(function (_a) {
            var _b, _d;
            var newChoices = _a.choices;
            // Add search results to the same cache as initial load
            // This ensures selected search results persist even after search is cleared
            var existingRecords = (_d = (_b = choicesForDatabase[databaseId]) === null || _b === void 0 ? void 0 : _b.records) !== null && _d !== void 0 ? _d : [];
            var existingIds = new Set(existingRecords.map(function (r) { return r.id; }));
            var uniqueNewChoices = newChoices.filter(function (c) { return !existingIds.has(c.id); });
            if (uniqueNewChoices.length > 0) {
                choicesForDatabase[databaseId] = __assign(__assign({}, choicesForDatabase[databaseId]), { records: __spreadArray(__spreadArray([], existingRecords, true), uniqueNewChoices, true).sort(function (c1, c2) { return (label_for_database_record(field, c1)
                        .localeCompare(label_for_database_record(field, c2))); }), done: true });
            }
            setSearchResults(newChoices.sort(function (c1, c2) { return (label_for_database_record(field, c1)
                .localeCompare(label_for_database_record(field, c2))); }));
            setIsSearching(false);
        })
            .catch(function (err) {
            console.error(err);
            setIsSearching(false);
        });
    }, [session, field, databaseId, debouncedSearch]);
    var addChoice = (0, react_2.useCallback)(function (record) {
        if (!choicesForDatabase[databaseId]) {
            choicesForDatabase[databaseId] = {
                done: false,
                records: [],
            };
        }
        choicesForDatabase[databaseId].records.push(record);
    }, [choicesForDatabase, databaseId]);
    // Use search results if searching, otherwise use cached initial results
    var activeChoices = debouncedSearch.trim().length >= MIN_SEARCH_CHARS
        ? searchResults
        : ((_d = (_b = choicesForDatabase[databaseId]) === null || _b === void 0 ? void 0 : _b.records) !== null && _d !== void 0 ? _d : []);
    return {
        addChoice: addChoice,
        doneLoading: initialLoadComplete,
        isSearching: isSearching,
        choices: __spreadArray(__spreadArray([], activeChoices, true), (otherAnswers || []).map(function (v) {
            var _a;
            return ({
                id: v.text,
                databaseId: databaseId,
                values: [{ label: ((_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseLabel) || '', type: 'Text', value: v.text }],
            });
        }), true),
        minSearchChars: MIN_SEARCH_CHARS,
    };
};
var label_for_database_record = function (field, record) {
    var _a, _b, _d, _e;
    if (!record)
        return '';
    var addedLabels = ((((_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseLabels) || [])
        .map(function (l) { var _a, _b; return (_b = (_a = record.values.find(function (v) { return v.label === l; })) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString(); })
        .filter(function (v) { return v === null || v === void 0 ? void 0 : v.trim(); }));
    return (((_e = (_d = (_b = record.values.find(function (v) { var _a; return v.label === ((_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseLabel); })) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.toString()) !== null && _e !== void 0 ? _e : '')
        + (addedLabels.length
            ? " (".concat(addedLabels.join(', '), ")")
            : ''));
};
var get_other_answers = function (_value, typing) {
    try {
        var existing = ((_value || [])
            .filter(function (v) { return typeof v === 'string' || v.recordId === v.text; })
            .map(function (v) { return typeof v === 'string' ? { databaseId: '', recordId: v, text: v } : v; }));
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
var DatabaseSelectInput = function (_a) {
    var _b, _d, _e, _f, _g, _h, _j, _k;
    var AddToDatabase = _a.AddToDatabase, field = _a.field, _value = _a.value, onChange = _a.onChange, onDatabaseSelect = _a.onDatabaseSelect, responses = _a.responses, size = _a.size, disabled = _a.disabled, enduser = _a.enduser, inputProps = _a.inputProps;
    var _l = (0, react_2.useState)(''), typing = _l[0], setTyping = _l[1];
    var _m = (0, react_2.useState)(false), open = _m[0], setOpen = _m[1];
    var selectedRecordsCache = (0, react_2.useRef)(new Map());
    var _o = useDatabaseChoices({
        databaseId: (_b = field.options) === null || _b === void 0 ? void 0 : _b.databaseId,
        field: field,
        otherAnswers: get_other_answers(_value, ((_d = field === null || field === void 0 ? void 0 : field.options) === null || _d === void 0 ? void 0 : _d.other) ? typing : undefined),
        searchQuery: typing,
    }), addChoice = _o.addChoice, choices = _o.choices, doneLoading = _o.doneLoading, isSearching = _o.isSearching, minSearchChars = _o.minSearchChars;
    var value = react_2.default.useMemo(function () {
        try {
            // if the value is a string (some single answer that was saved), make sure we coerce to array
            var __value = typeof _value === 'string' ? [_value] : _value;
            var result = [];
            var _loop_2 = function (v) {
                var recordId = typeof v === 'string' ? v : v.recordId;
                // First try to find in current choices
                var found = choices.find(function (c) {
                    return c.id === recordId || (typeof v === 'string' && label_for_database_record(field, c) === v);
                });
                if (found) {
                    // Update cache with found record
                    selectedRecordsCache.current.set(found.id, found);
                    result.push(found);
                }
                else if (recordId && selectedRecordsCache.current.has(recordId)) {
                    // Use cached record if not in current choices (e.g., during search)
                    result.push(selectedRecordsCache.current.get(recordId));
                }
            };
            for (var _a = 0, _b = (__value !== null && __value !== void 0 ? __value : []); _a < _b.length; _a++) {
                var v = _b[_a];
                _loop_2(v);
            }
            return result;
        }
        catch (err) {
            console.error('Error resolving database answers for _value', err);
            return [];
        }
    }, [_value, choices, field]);
    var filterResponse = (0, react_2.useMemo)(function () {
        var _a, _b, _d, _e;
        return (((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.fieldId)
            ? (_e = (_d = responses.find(function (r) { var _a, _b; return r.fieldId === ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.fieldId); })) === null || _d === void 0 ? void 0 : _d.answer) === null || _e === void 0 ? void 0 : _e.value
            : undefined);
    }, [responses, (_e = field.options) === null || _e === void 0 ? void 0 : _e.databaseFilter]);
    // State filtering logic similar to Insurance component
    var addressQuestion = (0, react_2.useMemo)(function () { return responses === null || responses === void 0 ? void 0 : responses.find(function (r) {
        var _a;
        if (r.answer.type !== 'Address')
            return false;
        if (r.field.intakeField !== 'Address')
            return false;
        // make sure state is actually defined (in case of multiple address questions, where 1+ are blank)
        if (!((_a = r.answer.value) === null || _a === void 0 ? void 0 : _a.state))
            return false;
        return true;
    }); }, [responses]);
    var state = (0, react_2.useMemo)(function () {
        var _a, _b, _d, _e;
        return (((_a = field.options) === null || _a === void 0 ? void 0 : _a.filterByEnduserState)
            ? ((((_b = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _b === void 0 ? void 0 : _b.type) === 'Address' ? (_e = (_d = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _d === void 0 ? void 0 : _d.value) === null || _e === void 0 ? void 0 : _e.state : undefined) || (enduser === null || enduser === void 0 ? void 0 : enduser.state))
            : undefined);
    }, [enduser === null || enduser === void 0 ? void 0 : enduser.state, addressQuestion, (_f = field.options) === null || _f === void 0 ? void 0 : _f.filterByEnduserState]);
    var filteredChoicesWithPotentialDuplicates = (0, react_2.useMemo)(function () {
        var _a, _b;
        if (!choices)
            return [];
        if (!filterResponse)
            return choices;
        if (!((_b = (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.databaseLabel))
            if (!value || value.length === 0)
                return choices;
        return (choices
            .filter(function (c) {
            var _a;
            var v = (_a = c.values.find(function (_v) { var _a, _b; return _v.label === ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.databaseFilter) === null || _b === void 0 ? void 0 : _b.databaseLabel); })) === null || _a === void 0 ? void 0 : _a.value;
            if (!v)
                return true;
            // use .text on r values to handle Database Select types as filter source (in addition to basic text and list of text)
            if (typeof v === 'object') {
                return !!(Object.values(v).find(function (oVal) { return (typeof oVal === 'string' || typeof oVal === 'number'
                    ? (Array.isArray(filterResponse)
                        ? filterResponse.find(function (r) { return r === oVal.toString() || (typeof r === 'object' && r.text === oVal); })
                        : (typeof filterResponse === 'string' || typeof filterResponse === 'number')
                            ? filterResponse.toString() === oVal.toString()
                            : false)
                    : false); }));
            }
            if (typeof v === 'string' || typeof v === 'number') {
                return !!(Array.isArray(filterResponse)
                    ? filterResponse.find(function (r) { return r === v.toString() || (typeof r === 'object' && r.text === v); })
                    : (typeof filterResponse === 'string' || typeof filterResponse === 'number')
                        ? filterResponse.toString() === v.toString()
                        : (typeof filterResponse === 'object' && filterResponse.city === v.toString()) ? true
                            : (typeof filterResponse === 'object' && filterResponse.state === v.toString()) ? true
                                : (typeof filterResponse === 'object' && filterResponse.zipCode === v.toString()) ? true
                                    : false);
            }
            return false;
        }));
    }, [choices, filterResponse, (_g = field.options) === null || _g === void 0 ? void 0 : _g.databaseFilter, value]);
    // Apply state filtering as a secondary filter (doesn't modify existing logic)
    var stateFilteredChoices = (0, react_2.useMemo)(function () {
        var _a;
        if (!((_a = field.options) === null || _a === void 0 ? void 0 : _a.filterByEnduserState) || !state) {
            return filteredChoicesWithPotentialDuplicates;
        }
        return filteredChoicesWithPotentialDuplicates.filter(function (c) {
            var _a, _b;
            var recordState = ((_b = (_a = c.values.find(function (v) { var _a, _b; return ((_b = (_a = v.label) === null || _a === void 0 ? void 0 : _a.trim()) === null || _b === void 0 ? void 0 : _b.toLowerCase()) === 'state'; })) === null || _a === void 0 ? void 0 : _a.value) === null || _b === void 0 ? void 0 : _b.toString()) || '';
            return !recordState || recordState === state;
        });
    }, [filteredChoicesWithPotentialDuplicates, (_h = field.options) === null || _h === void 0 ? void 0 : _h.filterByEnduserState, state]);
    var filteredChoices = (0, react_2.useMemo)(function () {
        var filtered = [];
        var uniques = new Set([]);
        for (var _a = 0, stateFilteredChoices_1 = stateFilteredChoices; _a < stateFilteredChoices_1.length; _a++) {
            var c = stateFilteredChoices_1[_a];
            var text = label_for_database_record(field, c);
            if (uniques.has(text))
                continue; // duplicate found
            uniques.add(text);
            filtered.push(c);
        }
        return filtered;
    }, [field, stateFilteredChoices]);
    // Show placeholder when typing but below minimum search characters
    var charsNeeded = typing.trim().length > 0 && typing.trim().length < minSearchChars
        ? minSearchChars - typing.trim().length
        : 0;
    if (!doneLoading)
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Autocomplete, { id: field.id, freeSolo: false, size: size, componentsProps: { popper: { sx: { wordBreak: "break-word" } } }, options: filteredChoices, multiple: true, loading: isSearching, open: open, onOpen: function () { return setOpen(true); }, onClose: function () { return setOpen(false); }, getOptionLabel: function (o) { return (Array.isArray(o) // edge case
                    ? ''
                    : label_for_database_record(field, o)); }, value: value, disabled: disabled, onChange: function (_, v) {
                    var _a, _b, _d, _e, _f;
                    if (v.length && onDatabaseSelect) {
                        onDatabaseSelect(((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio)
                            ? [v[v.length - 1]] // if radio, only last selected
                            : v);
                    }
                    return onChange((!((_b = field.options) === null || _b === void 0 ? void 0 : _b.radio)
                        ? v.map(function (_v) {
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
                }, inputValue: typing, onInputChange: function (e, v) { return e && setTyping(v); }, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: (inputProps || exports.defaultInputProps).sx, endAdornment: ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [isSearching ? (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { color: "inherit", size: 20 }) : null, params.InputProps.endAdornment] })) }), placeholder: charsNeeded > 0 ? "Type ".concat(charsNeeded, " more character").concat(charsNeeded > 1 ? 's' : '', " to search...") : undefined, helperText: charsNeeded > 0 ? "Type ".concat(charsNeeded, " more character").concat(charsNeeded > 1 ? 's' : '', " to search") : undefined }))); }, 
                // use custom Chip to ensure very long entries break properly (whitespace: normal)
                renderTags: function (value, getTagProps) {
                    return value.map(function (value, index) { return ((0, jsx_runtime_1.jsx)(material_1.Chip, __assign({ label: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ style: { whiteSpace: 'normal' } }, { children: Array.isArray(value) ? '' : label_for_database_record(field, value) })) }, getTagProps({ index: index }), { sx: { height: "100%", py: 0.5 } }))); });
                } }), AddToDatabase && ((_j = field === null || field === void 0 ? void 0 : field.options) === null || _j === void 0 ? void 0 : _j.allowAddToDatabase) && ((0, jsx_runtime_1.jsx)(AddToDatabase, { databaseId: (_k = field.options) === null || _k === void 0 ? void 0 : _k.databaseId, onAdd: addChoice }))] }));
};
exports.DatabaseSelectInput = DatabaseSelectInput;
var displayTermsCache = undefined;
var DRUGS_FOR_DISPLAY_TERM = {};
var RX_NORM_CODE_FOR_DRUG = {};
var NDC_CODES_FOR_RX_NORM_CODE = {};
var useMedications = function (_a) {
    var dontFetch = _a.dontFetch;
    var _b = (0, react_2.useState)(displayTermsCache), displayTerms = _b[0], setDisplayTerms = _b[1];
    var fetchRef = (0, react_2.useRef)(displayTerms !== undefined);
    (0, react_2.useEffect)(function () {
        if (dontFetch)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        // thankfully, this endpoint has cache control, so repeated requests should fetch from disk anyway
        axios_1.default.get('https://rxnav.nlm.nih.gov/REST/displaynames.json')
            .then(function (result) {
            var _a, _b, _d;
            return setDisplayTerms({
                displayTermsList: {
                    term: ((_d = (_b = (_a = result.data) === null || _a === void 0 ? void 0 : _a.displayTermsList) === null || _b === void 0 ? void 0 : _b.term) === null || _d === void 0 ? void 0 : _d.filter(function (t) {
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
    var getDrugsForDisplayTerm = (0, react_2.useCallback)(function (s) { return __awaiter(void 0, void 0, void 0, function () {
        var drugs, _a;
        var _b, _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    _a = DRUGS_FOR_DISPLAY_TERM[s];
                    if (_a) return [3 /*break*/, 2];
                    return [4 /*yield*/, axios_1.default.get("https://rxnav.nlm.nih.gov/REST/drugs.json?name=".concat(s))];
                case 1:
                    _a = ((_f = (_e = (_d = (_b = (_g.sent())
                        .data) === null || _b === void 0 ? void 0 : _b.drugGroup) === null || _d === void 0 ? void 0 : _d.conceptGroup) === null || _e === void 0 ? void 0 : _e.find(function (v) { return v.conceptProperties; })) === null || _f === void 0 ? void 0 : _f.conceptProperties);
                    _g.label = 2;
                case 2:
                    drugs = _a;
                    if (!DRUGS_FOR_DISPLAY_TERM[s]) {
                        DRUGS_FOR_DISPLAY_TERM[s] = drugs; // cache for future lookups
                    }
                    return [2 /*return*/, drugs];
            }
        });
    }); }, []);
    var getCodesForDrug = (0, react_2.useCallback)(function (s) { return __awaiter(void 0, void 0, void 0, function () {
        var rxNormCode, _a, NDCs, _b;
        var _d, _e, _f, _g, _h, _j, _k;
        return __generator(this, function (_l) {
            switch (_l.label) {
                case 0:
                    _a = RX_NORM_CODE_FOR_DRUG[s];
                    if (_a) return [3 /*break*/, 2];
                    return [4 /*yield*/, axios_1.default.get("https://rxnav.nlm.nih.gov/REST/rxcui.json?name=".concat(s, "&allsrc=1"))];
                case 1:
                    _a = ((_f = (_e = (_d = (_l.sent())
                        .data) === null || _d === void 0 ? void 0 : _d.idGroup) === null || _e === void 0 ? void 0 : _e.rxnormId) === null || _f === void 0 ? void 0 : _f[0]);
                    _l.label = 2;
                case 2:
                    rxNormCode = _a;
                    RX_NORM_CODE_FOR_DRUG[s] = rxNormCode; // cache for future lookups
                    _b = NDC_CODES_FOR_RX_NORM_CODE[rxNormCode];
                    if (_b) return [3 /*break*/, 4];
                    return [4 /*yield*/, axios_1.default.get("https://rxnav.nlm.nih.gov/REST/rxcui/".concat(rxNormCode, "/ndcs.json"))];
                case 3:
                    _b = ((_k = (_j = (_h = (_g = (_l.sent())
                        .data) === null || _g === void 0 ? void 0 : _g.ndcGroup) === null || _h === void 0 ? void 0 : _h.ndcList) === null || _j === void 0 ? void 0 : _j.ndc) !== null && _k !== void 0 ? _k : []);
                    _l.label = 4;
                case 4:
                    NDCs = _b;
                    NDC_CODES_FOR_RX_NORM_CODE[rxNormCode] = NDCs; // cache for future lookups
                    return [2 /*return*/, {
                            rxNormCode: rxNormCode,
                            NDCs: NDCs,
                        }];
            }
        });
    }); }, []);
    if (displayTerms === undefined) {
        return {
            displayTerms: undefined,
            doneLoading: false,
            getDrugsForDisplayTerm: getDrugsForDisplayTerm,
            getCodesForDrug: getCodesForDrug,
        };
    }
    return {
        displayTerms: displayTerms,
        doneLoading: true,
        getDrugsForDisplayTerm: getDrugsForDisplayTerm,
        getCodesForDrug: getCodesForDrug,
    };
};
var filterOptions = function (options, _a) {
    var inputValue = _a.inputValue;
    return ((inputValue
        ? (options
            .filter(function (o) { return o.toLowerCase().includes(inputValue.toLowerCase()); })
            // show shorter matches first (tends to promote exact match and simpler medications)
            .sort(function (v1, v2) { return v1.length - v2.length; })
        // .reverse()
        ) : (options))
        .slice(0, 100) // dramatic performance improvement (when not virtualized) to show a subset like this
    );
};
var FDB_URL = "http://www.fdbhealth.com/";
var CanvasMedicationsInput = function (_a) {
    var _b;
    var field = _a.field, _d = _a.value, value = _d === void 0 ? [] : _d, onChange = _a.onChange, form = _a.form;
    var session = (0, __1.useResolvedSession)();
    var _e = (0, react_2.useState)(''), query = _e[0], setQuery = _e[1];
    var _f = (0, react_2.useState)([]), results = _f[0], setResults = _f[1];
    // if two Medications questions shown in a row, reset state
    (0, react_2.useEffect)(function () {
        setQuery('');
        setResults([]);
    }, [field.id]);
    var fetchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(function () {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        var t = setTimeout(function () {
            session.api.integrations
                .proxy_read({
                integration: constants_1.CANVAS_TITLE,
                type: 'medications',
                query: query,
            })
                .then(function (r) {
                var _a;
                setResults((((_a = r.data) === null || _a === void 0 ? void 0 : _a.entry) || [])
                    .map(function (v) {
                    var fdbCode = v.resource.code.coding.find(function (c) { return c.system === FDB_URL; });
                    return {
                        displayTerm: (fdbCode === null || fdbCode === void 0 ? void 0 : fdbCode.display) || '',
                        drugName: (fdbCode === null || fdbCode === void 0 ? void 0 : fdbCode.display) || '',
                        fdbCode: (fdbCode === null || fdbCode === void 0 ? void 0 : fdbCode.code) || '',
                    };
                }));
            });
        }, 200);
        return function () { clearTimeout(t); };
    }, [session, query, (_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { multiple: true, value: value, options: results, style: { marginTop: 5 }, noOptionsText: query.length ? (0, __1.form_display_text_for_language)(form, 'No results found') : (0, __1.form_display_text_for_language)(form, 'Type to start search'), onChange: function (e, v) {
                        if (!v) {
                            return;
                        }
                        onChange(v, field.id);
                        setResults([]);
                    }, getOptionLabel: function (v) { return (0, utilities_1.first_letter_capitalized)(v.displayTerm); }, filterOptions: function (o) { return o; }, inputValue: query, onInputChange: function (e, v) { return e && setQuery(v); }, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), required: !field.isOptional, size: "small", label: "", placeholder: (0, __1.form_display_text_for_language)(form, "Search medications...") }))); }, renderTags: function (value, getTagProps) {
                        return value.map(function (value, index) { return ((0, jsx_runtime_1.jsx)(material_1.Chip, __assign({ label: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ style: { whiteSpace: 'normal' } }, { children: value.displayTerm })) }, getTagProps({ index: index }), { sx: { height: "100%", py: 0.5 } }))); });
                    } }) })), (value || []).map(function (medication, i) {
                var _a;
                return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 0.75 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ noWrap: true, sx: { fontSize: 14 } }, { children: medication.drugName })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: { sx: exports.defaultInputProps.sx }, fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Medication instructions: how much you take, how often, and when"), value: ((_a = medication.dosage) === null || _a === void 0 ? void 0 : _a.description) || '', onChange: function (e) { return (onChange((value || []).map(function (v, _i) {
                                        return i === _i
                                            ? __assign(__assign({}, v), { dosage: __assign(__assign({}, v.dosage), { description: e.target.value }) }) : v;
                                    }), field.id)); } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 0.5 } }) }))] })) }), i));
            })] })));
};
exports.CanvasMedicationsInput = CanvasMedicationsInput;
var MedicationsInput = function (_a) {
    var _b, _d;
    var field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "form"]);
    var _e = useMedications({
        dontFetch: ((_b = field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === constants_1.CANVAS_TITLE
    }), displayTerms = _e.displayTerms, doneLoading = _e.doneLoading, getCodesForDrug = _e.getCodesForDrug, getDrugsForDisplayTerm = _e.getDrugsForDisplayTerm;
    var _f = (0, react_2.useState)({}), drugs = _f[0], setDrugs = _f[1];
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
    if (((_d = field.options) === null || _d === void 0 ? void 0 : _d.dataSource) === constants_1.CANVAS_TITLE) {
        return (0, jsx_runtime_1.jsx)(exports.CanvasMedicationsInput, __assign({ field: field, value: value, onChange: onChange }, props));
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", sx: { mt: 2 } }, { children: [(value !== null && value !== void 0 ? value : []).map(function (v, i) {
                var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l;
                return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap" }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: '100%' } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { freeSolo: false, multiple: false, loading: !doneLoading, options: 
                                                    // uncomment to load data after initial typing
                                                    // query.length === 0 ? [] :
                                                    ((_b = (_a = displayTerms === null || displayTerms === void 0 ? void 0 : displayTerms.displayTermsList) === null || _a === void 0 ? void 0 : _a.term) !== null && _b !== void 0 ? _b : []), 
                                                    // uncomment to load data after initial typing
                                                    // noOptionsText={query.length === 0 ? "Start typing..." : undefined}
                                                    // uncomment to load data after initial typing
                                                    // inputValue={query} onInputChange={(e, v) => setQuery(v)}
                                                    getOptionLabel: utilities_1.first_letter_capitalized, filterOptions: filterOptions, value: v.displayTerm, onChange: function (_, displayTerm) { return __awaiter(void 0, void 0, void 0, function () {
                                                        var drugs, _a;
                                                        return __generator(this, function (_b) {
                                                            switch (_b.label) {
                                                                case 0:
                                                                    if (!displayTerm) return [3 /*break*/, 2];
                                                                    return [4 /*yield*/, getDrugsForDisplayTerm(displayTerm)];
                                                                case 1:
                                                                    _a = _b.sent();
                                                                    return [3 /*break*/, 3];
                                                                case 2:
                                                                    _a = null;
                                                                    _b.label = 3;
                                                                case 3:
                                                                    drugs = _a;
                                                                    if (displayTerm) {
                                                                        setDrugs(function (ds) {
                                                                            var _a;
                                                                            return (__assign(__assign({}, ds), (_a = {}, _a[displayTerm] = drugs !== null && drugs !== void 0 ? drugs : [], _a)));
                                                                        });
                                                                    }
                                                                    onChange((value !== null && value !== void 0 ? value : []).map(function (_v, _i) { return (i === _i
                                                                        ? __assign(__assign({}, _v), { displayTerm: displayTerm || '', drugName: (drugs === null || drugs === void 0 ? void 0 : drugs.length) ? '' : "Unknown", drugSynonym: '', reasonForTaking: '', dosage: {
                                                                                unit: '',
                                                                                value: '',
                                                                                quantity: '',
                                                                                frequency: '',
                                                                            }, 
                                                                            // reset these on new search term to avoid stale data
                                                                            NDCs: [], rxNormCode: '' }) : _v); }), field.id);
                                                                    return [2 /*return*/];
                                                            }
                                                        });
                                                    }); }, renderInput: function (params) {
                                                        return (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), required: !field.isOptional, label: (0, __1.form_display_text_for_language)(form, "Search"), size: "small", fullWidth: true }));
                                                    } }) })), v.displayTerm && v.drugName !== "Unknown" && !v.otherDrug &&
                                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { mt: 1.5 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { freeSolo: false, options: drugs[v.displayTerm]
                                                            ? drugs[v.displayTerm].length
                                                                ? drugs[v.displayTerm]
                                                                : [{ name: 'Unknown', rxcui: '' }]
                                                            : [] // still loading
                                                        , multiple: false, getOptionLabel: function (d) { return (d === null || d === void 0 ? void 0 : d.synonym) ? d.synonym : ((d === null || d === void 0 ? void 0 : d.name) || ''); }, value: (_e = __spreadArray(__spreadArray([], (_d = drugs[v.displayTerm]) !== null && _d !== void 0 ? _d : [], true), [{ name: "Unknown", rxcui: '' }], false).find(function (d) { return d.name === v.drugName; })) !== null && _e !== void 0 ? _e : null, onChange: function (_, drug) { return __awaiter(void 0, void 0, void 0, function () {
                                                            var info, _a;
                                                            return __generator(this, function (_b) {
                                                                switch (_b.label) {
                                                                    case 0:
                                                                        if (!drug)
                                                                            return [2 /*return*/];
                                                                        if (!(drug.name === 'Unknown')) return [3 /*break*/, 2];
                                                                        return [4 /*yield*/, getCodesForDrug(v.displayTerm)]; // might get us a value, better than searching Unknown or keeping a prior value
                                                                    case 1:
                                                                        _a = _b.sent(); // might get us a value, better than searching Unknown or keeping a prior value
                                                                        return [3 /*break*/, 4];
                                                                    case 2: return [4 /*yield*/, getCodesForDrug(drug.name)];
                                                                    case 3:
                                                                        _a = _b.sent();
                                                                        _b.label = 4;
                                                                    case 4:
                                                                        info = (_a);
                                                                        onChange((value !== null && value !== void 0 ? value : []).map(function (_v, _i) { return (i === _i
                                                                            ? __assign(__assign(__assign({}, _v), { drugName: drug.name, drugSynonym: drug.synonym || '' }), info) : _v); }), field.id);
                                                                        return [2 /*return*/];
                                                                }
                                                            });
                                                        }); }, renderInput: function (params) {
                                                            return (0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), required: !field.isOptional, label: (0, __1.form_display_text_for_language)(form, "Drug Select"), size: "small", fullWidth: true }));
                                                        } }) })), v.displayTerm && (v.drugName === "Unknown" || !v.drugName) &&
                                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { mt: 1 } }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, 'Other Drug'), fullWidth: true, size: "small", required: true, InputProps: exports.defaultInputProps, value: (_g = (_f = value === null || value === void 0 ? void 0 : value.find(function (v, _i) { return _i === i; })) === null || _f === void 0 ? void 0 : _f.otherDrug) !== null && _g !== void 0 ? _g : '', onChange: function (e) { return (onChange((value !== null && value !== void 0 ? value : []).map(function (_v, _i) { return (i === _i
                                                            ? __assign(__assign({}, _v), { otherDrug: e.target.value }) : _v); }), field.id)); } }) })), v.displayTerm &&
                                                (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 1, sx: { mt: 0 } }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true, xs: 12, md: 6 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { fontSize: 13.5 } }, { children: "Units (e.g. capsule, table, puff) per dose?" })), (0, jsx_runtime_1.jsx)(material_1.TextField, { type: "number", size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: (_h = v.dosage) === null || _h === void 0 ? void 0 : _h.quantity, onChange: function (e) {
                                                                        return onChange((value !== null && value !== void 0 ? value : []).map(function (_v, _i) { return (i === _i
                                                                            ? __assign(__assign({}, _v), { dosage: __assign(__assign({}, _v.dosage), { quantity: e.target.value }) }) : _v); }), field.id);
                                                                    }, 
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
                                                                    } })] })), (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true, xs: 12, md: 6 }, { children: [(0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ sx: { fontSize: 13.5 } }, { children: ["How many times per ", (0, jsx_runtime_1.jsx)("strong", { children: "day" }), "?"] })), (0, jsx_runtime_1.jsx)(StringSelector, { size: "small", options: ["1", "2", "3", "4", "5", "6", "As Needed"], value: (_k = (_j = v.dosage) === null || _j === void 0 ? void 0 : _j.frequency) !== null && _k !== void 0 ? _k : '', onChange: function (frequency) { return __awaiter(void 0, void 0, void 0, function () {
                                                                        return __generator(this, function (_a) {
                                                                            onChange((value !== null && value !== void 0 ? value : []).map(function (_v, _i) { return (i === _i
                                                                                ? __assign(__assign({}, _v), { dosage: __assign(__assign({}, _v.dosage), { frequency: frequency || '' }) }) : _v); }), field.id);
                                                                            return [2 /*return*/];
                                                                        });
                                                                    }); } })] }))] })), v.displayTerm &&
                                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { mt: 1.25 } }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Reason for taking medication"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: (_l = v.reasonForTaking) !== null && _l !== void 0 ? _l : '', onChange: function (e) {
                                                            return onChange((value !== null && value !== void 0 ? value : []).map(function (_v, _i) { return (i === _i
                                                                ? __assign(__assign({}, _v), { reasonForTaking: e.target.value }) : _v); }), field.id);
                                                        } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "primary", sx: { textDecoration: 'underline', cursor: 'pointer' }, onClick: function () { return onChange((value !== null && value !== void 0 ? value : []).filter(function (_, _i) { return i !== _i; }), field.id); } }, { children: (0, __1.form_display_text_for_language)(form, "Remove medication") })) })), window.location.origin.includes(':300') && i === 0 &&
                                                (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ item: true, sx: { mt: 3 } }, { children: [(0, jsx_runtime_1.jsx)("strong", { children: "DEBUG:" }), " ", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("pre", __assign({ style: { wordWrap: 'break-word' } }, { children: JSON.stringify(value !== null && value !== void 0 ? value : {}, null, 2) }))] })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, { container: true }) }))] })) })) })) }), i), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } }) }))] }));
            }), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ color: "primary", variant: "outlined", onClick: function () { return onChange(__spreadArray(__spreadArray([], (value !== null && value !== void 0 ? value : []), true), [{ displayTerm: '', drugName: '' }], false), field.id); } }, { children: (0, __1.form_display_text_for_language)(form, "Add Medication") })) }))] })));
};
exports.MedicationsInput = MedicationsInput;
var BelugaPatientPreferenceInput = function (_a) {
    var field = _a.field, _value = _a.value, onChange = _a.onChange, form = _a.form;
    var value = Array.isArray(_value) ? _value : [];
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", sx: { mt: 2 } }, { children: [value.map(function (v, i) {
                var _a, _b, _d, _e, _f, _g, _h, _j;
                return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap" }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: '100%' } }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1.5 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Medication Name"), size: "small", fullWidth: true, required: true, value: (_a = v.name) !== null && _a !== void 0 ? _a : '', onChange: function (e) {
                                                        return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { name: e.target.value }) : _v); }), field.id);
                                                    } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, md: 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Strength"), size: "small", fullWidth: true, required: true, value: (_b = v.strength) !== null && _b !== void 0 ? _b : '', onChange: function (e) {
                                                                    return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { strength: e.target.value }) : _v); }), field.id);
                                                                } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, md: 6 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Dispense Unit"), size: "small", fullWidth: true, required: true, value: (_d = v.dispenseUnit) !== null && _d !== void 0 ? _d : '', onChange: function (e) {
                                                                    return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { dispenseUnit: e.target.value }) : _v); }), field.id);
                                                                } }) }))] })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, md: 4 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Quantity"), size: "small", fullWidth: true, required: true, value: (_e = v.quantity) !== null && _e !== void 0 ? _e : '', onChange: function (e) {
                                                                    return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { quantity: e.target.value }) : _v); }), field.id);
                                                                } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, md: 4 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Refills"), size: "small", fullWidth: true, required: true, value: (_f = v.refills) !== null && _f !== void 0 ? _f : '', onChange: function (e) {
                                                                    return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { refills: e.target.value }) : _v); }), field.id);
                                                                } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 12, md: 4 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Days Supply"), size: "small", fullWidth: true, required: true, value: (_g = v.daysSupply) !== null && _g !== void 0 ? _g : '', onChange: function (e) {
                                                                    return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { daysSupply: e.target.value }) : _v); }), field.id);
                                                                } }) }))] })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Sig (Instructions)"), size: "small", fullWidth: true, required: true, multiline: true, rows: 2, value: (_h = v.sig) !== null && _h !== void 0 ? _h : '', onChange: function (e) {
                                                        return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { sig: e.target.value }) : _v); }), field.id);
                                                    } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Med ID (NDC11)"), size: "small", fullWidth: true, required: true, value: (_j = v.medId) !== null && _j !== void 0 ? _j : '', onChange: function (e) {
                                                        return onChange(value.map(function (_v, _i) { return (i === _i ? __assign(__assign({}, _v), { medId: e.target.value }) : _v); }), field.id);
                                                    } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "primary", sx: { textDecoration: 'underline', cursor: 'pointer' }, onClick: function () { return onChange(value.filter(function (_, _i) { return i !== _i; }), field.id); } }, { children: (0, __1.form_display_text_for_language)(form, "Remove medication") })) }))] })) })) })) }), i), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Divider, { flexItem: true, sx: { my: 1 } }) }))] }));
            }), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ color: "primary", variant: "outlined", onClick: function () { return onChange(__spreadArray(__spreadArray([], value, true), [
                        { name: '', strength: '', quantity: '', refills: '', daysSupply: '', sig: '', dispenseUnit: '', medId: '' }
                    ], false), field.id); } }, { children: (0, __1.form_display_text_for_language)(form, "Add Medication") })) }))] })));
};
exports.BelugaPatientPreferenceInput = BelugaPatientPreferenceInput;
var contact_is_valid = function (e) {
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
var RelatedContactsInput = function (_a) {
    var _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _w, _x;
    var field = _a.field, _value = _a.value, onChange = _a.onChange, parentError = _a.error, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "error", "form"]);
    // safeguard against any rogue values like empty string
    var value = Array.isArray(_value) ? _value : [];
    var _y = (0, react_2.useState)(value.length === 1 ? 0 : -1), editing = _y[0], setEditing = _y[1];
    var handleAddContact = (0, react_2.useCallback)(function () {
        var _a, _b;
        onChange(__spreadArray(__spreadArray([], value, true), [
            { relationships: ((_b = (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.relatedContactTypes) === null || _b === void 0 ? void 0 : _b.length) === 1 ? [{ type: field.options.relatedContactTypes[0], id: '' }] : [] }
        ], false), field.id, true);
        setEditing(value.length);
    }, [onChange, value, field === null || field === void 0 ? void 0 : field.id, (_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.relatedContactTypes]);
    if (value[editing]) {
        var _z = value[editing], fname = _z.fname, lname = _z.lname, email = _z.email, phone = _z.phone, _0 = _z.fields, fields_1 = _0 === void 0 ? {} : _0, _1 = _z.dateOfBirth, dateOfBirth = _1 === void 0 ? '' : _1, relationships = _z.relationships;
        var errorMessage = (0, exports.contact_is_valid)(value[editing]);
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap", spacing: 1 }, { children: [!((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.hiddenDefaultFields) === null || _e === void 0 ? void 0 : _e.includes('First Name')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 4 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "First Name"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: fname, onChange: function (e) { return onChange(value.map(function (v, i) { return i === editing ? __assign(__assign({}, v), { fname: e.target.value }) : v; }), field.id); } }) })), !((_g = (_f = field.options) === null || _f === void 0 ? void 0 : _f.hiddenDefaultFields) === null || _g === void 0 ? void 0 : _g.includes('Last Name')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 4 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Last Name"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: lname, onChange: function (e) { return onChange(value.map(function (v, i) { return i === editing ? __assign(__assign({}, v), { lname: e.target.value }) : v; }), field.id); } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 4 }, { children: (0, jsx_runtime_1.jsx)(StringSelector, { options: ((_j = (_h = field.options) === null || _h === void 0 ? void 0 : _h.relatedContactTypes) === null || _j === void 0 ? void 0 : _j.length) ? field.options.relatedContactTypes : constants_1.RELATIONSHIP_TYPES, label: (0, __1.form_display_text_for_language)(form, "Relationship"), size: "small", disabled: ((_l = (_k = field === null || field === void 0 ? void 0 : field.options) === null || _k === void 0 ? void 0 : _k.relatedContactTypes) === null || _l === void 0 ? void 0 : _l.length) === 1, value: (_o = (_m = relationships === null || relationships === void 0 ? void 0 : relationships[0]) === null || _m === void 0 ? void 0 : _m.type) !== null && _o !== void 0 ? _o : '', onChange: function (type) { return onChange(value.map(function (v, i) { return i === editing ? __assign(__assign({}, v), { relationships: [{ type: type, id: '' /* to be filled on server-side */ }] }) : v; }), field.id); } }) }))] })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap", spacing: 1 }, { children: [!((_q = (_p = field.options) === null || _p === void 0 ? void 0 : _p.hiddenDefaultFields) === null || _q === void 0 ? void 0 : _q.includes('Date of Birth')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 4 }, { children: (0, jsx_runtime_1.jsx)(exports.DateStringInput, { value: dateOfBirth, field: __assign(__assign({}, field), { isOptional: true }), size: "small", label: (0, __1.form_display_text_for_language)(form, "Date of Birth (MM-DD-YYYY)"), onChange: function (dateOfBirth) { return onChange(value.map(function (v, i) { return i === editing ? __assign(__assign({}, v), { dateOfBirth: dateOfBirth }) : v; }), field.id); } }) })), !((_s = (_r = field.options) === null || _r === void 0 ? void 0 : _r.hiddenDefaultFields) === null || _s === void 0 ? void 0 : _s.includes('Email')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 4 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Email"), size: "small", fullWidth: true, type: "email", InputProps: exports.defaultInputProps, value: email, onChange: function (e) { return onChange(value.map(function (v, i) { return i === editing ? __assign(__assign({}, v), { email: e.target.value }) : v; }), field.id); } }) })), !((_u = (_t = field.options) === null || _t === void 0 ? void 0 : _t.hiddenDefaultFields) === null || _u === void 0 ? void 0 : _u.includes('Phone Number')) &&
                                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 4 }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { label: (0, __1.form_display_text_for_language)(form, "Phone Number"), size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: phone, onChange: function (e) { return onChange(value.map(function (v, i) { return i === editing ? __assign(__assign({}, v), { phone: e.target.value.trim() }) : v; }), field.id); } }) }))] })) })), (((_w = field.options) === null || _w === void 0 ? void 0 : _w.tableChoices) || []).length > 0 &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, spacing: 1 }, { children: (((_x = field.options) === null || _x === void 0 ? void 0 : _x.tableChoices) || []).map(function (_a, i) {
                                var info = _a.info, label = _a.label, type = _a.type;
                                return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, xs: 6 }, { children: type === 'Text'
                                        ? ((0, jsx_runtime_1.jsx)(material_1.TextField, { label: label, size: "small", fullWidth: true, InputProps: exports.defaultInputProps, value: fields_1[label] || '', onChange: function (e) { return onChange(value.map(function (v, i) {
                                                var _a;
                                                return i === editing ? __assign(__assign({}, v), { fields: __assign(__assign({}, fields_1), (_a = {}, _a[label] = e.target.value, _a)) }) : v;
                                            }), field.id); } }))
                                        : type === 'Date' ? ((0, jsx_runtime_1.jsx)(exports.DateStringInput, { label: label, size: "small", fullWidth: true, field: __assign(__assign({}, field), { isOptional: true }), value: fields_1[label] || '', onChange: function (e) {
                                                if (e === void 0) { e = ''; }
                                                return onChange(value.map(function (v, i) {
                                                    var _a;
                                                    return i === editing ? __assign(__assign({}, v), { fields: __assign(__assign({}, fields_1), (_a = {}, _a[label] = e, _a)) }) : v;
                                                }), field.id);
                                            } }))
                                            : type === 'Select' ? ((0, jsx_runtime_1.jsxs)(material_1.FormControl, __assign({ size: "small", fullWidth: true }, { children: [(0, jsx_runtime_1.jsx)(material_1.InputLabel, __assign({ id: "demo-select-small" }, { children: label })), (0, jsx_runtime_1.jsxs)(material_1.Select, __assign({ label: label, size: "small", sx: exports.defaultInputProps.sx, value: fields_1[label] || '', onChange: function (e) { return onChange(value.map(function (v, i) {
                                                            var _a;
                                                            return i === editing ? __assign(__assign({}, v), { fields: __assign(__assign({}, fields_1), (_a = {}, _a[label] = e.target.value, _a)) }) : v;
                                                        }), field.id); } }, { children: [(0, jsx_runtime_1.jsx)(material_1.MenuItem, __assign({ value: "" }, { children: (0, jsx_runtime_1.jsx)("em", { children: "None" }) })), info.choices.map(function (c) { return ((0, jsx_runtime_1.jsx)(material_1.MenuItem, __assign({ value: c }, { children: c }), c)); })] }))] })))
                                                : null }), i));
                            }) })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { my: 0.75 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "outlined", onClick: function () { return setEditing(-1); }, size: "small", disabled: !!errorMessage || !!parentError }, { children: (0, __1.form_display_text_for_language)(form, "Save Contact") })) })), errorMessage &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: errorMessage })) }))] })));
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: value.map(function (contact, i) { return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center" }, { children: [(0, jsx_runtime_1.jsx)(__1.IconButton, __assign({ onClick: function () { return setEditing(i); }, color: "primary", size: "small" }, { children: (0, jsx_runtime_1.jsx)(icons_material_1.Edit, {}) })), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ noWrap: true }, { children: (0, utilities_1.user_display_name)(contact) || "".concat((0, __1.form_display_text_for_language)(form, "Unnamed Contact"), " ").concat(i + 1) }))] })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LabeledIconButton, { Icon: icons_material_1.Delete, label: (0, __1.form_display_text_for_language)(form, "Remove"), onClick: function () { return onChange(value.filter(function (v, _i) { return i !== _i; }), field.id); } }) }))] })) }), i)); }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "contained", onClick: handleAddContact }, { children: (0, __1.form_display_text_for_language)(form, "Add Contact") })) }))] })));
};
exports.RelatedContactsInput = RelatedContactsInput;
var AppointmentBookingInput = function (_a) {
    var _b, _d, _e, _f, _g, _h, _j, _k, _l, _m;
    var formResponseId = _a.formResponseId, field = _a.field, untemplatedTitle = _a.untemplatedTitle, value = _a.value, onChange = _a.onChange, form = _a.form, responses = _a.responses, goToPreviousField = _a.goToPreviousField, isPreviousDisabled = _a.isPreviousDisabled, enduserId = _a.enduserId, setBookedAppointmentJoinLink = _a.setBookedAppointmentJoinLink, props = __rest(_a, ["formResponseId", "field", "untemplatedTitle", "value", "onChange", "form", "responses", "goToPreviousField", "isPreviousDisabled", "enduserId", "setBookedAppointmentJoinLink"]);
    var session = (0, __1.useResolvedSession)();
    var _o = (0, react_2.useState)(), loaded = _o[0], setLoaded = _o[1];
    var _p = (0, react_2.useState)(''), error = _p[0], setError = _p[1];
    var _q = (0, react_2.useState)(false), acknowledgedWarning = _q[0], setAcknowledgedWarning = _q[1];
    var _r = (0, react_2.useState)(450), height = _r[0], setHeight = _r[1];
    var _s = (0, react_2.useState)(false), confirming = _s[0], setConfirming = _s[1];
    var bookingPageId = (_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.bookingPageId;
    var downloadICS = (0, react_2.useCallback)(function (event) { return __awaiter(void 0, void 0, void 0, function () {
        var _a, err_9;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    _a = utilities_1.downloadFile;
                    return [4 /*yield*/, session.api.calendar_events.download_ics_file({ calendarEventId: event.id, excludeAttendee: true })];
                case 1:
                    _a.apply(void 0, [_b.sent(),
                        { name: "event.ics", dataIsURL: true, type: 'text/calendar' }]);
                    return [3 /*break*/, 3];
                case 2:
                    err_9 = _b.sent();
                    console.error(err_9);
                    return [3 /*break*/, 3];
                case 3: return [2 /*return*/];
            }
        });
    }); }, [session]);
    var addressQuestion = (0, react_2.useMemo)(function () { return responses === null || responses === void 0 ? void 0 : responses.find(function (r) {
        var _a;
        if (r.answer.type !== 'Address')
            return false;
        if (r.field.intakeField !== 'Address')
            return false;
        // make sure state is actually defined (in case of multiple address questions, where 1+ are blank)
        if (!((_a = r.answer.value) === null || _a === void 0 ? void 0 : _a.state))
            return false;
        return true;
    }); }, [responses]);
    var state = (0, react_2.useMemo)(function () {
        var _a, _b, _d;
        return (((_a = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' ? (_d = (_b = addressQuestion === null || addressQuestion === void 0 ? void 0 : addressQuestion.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state : undefined);
    }, [addressQuestion]);
    var loadBookingInfo = (0, react_2.useCallback)(function () {
        if (!bookingPageId)
            return;
        setError('');
        session.api.form_fields.booking_info({
            enduserId: enduserId,
            bookingPageId: bookingPageId,
            enduserFields: { state: state }
        })
            .then(setLoaded)
            .catch(function (e) { return setError((e === null || e === void 0 ? void 0 : e.message) || (e === null || e === void 0 ? void 0 : e.toString()) || 'Error loading appointment details'); });
    }, [enduserId, bookingPageId, session, state]);
    var fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
        if (value)
            return;
        if (!bookingPageId)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        loadBookingInfo();
    }, [bookingPageId, loadBookingInfo, value]);
    (0, react_2.useEffect)(function () {
        var handleMessage = function (m) {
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
        return function () { window.removeEventListener('message', handleMessage); };
    }, [field === null || field === void 0 ? void 0 : field.id, field === null || field === void 0 ? void 0 : field.formId, field === null || field === void 0 ? void 0 : field.title, untemplatedTitle, onChange, acknowledgedWarning, value, loaded === null || loaded === void 0 ? void 0 : loaded.entropy, setBookedAppointmentJoinLink]);
    if (value) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap" }, { children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { ml: 1, fontSize: 20 } }, { children: (0, __1.form_display_text_for_language)(form, "Your appointment has been booked") }))] })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { maxWidth: 250 } }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "contained", style: { maxWidth: 250 }, submitText: (0, __1.form_display_text_for_language)(form, "Add to Calendar"), submittingText: (0, __1.form_display_text_for_language)(form, "Downloading..."), onClick: function () { return downloadICS({ id: value }); } }) }))] })));
    }
    if (!bookingPageId) {
        return (0, jsx_runtime_1.jsx)(material_1.Typography, { children: (0, __1.form_display_text_for_language)(form, "No booking page specified") });
    }
    if (error) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Typography, __assign({ color: "error" }, { children: ["Error: ", error] })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { disabled: !bookingPageId, style: { maxWidth: 300 }, variant: "contained", onClick: loadBookingInfo, submitText: "Try Again", submittingText: "Loading..." }) }))] })));
    }
    if (!(loaded === null || loaded === void 0 ? void 0 : loaded.bookingURL)) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    var bookingURL = loaded.bookingURL;
    if ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.userTags) === null || _e === void 0 ? void 0 : _e.length) {
        bookingURL += "&userTags=".concat(field.options.userTags
            .flatMap(function (t) {
            var _a, _b;
            // set dynamic tags if found
            if (t === '{{logic}}') {
                return new URL(window.location.href).searchParams.get('logic') || '{{logic}}';
            }
            if (t.startsWith("{{field.") && t.endsWith(".value}}")) {
                var fieldId_1 = t.replace('{{field.', '').replace(".value}}", '');
                var answer = (_a = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { return r.fieldId === fieldId_1; })) === null || _a === void 0 ? void 0 : _a.answer;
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
            .join(','));
    }
    if ((_g = (_f = field.options) === null || _f === void 0 ? void 0 : _f.userFilterTags) === null || _g === void 0 ? void 0 : _g.length) {
        bookingURL += "&userFilterTags=".concat(field.options.userFilterTags
            .flatMap(function (t) {
            var _a, _b;
            // set dynamic tags if found
            if (t === '{{logic}}') {
                return new URL(window.location.href).searchParams.get('logic') || '{{logic}}';
            }
            if (t.startsWith("{{field.") && t.endsWith(".value}}")) {
                var fieldId_2 = t.replace('{{field.', '').replace(".value}}", '');
                var answer = (_a = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { return r.fieldId === fieldId_2; })) === null || _a === void 0 ? void 0 : _a.answer;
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
            .join(','));
    }
    // Filter to Bridge eligibility userIds if option is enabled
    if ((_h = field.options) === null || _h === void 0 ? void 0 : _h.useBridgeEligibilityResult) {
        var bridgeUserIds = (0, exports.getBridgeEligibilityUserIds)();
        if (bridgeUserIds.length === 0) {
            return (0, jsx_runtime_1.jsx)(material_1.Typography, { children: (0, __1.form_display_text_for_language)(form, "No eligible users found for booking") });
        }
        bookingURL += "&userIds=".concat(bridgeUserIds.join(','));
    }
    // need to use form?.id for internally-submitted forms because formResponseId isn't generated until initial submission or saved draft
    if (((_j = field.options) === null || _j === void 0 ? void 0 : _j.holdAppointmentMinutes) && (formResponseId || (field === null || field === void 0 ? void 0 : field.id))) {
        bookingURL += "&formResponseId=".concat(formResponseId || (field === null || field === void 0 ? void 0 : field.id));
        bookingURL += "&holdAppointmentMinutes=".concat(field.options.holdAppointmentMinutes);
    }
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1, sx: { mt: 1 } }, { children: [!!((_l = (_k = field.options) === null || _k === void 0 ? void 0 : _k.userFilterTags) === null || _l === void 0 ? void 0 : _l.length) && !((_m = field.options.userTags) === null || _m === void 0 ? void 0 : _m.length) && !(isPreviousDisabled === null || isPreviousDisabled === void 0 ? void 0 : isPreviousDisabled()) && !confirming &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, alignSelf: "flex-start" }, { children: (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "outlined", onClick: goToPreviousField, sx: { height: 25, p: 0.5, px: 1 } }, { children: (0, __1.form_display_text_for_language)(form, "Back") })) })), loaded.warningMessage &&
                (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error", sx: { fontSize: 20, fontWeight: 'bold' } }, { children: loaded.warningMessage })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (!loaded.warningMessage || acknowledgedWarning)
                    ? ((0, jsx_runtime_1.jsx)("iframe", { title: "Appointment Booking Embed", src: bookingURL, style: { border: 'none', width: '100%', height: height } }))
                    : ((0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "outlined", onClick: function () { return setAcknowledgedWarning(true); } }, { children: "Show Booking Page Preview" }))) }))] })));
};
exports.AppointmentBookingInput = AppointmentBookingInput;
var HeightInput = function (_a) {
    var _b;
    var field = _a.field, _d = _a.value, value = _d === void 0 ? {} : _d, onChange = _a.onChange, form = _a.form, props = __rest(_a, ["field", "value", "onChange", "form"]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: 'center', wrap: "nowrap", spacing: 1, style: { marginTop: 5 } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: '100%' } }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Feet"), type: "number", value: (value === null || value === void 0 ? void 0 : value.feet) || '', onChange: function (e) { return onChange(__assign(__assign({}, value), { feet: parseInt(e.target.value) }), field.id); } }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: '100%' } }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Inches"), type: "number", value: (_b = value === null || value === void 0 ? void 0 : value.inches) !== null && _b !== void 0 ? _b : '', onChange: function (e) { return onChange(__assign(__assign({}, value), { inches: parseInt(e.target.value) }), field.id); } }) }))] })));
};
exports.HeightInput = HeightInput;
var include_current_url_parameters_if_templated = function (url) {
    try {
        // get parameters from the current URL, and replace all values where {{URL_PARAM.paramName}} is used
        var params_1 = new URL(window.location.href).searchParams;
        return url.replace(/{{URL_PARAM\.(.*?)}}/g, function (_, paramName) {
            var value = params_1.get(paramName);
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
var RedirectInput = function (_a) {
    var _b, _d, _e, _f, _g, _h;
    var enduserId = _a.enduserId, groupId = _a.groupId, groupInsance = _a.groupInsance, rootResponseId = _a.rootResponseId, formResponseId = _a.formResponseId, field = _a.field, submit = _a.submit, _j = _a.value, value = _j === void 0 ? {} : _j, onChange = _a.onChange, responses = _a.responses, enduser = _a.enduser, props = __rest(_a, ["enduserId", "groupId", "groupInsance", "rootResponseId", "formResponseId", "field", "submit", "value", "onChange", "responses", "enduser"]);
    var session = (0, __1.useResolvedSession)();
    /** Guards the form-group redirect against a second fire — see the note at its call below. */
    var startedFormGroupRef = (0, react_2.useRef)(false);
    var eId = '';
    try {
        eId = new URL(window.location.href).searchParams.get('eId') || enduserId || (enduser === null || enduser === void 0 ? void 0 : enduser.id) || '';
    }
    catch (err) { }
    // Helper function to find the first answered intake field response
    // This handles cases where duplicate intake fields exist across conditional branches
    var findAnsweredIntakeField = function (intakeField) {
        var _a, _b;
        return (_b = (_a = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a; return r.intakeField === intakeField && ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.value); })) === null || _a === void 0 ? void 0 : _a.answer) === null || _b === void 0 ? void 0 : _b.value;
    };
    var email = (findAnsweredIntakeField('email')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.email)
        || session.userInfo.email);
    var phone = (findAnsweredIntakeField('phone')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.phone)
        || session.userInfo.phone);
    var fname = (findAnsweredIntakeField('fname')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.fname)
        || ((_b = session.userInfo) === null || _b === void 0 ? void 0 : _b.fname));
    var lname = (findAnsweredIntakeField('lname')
        || (enduser === null || enduser === void 0 ? void 0 : enduser.lname)
        || ((_d = session.userInfo) === null || _d === void 0 ? void 0 : _d.lname));
    var state = (findAnsweredIntakeField('state')
        // Handle Address field - find first Address with an actual state value
        // (in case of multiple address questions where some are blank)
        || ((_g = (_f = (_e = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a, _b, _d; return r.intakeField === 'Address' && ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_d = (_b = r.answer) === null || _b === void 0 ? void 0 : _b.value) === null || _d === void 0 ? void 0 : _d.state); })) === null || _e === void 0 ? void 0 : _e.answer) === null || _f === void 0 ? void 0 : _f.value) === null || _g === void 0 ? void 0 : _g.state)
        || (enduser === null || enduser === void 0 ? void 0 : enduser.state)
        || ((_h = session.userInfo) === null || _h === void 0 ? void 0 : _h.state));
    (0, react_2.useEffect)(function () {
        var _a, _b, _d;
        if (session.type === 'user') {
            return;
        }
        if ((_a = field.options) === null || _a === void 0 ? void 0 : _a.redirectExternalUrl) {
            submit === null || submit === void 0 ? void 0 : submit().finally(function () {
                var _a;
                if (!((_a = field.options) === null || _a === void 0 ? void 0 : _a.redirectExternalUrl)) {
                    return;
                }
                window.location.href = ((0, exports.include_current_url_parameters_if_templated)((0, utilities_1.replace_enduser_template_values)(field.options.redirectExternalUrl, __assign(__assign({}, session.userInfo), { id: eId, email: email, fname: fname, lname: lname, state: state, phone: phone }))));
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
                .then(function (_a) {
                var fullURL = _a.fullURL;
                return (
                // we should still redirect even if submission fails
                submit === null || submit === void 0 ? void 0 : submit().catch(console.error).finally(function () {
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
                }));
            })
                .catch(function (err) {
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
            .then(function (_a) {
            var fullURL = _a.fullURL;
            return (
            // we should still redirect even if submission fails
            submit === null || submit === void 0 ? void 0 : submit().catch(console.error).finally(function () {
                // if accessing form group in portal
                if (window.location.href.includes('/documents') && groupId && groupInsance) {
                    var toRedirect = "".concat(window.location.origin, "/documents?groupId=").concat(groupId, "&groupInstance=").concat(groupInsance);
                    if (fullURL.endsWith('&')) {
                        window.location.replace(fullURL + "back=".concat(toRedirect, "&"));
                    }
                    else {
                        window.location.replace(fullURL + "&back=".concat(toRedirect));
                    }
                }
                else {
                    window.location.replace(fullURL);
                }
            }));
        })
            .catch(console.error);
    }, [session, email, fname, lname, state, phone]);
    if (session.type === 'user') {
        return ((0, jsx_runtime_1.jsx)(material_1.Typography, { children: "Redirect is for patient-facing forms only" }));
    }
    return null;
};
exports.RedirectInput = RedirectInput;
var HiddenValueInput = function (_a) {
    var goToNextField = _a.goToNextField, goToPreviousField = _a.goToPreviousField, field = _a.field, value = _a.value, onChange = _a.onChange, isSinglePage = _a.isSinglePage, groupFields = _a.groupFields, lastNavigationDirectionRef = _a.lastNavigationDirectionRef;
    var lastRef = (0, react_2.useRef)(0);
    var lastIdRef = (0, react_2.useRef)('');
    // in a Question Group, only the first Hidden Value should navigate
    // AND, it should only navigate if the group only contains hidden values
    var firstHiddenValue = groupFields === null || groupFields === void 0 ? void 0 : groupFields.find(function (v) { return v.type === 'Hidden Value'; });
    var dontNavigate = ((firstHiddenValue && (firstHiddenValue === null || firstHiddenValue === void 0 ? void 0 : firstHiddenValue.id) !== field.id) // is in a group, but not the first hidden value
        || !!(groupFields === null || groupFields === void 0 ? void 0 : groupFields.find(function (v) { return v.type !== 'Hidden Value'; })) // group contains at least 1 non-hidden value
    );
    var publicIdentifier = (0, react_2.useMemo)(function () {
        try {
            return new URL(window.location.href).searchParams.get('publicIdentifier') || '';
        }
        catch (err) {
            return '';
        }
    }, []);
    var valueToSet = (0, react_2.useMemo)(function () { return ((field.title === "{{PUBLIC_IDENTIFIER}}" && publicIdentifier) ? publicIdentifier
        : field.title); }, [field.title, publicIdentifier]);
    (0, react_2.useEffect)(function () {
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
var EmotiiInput = function (_a) {
    var goToNextField = _a.goToNextField, goToPreviousField = _a.goToPreviousField, field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, formResponseId = _a.formResponseId, props = __rest(_a, ["goToNextField", "goToPreviousField", "field", "value", "onChange", "form", "formResponseId"]);
    var session = (0, __1.useResolvedSession)();
    var requestIdRef = (0, react_2.useRef)(value || "".concat(field.id).concat(formResponseId || Date.now()));
    var _b = (0, react_2.useState)(), data = _b[0], setData = _b[1];
    var _d = (0, react_2.useState)(0), loadCount = _d[0], setLoadCount = _d[1];
    var fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
        if (value)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        session.api.integrations
            .proxy_read({
            integration: constants_1.EMOTII_TITLE,
            type: 'get_survey',
            id: props === null || props === void 0 ? void 0 : props.enduserId,
            query: requestIdRef.current,
        })
            .then(function (r) { return setData(r.data); });
    }, [session, value, props === null || props === void 0 ? void 0 : props.enduserId]);
    var loadAnswerRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
        if (loadCount !== 2)
            return;
        if (loadAnswerRef.current)
            return;
        loadAnswerRef.current = true;
        onChange(requestIdRef.current, field.id);
    }, [loadCount]);
    if (value || loadCount === 2)
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap" }, { children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { ml: 1, fontSize: 20 } }, { children: (0, __1.form_display_text_for_language)(form, "Please click Next or Submit to continue.") }))] })));
    if (!data) {
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    }
    return ((0, jsx_runtime_1.jsx)("iframe", { src: data.surveyUrl, style: { border: 'none', height: 650, width: '100%' }, onLoad: function () { return setLoadCount(function (l) { return l + 1; }); } }));
};
exports.EmotiiInput = EmotiiInput;
var AllergiesInput = function (_a) {
    var _b;
    var goToNextField = _a.goToNextField, goToPreviousField = _a.goToPreviousField, field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, formResponseId = _a.formResponseId, props = __rest(_a, ["goToNextField", "goToPreviousField", "field", "value", "onChange", "form", "formResponseId"]);
    var session = (0, __1.useResolvedSession)();
    var _d = (0, react_2.useState)(''), query = _d[0], setQuery = _d[1];
    var _e = (0, react_2.useState)([]), results = _e[0], setResults = _e[1];
    // if two allergy questions shown in a row, reset state
    (0, react_2.useEffect)(function () {
        setQuery('');
        setResults([]);
    }, [field.id]);
    var fetchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(function () {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        var t = setTimeout(function () {
            var _a;
            if (((_a = field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === constants_1.CANVAS_TITLE) {
                session.api.integrations
                    .proxy_read({
                    integration: constants_1.CANVAS_TITLE,
                    type: 'allergies',
                    query: query,
                })
                    .then(function (r) {
                    var deduped = [];
                    var totalResults = ((r.data.entry || [])
                        .flatMap(function (v) { var _a, _b; return ((_b = (_a = v === null || v === void 0 ? void 0 : v.resource) === null || _a === void 0 ? void 0 : _a.code) === null || _b === void 0 ? void 0 : _b.coding) || []; })
                        .filter(function (v) { return v.system.includes('fdbhealth'); })
                        .map(function (v) { return ({ code: v.code, display: v.display, system: v.system }); }));
                    var _loop_3 = function (v) {
                        if (deduped.find(function (d) { return d.display === v.display; })) {
                            return "continue";
                        }
                        deduped.push(v);
                    };
                    for (var _a = 0, totalResults_1 = totalResults; _a < totalResults_1.length; _a++) {
                        var v = totalResults_1[_a];
                        _loop_3(v);
                    }
                    setResults(deduped);
                });
            }
            else {
                session.api.allergy_codes.getSome({ search: { query: query } })
                    .then(function (results) {
                    var deduped = [];
                    var _loop_4 = function (v) {
                        if (deduped.find(function (d) { return d.display === v.display; })) {
                            return "continue";
                        }
                        deduped.push(v);
                    };
                    for (var _a = 0, results_1 = results; _a < results_1.length; _a++) {
                        var v = results_1[_a];
                        _loop_4(v);
                    }
                    setResults(deduped);
                });
            }
        }, 200);
        return function () { clearTimeout(t); };
    }, [session, query, (_b = field === null || field === void 0 ? void 0 : field.options) === null || _b === void 0 ? void 0 : _b.dataSource]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", spacing: 1 }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Autocomplete, { multiple: true, value: value || [], options: results, style: { marginTop: 5 }, noOptionsText: query.length ? (0, __1.form_display_text_for_language)(form, 'No results found') : (0, __1.form_display_text_for_language)(form, 'Type to start search'), onChange: function (e, v) {
                        if (!v) {
                            return;
                        }
                        onChange(v, field.id);
                        setResults([]);
                    }, getOptionLabel: function (v) { return (0, utilities_1.first_letter_capitalized)(v.display); }, filterOptions: function (o) { return o; }, inputValue: query, onInputChange: function (e, v) { return e && setQuery(v); }, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), required: !field.isOptional, size: "small", label: "", placeholder: (0, __1.form_display_text_for_language)(form, "Search allergies...") }))); }, renderTags: function (value, getTagProps) {
                        return value.map(function (value, index) { return ((0, jsx_runtime_1.jsx)(material_1.Chip, __assign({ label: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ style: { whiteSpace: 'normal' } }, { children: value.display })) }, getTagProps({ index: index }), { sx: { height: "100%", py: 0.5 } }))); });
                    } }) })), (value || []).map(function (allergy, i) { return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap", columnGap: 0.5, justifyContent: "space-between" }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ noWrap: true, sx: { width: 85, fontSize: 14 } }, { children: allergy.display })) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: 140 } }, { children: (0, jsx_runtime_1.jsx)(StringSelector, { options: ['mild', 'moderate', 'severe'], size: "small", label: (0, __1.form_display_text_for_language)(form, "Severity"), value: allergy.severity || '', onChange: function (severity) { return onChange((value || []).map(function (v, _i) { return i === _i ? __assign(__assign({}, v), { severity: severity }) : v; }), field.id); }, getDisplayValue: utilities_1.first_letter_capitalized }) })), (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { width: "50%" } }, { children: (0, jsx_runtime_1.jsx)(material_1.TextField, { InputProps: { sx: exports.defaultInputProps.sx }, fullWidth: true, size: "small", label: (0, __1.form_display_text_for_language)(form, "Note"), value: allergy.note || '', onChange: function (e) { return onChange((value || []).map(function (v, _i) { return i === _i ? __assign(__assign({}, v), { note: e.target.value }) : v; }), field.id); } }) }))] })) }), i)); })] })));
};
exports.AllergiesInput = AllergiesInput;
var display_with_code = function (v) { return "".concat(v.code, ": ").concat((0, utilities_1.first_letter_capitalized)(v.display)); };
var ConditionsInput = function (_a) {
    var goToNextField = _a.goToNextField, goToPreviousField = _a.goToPreviousField, field = _a.field, value = _a.value, onChange = _a.onChange, form = _a.form, formResponseId = _a.formResponseId, props = __rest(_a, ["goToNextField", "goToPreviousField", "field", "value", "onChange", "form", "formResponseId"]);
    var session = (0, __1.useResolvedSession)();
    var _b = (0, react_2.useState)(''), query = _b[0], setQuery = _b[1];
    var _d = (0, react_2.useState)([]), results = _d[0], setResults = _d[1];
    var fetchRef = (0, react_2.useRef)(query);
    (0, react_2.useEffect)(function () {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        var t = setTimeout(function () {
            session.api.diagnosis_codes.getSome({ search: { query: query } })
                .then(function (codes) {
                var deduped = [];
                var _loop_5 = function (v) {
                    if (deduped.find(function (d) { return d.display === v.display; })) {
                        return "continue";
                    }
                    deduped.push(v);
                };
                for (var _a = 0, codes_1 = codes; _a < codes_1.length; _a++) {
                    var v = codes_1[_a];
                    _loop_5(v);
                }
                setResults(deduped);
            });
        }, 200);
        return function () { clearTimeout(t); };
    }, [session, query]);
    return ((0, jsx_runtime_1.jsx)(material_1.Autocomplete, { multiple: true, value: value || [], options: results, style: { marginTop: 5 }, noOptionsText: query.length ? (0, __1.form_display_text_for_language)(form, 'No results found') : (0, __1.form_display_text_for_language)(form, 'Type to start search'), onChange: function (e, v) {
            if (!v) {
                return;
            }
            onChange(v, field.id);
            setResults([]);
        }, getOptionLabel: display_with_code, filterOptions: function (o) { return o; }, inputValue: query, onInputChange: function (e, v) { return e && setQuery(v); }, renderInput: function (params) { return ((0, jsx_runtime_1.jsx)(material_1.TextField, __assign({}, params, { InputProps: __assign(__assign({}, params.InputProps), { sx: exports.defaultInputProps.sx }), required: !field.isOptional, size: "small", label: "", placeholder: (0, __1.form_display_text_for_language)(form, "Search conditions...") }))); }, renderTags: function (value, getTagProps) {
            return value.map(function (value, index) { return ((0, jsx_runtime_1.jsx)(material_1.Chip, __assign({ label: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ style: { whiteSpace: 'normal' } }, { children: display_with_code(value) })) }, getTagProps({ index: index }), { sx: { height: "100%", py: 0.5 } }))); });
        } }));
};
exports.ConditionsInput = ConditionsInput;
var RichTextInput = function (_a) {
    var field = _a.field, value = _a.value, onChange = _a.onChange;
    return ((0, jsx_runtime_1.jsx)(wysiwyg_1.WYSIWYG, { stopEnterPropagation: true, initialHTML: value, onChange: function (v) { return onChange(v, field.id); }, style: { width: '100%' }, editorStyle: { width: '100%' } }));
};
exports.RichTextInput = RichTextInput;
var ChargeebeeInput = function (_a) {
    var _b;
    var field = _a.field, value = _a.value, onChange = _a.onChange, setCustomerId = _a.setCustomerId, responses = _a.responses, enduserId = _a.enduserId;
    var session = (0, __1.useResolvedSession)();
    var _d = (0, react_2.useState)(''), url = _d[0], setUrl = _d[1];
    var _e = (0, react_2.useState)(''), error = _e[0], setError = _e[1];
    var _f = (0, react_2.useState)(false), verifying = _f[0], setVerifying = _f[1];
    var _g = (0, react_2.useState)(0), loadCount = _g[0], setLoadCount = _g[1];
    var collectOnly = !!((_b = field.options) === null || _b === void 0 ? void 0 : _b.chargebeeCollectPaymentMethodOnly);
    var fetchRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
        var _a, _b;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        var addressResponse = responses === null || responses === void 0 ? void 0 : responses.find(function (r) { var _a, _b; return ((_a = r.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_b = r.answer) === null || _b === void 0 ? void 0 : _b.value); });
        var billingAddress = ((_a = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _a === void 0 ? void 0 : _a.type) === 'Address' && ((_b = addressResponse === null || addressResponse === void 0 ? void 0 : addressResponse.answer) === null || _b === void 0 ? void 0 : _b.value)
            ? addressResponse.answer.value
            : undefined;
        var PUBLIC_FORM_ADDRESS_ERROR = 'A complete address question is required before a Chargebee payment field on public forms';
        session.api.form_responses.chargebee_details({ fieldId: field.id, billingAddress: billingAddress, enduserId: enduserId })
            .then(function (_a) {
            var url = _a.url;
            return setUrl(url !== null && url !== void 0 ? url : '');
        })
            .catch(function (err) {
            var _a, _b;
            var message = typeof err === 'string' ? err : ((_b = (_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : err === null || err === void 0 ? void 0 : err.toString()) !== null && _b !== void 0 ? _b : '');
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
    var verifyingRef = (0, react_2.useRef)(false);
    var handleVerify = (0, react_2.useCallback)(function () { return __awaiter(void 0, void 0, void 0, function () {
        var hasPaymentMethod, err_10;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (verifyingRef.current)
                        return [2 /*return*/];
                    verifyingRef.current = true;
                    setVerifying(true);
                    setError('');
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, session.api.form_responses.chargebee_details({ fieldId: field.id, verify: true, enduserId: enduserId })];
                case 2:
                    hasPaymentMethod = (_b.sent()).hasPaymentMethod;
                    if (hasPaymentMethod) {
                        onChange({ url: 'verified' }, field.id); // answer recorded: verifyingRef stays set for good
                    }
                    else {
                        setError('No payment method found. Please add a card and try again.');
                        verifyingRef.current = false;
                    }
                    return [3 /*break*/, 5];
                case 3:
                    err_10 = _b.sent();
                    setError((_a = err_10 === null || err_10 === void 0 ? void 0 : err_10.message) !== null && _a !== void 0 ? _a : 'Failed to verify payment method');
                    verifyingRef.current = false;
                    return [3 /*break*/, 5];
                case 4:
                    setVerifying(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); }, [session, field.id, enduserId, onChange]);
    // The second iframe load is the hosted page's only completion signal.
    //
    // In purchase mode it is all there is, so it records the answer directly. In collect-payment-
    // method-only mode it instead runs the same server check the Done button runs: the hosted page
    // reaching its final screen does NOT prove a card was saved (navigating within it also loads
    // twice), and recording an answer on it alone was a false success. Until the check comes back the
    // iframe stays up with no success text; if it fails, the error and the still-usable iframe remain,
    // and the patient can retry with Done.
    var loadAnswerRef = (0, react_2.useRef)(false);
    (0, react_2.useEffect)(function () {
        if (loadCount !== 2)
            return;
        if (loadAnswerRef.current)
            return;
        loadAnswerRef.current = true;
        if (collectOnly) {
            handleVerify();
            return;
        }
        onChange({ url: url }, field.id);
        // loadAnswerRef holds this to the first load that reaches 2, so none of these re-run the body --
        // which is why handleVerify changing identity with its own deps is harmless here.
    }, [loadCount, url, collectOnly, handleVerify, onChange, field.id]);
    // Collect-only shows success on a recorded answer alone. An unconfirmed loadCount === 2 no longer
    // counts for it, since that is the case the server check above exists to rule out.
    if (collectOnly ? !!value : (value || loadCount === 2)) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, alignItems: "center", wrap: "nowrap" }, { children: [(0, jsx_runtime_1.jsx)(icons_material_1.CheckCircleOutline, { color: "success" }), (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { ml: 1, fontSize: 20 } }, { children: collectOnly
                        ? 'Your payment method was saved successfully'
                        : 'Your purchase was successful' }))] })));
    }
    if (!url && error)
        return (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: error }));
    if (!url)
        return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, {});
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("iframe", { src: url, title: "Checkout", style: { border: 'none', width: '100%', height: 700 }, onLoad: function () { return setLoadCount(function (l) { return l + 1; }); } }), collectOnly &&
                (0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true, direction: "column", alignItems: "center", spacing: 1, sx: { mt: 1 } }, { children: [(0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(__1.LoadingButton, { variant: "contained", onClick: handleVerify, submitting: verifying, submitText: "Done" }) })), error && typeof error === 'string' &&
                            (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: error })) }))] })), !collectOnly && error && typeof error === 'string' &&
                (0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ color: "error" }, { children: error }))] }));
};
exports.ChargeebeeInput = ChargeebeeInput;
var templateObject_1, templateObject_2;
//# sourceMappingURL=inputs.js.map