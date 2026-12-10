"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Checkbox = exports.Modal = exports.Avatar = exports.Tooltip = exports.LinearProgress = exports.CircularProgress = exports.Typography = exports.Button = exports.KeyboardAvoidingTextField = exports.TextField = exports.BottomNavigation = exports.IconButton = exports.HoverPaper = exports.Paper = exports.Card = exports.Badge = exports.AccountIcon = exports.CallEndIcon = exports.MicrophoneOffIcon = exports.MicrophoneIcon = exports.VideoOffIcon = exports.VideoIcon = exports.NavigateNextIcon = exports.NavigateBeforeIcon = exports.SendIcon = exports.DownloadIcon = exports.Link = exports.FilterActiveIcon = exports.FilterIcon = exports.CancelIcon = exports.SortInactiveIcon = exports.SortDescendingIcon = exports.SortAscendingIcon = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const Badge_1 = __importDefault(require("@mui/material/Badge"));
const Avatar_1 = __importDefault(require("@mui/material/Avatar"));
const Card_1 = __importDefault(require("@mui/material/Card"));
const Paper_1 = __importDefault(require("@mui/material/Paper"));
const TextField_1 = __importDefault(require("@mui/material/TextField"));
const Button_1 = __importDefault(require("@mui/material/Button"));
const Typography_1 = __importDefault(require("@mui/material/Typography"));
const CircularProgress_1 = __importDefault(require("@mui/material/CircularProgress"));
const LinearProgress_1 = __importDefault(require("@mui/material/LinearProgress"));
const IconButton_1 = __importDefault(require("@mui/material/IconButton"));
const Tooltip_1 = __importDefault(require("@mui/material/Tooltip"));
const Modal_1 = __importDefault(require("@mui/material/Modal"));
const Checkbox_1 = __importDefault(require("@mui/material/Checkbox"));
const constants_1 = require("./constants");
const Send_1 = __importDefault(require("@mui/icons-material/Send"));
const Download_1 = __importDefault(require("@mui/icons-material/Download"));
const NavigateBefore_1 = __importDefault(require("@mui/icons-material/NavigateBefore"));
const NavigateNext_1 = __importDefault(require("@mui/icons-material/NavigateNext"));
const Videocam_1 = __importDefault(require("@mui/icons-material/Videocam"));
const VideocamOff_1 = __importDefault(require("@mui/icons-material/VideocamOff"));
const Mic_1 = __importDefault(require("@mui/icons-material/Mic"));
const MicOff_1 = __importDefault(require("@mui/icons-material/MicOff"));
const CallEnd_1 = __importDefault(require("@mui/icons-material/CallEnd"));
const Person_1 = __importDefault(require("@mui/icons-material/Person"));
const controls_1 = require("./controls");
const Cancel_1 = __importDefault(require("@mui/icons-material/Cancel"));
exports.CancelIcon = Cancel_1.default;
const ArrowCircleDownOutlined_1 = __importDefault(require("@mui/icons-material/ArrowCircleDownOutlined"));
exports.SortInactiveIcon = ArrowCircleDownOutlined_1.default;
const ExpandCircleDown_1 = __importDefault(require("@mui/icons-material/ExpandCircleDown"));
exports.SortAscendingIcon = ExpandCircleDown_1.default;
const FilterAltOutlined_1 = __importDefault(require("@mui/icons-material/FilterAltOutlined"));
exports.FilterIcon = FilterAltOutlined_1.default;
const FilterAlt_1 = __importDefault(require("@mui/icons-material/FilterAlt"));
exports.FilterActiveIcon = FilterAlt_1.default;
const SortDescendingIcon = (props) => ((0, jsx_runtime_1.jsx)(ExpandCircleDown_1.default, { ...props, style: { transform: 'rotate(180deg)', ...props === null || props === void 0 ? void 0 : props.style } }));
exports.SortDescendingIcon = SortDescendingIcon;
const react_router_dom_1 = require("react-router-dom");
const material_1 = require("@mui/material");
const utilities_1 = require("@tellescope/utilities");
const Link = ({ to, query, ...props }) => {
    return (0, jsx_runtime_1.jsx)(material_1.Link, { to: `${to}/${query ? (0, utilities_1.query_string_for_object)(query) : ''}`, ...props, component: react_router_dom_1.Link });
};
exports.Link = Link;
const Icon = ({ Component, size = constants_1.DEFAULT_ICON_SIZE, style, ...props }) => ((0, jsx_runtime_1.jsx)(Component, { style: { fontSize: size, ...style } }));
const DownloadIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: Download_1.default });
exports.DownloadIcon = DownloadIcon;
const SendIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: Send_1.default });
exports.SendIcon = SendIcon;
const NavigateBeforeIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: NavigateBefore_1.default });
exports.NavigateBeforeIcon = NavigateBeforeIcon;
const NavigateNextIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: NavigateNext_1.default });
exports.NavigateNextIcon = NavigateNextIcon;
const VideoIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: Videocam_1.default });
exports.VideoIcon = VideoIcon;
const VideoOffIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: VideocamOff_1.default });
exports.VideoOffIcon = VideoOffIcon;
const MicrophoneIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: Mic_1.default });
exports.MicrophoneIcon = MicrophoneIcon;
const MicrophoneOffIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: MicOff_1.default });
exports.MicrophoneOffIcon = MicrophoneOffIcon;
const CallEndIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: CallEnd_1.default });
exports.CallEndIcon = CallEndIcon;
const AccountIcon = (p) => (0, jsx_runtime_1.jsx)(Icon, { ...p, Component: Person_1.default });
exports.AccountIcon = AccountIcon;
const muiColors = {
    inherit: 'inherit',
    default: 'default',
    primary: 'primary',
    secondary: 'secondary',
    error: 'error',
    info: 'info',
    success: 'success',
    warning: 'warning',
};
const resolve_color = (c) => muiColors[c];
const Badge = ({ children, style, color, ...props }) => ((0, jsx_runtime_1.jsx)(Badge_1.default, { ...props, style: { color, ...style }, children: children }));
exports.Badge = Badge;
const Card = ({ children, style, flex, ...props }) => ((0, jsx_runtime_1.jsx)(Card_1.default, { ...props, style: { ...flex ? { display: 'flex', flexGrow: 1 } : {}, ...style }, children: children }));
exports.Card = Card;
const Paper = ({ children, style, flex, onClick, onPress, ...props }) => ((0, jsx_runtime_1.jsx)(Paper_1.default, { ...props, style: { ...flex ? { display: 'flex', flexGrow: 1 } : {}, ...style }, children: children }));
exports.Paper = Paper;
const HoverPaper = ({ children, sx, disabled, baseElevation = 2, hoveredElevation = 5, ...props }) => {
    const [elevation, setElevation] = (0, react_1.useState)(baseElevation);
    return ((0, jsx_runtime_1.jsx)(Paper_1.default, { elevation: disabled ? baseElevation : elevation, sx: {
            cursor: !disabled ? 'pointer' : undefined,
            ...sx,
        }, onMouseLeave: () => setElevation(baseElevation), onMouseEnter: () => setElevation(hoveredElevation), ...props, children: children }));
};
exports.HoverPaper = HoverPaper;
const IconButton = ({ ...props }) => ((0, jsx_runtime_1.jsx)(IconButton_1.default, { ...props }));
exports.IconButton = IconButton;
const BottomNavigation = (p) => {
    throw new Error("Unimplemented"); // todo: implement me
};
exports.BottomNavigation = BottomNavigation;
const TextField = ({ autoCapitalize, autoCorrect, variant, onChange, ...props }) => {
    return (0, jsx_runtime_1.jsx)(TextField_1.default, { variant: variant === 'flat' ? 'filled' : variant, onChange: e => onChange === null || onChange === void 0 ? void 0 : onChange(e.target.value), ...props });
};
exports.TextField = TextField;
exports.KeyboardAvoidingTextField = exports.TextField;
const Button = ({ children, onClick, onPress, ...props }) => {
    return (0, jsx_runtime_1.jsx)(Button_1.default, { ...props, onClick: onClick !== null && onClick !== void 0 ? onClick : onPress, children: children });
};
exports.Button = Button;
const Typography = ({ children, onClick, onPress, component = 'span', ...props }) => {
    return (0, jsx_runtime_1.jsx)(Typography_1.default, { onClick: onClick !== null && onClick !== void 0 ? onClick : onPress, component: component, ...props, children: children });
};
exports.Typography = Typography;
const CircularProgress = ({ ...props }) => {
    return (0, jsx_runtime_1.jsx)(CircularProgress_1.default, { ...props });
};
exports.CircularProgress = CircularProgress;
const LinearProgress = ({ ...props }) => {
    return (0, jsx_runtime_1.jsx)(LinearProgress_1.default, { ...props });
};
exports.LinearProgress = LinearProgress;
const Tooltip = ({ tooltipSx, label, placement, arrow = true, open, style, children, enterDelay, enterNextDelay = enterDelay, ...props }) => {
    return ((0, jsx_runtime_1.jsx)(Tooltip_1.default, { title: label, placement: placement, arrow: arrow, open: open, enterDelay: enterDelay, enterNextDelay: enterNextDelay, style: {
            ...placement === 'top' ? { top: 5 } : {},
            ...placement === 'left' ? { left: 5 } : {},
            ...placement === 'bottom' ? { bottom: 5 } : {},
            ...placement === 'right' ? { right: 5 } : {},
        }, ...props, componentsProps: { tooltip: { sx: tooltipSx } }, children: (0, jsx_runtime_1.jsx)("span", { style: style, children: children }) }));
};
exports.Tooltip = Tooltip;
const Avatar = ({ size, letters, style, src, ...props }) => (letters ? ((0, jsx_runtime_1.jsx)(Avatar_1.default, { style: size ? { height: size, width: size, ...style } : style, ...props, children: letters })) : ((0, jsx_runtime_1.jsx)(Avatar_1.default, { src: src, style: size ? { height: size, width: size, ...style } : style, ...props })));
exports.Avatar = Avatar;
const Modal = ({ children, onClick, open, setOpen, style = controls_1.defaultModalStyle, zIndex }) => ((0, jsx_runtime_1.jsx)(Modal_1.default, { open: open, onClick: onClick, onClose: () => setOpen(false), style: { zIndex }, children: (0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, style: style, children: children }) }));
exports.Modal = Modal;
const Checkbox = ({ onChange, label, ...props }) => {
    const checkbox = ((0, jsx_runtime_1.jsx)(Checkbox_1.default, { ...props, onChange: () => onChange === null || onChange === void 0 ? void 0 : onChange(!props.checked) }));
    if (!label)
        return checkbox;
    return ((0, jsx_runtime_1.jsx)(material_1.FormControlLabel, { control: checkbox, label: label }));
};
exports.Checkbox = Checkbox;
//# sourceMappingURL=mui.js.map