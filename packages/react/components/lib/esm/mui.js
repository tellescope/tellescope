import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
import MuiBadge from "@mui/material/Badge";
import MuiAvatar from "@mui/material/Avatar";
import MuiCard from "@mui/material/Card";
import MuiPaper from "@mui/material/Paper";
import MuiTextField from "@mui/material/TextField";
import MuiButton from "@mui/material/Button";
import MuiTypography from "@mui/material/Typography";
import MuiCircularProgress from "@mui/material/CircularProgress";
import MuiLinearProgress from "@mui/material/LinearProgress";
import MuiIconButton from "@mui/material/IconButton";
import MuiTooltip from "@mui/material/Tooltip";
import MuiModal from "@mui/material/Modal";
import MuiCheckbox from "@mui/material/Checkbox";
import { DEFAULT_ICON_SIZE } from "./constants";
import SendIconMui from "@mui/icons-material/Send";
import DownloadIconMui from "@mui/icons-material/Download";
import NavigateBeforeIconMui from '@mui/icons-material/NavigateBefore';
import NavigateNextIconMui from '@mui/icons-material/NavigateNext';
import VideoIconMui from '@mui/icons-material/Videocam';
import VideoOffIconMui from '@mui/icons-material/VideocamOff';
import MicrophoneIconMui from '@mui/icons-material/Mic';
import MicrophoneOffIconMui from '@mui/icons-material/MicOff';
import CallEndIconMui from '@mui/icons-material/CallEnd';
import AccountIconMui from '@mui/icons-material/Person';
import { defaultModalStyle } from "./controls";
import CancelIcon from '@mui/icons-material/Cancel';
import SortInactiveIcon from '@mui/icons-material/ArrowCircleDownOutlined';
import SortAscendingIcon from '@mui/icons-material/ExpandCircleDown';
import FilterIcon from '@mui/icons-material/FilterAltOutlined';
import FilterActiveIcon from '@mui/icons-material/FilterAlt';
const SortDescendingIcon = (props) => (_jsx(SortAscendingIcon, { ...props, style: { transform: 'rotate(180deg)', ...props === null || props === void 0 ? void 0 : props.style } }));
export { SortAscendingIcon, SortDescendingIcon, SortInactiveIcon, CancelIcon, FilterIcon, FilterActiveIcon };
import { Link as RouterLink, } from "react-router-dom";
import { FormControlLabel, Grid, Link as MuiLink } from "@mui/material";
import { query_string_for_object } from "@tellescope/utilities";
export const Link = ({ to, query, ...props }) => {
    return _jsx(MuiLink, { to: `${to}/${query ? query_string_for_object(query) : ''}`, ...props, component: RouterLink });
};
const Icon = ({ Component, size = DEFAULT_ICON_SIZE, style, ...props }) => (_jsx(Component, { style: { fontSize: size, ...style } }));
export const DownloadIcon = (p) => _jsx(Icon, { ...p, Component: DownloadIconMui });
export const SendIcon = (p) => _jsx(Icon, { ...p, Component: SendIconMui });
export const NavigateBeforeIcon = (p) => _jsx(Icon, { ...p, Component: NavigateBeforeIconMui });
export const NavigateNextIcon = (p) => _jsx(Icon, { ...p, Component: NavigateNextIconMui });
export const VideoIcon = (p) => _jsx(Icon, { ...p, Component: VideoIconMui });
export const VideoOffIcon = (p) => _jsx(Icon, { ...p, Component: VideoOffIconMui });
export const MicrophoneIcon = (p) => _jsx(Icon, { ...p, Component: MicrophoneIconMui });
export const MicrophoneOffIcon = (p) => _jsx(Icon, { ...p, Component: MicrophoneOffIconMui });
export const CallEndIcon = (p) => _jsx(Icon, { ...p, Component: CallEndIconMui });
export const AccountIcon = (p) => _jsx(Icon, { ...p, Component: AccountIconMui });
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
export const Badge = ({ children, style, color, ...props }) => (_jsx(MuiBadge, { ...props, style: { color, ...style }, children: children }));
export const Card = ({ children, style, flex, ...props }) => (_jsx(MuiCard, { ...props, style: { ...flex ? { display: 'flex', flexGrow: 1 } : {}, ...style }, children: children }));
export const Paper = ({ children, style, flex, onClick, onPress, ...props }) => (_jsx(MuiPaper, { ...props, style: { ...flex ? { display: 'flex', flexGrow: 1 } : {}, ...style }, children: children }));
export const HoverPaper = ({ children, sx, disabled, baseElevation = 2, hoveredElevation = 5, ...props }) => {
    const [elevation, setElevation] = useState(baseElevation);
    return (_jsx(MuiPaper, { elevation: disabled ? baseElevation : elevation, sx: {
            cursor: !disabled ? 'pointer' : undefined,
            ...sx,
        }, onMouseLeave: () => setElevation(baseElevation), onMouseEnter: () => setElevation(hoveredElevation), ...props, children: children }));
};
export const IconButton = ({ ...props }) => (_jsx(MuiIconButton, { ...props }));
export const BottomNavigation = (p) => {
    throw new Error("Unimplemented"); // todo: implement me
};
export const TextField = ({ autoCapitalize, autoCorrect, variant, onChange, ...props }) => {
    return _jsx(MuiTextField, { variant: variant === 'flat' ? 'filled' : variant, onChange: e => onChange === null || onChange === void 0 ? void 0 : onChange(e.target.value), ...props });
};
export const KeyboardAvoidingTextField = TextField;
export const Button = ({ children, onClick, onPress, ...props }) => {
    return _jsx(MuiButton, { ...props, onClick: onClick !== null && onClick !== void 0 ? onClick : onPress, children: children });
};
export const Typography = ({ children, onClick, onPress, component = 'span', ...props }) => {
    return _jsx(MuiTypography, { onClick: onClick !== null && onClick !== void 0 ? onClick : onPress, component: component, ...props, children: children });
};
export const CircularProgress = ({ ...props }) => {
    return _jsx(MuiCircularProgress, { ...props });
};
export const LinearProgress = ({ ...props }) => {
    return _jsx(MuiLinearProgress, { ...props });
};
export const Tooltip = ({ tooltipSx, label, placement, arrow = true, open, style, children, enterDelay, enterNextDelay = enterDelay, ...props }) => {
    return (_jsx(MuiTooltip, { title: label, placement: placement, arrow: arrow, open: open, enterDelay: enterDelay, enterNextDelay: enterNextDelay, style: {
            ...placement === 'top' ? { top: 5 } : {},
            ...placement === 'left' ? { left: 5 } : {},
            ...placement === 'bottom' ? { bottom: 5 } : {},
            ...placement === 'right' ? { right: 5 } : {},
        }, ...props, componentsProps: { tooltip: { sx: tooltipSx } }, children: _jsx("span", { style: style, children: children }) }));
};
export const Avatar = ({ size, letters, style, src, ...props }) => (letters ? (_jsx(MuiAvatar, { style: size ? { height: size, width: size, ...style } : style, ...props, children: letters })) : (_jsx(MuiAvatar, { src: src, style: size ? { height: size, width: size, ...style } : style, ...props })));
export const Modal = ({ children, onClick, open, setOpen, style = defaultModalStyle, zIndex }) => (_jsx(MuiModal, { open: open, onClick: onClick, onClose: () => setOpen(false), style: { zIndex }, children: _jsx(Grid, { container: true, style: style, children: children }) }));
export const Checkbox = ({ onChange, label, ...props }) => {
    const checkbox = (_jsx(MuiCheckbox, { ...props, onChange: () => onChange === null || onChange === void 0 ? void 0 : onChange(!props.checked) }));
    if (!label)
        return checkbox;
    return (_jsx(FormControlLabel, { control: checkbox, label: label }));
};
//# sourceMappingURL=mui.js.map