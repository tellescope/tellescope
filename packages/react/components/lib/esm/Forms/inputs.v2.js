import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { Autocomplete, Box, Button, Checkbox, Chip, Divider, FormControl, Grid, InputLabel, MenuItem, RadioGroup, Select, TextField, Typography } from "@mui/material";
import { useDropzone } from "react-dropzone";
import { CANVAS_TITLE, EMOTII_TITLE, PRIMARY_HEX, RELATIONSHIP_TYPES } from "@tellescope/constants";
import { MM_DD_YYYY_to_YYYY_MM_DD, capture_is_supported, first_letter_capitalized, getLocalTimezone, getPublicFileURL, is_https_embed_url, mm_dd_yyyy, truncate_string, user_display_name } from "@tellescope/utilities";
import { TIMEZONES_USA } from "@tellescope/types-models";
import { VALID_STATES, emailValidator, phoneValidator } from "@tellescope/validation";
import Slider from '@mui/material/Slider';
import LinearProgress from '@mui/material/LinearProgress';
import DatePicker from "react-datepicker";
import { datepickerCSS } from "./css/react-datepicker"; // avoids build issue with RN
import { CancelIcon, IconButton, LabeledIconButton, form_display_text_for_language, isDateString, useResolvedSession } from "..";
import { css } from '@emotion/css';
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import heic2any from "heic2any";
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import LanguageIcon from '@mui/icons-material/Language';
import { CheckCircleOutline, Delete, Edit, UploadFile } from "@mui/icons-material";
import { WYSIWYG } from "./wysiwyg";
import { useConditionalChoices, dateFromOffsetMs } from "./hooks";
import { ExistingFilePicker } from "./inputs";
export const LanguageSelect = ({ value, options, ...props }) => (_jsxs(Grid, { container: true, alignItems: "center", justifyContent: "center", wrap: "nowrap", spacing: 1, children: [_jsx(Grid, { item: true, children: _jsx(LanguageIcon, { color: "primary" }) }), _jsx(Grid, { item: true, style: { width: 150 }, children: options
                ? (_jsx(StringSelector, { ...props, options: options.map(o => o.code), size: "small", value: value, getDisplayValue: code => { var _a; var _b; return (_b = (_a = options.find(o => o.code === code)) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : code; }, label: (value === 'es' || value === 'Español' || value === 'Spanish') ? 'Idioma' : "Language" }))
                : (_jsx(StringSelector, { ...props, options: ["English", "Español"], size: "small", value: value === 'Spanish' ? 'Español' : value, label: (value === 'Español' || value === 'Spanish') ? 'Idioma'
                        : "Language" })) })] }));
export const defaultInputProps = { sx: {
        borderRadius: 1.5,
        backgroundColor: '#FFFFFF',
        '& .MuiOutlinedInput-root': {
            backgroundColor: '#FFFFFF',
            '&.Mui-error': {
                boxShadow: '0 0 8px 2px rgba(211, 47, 47, 0.3)',
            },
            '&.Mui-error .MuiOutlinedInput-notchedOutline': {
                borderColor: '#d32f2f',
                borderWidth: '2px',
            },
        },
        '& .MuiInputBase-input': {
            padding: '10px 14px',
        },
    } };
export const defaultButtonStyles = {
    borderRadius: '10px',
};
export const PdfViewer = ({ url, height = 420 }) => {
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
    return (_jsxs(Grid, { container: true, direction: "column", children: [_jsx("iframe", { src: 
                // url
                // encodeURI(`http://localhost:5173?url=${url}`)
                // encodeURI(`http://tellescope-pdf-renderer.s3-website.us-east-2.amazonaws.com?url=${url}`)
                encodeURI(`https://pdf.tellescope.com?url=${url}`), title: "PDF Viewer", style: {
                    border: 'none',
                    height,
                    width: '100%',
                    marginBottom: '5px'
                } }), _jsx("a", { href: url, target: "__blank", rel: "noopener noreferrer", style: { marginTop: 5 }, children: "View in new tab or download here" })] }));
};
export const RatingInput = ({ field, value, onChange }) => {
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
    return (_jsx(Slider, { min: from, max: to, step: step, marks: marks, valueLabelDisplay: marks.length < allMarks.length ? 'auto' : "off", value: value, onChange: (e, v) => onChange(v, field.id), sx: {
            '& .MuiSlider-thumb': value === undefined ? { display: 'none' } : {}, // Hide thumb until value is set
        } }, field.id));
};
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
export const RankingInput = ({ field, value, onChange, form }) => {
    return (_jsxs(Grid, { container: true, direction: 'column', children: [_jsx(DragDropContext, { onDragEnd: result => {
                    if (!value)
                        return;
                    if (!result.destination) {
                        return;
                    }
                    onChange(reorder(value, result.source.index, result.destination.index), field.id);
                }, children: _jsx(Droppable, { droppableId: "droppable", children: (provided, snapshot) => (_jsxs(Box, { ...provided.droppableProps, ref: provided.innerRef, sx: getListStyle(snapshot.isDraggingOver), children: [(value !== null && value !== void 0 ? value : []).map((item, index) => (_jsx(Draggable, { draggableId: item, index: index, children: (provided, snapshot) => (_jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", ref: provided.innerRef, ...provided.draggableProps, ...provided.dragHandleProps, sx: getItemStyle(snapshot.isDragging, provided.draggableProps.style), children: [form_display_text_for_language(form, item), _jsx(DragIndicatorIcon, { color: "primary" })] })) }, item))), provided.placeholder] })) }) }), _jsx(Typography, { color: "primary", style: { marginTop: 3 }, children: form_display_text_for_language(form, "Drag and drop to re-order the above options") })] }));
};
const CustomDateInput = forwardRef((props, ref) => (_jsx(TextField, { InputProps: defaultInputProps, fullWidth: true, inputRef: ref, ...props })));
export const DateInput = ({ field, value, onChange, placement = 'top', ...props }) => {
    var _a, _b;
    const inputRef = useRef(null);
    const minDate = ((_a = field.options) === null || _a === void 0 ? void 0 : _a.minDateOffsetMs) !== undefined ? dateFromOffsetMs(field.options.minDateOffsetMs) : undefined;
    const maxDate = ((_b = field.options) === null || _b === void 0 ? void 0 : _b.maxDateOffsetMs) !== undefined ? dateFromOffsetMs(field.options.maxDateOffsetMs) : undefined;
    return (_jsx(DatePicker // wrap in item to prevent movement on focused
    , { selected: value, onChange: (d) => onChange === null || onChange === void 0 ? void 0 : onChange(d, field.id), showTimeSelect: true, required: !field.isOptional, dateFormat: "Pp", autoComplete: "off", timeIntervals: 15, popperPlacement: placement, customInput: _jsx(CustomDateInput, { inputRef: inputRef, ...props }), 
        // className={css`width: 100%;`}
        className: css `${datepickerCSS}`, minDate: minDate, maxDate: maxDate }));
};
export const TableInput = ({ field, value = [], onChange, form, ...props }) => {
    var _a;
    const choices = (_a = field.options) === null || _a === void 0 ? void 0 : _a.tableChoices;
    const handleNewRow = useCallback(() => {
        if (!(choices === null || choices === void 0 ? void 0 : choices.length))
            return;
        onChange([...value, choices.map(c => ({
                label: c.label,
                entry: '',
            }))], field.id, true);
    }, [value, field.id]);
    const handleChange = useCallback((r, c, u) => {
        onChange(value.map((v, _i) => _i !== r
            ? v
            : v.map((e, _c) => _c === c ? u : e)), field.id, true);
    }, [value, onChange, field.id]);
    const handleRemove = useCallback((i) => {
        onChange(value.filter((_, _i) => i !== _i), field.id, true);
    }, [value, onChange, field.id]);
    useEffect(() => {
        if (field.isOptional)
            return;
        if (value.length)
            return;
        handleNewRow();
    }, [field.isOptional, value, handleNewRow]);
    if (!(choices === null || choices === void 0 ? void 0 : choices.length)) {
        return _jsx(Typography, { color: "error", children: form_display_text_for_language(form, "No input choices available") });
    }
    const length = choices.length || 1;
    const iconWidth = '35px';
    const width = `calc(${(100 / length).toFixed(2)}% - calc(${iconWidth} / ${length}))`;
    return (_jsxs(Grid, { container: true, direction: "column", children: [value.map((row, i) => (_jsxs(_Fragment, { children: [_jsxs(Grid, { container: true, alignItems: "center", spacing: 1, children: [choices.map((v, columnIndex) => {
                                var _a, _b, _d, _e, _f, _g, _h;
                                return (_jsx(Grid, { item: true, sx: { width }, children: v.type === 'Text'
                                        ? (_jsx(TextField, { label: form_display_text_for_language(form, v.label), size: "small", fullWidth: true, title: form_display_text_for_language(form, v.label), InputProps: defaultInputProps, value: (_a = row.find((c, _i) => columnIndex === _i)) === null || _a === void 0 ? void 0 : _a.entry, onChange: e => handleChange(i, columnIndex, { label: v.label, entry: e.target.value }) }))
                                        : v.type === 'Date' ? (_jsx(DateStringInput, { label: form_display_text_for_language(form, v.label), size: "small", fullWidth: true, title: form_display_text_for_language(form, v.label), field: field, value: (_b = row.find((c, _i) => columnIndex === _i)) === null || _b === void 0 ? void 0 : _b.entry, onChange: (entry = '') => handleChange(i, columnIndex, { label: v.label, entry }) }))
                                            : v.type === 'Select' ? (_jsxs(FormControl, { size: "small", fullWidth: true, children: [_jsx(InputLabel, { id: "demo-select-small", children: form_display_text_for_language(form, v.label) }), _jsxs(Select, { label: form_display_text_for_language(form, v.label), size: "small", title: form_display_text_for_language(form, v.label), sx: defaultInputProps.sx, value: (_d = row.find((c, _i) => columnIndex === _i)) === null || _d === void 0 ? void 0 : _d.entry, onChange: e => handleChange(i, columnIndex, { label: v.label, entry: e.target.value }), children: [_jsx(MenuItem, { value: "", children: _jsx("em", { children: "None" }) }), v.info.choices.map(c => (_jsx(MenuItem, { value: c, children: form_display_text_for_language(form, c) }, c)))] })] }))
                                                : (v.type === 'Database' && v.info.databaseId && v.info.databaseLabel) ? (_jsx(DatabaseSelectInput, { responses: [], size: "small", field: {
                                                        ...field,
                                                        options: { databaseId: v.info.databaseId, databaseLabel: v.info.databaseLabel },
                                                        title: v.label,
                                                    }, value: ((_e = row.find((_, _i) => columnIndex === _i)) === null || _e === void 0 ? void 0 : _e.entry) ? [{
                                                            text: JSON.parse(((_f = row.find((_, _i) => columnIndex === _i)) === null || _f === void 0 ? void 0 : _f.entry) || '{}').text || '',
                                                            databaseId: JSON.parse(((_g = row.find((_, _i) => columnIndex === _i)) === null || _g === void 0 ? void 0 : _g.entry) || '{}').databaseId || '',
                                                            recordId: JSON.parse(((_h = row.find((_, _i) => columnIndex === _i)) === null || _h === void 0 ? void 0 : _h.entry) || '{}').recordId || '',
                                                        }] : [], onChange: (records) => { var _a; return handleChange(i, columnIndex, { label: v.label, entry: JSON.stringify((_a = records === null || records === void 0 ? void 0 : records[0]) !== null && _a !== void 0 ? _a : '') }); } }))
                                                    : null }, v.label));
                            }), _jsx(Grid, { item: true, sx: { ml: 'auto', width: iconWidth }, children: _jsx(LabeledIconButton, { Icon: CancelIcon, label: form_display_text_for_language(form, "Remove"), onClick: () => handleRemove(i), disabled: !field.isOptional && value.length === 1 }) })] }, i), _jsx(Divider, { flexItem: true, sx: { my: 1 } })] }))), _jsx(Button, { variant: "outlined", size: "small", onClick: handleNewRow, sx: { width: 200 }, children: form_display_text_for_language(form, "Add new entry") })] }));
};
export const AutoFocusTextField = (props) => (_jsx(TextField, { InputProps: defaultInputProps, ...props }));
const CustomDateStringInput = forwardRef((props, ref) => (_jsx(TextField, { InputProps: defaultInputProps, fullWidth: true, inputRef: ref, ...props })));
export const DateStringInput = ({ field, value, onChange, form, ...props }) => {
    var _a, _b, _d;
    const inputRef = useRef(null);
    const minDate = ((_a = field.options) === null || _a === void 0 ? void 0 : _a.minDateOffsetMs) !== undefined ? dateFromOffsetMs(field.options.minDateOffsetMs) : undefined;
    const maxDate = ((_b = field.options) === null || _b === void 0 ? void 0 : _b.maxDateOffsetMs) !== undefined ? dateFromOffsetMs(field.options.maxDateOffsetMs) : undefined;
    // if (value && isDateString(value)) {
    //   console.log(value, new Date(
    //     new Date(MM_DD_YYYY_to_YYYY_MM_DD(value)).getTime()
    //   + (new Date().getTimezoneOffset() * 60 * 1000)
    //   ))
    // }
    return (((_d = field.options) === null || _d === void 0 ? void 0 : _d.useDatePicker)
        ? (_jsx(DatePicker // wrap in item to prevent movement on focused
        , { selected: (value && isDateString(value))
                ? new Date(new Date(MM_DD_YYYY_to_YYYY_MM_DD(value)).getTime()
                    + ((new Date().getTimezoneOffset() + 60) * 60 * 1000) // additional hour (60 minutes) needs to be added for date to line up properly
                )
                : undefined, onChange: (d) => onChange === null || onChange === void 0 ? void 0 : onChange(mm_dd_yyyy(d), field.id), showTimeSelect: false, required: !field.isOptional, autoComplete: "off", dateFormat: "MM-dd-yyyy", customInput: _jsx(CustomDateStringInput, { inputRef: inputRef, ...props, label: (!field.title && field.placeholder) ? form_display_text_for_language(form, field.placeholder) : props.label }), 
            // className={css`width: 100%;`}
            className: css `${datepickerCSS}`, minDate: minDate, maxDate: maxDate }))
        : (_jsx(AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, placeholder: form_display_text_for_language(form, "MM-DD-YYYY"), value: value, label: (!field.title && field.placeholder) ? form_display_text_for_language(form, field.placeholder) : props.label, onChange: e => {
                const v = e.target.value || '';
                onChange((v.length === 2 && /\d{2}/.test(v) && (value === null || value === void 0 ? void 0 : value.length) !== 3 // allow deletion
                    ? v + '-'
                    : v.length === 5 && /\d{2}-\d{2}/.test(v) && (value === null || value === void 0 ? void 0 : value.length) !== 6 // allow deletion
                        ? v + '-'
                        : v)
                    .replaceAll('/', '-'), field.id);
            } })));
};
export const StringInput = ({ field, value, form, onChange, ...props }) => (_jsx(AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, value: value, onChange: e => onChange(e.target.value, field.id), placeholder: (field.placeholder ? form_display_text_for_language(form, field.placeholder) : form_display_text_for_language(form, "Answer here...", '')), label: (!field.title && field.placeholder) ? form_display_text_for_language(form, field.placeholder) : props.label }));
export const StringLongInput = ({ field, value, onChange, form, ...props }) => (_jsx(AutoFocusTextField, { ...props, multiline: true, minRows: 3, maxRows: 8, required: !field.isOptional, fullWidth: true, value: value, onChange: e => onChange(e.target.value, field.id), placeholder: field.placeholder ? form_display_text_for_language(form, field.placeholder) : form_display_text_for_language(form, "Answer here...", ''), label: (!field.title && field.placeholder) ? form_display_text_for_language(form, field.placeholder) : props.label }));
export const PhoneInput = ({ field, value, onChange, form, ...props }) => (_jsx(AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, value: value, onChange: e => onChange(e.target.value, field.id), placeholder: field.placeholder ? form_display_text_for_language(form, field.placeholder) : form_display_text_for_language(form, "Enter phone...", ''), label: (!field.title && field.placeholder) ? form_display_text_for_language(form, field.placeholder) : props.label }));
export const EmailInput = ({ field, value, onChange, form, ...props }) => (_jsx(AutoFocusTextField, { ...props, required: !field.isOptional, fullWidth: true, type: "email", value: value, onChange: e => onChange(e.target.value, field.id), placeholder: field.placeholder ? form_display_text_for_language(form, field.placeholder) : form_display_text_for_language(form, "Enter email...", ''), label: (!field.title && field.placeholder) ? form_display_text_for_language(form, field.placeholder) : props.label }));
export const NumberInput = ({ field, value, onChange, form, ...props }) => {
    // Prevent the default scroll behavior when focused on this input
    const inputRef = useRef(null);
    useEffect(() => {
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
    return (_jsx(TextField, { ref: inputRef, autoFocus: true, InputProps: defaultInputProps, ...props, required: !field.isOptional, fullWidth: true, type: "number", value: value !== null && value !== void 0 ? value : '', inputProps: { ...props.inputProps, step: 'any' }, onChange: e => {
            const parsed = parseFloat(e.target.value);
            // never emit NaN: it survives the `typeof value === 'number'` answer check and serializes to null
            onChange((isNaN(parsed) ? undefined : parsed), field.id);
        }, label: (!field.title && field.placeholder) ? form_display_text_for_language(form, field.placeholder) : props.label, placeholder: field.placeholder ? form_display_text_for_language(form, field.placeholder) : form_display_text_for_language(form, "Enter a number...", ''), onScroll: e => e.preventDefault(), sx: {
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
// InsuranceInput, BridgeEligibilityInput, PharmacySearchInput, and AppointmentBookingInput logic is shared with inputs.tsx to avoid duplication
import { InsuranceInput as SharedInsuranceInput, BridgeEligibilityInput as SharedBridgeEligibilityInput, CandidEligibilityInput as SharedCandidEligibilityInput, StediEligibilityInput as SharedStediEligibilityInput, PharmacySearchInput as SharedPharmacySearchInput, AppointmentBookingInput as SharedAppointmentBookingInput } from './inputs';
// Wrap the shared InsuranceInput component with v2-specific props
export const InsuranceInput = (props) => {
    return _jsx(SharedInsuranceInput, { ...props, inputProps: defaultInputProps });
};
// Wrap the shared BridgeEligibilityInput component with v2-specific props
export const BridgeEligibilityInput = (props) => {
    return _jsx(SharedBridgeEligibilityInput, { ...props, inputProps: defaultInputProps });
};
// Wrap the shared CandidEligibilityInput component with v2-specific props
export const CandidEligibilityInput = (props) => {
    return _jsx(SharedCandidEligibilityInput, { ...props, inputProps: defaultInputProps });
};
// Wrap the shared StediEligibilityInput component with v2-specific props
export const StediEligibilityInput = (props) => {
    return _jsx(SharedStediEligibilityInput, { ...props, inputProps: defaultInputProps });
};
// Wrap the shared PharmacySearchInput component with v2-specific props
export const PharmacySearchInput = (props) => {
    return _jsx(SharedPharmacySearchInput, { ...props });
};
const StringSelector = ({ options, value, onChange, required, getDisplayValue, ...props }) => (_jsxs(FormControl, { fullWidth: true, size: props.size, required: required, children: [_jsx(InputLabel, { children: props.label }), _jsx(Select, { ...props, value: value, onChange: e => onChange(e.target.value), fullWidth: true, sx: defaultInputProps.sx, children: options.map((o, i) => {
                var _a;
                return (_jsx(MenuItem, { value: o, children: (_a = getDisplayValue === null || getDisplayValue === void 0 ? void 0 : getDisplayValue(o)) !== null && _a !== void 0 ? _a : o }, o || i));
            }) })] }));
const HourSelector = (props) => (_jsx(StringSelector, { ...props, options: Array(12).fill('').map((_, i) => (i + 1) <= 9 ? `0${i + 1}` : (i + 1).toString()) }));
const MinuteSelector = (props) => (_jsx(StringSelector, { ...props, options: Array(60).fill('').map((_, i) => i <= 9 ? `0${i}` : i.toString()) }));
const AmPmSelector = (props) => (_jsx(StringSelector, { ...props, options: ['AM', 'PM'] }));
export const TimeInput = ({ field, value, onChange, ...props }) => {
    const [hour, rest = ''] = (value || '').split(':');
    const [minute, amPm, zone = getLocalTimezone()] = rest.split(' ');
    return (_jsxs(Grid, { container: true, alignItems: 'center', spacing: 1, children: [_jsx(Grid, { item: true, sx: { width: 100 }, children: _jsx(HourSelector, { value: hour, onChange: hour => onChange(`${hour}:${minute} ${amPm} ${zone}`, field.id) }) }), _jsx(Grid, { item: true, sx: { width: 100 }, children: _jsx(MinuteSelector, { value: minute, onChange: minute => onChange(`${hour}:${minute} ${amPm} ${zone}`, field.id) }) }), _jsx(Grid, { item: true, sx: { width: 100 }, children: _jsx(AmPmSelector, { value: amPm, onChange: amPm => onChange(`${hour}:${minute} ${amPm} ${zone}`, field.id) }) })] }));
};
export const TimezoneInput = ({ value = '', field, onChange, ...props }) => (_jsx(StringSelector, { ...props, value: value, options: TIMEZONES_USA, onChange: v => onChange(v, field.id) }));
export const AddressInput = ({ field, form, value, onChange, ...props }) => {
    var _a, _b, _d, _e, _f, _g;
    var _h, _j, _k, _l, _m;
    return (
    // state only
    ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.addressFields) === null || _b === void 0 ? void 0 : _b.includes('state'))
        ? (_jsx(Autocomplete, { value: (value === null || value === void 0 ? void 0 : value.state) || '', options: ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.validStates) === null || _e === void 0 ? void 0 : _e.length) ? field.options.validStates : VALID_STATES, disablePortal: true, onChange: (e, v) => v &&
                onChange({
                    ...value,
                    state: v !== null && v !== void 0 ? v : '',
                }, field.id), renderInput: (params) => (_jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, required: !field.isOptional, 
                // don't use 'small' so as to be consistent with other text fields, in case this is used in a group
                // size={'small'} 
                label: form_display_text_for_language(form, "State") })), ...props }))
        : (_jsxs(Grid, { container: true, direction: "column", spacing: 2, sx: { mt: 0 }, children: [_jsx(Grid, { item: true, children: _jsx(AutoFocusTextField, { ...props, size: "small", required: !field.isOptional, fullWidth: true, value: (_h = value === null || value === void 0 ? void 0 : value.addressLineOne) !== null && _h !== void 0 ? _h : '', label: form_display_text_for_language(form, "Address Line 1"), placeholder: form_display_text_for_language(form, "Address Line 1"), onChange: e => {
                            var _a;
                            return onChange({
                                ...value,
                                addressLineOne: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                            }, field.id);
                        } }) }), _jsx(Grid, { item: true, children: _jsx(TextField, { ...props, size: "small", required: false, fullWidth: true, InputProps: defaultInputProps, value: (_j = value === null || value === void 0 ? void 0 : value.addressLineTwo) !== null && _j !== void 0 ? _j : '', label: form_display_text_for_language(form, "Address Line 2"), placeholder: form_display_text_for_language(form, "Address Line 2"), onChange: e => {
                            var _a;
                            return onChange({
                                ...value,
                                addressLineTwo: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                            }, field.id);
                        } }) }), _jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", spacing: 1, children: [_jsx(Grid, { item: true, xs: 12, sm: field.fullZIP ? 5 : 6, children: _jsx(TextField, { ...props, size: "small", required: !field.isOptional, InputProps: defaultInputProps, fullWidth: true, value: (_k = value === null || value === void 0 ? void 0 : value.city) !== null && _k !== void 0 ? _k : '', label: form_display_text_for_language(form, "City"), placeholder: form_display_text_for_language(form, "City"), onChange: e => {
                                        var _a;
                                        return onChange({
                                            ...value,
                                            city: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                                        }, field.id);
                                    } }) }), _jsx(Grid, { item: true, xs: field.fullZIP ? 4 : 6, sm: field.fullZIP ? 2 : 3, children: _jsx(Autocomplete, { value: (value === null || value === void 0 ? void 0 : value.state) || '', fullWidth: true, options: ((_g = (_f = field.options) === null || _f === void 0 ? void 0 : _f.validStates) === null || _g === void 0 ? void 0 : _g.length) ? field.options.validStates : VALID_STATES, disablePortal: true, onChange: (e, v) => v &&
                                        onChange({
                                            ...value,
                                            state: v !== null && v !== void 0 ? v : '',
                                        }, field.id), renderInput: (params) => (_jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, size: 'small', required: !field.isOptional, label: form_display_text_for_language(form, "State") })), ...props }) }), _jsx(Grid, { item: true, xs: field.fullZIP ? 5 : 6, sm: field.fullZIP ? 2 : 3, children: _jsx(TextField, { ...props, size: "small", required: !field.isOptional, InputProps: defaultInputProps, fullWidth: true, value: (_l = value === null || value === void 0 ? void 0 : value.zipCode) !== null && _l !== void 0 ? _l : '', label: form_display_text_for_language(form, "ZIP Code"), placeholder: form_display_text_for_language(form, "ZIP Code"), onChange: e => {
                                        var _a;
                                        return onChange({
                                            ...value,
                                            zipCode: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                                        }, field.id);
                                    } }) }), field.fullZIP &&
                                _jsx(Grid, { item: true, xs: 3, children: _jsx(TextField, { ...props, size: "small", label: form_display_text_for_language(form, "ZIP+4"), required: !field.isOptional && field.fullZIP, InputProps: defaultInputProps, value: (_m = value === null || value === void 0 ? void 0 : value.zipPlusFour) !== null && _m !== void 0 ? _m : '', placeholder: form_display_text_for_language(form, "ZIP + 4"), onChange: e => {
                                            var _a;
                                            return onChange({
                                                ...value,
                                                zipPlusFour: (_a = e.target.value) !== null && _a !== void 0 ? _a : '',
                                            }, field.id);
                                        } }) })] }) })] })));
};
export const ESignatureTerms = () => {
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
    return (_jsxs("div", { style: { paddingLeft: 10 }, children: [_jsxs("h1", { children: [companyName, " Electronic Signature Terms"] }), _jsxs("p", { children: ["By selecting the \"I consent to use electronic signatures\" checkbox, you are signing this Agreement electronically. You agree your electronic signature is the legal equivalent of your manual/handwritten signature on this Agreement. By selecting \"I consent to use electronic signatures\" using any device, means or action, you consent to the legally binding terms and conditions of this Agreement. You further agree that your signature on this document (hereafter referred to as your \"E-Signature\") is as valid as if you signed the document in writing. You also agree that no certification authority or other third party verification is necessary to validate your E-Signature, and that the lack of such certification or third party verification will not in any way affect the enforceability of your E-Signature or any resulting agreement between you and", companyName, " or between you and a customer of ", companyName, "."] })] }));
};
export const SignatureInput = ({ value, field, autoFocus = true, enduser, onChange, form }) => {
    var _a, _b, _d, _e, _f;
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
    const documentUrl = !((_d = field.options) === null || _d === void 0 ? void 0 : _d.pdfAttachment) && is_https_embed_url(signatureUrl) ? signatureUrl : undefined;
    return (_jsxs(Grid, { container: true, alignItems: "center", children: [((_e = field.options) === null || _e === void 0 ? void 0 : _e.pdfAttachment) &&
                _jsx(PdfViewer, { url: getPublicFileURL({ businessId: field.businessId, name: field.options.pdfAttachment }) }), documentUrl &&
                _jsxs(Grid, { container: true, direction: "column", sx: { mb: 2 }, children: [_jsx("iframe", { src: documentUrl, style: {
                                border: 'none',
                                height: 400,
                                width: '100%',
                                marginBottom: '5px'
                            } }), _jsx("a", { href: documentUrl, target: "_blank", rel: "noopener noreferrer", children: form_display_text_for_language(form, "View document in new tab") })] }), _jsxs(Grid, { item: true, xs: 12, children: [_jsx(Checkbox, { style: { margin: 0, marginTop: 5, padding: 0, paddingRight: 3 }, color: "primary", checked: !!(value === null || value === void 0 ? void 0 : value.signed), onClick: () => handleConsentChange(), inputProps: { 'aria-label': 'consent to e-signature checkbox' } }), _jsxs(Typography, { component: "span", style: { position: 'relative', top: 5, left: 2 }, children: [form_display_text_for_language(form, "I consent to use"), " ", _jsxs("a", { href: `/e-signature-terms?name=${((_f = field.options) === null || _f === void 0 ? void 0 : _f.esignatureTermsCompanyName) || ''}`, target: "_blank", rel: "noopener noreferrer", children: [" ", form_display_text_for_language(form, "electronic signatures"), " "] })] })] }), _jsxs(Grid, { item: true, xs: 12, style: { marginTop: 12 }, children: [_jsx(TextField, { disabled: !(value === null || value === void 0 ? void 0 : value.signed), autoFocus: autoFocus, style: { width: '100%' }, size: "small", "aria-label": form_display_text_for_language(form, "Full Name"), value: value === null || value === void 0 ? void 0 : value.fullName, placeholder: prefill || form_display_text_for_language(form, "Full Name"), variant: "outlined", onChange: e => handleNameChange(e.target.value), InputProps: defaultInputProps }), _jsx(Typography, { color: "primary", style: { fontSize: 15, marginTop: 2 }, children: form_display_text_for_language(form, "Enter your legal full name to complete the signature") })] })] }));
};
const formatBytes = (bytes) => {
    if (bytes === 0)
        return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};
export async function convertHEIC(file) {
    // get image as blob url
    let blobURL = (typeof file === 'string' ? file : URL.createObjectURL(file));
    // convert "fetch" the new blob url
    let blobRes = await fetch(blobURL);
    // convert response to blob
    let blob = await blobRes.blob();
    // convert to PNG - response is blob
    let conversionResult = await heic2any({ blob });
    // convert to blob url
    var url = URL.createObjectURL(Array.isArray(conversionResult) ? conversionResult[0] : conversionResult);
    return url;
}
;
const value_is_image = (f) => { var _a; return (_a = f === null || f === void 0 ? void 0 : f.type) === null || _a === void 0 ? void 0 : _a.includes('image'); };
export const FileInput = ({ value, onChange, field, existingFileName, uploadingFiles, handleFileUpload, setUploadingFiles, form, enduserId, onSelectExistingFile }) => {
    var _a, _b;
    const [error, setError] = useState('');
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: useCallback((acceptedFiles) => {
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
    const [preview, setPreview] = useState('');
    useEffect(() => {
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
        return _jsx(LinearProgress, {});
    }
    return (_jsxs(Grid, { container: true, direction: "column", children: [_jsxs(Grid, { container: true, ...getRootProps(), sx: {
                    width: "100%",
                    border: "1px dashed #00000033",
                    borderRadius: 1,
                    padding: (preview && !isDragActive) ? 0 : 6,
                    '&:hover': {
                        border: `1px solid ${PRIMARY_HEX}`,
                        cursor: 'pointer',
                    }
                }, alignItems: "center", justifyContent: "center", children: [_jsx("input", { ...getInputProps({ multiple: false }) }), _jsx("p", { children: value
                            ? (preview
                                ? _jsx("img", { src: preview, style: { paddingLeft: '10%', width: '80%', maxHeight: 200 } })
                                : `${truncate_string(value.name, { length: 30, showEllipsis: true })} selected!`)
                            : capture_is_supported()
                                ? (_jsxs(Grid, { container: true, direction: "column", alignItems: "center", children: [_jsx(Grid, { item: true, children: _jsx(AddPhotoAlternateIcon, { color: "primary" }) }), _jsx(Grid, { item: true, children: _jsx(Typography, { sx: { fontSize: 14, textAlign: 'center' }, children: form_display_text_for_language(form, "Select file or take picture") }) })] }))
                                : _jsxs(Grid, { container: true, direction: "column", alignItems: "center", rowGap: 2, children: [_jsx(UploadFile, { color: "primary", sx: { fontSize: 25 } }), _jsx(Typography, { children: isDragActive ? form_display_text_for_language(form, "Drop to select file") : form_display_text_for_language(form, "Click or drag and drop") })] }) })] }), _jsx(Grid, { item: true, alignSelf: "center", sx: { mt: 0.5 }, children: (!(value === null || value === void 0 ? void 0 : value.name) && existingFileName) &&
                    _jsxs(Typography, { children: [existingFileName, " selected!"] }) }), !value && onSelectExistingFile && (_jsx(ExistingFilePicker, { enduserId: enduserId, validFileTypes: (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes, form: form, onSelect: file => {
                    setError('');
                    onSelectExistingFile({ secureName: file.secureName, name: file.name, type: file.type });
                } })), error &&
                _jsx(Grid, { item: true, alignSelf: "center", sx: { mt: 0.5 }, children: _jsx(Typography, { color: "error", children: error }) })] }));
};
export const safe_create_url = (file) => {
    try {
        return URL.createObjectURL(file);
    }
    catch (err) {
        console.error('safe_create_url error:', err);
        return null;
    }
};
export const FilesInput = ({ value, onChange, field, existingFileName, uploadingFiles, handleFileUpload, setUploadingFiles, form, enduserId, existingSelections, onSelectExistingFile, onRemoveExistingFile }) => {
    var _a, _b;
    const [error, setError] = useState('');
    const safeExistingSelections = Array.isArray(existingSelections) ? existingSelections : undefined;
    const excludedSecureNames = useMemo(() => (safeExistingSelections === null || safeExistingSelections === void 0 ? void 0 : safeExistingSelections.map(s => s.secureName)), [safeExistingSelections]);
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop: useCallback(async (acceptedFiles) => {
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
    const previews = useMemo(() => ((value !== null && value !== void 0 ? value : []).map(v => {
        return value_is_image(v) ? safe_create_url(v) : null;
    })), [value]);
    if (uploadingFiles === null || uploadingFiles === void 0 ? void 0 : uploadingFiles.find(f => f.fieldId === field.id)) {
        return _jsx(LinearProgress, {});
    }
    return (_jsxs(Grid, { container: true, direction: "column", children: [_jsxs(Grid, { container: true, ...getRootProps(), sx: {
                    width: "100%",
                    border: "1px dashed #00000033",
                    borderRadius: 1,
                    padding: 2,
                    '&:hover': {
                        border: `1px solid ${PRIMARY_HEX}`,
                        cursor: 'pointer',
                    }
                }, alignItems: "center", justifyContent: "center", children: [_jsx("input", { ...getInputProps({ multiple: false }) }), _jsx("p", { children: capture_is_supported()
                            ? (_jsxs(Grid, { container: true, direction: "column", alignItems: "center", children: [_jsx(Grid, { item: true, children: _jsx(AddPhotoAlternateIcon, { color: "primary" }) }), _jsx(Grid, { item: true, children: _jsx(Typography, { sx: { fontSize: 14, textAlign: 'center' }, children: form_display_text_for_language(form, "Select files or take pictures") }) })] }))
                            : _jsxs(Grid, { container: true, direction: "column", alignItems: "center", rowGap: 2, children: [_jsx(UploadFile, { color: "primary", sx: { fontSize: 25 } }), _jsx(Typography, { children: isDragActive ? form_display_text_for_language(form, "Drop to select files") : form_display_text_for_language(form, "Click or drag and drop") })] }) })] }), _jsxs(Grid, { container: true, direction: "column", sx: { overflowY: 'auto', maxHeight: '250px', mt: 1 }, wrap: "nowrap", children: [value === null || value === void 0 ? void 0 : value.map((file, i) => {
                        var _a;
                        return (_jsx(Grid, { item: true, sx: { mt: 0.5 }, children: _jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap", children: [_jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", children: [_jsx(Typography, { sx: { mr: 1 }, children: file.name }), ((_a = file.type) === null || _a === void 0 ? void 0 : _a.includes('image')) && previews[i] &&
                                                    _jsx(Grid, { item: true, children: _jsx("img", { src: previews[i], style: { maxWidth: '45%', maxHeight: 80, height: '100%' } }) })] }) }), _jsx(Grid, { item: true, children: _jsx(LabeledIconButton, { label: form_display_text_for_language(form, "Remove"), Icon: Delete, onClick: () => onChange(value.filter((f, _i) => i !== _i), field.id) }) })] }) }, i));
                    }), existingSelections === null || existingSelections === void 0 ? void 0 : existingSelections.map((selection, i) => (_jsx(Grid, { item: true, sx: { mt: 0.5 }, children: _jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap", children: [_jsx(Grid, { item: true, children: _jsx(Typography, { sx: { mr: 1 }, children: selection.name }) }), onRemoveExistingFile &&
                                    _jsx(Grid, { item: true, children: _jsx(LabeledIconButton, { label: form_display_text_for_language(form, "Remove"), Icon: Delete, onClick: () => onRemoveExistingFile(selection.secureName) }) })] }) }, `existing-${selection.secureName}-${i}`)))] }), onSelectExistingFile && (_jsx(ExistingFilePicker, { enduserId: enduserId, excludedSecureNames: excludedSecureNames, validFileTypes: (_b = field.options) === null || _b === void 0 ? void 0 : _b.validFileTypes, form: form, onSelect: file => {
                    setError('');
                    onSelectExistingFile({ secureName: file.secureName, name: file.name, type: file.type });
                } })), error &&
                _jsx(Grid, { item: true, alignSelf: "center", sx: { mt: 0.5 }, children: _jsx(Typography, { color: "error", children: error }) })] }));
};
export const MultipleChoiceInput = ({ field, form, value: _value, onChange, responses, enduser }) => {
    var _a;
    var _b, _d;
    // Translation is display-only: choice strings are simultaneously the stored answer value and the key
    // for conditional logic (previousEquals, optionDetails, scoring), so handleChange/checked-state always
    // uses the raw English choice `c` — only the rendered label goes through form_display_text_for_language.
    const value = typeof _value === 'string' ? [_value] : _value; // if loading existingResponses, allows them to be a string
    const { choices, radio, other, optionDetails } = field.options;
    // current other string
    const enteringOtherStringRef = React.useRef(''); // if typing otherString as prefix of a checkbox value, don't auto-select
    const otherString = (_b = value === null || value === void 0 ? void 0 : value.find(v => { var _a; return v === enteringOtherStringRef.current || !((_a = (choices !== null && choices !== void 0 ? choices : [])) === null || _a === void 0 ? void 0 : _a.find(c => c === v)); })) !== null && _b !== void 0 ? _b : '';
    // Conditional visibility for choices
    const { visibleChoices, handleChange } = useConditionalChoices({
        choices,
        optionDetails,
        responses: responses,
        enduser,
        form,
        onChange,
        fieldId: field.id,
        otherString,
    });
    // Get primary color from form customization or use default
    const primaryColor = (_d = (_a = form === null || form === void 0 ? void 0 : form.customization) === null || _a === void 0 ? void 0 : _a.primaryColor) !== null && _d !== void 0 ? _d : '#798ED0';
    const getDescriptionForChoice = useCallback((choice) => {
        var _a;
        return (_a = optionDetails === null || optionDetails === void 0 ? void 0 : optionDetails.find(detail => detail.option === choice)) === null || _a === void 0 ? void 0 : _a.description;
    }, [optionDetails]);
    return (_jsxs(Grid, { container: true, alignItems: "center", rowGap: 1.5, children: [radio
                ? (_jsx(FormControl, { fullWidth: true, children: _jsx(RadioGroup, { "aria-labelledby": `radio-group-${field.id}-label`, defaultValue: "female", name: `radio-group-${field.id}`, children: visibleChoices.map((c, i) => {
                            const description = getDescriptionForChoice(c);
                            const hasDescription = !!description;
                            const isSelected = !!(value === null || value === void 0 ? void 0 : value.includes(c)) && c !== otherString;
                            return (_jsxs(Box, { sx: { width: '100%' }, children: [_jsx(Box, { sx: {
                                            display: 'flex',
                                            alignItems: 'center',
                                            width: '100%',
                                            border: isSelected ? '3px solid' : '1px solid',
                                            borderColor: 'primary.main',
                                            borderRadius: 1,
                                            padding: '16px 16px',
                                            marginBottom: hasDescription ? '8px' : '12px',
                                            cursor: 'pointer',
                                            backgroundColor: 'transparent',
                                            boxSizing: 'border-box',
                                            // Gated to devices with a real hover: touch browsers keep :hover on the last tapped element
                                            // ("sticky hover"), which made an unselected option look pre-selected after auto-advance
                                            '@media (hover: hover)': {
                                                '&:hover': {
                                                    backgroundColor: (theme) => `${theme.palette.primary.main}14`,
                                                },
                                            },
                                        }, onClick: () => handleChange((value === null || value === void 0 ? void 0 : value.includes(c)) ? [] : [c], field.id), children: _jsx(Typography, { component: "span", sx: { flex: 1, color: 'primary.main', fontSize: 13, fontWeight: 600 }, children: form_display_text_for_language(form, c) }) }), hasDescription && (_jsx(Box, { sx: { pl: 2, pr: 2, pb: 1, mb: 1 }, children: _jsx(Typography, { style: { fontSize: 14, color: '#00000099' }, children: form_display_text_for_language(form, description) }) }))] }, `${field.id}-${i}`));
                        }) }) })) : (visibleChoices.map((c, i) => {
                const description = getDescriptionForChoice(c);
                const hasDescription = !!description;
                return (_jsx(Grid, { xs: 12, children: _jsxs(Box, { sx: { width: '100%' }, children: [_jsxs(Box, { sx: {
                                    display: 'flex',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    width: '100%',
                                    boxSizing: 'border-box'
                                }, onClick: (e) => {
                                    var _a, _b, _d, _e;
                                    handleChange(((value === null || value === void 0 ? void 0 : value.includes(c))
                                        ? ((radio || ((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.radioChoices) === null || _b === void 0 ? void 0 : _b.includes(c)))
                                            ? []
                                            : value.filter(v => v !== c))
                                        : ((radio || ((_e = (_d = field.options) === null || _d === void 0 ? void 0 : _d.radioChoices) === null || _e === void 0 ? void 0 : _e.includes(c)))
                                            ? [c]
                                            : [...(value !== null && value !== void 0 ? value : []).filter(x => { var _a, _b; return !((_b = (_a = field.options) === null || _a === void 0 ? void 0 : _a.radioChoices) === null || _b === void 0 ? void 0 : _b.includes(x)); }), c])), field.id);
                                }, children: [_jsx(Checkbox, { color: "primary", checked: !!(value === null || value === void 0 ? void 0 : value.includes(c)) && c !== otherString, inputProps: { 'aria-label': 'primary checkbox' } }), _jsx(Typography, { component: "span", sx: { flex: 1 }, children: form_display_text_for_language(form, c) })] }), hasDescription && (_jsx(Box, { sx: { pl: '42px', pr: 2, pb: 1 }, children: _jsx(Typography, { style: { fontSize: 14, color: '#00000099' }, children: form_display_text_for_language(form, description) }) }))] }) }, `${field.id}-${i}`));
            })), other &&
                _jsx(Grid, { item: true, xs: 12, children: _jsx(TextField // className={classes.textField}
                    , { InputProps: { sx: { borderRadius: 2.5 } }, sx: { width: radio ? `calc(100% - 15px)` : '100%' }, size: "small", "aria-label": form_display_text_for_language(form, "Other"), value: otherString, placeholder: form_display_text_for_language(form, "Other"), variant: "outlined", 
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
// StripeInput is shared between v1 and v2 forms
// Both versions use the same implementation from inputs.tsx to ensure consistent behavior
// and avoid code duplication. Re-exporting here maintains the pattern where forms.v2.tsx
// only imports from inputs.v2.tsx
export { StripeInput } from './inputs';
export const Progress = ({ numerator, denominator, style, color }) => (_jsx(Box, { sx: { display: 'flex', alignItems: 'center', ...style }, children: _jsx(Box, { sx: { width: '100%' }, children: _jsx(LinearProgress, { variant: "determinate", value: (numerator / (denominator || 1)) * 100, sx: color ? {
                height: '16px',
                borderRadius: '8px',
                backgroundColor: `${color}20`,
                '& .MuiLinearProgress-bar': {
                    backgroundColor: color,
                    borderRadius: '8px',
                }
            } : {
                height: '16px',
                borderRadius: '8px',
                '& .MuiLinearProgress-bar': {
                    borderRadius: '8px',
                }
            } }) }) }));
export const DropdownInput = ({ field, value, onChange, form }) => {
    var _a, _b, _d, _e, _f;
    var _g, _h;
    const [typing, setTyping] = useState('');
    // this should run only once, even if the field updates but the id is unchanged, otherwise will overwrite input
    const typingRef = useRef('');
    useEffect(() => {
        if (typingRef.current === field.id)
            return;
        typingRef.current = field.id;
        setTyping('');
    }, [field]);
    return (_jsx(Autocomplete, { id: field.id, style: { marginTop: 5 }, multiple: !((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio), freeSolo: !!((_b = field.options) === null || _b === void 0 ? void 0 : _b.other), value: ((_d = field.options) === null || _d === void 0 ? void 0 : _d.radio)
            ? ((_g = value === null || value === void 0 ? void 0 : value[0]) !== null && _g !== void 0 ? _g : '')
            : (value !== null && value !== void 0 ? value : []), onChange: (_, v) => (onChange((typeof v === 'string' || v === null) ? [v !== null && v !== void 0 ? v : ''] : v, field.id)), options: (_h = (_e = field.options) === null || _e === void 0 ? void 0 : _e.choices) !== null && _h !== void 0 ? _h : [], 
        // display-only translation: option values (and the stored answer) stay the English choice strings
        getOptionLabel: option => form_display_text_for_language(form, option), inputValue: ((_f = field.options) === null || _f === void 0 ? void 0 : _f.radio) && Array.isArray(value) && value[0]
            ? form_display_text_for_language(form, value[0])
            : typing, onInputChange: (e, value) => setTyping(value), renderInput: params => {
            var _a, _b;
            return _jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, onChange: e => {
                    var _a;
                    return ((((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio) && field.options.other)
                        ? onChange(e.target.value ? [e.target.value] : [], field.id)
                        : undefined);
                }, placeholder: field.placeholder
                    ? form_display_text_for_language(form, field.placeholder) + ((!field.title && !field.isOptional) ? '*' : '')
                    : undefined, label: (!((_a = field.options) === null || _a === void 0 ? void 0 : _a.radio) && ((_b = field.options) === null || _b === void 0 ? void 0 : _b.other))
                    ? form_display_text_for_language(form, "Press enter to save a custom value")
                    : '' });
        } }));
};
// DatabaseSelectInput logic is shared with inputs.tsx to avoid duplication
// Import the interface and component from the shared implementation
import { DatabaseSelectInput as SharedDatabaseSelectInput } from './inputs';
// Wrap the shared DatabaseSelectInput component with v2-specific props
export const DatabaseSelectInput = (props) => {
    // Pass all props plus v2-specific defaultInputProps to the shared component
    return _jsx(SharedDatabaseSelectInput, { ...props, inputProps: defaultInputProps });
};
let displayTermsCache = undefined;
const DRUGS_FOR_DISPLAY_TERM = {};
const RX_NORM_CODE_FOR_DRUG = {};
const NDC_CODES_FOR_RX_NORM_CODE = {};
const useMedications = ({ dontFetch }) => {
    const [displayTerms, setDisplayTerms] = useState(displayTermsCache);
    const fetchRef = useRef(displayTerms !== undefined);
    useEffect(() => {
        if (dontFetch)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        // thankfully, this endpoint has cache control, so repeated requests should fetch from disk anyway
        axios.get('https://rxnav.nlm.nih.gov/REST/displaynames.json')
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
    const getDrugsForDisplayTerm = useCallback(async (s) => {
        var _a, _b, _d, _e;
        const drugs = DRUGS_FOR_DISPLAY_TERM[s] || ((_e = (_d = (_b = (_a = (await axios.get(`https://rxnav.nlm.nih.gov/REST/drugs.json?name=${s}`))
            .data) === null || _a === void 0 ? void 0 : _a.drugGroup) === null || _b === void 0 ? void 0 : _b.conceptGroup) === null || _d === void 0 ? void 0 : _d.find((v) => v.conceptProperties)) === null || _e === void 0 ? void 0 : _e.conceptProperties);
        if (!DRUGS_FOR_DISPLAY_TERM[s]) {
            DRUGS_FOR_DISPLAY_TERM[s] = drugs; // cache for future lookups
        }
        return drugs;
    }, []);
    const getCodesForDrug = useCallback(async (s) => {
        var _a, _b, _d, _e, _f, _g;
        var _h;
        // console.log(
        //   (await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${s}&allsrc=1`)).data
        // )
        const rxNormCode = RX_NORM_CODE_FOR_DRUG[s] || ((_d = (_b = (_a = (await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui.json?name=${s}&allsrc=1`))
            .data) === null || _a === void 0 ? void 0 : _a.idGroup) === null || _b === void 0 ? void 0 : _b.rxnormId) === null || _d === void 0 ? void 0 : _d[0]);
        RX_NORM_CODE_FOR_DRUG[s] = rxNormCode; // cache for future lookups
        // console.log(
        //   `https://rxnav.nlm.nih.gov/REST/rxcui/${rxNormCode}/ndcs.json`,
        //   (await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxNormCode}/ndcs.json`)).data
        // )
        const NDCs = NDC_CODES_FOR_RX_NORM_CODE[rxNormCode] || ((_h = (_g = (_f = (_e = (await axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxNormCode}/ndcs.json`))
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
export const CanvasMedicationsInput = ({ field, value = [], onChange, form }) => {
    var _a;
    const session = useResolvedSession();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    // if two Medications questions shown in a row, reset state
    useEffect(() => {
        setQuery('');
        setResults([]);
    }, [field.id]);
    const fetchRef = useRef(query);
    useEffect(() => {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        const t = setTimeout(() => {
            session.api.integrations
                .proxy_read({
                integration: CANVAS_TITLE,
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
    return (_jsxs(Grid, { container: true, direction: "column", spacing: 1, children: [_jsx(Grid, { item: true, children: _jsx(Autocomplete, { multiple: true, value: value, options: results, style: { marginTop: 5 }, noOptionsText: query.length ? form_display_text_for_language(form, 'No results found') : form_display_text_for_language(form, 'Type to start search'), onChange: (e, v) => {
                        if (!v) {
                            return;
                        }
                        onChange(v, field.id);
                        setResults([]);
                    }, getOptionLabel: v => first_letter_capitalized(v.displayTerm), filterOptions: o => o, inputValue: query, onInputChange: (e, v) => e && setQuery(v), renderInput: (params) => (_jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, required: !field.isOptional, size: "small", label: "", placeholder: form_display_text_for_language(form, "Search medications...") })), renderTags: (value, getTagProps) => value.map((value, index) => (_jsx(Chip, { label: _jsx(Typography, { style: { whiteSpace: 'normal' }, children: value.displayTerm }), ...getTagProps({ index }), sx: { height: "100%", py: 0.5 } }))) }) }), (value || []).map((medication, i) => {
                var _a;
                return (_jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, direction: "column", spacing: 0.75, children: [_jsx(Grid, { item: true, children: _jsx(Typography, { noWrap: true, sx: { fontSize: 14 }, children: medication.drugName }) }), _jsx(Grid, { item: true, children: _jsx(TextField, { InputProps: { sx: defaultInputProps.sx }, fullWidth: true, size: "small", label: form_display_text_for_language(form, "Medication instructions: how much you take, how often, and when"), value: ((_a = medication.dosage) === null || _a === void 0 ? void 0 : _a.description) || '', onChange: e => (onChange((value || []).map((v, _i) => i === _i
                                        ? { ...v, dosage: { ...v.dosage, description: e.target.value } }
                                        : v), field.id)) }) }), _jsx(Grid, { item: true, children: _jsx(Divider, { flexItem: true, sx: { my: 0.5 } }) })] }) }, i));
            })] }));
};
export const MedicationsInput = ({ field, value, onChange, form, ...props }) => {
    var _a, _b;
    const { displayTerms, doneLoading, getCodesForDrug, getDrugsForDisplayTerm } = useMedications({
        dontFetch: ((_a = field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === CANVAS_TITLE
    });
    const [drugs, setDrugs] = useState({});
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
    if (((_b = field.options) === null || _b === void 0 ? void 0 : _b.dataSource) === CANVAS_TITLE) {
        return _jsx(CanvasMedicationsInput, { field: field, value: value, onChange: onChange, ...props });
    }
    return (_jsxs(Grid, { container: true, direction: "column", sx: { mt: 2 }, children: [(value !== null && value !== void 0 ? value : []).map((v, i) => {
                var _a, _b, _d, _e;
                var _f, _g, _h, _j, _k, _l;
                return (_jsxs(_Fragment, { children: [_jsx(Grid, { item: true, children: _jsx(Grid, { container: true, alignItems: "center", wrap: "nowrap", children: _jsx(Grid, { item: true, sx: { width: '100%' }, children: _jsxs(Grid, { container: true, direction: "column", children: [_jsx(Grid, { item: true, children: _jsx(Autocomplete, { freeSolo: false, multiple: false, loading: !doneLoading, options: 
                                                    // uncomment to load data after initial typing
                                                    // query.length === 0 ? [] :
                                                    ((_f = (_a = displayTerms === null || displayTerms === void 0 ? void 0 : displayTerms.displayTermsList) === null || _a === void 0 ? void 0 : _a.term) !== null && _f !== void 0 ? _f : []), 
                                                    // uncomment to load data after initial typing
                                                    // noOptionsText={query.length === 0 ? "Start typing..." : undefined}
                                                    // uncomment to load data after initial typing
                                                    // inputValue={query} onInputChange={(e, v) => setQuery(v)}
                                                    getOptionLabel: first_letter_capitalized, filterOptions: filterOptions, value: v.displayTerm, onChange: async (_, displayTerm) => {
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
                                                    }, renderInput: params => _jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, required: !field.isOptional, label: form_display_text_for_language(form, "Search"), size: "small", fullWidth: true }) }) }), v.displayTerm && v.drugName !== "Unknown" && !v.otherDrug &&
                                                _jsx(Grid, { item: true, sx: { mt: 1.5 }, children: _jsx(Autocomplete, { freeSolo: false, options: drugs[v.displayTerm]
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
                                                        }, renderInput: params => _jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, required: !field.isOptional, label: form_display_text_for_language(form, "Drug Select"), size: "small", fullWidth: true }) }) }), v.displayTerm && (v.drugName === "Unknown" || !v.drugName) &&
                                                _jsx(Grid, { item: true, sx: { mt: 1 }, children: _jsx(TextField, { label: form_display_text_for_language(form, 'Other Drug'), fullWidth: true, size: "small", required: true, InputProps: defaultInputProps, value: (_j = (_b = value === null || value === void 0 ? void 0 : value.find((v, _i) => _i === i)) === null || _b === void 0 ? void 0 : _b.otherDrug) !== null && _j !== void 0 ? _j : '', onChange: e => (onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                            ? {
                                                                ..._v,
                                                                otherDrug: e.target.value
                                                            }
                                                            : _v)), field.id)) }) }), v.displayTerm &&
                                                _jsxs(Grid, { container: true, spacing: 1, sx: { mt: 0 }, children: [_jsxs(Grid, { item: true, xs: 12, md: 6, children: [_jsx(Typography, { sx: { fontSize: 13.5 }, children: "Units (e.g. capsule, table, puff) per dose?" }), _jsx(TextField, { type: "number", size: "small", fullWidth: true, InputProps: defaultInputProps, value: (_d = v.dosage) === null || _d === void 0 ? void 0 : _d.quantity, onChange: e => onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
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
                                                                    } })] }), _jsxs(Grid, { item: true, xs: 12, md: 6, children: [_jsxs(Typography, { sx: { fontSize: 13.5 }, children: ["How many times per ", _jsx("strong", { children: "day" }), "?"] }), _jsx(StringSelector, { size: "small", options: ["1", "2", "3", "4", "5", "6", "As Needed"], value: (_k = (_e = v.dosage) === null || _e === void 0 ? void 0 : _e.frequency) !== null && _k !== void 0 ? _k : '', onChange: async (frequency) => {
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
                                                _jsx(Grid, { item: true, sx: { mt: 1.25 }, children: _jsx(TextField, { label: form_display_text_for_language(form, "Reason for taking medication"), size: "small", fullWidth: true, InputProps: defaultInputProps, value: (_l = v.reasonForTaking) !== null && _l !== void 0 ? _l : '', onChange: e => onChange((value !== null && value !== void 0 ? value : []).map((_v, _i) => (i === _i
                                                            ? {
                                                                ..._v,
                                                                reasonForTaking: e.target.value,
                                                            }
                                                            : _v)), field.id) }) }), _jsx(Grid, { item: true, children: _jsx(Typography, { color: "primary", sx: { textDecoration: 'underline', cursor: 'pointer' }, onClick: () => onChange((value !== null && value !== void 0 ? value : []).filter((_, _i) => i !== _i), field.id), children: form_display_text_for_language(form, "Remove medication") }) }), window.location.origin.includes(':300') && i === 0 &&
                                                _jsxs(Grid, { item: true, sx: { mt: 3 }, children: [_jsx("strong", { children: "DEBUG:" }), " ", _jsx("br", {}), _jsx("pre", { style: { wordWrap: 'break-word' }, children: JSON.stringify(value !== null && value !== void 0 ? value : {}, null, 2) })] }), _jsx(Grid, { item: true, children: _jsx(Grid, { container: true }) })] }) }) }) }, i), _jsx(Grid, { item: true, children: _jsx(Divider, { flexItem: true, sx: { my: 1 } }) })] }));
            }), _jsx(Grid, { item: true, children: _jsx(Button, { color: "primary", variant: "outlined", onClick: () => onChange([...(value !== null && value !== void 0 ? value : []), { displayTerm: '', drugName: '' }], field.id), children: form_display_text_for_language(form, "Add Medication") }) })] }));
};
export const BelugaPatientPreferenceInput = ({ field, value: _value, onChange, form }) => {
    const value = Array.isArray(_value) ? _value : [];
    return (_jsxs(Grid, { container: true, direction: "column", sx: { mt: 2 }, children: [value.map((v, i) => {
                var _a, _b, _d, _e, _f, _g, _h, _j;
                return (_jsxs(_Fragment, { children: [_jsx(Grid, { item: true, children: _jsx(Grid, { container: true, alignItems: "center", wrap: "nowrap", children: _jsx(Grid, { item: true, sx: { width: '100%' }, children: _jsxs(Grid, { container: true, direction: "column", spacing: 1.5, children: [_jsx(Grid, { item: true, children: _jsx(TextField, { label: "Medication Name", size: "small", fullWidth: true, required: true, InputProps: defaultInputProps, value: (_a = v.name) !== null && _a !== void 0 ? _a : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, name: e.target.value } : _v)), field.id) }) }), _jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, spacing: 1, children: [_jsx(Grid, { item: true, xs: 12, md: 6, children: _jsx(TextField, { label: "Strength", size: "small", fullWidth: true, required: true, InputProps: defaultInputProps, value: (_b = v.strength) !== null && _b !== void 0 ? _b : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, strength: e.target.value } : _v)), field.id) }) }), _jsx(Grid, { item: true, xs: 12, md: 6, children: _jsx(TextField, { label: "Dispense Unit", size: "small", fullWidth: true, required: true, InputProps: defaultInputProps, value: (_d = v.dispenseUnit) !== null && _d !== void 0 ? _d : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, dispenseUnit: e.target.value } : _v)), field.id) }) })] }) }), _jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, spacing: 1, children: [_jsx(Grid, { item: true, xs: 12, md: 4, children: _jsx(TextField, { label: "Quantity", size: "small", fullWidth: true, required: true, InputProps: defaultInputProps, value: (_e = v.quantity) !== null && _e !== void 0 ? _e : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, quantity: e.target.value } : _v)), field.id) }) }), _jsx(Grid, { item: true, xs: 12, md: 4, children: _jsx(TextField, { label: "Refills", size: "small", fullWidth: true, required: true, InputProps: defaultInputProps, value: (_f = v.refills) !== null && _f !== void 0 ? _f : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, refills: e.target.value } : _v)), field.id) }) }), _jsx(Grid, { item: true, xs: 12, md: 4, children: _jsx(TextField, { label: "Days Supply", size: "small", fullWidth: true, required: true, InputProps: defaultInputProps, value: (_g = v.daysSupply) !== null && _g !== void 0 ? _g : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, daysSupply: e.target.value } : _v)), field.id) }) })] }) }), _jsx(Grid, { item: true, children: _jsx(TextField, { label: "Sig (Instructions)", size: "small", fullWidth: true, required: true, multiline: true, rows: 2, InputProps: defaultInputProps, value: (_h = v.sig) !== null && _h !== void 0 ? _h : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, sig: e.target.value } : _v)), field.id) }) }), _jsx(Grid, { item: true, children: _jsx(TextField, { label: "Med ID (NDC11)", size: "small", fullWidth: true, required: true, InputProps: defaultInputProps, value: (_j = v.medId) !== null && _j !== void 0 ? _j : '', onChange: e => onChange(value.map((_v, _i) => (i === _i ? { ..._v, medId: e.target.value } : _v)), field.id) }) }), _jsx(Grid, { item: true, children: _jsx(Typography, { color: "primary", sx: { textDecoration: 'underline', cursor: 'pointer' }, onClick: () => onChange(value.filter((_, _i) => i !== _i), field.id), children: form_display_text_for_language(form, "Remove medication") }) })] }) }) }) }, i), _jsx(Grid, { item: true, children: _jsx(Divider, { flexItem: true, sx: { my: 1 } }) })] }));
            }), _jsx(Grid, { item: true, children: _jsx(Button, { color: "primary", variant: "outlined", onClick: () => onChange([
                        ...value,
                        { name: '', strength: '', quantity: '', refills: '', daysSupply: '', sig: '', dispenseUnit: '', medId: '' }
                    ], field.id), children: form_display_text_for_language(form, "Add Medication") }) })] }));
};
export const contact_is_valid = (e) => {
    if (e.email) {
        try {
            emailValidator.validate()(e.email);
        }
        catch (err) {
            return "Email is invalid";
        }
    }
    if (e.phone) {
        try {
            phoneValidator.validate()(e.phone);
        }
        catch (err) {
            return "Phone is invalid";
        }
    }
    if (e.dateOfBirth && !isDateString(e.dateOfBirth)) {
        return "Date of birth should be MM-DD-YYYY";
    }
};
export const RelatedContactsInput = ({ field, value: _value, onChange, error: parentError, form, ...props }) => {
    var _a, _b, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u;
    var _w;
    // safeguard against any rogue values like empty string
    const value = Array.isArray(_value) ? _value : [];
    const [editing, setEditing] = useState(value.length === 1 ? 0 : -1);
    const handleAddContact = useCallback(() => {
        var _a, _b;
        onChange([
            ...value,
            { relationships: ((_b = (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.relatedContactTypes) === null || _b === void 0 ? void 0 : _b.length) === 1 ? [{ type: field.options.relatedContactTypes[0], id: '' }] : [] }
        ], field.id, true);
        setEditing(value.length);
    }, [onChange, value, field === null || field === void 0 ? void 0 : field.id, (_a = field === null || field === void 0 ? void 0 : field.options) === null || _a === void 0 ? void 0 : _a.relatedContactTypes]);
    if (value[editing]) {
        const { fname, lname, email, phone, fields = {}, dateOfBirth = '', relationships } = value[editing];
        const errorMessage = contact_is_valid(value[editing]);
        return (_jsxs(Grid, { container: true, direction: "column", spacing: 1, children: [_jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", wrap: "nowrap", spacing: 1, children: [!((_d = (_b = field.options) === null || _b === void 0 ? void 0 : _b.hiddenDefaultFields) === null || _d === void 0 ? void 0 : _d.includes('First Name')) &&
                                _jsx(Grid, { item: true, xs: 4, children: _jsx(TextField, { label: form_display_text_for_language(form, "First Name"), size: "small", fullWidth: true, InputProps: defaultInputProps, value: fname, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, fname: e.target.value } : v), field.id) }) }), !((_f = (_e = field.options) === null || _e === void 0 ? void 0 : _e.hiddenDefaultFields) === null || _f === void 0 ? void 0 : _f.includes('Last Name')) &&
                                _jsx(Grid, { item: true, xs: 4, children: _jsx(TextField, { label: form_display_text_for_language(form, "Last Name"), size: "small", fullWidth: true, InputProps: defaultInputProps, value: lname, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, lname: e.target.value } : v), field.id) }) }), _jsx(Grid, { item: true, xs: 4, children: _jsx(StringSelector, { options: ((_h = (_g = field.options) === null || _g === void 0 ? void 0 : _g.relatedContactTypes) === null || _h === void 0 ? void 0 : _h.length) ? field.options.relatedContactTypes : RELATIONSHIP_TYPES, label: form_display_text_for_language(form, "Relationship"), size: "small", disabled: ((_k = (_j = field === null || field === void 0 ? void 0 : field.options) === null || _j === void 0 ? void 0 : _j.relatedContactTypes) === null || _k === void 0 ? void 0 : _k.length) === 1, value: (_w = (_l = relationships === null || relationships === void 0 ? void 0 : relationships[0]) === null || _l === void 0 ? void 0 : _l.type) !== null && _w !== void 0 ? _w : '', onChange: type => onChange(value.map((v, i) => i === editing ? { ...v, relationships: [{ type: type, id: '' /* to be filled on server-side */ }] } : v), field.id) }) })] }) }), _jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", wrap: "nowrap", spacing: 1, children: [!((_o = (_m = field.options) === null || _m === void 0 ? void 0 : _m.hiddenDefaultFields) === null || _o === void 0 ? void 0 : _o.includes('Date of Birth')) &&
                                _jsx(Grid, { item: true, xs: 4, children: _jsx(DateStringInput, { value: dateOfBirth, field: { ...field, isOptional: true }, size: "small", label: form_display_text_for_language(form, "Date of Birth (MM-DD-YYYY)"), onChange: dateOfBirth => onChange(value.map((v, i) => i === editing ? { ...v, dateOfBirth } : v), field.id) }) }), !((_q = (_p = field.options) === null || _p === void 0 ? void 0 : _p.hiddenDefaultFields) === null || _q === void 0 ? void 0 : _q.includes('Email')) &&
                                _jsx(Grid, { item: true, xs: 4, children: _jsx(TextField, { label: form_display_text_for_language(form, "Email"), size: "small", fullWidth: true, type: "email", InputProps: defaultInputProps, value: email, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, email: e.target.value } : v), field.id) }) }), !((_s = (_r = field.options) === null || _r === void 0 ? void 0 : _r.hiddenDefaultFields) === null || _s === void 0 ? void 0 : _s.includes('Phone Number')) &&
                                _jsx(Grid, { item: true, xs: 4, children: _jsx(TextField, { label: form_display_text_for_language(form, "Phone Number"), size: "small", fullWidth: true, InputProps: defaultInputProps, value: phone, onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, phone: e.target.value.trim() } : v), field.id) }) })] }) }), (((_t = field.options) === null || _t === void 0 ? void 0 : _t.tableChoices) || []).length > 0 &&
                    _jsx(Grid, { item: true, children: _jsx(Grid, { container: true, spacing: 1, children: (((_u = field.options) === null || _u === void 0 ? void 0 : _u.tableChoices) || []).map(({ info, label, type }, i) => (_jsx(Grid, { item: true, xs: 6, children: type === 'Text'
                                    ? (_jsx(TextField, { label: label, size: "small", fullWidth: true, InputProps: defaultInputProps, value: fields[label] || '', onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, fields: { ...fields, [label]: e.target.value } } : v), field.id) }))
                                    : type === 'Date' ? (_jsx(DateStringInput, { label: label, size: "small", fullWidth: true, field: { ...field, isOptional: true }, value: fields[label] || '', onChange: (e = '') => onChange(value.map((v, i) => i === editing ? { ...v, fields: { ...fields, [label]: e } } : v), field.id) }))
                                        : type === 'Select' ? (_jsxs(FormControl, { size: "small", fullWidth: true, children: [_jsx(InputLabel, { id: "demo-select-small", children: label }), _jsxs(Select, { label: label, size: "small", sx: defaultInputProps.sx, value: fields[label] || '', onChange: e => onChange(value.map((v, i) => i === editing ? { ...v, fields: { ...fields, [label]: e.target.value } } : v), field.id), children: [_jsx(MenuItem, { value: "", children: _jsx("em", { children: "None" }) }), info.choices.map(c => (_jsx(MenuItem, { value: c, children: c }, c)))] })] }))
                                            : null }, i))) }) }), _jsx(Grid, { item: true, sx: { my: 0.75 }, children: _jsx(Button, { variant: "outlined", onClick: () => setEditing(-1), size: "small", disabled: !!errorMessage || !!parentError, children: form_display_text_for_language(form, "Save Contact") }) }), errorMessage &&
                    _jsx(Grid, { item: true, children: _jsx(Typography, { color: "error", children: errorMessage }) })] }));
    }
    return (_jsxs(Grid, { container: true, direction: "column", spacing: 1, children: [_jsx(Grid, { item: true, children: value.map((contact, i) => (_jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", wrap: "nowrap", spacing: 1, children: [_jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", children: [_jsx(IconButton, { onClick: () => setEditing(i), color: "primary", size: "small", children: _jsx(Edit, {}) }), _jsx(Typography, { noWrap: true, children: user_display_name(contact) || `${form_display_text_for_language(form, "Unnamed Contact")} ${i + 1}` })] }) }), _jsx(Grid, { item: true, children: _jsx(LabeledIconButton, { Icon: Delete, label: form_display_text_for_language(form, "Remove"), onClick: () => onChange(value.filter((v, _i) => i !== _i), field.id) }) })] }) }, i))) }), _jsx(Grid, { item: true, children: _jsx(Button, { variant: "contained", onClick: handleAddContact, children: form_display_text_for_language(form, "Add Contact") }) })] }));
};
// AppointmentBookingInput logic is shared with inputs.tsx to avoid duplication
export const AppointmentBookingInput = (props) => {
    return _jsx(SharedAppointmentBookingInput, { ...props });
};
export const HeightInput = ({ field, value = {}, onChange, form, ...props }) => {
    var _a;
    return (_jsxs(Grid, { container: true, alignItems: 'center', wrap: "nowrap", spacing: 1, style: { marginTop: 5 }, children: [_jsx(Grid, { item: true, sx: { width: '100%' }, children: _jsx(TextField, { fullWidth: true, size: "small", label: form_display_text_for_language(form, "Feet"), type: "number", value: (value === null || value === void 0 ? void 0 : value.feet) || '', onChange: e => onChange({ ...value, feet: parseInt(e.target.value) }, field.id) }) }), _jsx(Grid, { item: true, sx: { width: '100%' }, children: _jsx(TextField, { fullWidth: true, size: "small", label: form_display_text_for_language(form, "Inches"), type: "number", value: (_a = value === null || value === void 0 ? void 0 : value.inches) !== null && _a !== void 0 ? _a : '', onChange: e => onChange({ ...value, inches: parseInt(e.target.value) }, field.id) }) })] }));
    // Re-export from V1 to follow DRY principles
};
// Re-export from V1 to follow DRY principles
export { RedirectInput, HiddenValueInput } from './inputs';
export const EmotiiInput = ({ goToNextField, goToPreviousField, field, value, onChange, form, formResponseId, ...props }) => {
    const session = useResolvedSession();
    const requestIdRef = useRef(value || `${field.id}${formResponseId || Date.now()}`);
    const [data, setData] = useState();
    const [loadCount, setLoadCount] = useState(0);
    const fetchRef = useRef(false);
    useEffect(() => {
        if (value)
            return;
        if (fetchRef.current)
            return;
        fetchRef.current = true;
        session.api.integrations
            .proxy_read({
            integration: EMOTII_TITLE,
            type: 'get_survey',
            id: props === null || props === void 0 ? void 0 : props.enduserId, // defaults to session id when not defined
            query: requestIdRef.current,
        })
            .then(r => setData(r.data));
    }, [session, value, props === null || props === void 0 ? void 0 : props.enduserId]);
    const loadAnswerRef = useRef(false);
    useEffect(() => {
        if (loadCount !== 2)
            return;
        if (loadAnswerRef.current)
            return;
        loadAnswerRef.current = true;
        onChange(requestIdRef.current, field.id);
    }, [loadCount]);
    if (value || loadCount === 2)
        return (_jsxs(Grid, { container: true, alignItems: "center", wrap: "nowrap", children: [_jsx(CheckCircleOutline, { color: "success" }), _jsx(Typography, { sx: { ml: 1, fontSize: 20 }, children: form_display_text_for_language(form, "Please click Next or Submit to continue.") })] }));
    if (!data) {
        return _jsx(LinearProgress, {});
    }
    return (_jsx("iframe", { src: data.surveyUrl, style: { border: 'none', height: 650, width: '100%' }, onLoad: () => setLoadCount(l => l + 1) }));
};
export const AllergiesInput = ({ goToNextField, goToPreviousField, field, value, onChange, form, formResponseId, ...props }) => {
    var _a;
    const session = useResolvedSession();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    // if two allergy questions shown in a row, reset state
    useEffect(() => {
        setQuery('');
        setResults([]);
    }, [field.id]);
    const fetchRef = useRef(query);
    useEffect(() => {
        if (fetchRef.current === query)
            return;
        fetchRef.current = query;
        if (!query)
            return;
        const t = setTimeout(() => {
            var _a;
            if (((_a = field.options) === null || _a === void 0 ? void 0 : _a.dataSource) === CANVAS_TITLE) {
                session.api.integrations
                    .proxy_read({
                    integration: CANVAS_TITLE,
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
    return (_jsxs(Grid, { container: true, direction: "column", spacing: 1, children: [_jsx(Grid, { item: true, children: _jsx(Autocomplete, { multiple: true, value: value || [], options: results, style: { marginTop: 5 }, noOptionsText: query.length ? form_display_text_for_language(form, 'No results found') : form_display_text_for_language(form, 'Type to start search'), onChange: (e, v) => {
                        if (!v) {
                            return;
                        }
                        onChange(v, field.id);
                        setResults([]);
                    }, getOptionLabel: v => first_letter_capitalized(v.display), filterOptions: o => o, inputValue: query, onInputChange: (e, v) => e && setQuery(v), renderInput: (params) => (_jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, required: !field.isOptional, size: "small", label: "", placeholder: form_display_text_for_language(form, "Search allergies...") })), renderTags: (value, getTagProps) => value.map((value, index) => (_jsx(Chip, { label: _jsx(Typography, { style: { whiteSpace: 'normal' }, children: value.display }), ...getTagProps({ index }), sx: { height: "100%", py: 0.5 } }))) }) }), (value || []).map((allergy, i) => (_jsx(Grid, { item: true, children: _jsxs(Grid, { container: true, alignItems: "center", wrap: "nowrap", columnGap: 0.5, justifyContent: "space-between", children: [_jsx(Grid, { item: true, children: _jsx(Typography, { noWrap: true, sx: { width: 85, fontSize: 14 }, children: allergy.display }) }), _jsx(Grid, { item: true, sx: { width: 140 }, children: _jsx(StringSelector, { options: ['mild', 'moderate', 'severe'], size: "small", label: form_display_text_for_language(form, "Severity"), value: allergy.severity || '', onChange: severity => onChange((value || []).map((v, _i) => i === _i ? { ...v, severity } : v), field.id), getDisplayValue: first_letter_capitalized }) }), _jsx(Grid, { item: true, sx: { width: "50%" }, children: _jsx(TextField, { InputProps: { sx: defaultInputProps.sx }, fullWidth: true, size: "small", label: form_display_text_for_language(form, "Note"), value: allergy.note || '', onChange: e => onChange((value || []).map((v, _i) => i === _i ? { ...v, note: e.target.value } : v), field.id) }) })] }) }, i)))] }));
};
const display_with_code = (v) => `${v.code}: ${first_letter_capitalized(v.display)}`;
export const ConditionsInput = ({ goToNextField, goToPreviousField, field, value, onChange, form, formResponseId, ...props }) => {
    const session = useResolvedSession();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const fetchRef = useRef(query);
    useEffect(() => {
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
    return (_jsx(Autocomplete, { multiple: true, value: value || [], options: results, style: { marginTop: 5 }, noOptionsText: query.length ? form_display_text_for_language(form, 'No results found') : form_display_text_for_language(form, 'Type to start search'), onChange: (e, v) => {
            if (!v) {
                return;
            }
            onChange(v, field.id);
            setResults([]);
        }, getOptionLabel: display_with_code, filterOptions: o => o, inputValue: query, onInputChange: (e, v) => e && setQuery(v), renderInput: (params) => (_jsx(TextField, { ...params, InputProps: { ...params.InputProps, sx: defaultInputProps.sx }, required: !field.isOptional, size: "small", label: "", placeholder: form_display_text_for_language(form, "Search conditions...") })), renderTags: (value, getTagProps) => value.map((value, index) => (_jsx(Chip, { label: _jsx(Typography, { style: { whiteSpace: 'normal' }, children: display_with_code(value) }), ...getTagProps({ index }), sx: { height: "100%", py: 0.5 } }))) }));
};
export const RichTextInput = ({ field, value, onChange }) => (_jsx(WYSIWYG, { stopEnterPropagation: true, initialHTML: value, onChange: v => onChange(v, field.id), style: { width: '100%' }, editorStyle: { width: '100%' } }));
// Re-export from V1 to follow DRY principles
export { ChargeebeeInput } from './inputs';
//# sourceMappingURL=inputs.v2.js.map