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
exports.IconModal = exports.defaultModalStyle = exports.useModalIconButton = exports.DownloadFileIconButton = exports.useDownloadSecureFile = exports.ClickToDownloadFileComponent = exports.AsyncButton = exports.AsyncIconButton = exports.useAsyncAction = exports.LabeledIconButton = exports.DEFAULT_ICON_BUTTON_SIZE = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
// import DefaultIcon from '@mui/icons-material/Info';
const mui_1 = require("./mui");
const layout_1 = require("./layout");
const index_1 = require("./index");
exports.DEFAULT_ICON_BUTTON_SIZE = 25;
const LabeledIconButton = ({ Icon = () => null, label, id = undefined, ariaLabel = label, disabled = false, color = "primary", placement = 'top', onClick = console.warn, showArrow = true, padding = 5, open = undefined, size = exports.DEFAULT_ICON_BUTTON_SIZE, offsetX = 0, offsetY = 0, enterDelay = 0, enterNextDelay = enterDelay, style, }) => {
    const positionStyle = {
        position: "relative", top: offsetY, left: offsetX,
    };
    const Button = ((0, jsx_runtime_1.jsx)(mui_1.IconButton, { color: color !== 'white' ? color : undefined, "aria-label": label !== null && label !== void 0 ? label : ariaLabel, style: {
            padding,
            ...disabled ? positionStyle : {},
            ...(color === 'white' ? { color: disabled ? '#bdbdbd' : 'white' } : {}),
            ...style,
        }, onClick: onClick, id: id, disabled: disabled, children: (0, jsx_runtime_1.jsx)(Icon, { size: size, style: { fontSize: size } }) }));
    // don't include tooltip when disabled
    if (disabled)
        return Button;
    return ((0, jsx_runtime_1.jsx)(mui_1.Tooltip, { label: label, placement: placement, arrow: showArrow, open: open, enterDelay: enterDelay, enterNextDelay: enterNextDelay, style: positionStyle, children: Button }));
};
exports.LabeledIconButton = LabeledIconButton;
const CircularProgressIcon = ({ style }) => (0, jsx_runtime_1.jsx)(layout_1.Flex, { style: style, children: (0, jsx_runtime_1.jsx)(mui_1.CircularProgress, { style: style }) });
const useAsyncAction = ({ action, staysMounted = true, onSuccess, onError, onChange }) => {
    const [performingAction, setPerformingAction] = (0, react_1.useState)(false);
    const handlePerformAction = () => {
        setPerformingAction(true);
        onChange === null || onChange === void 0 ? void 0 : onChange(true);
        action()
            .then(onSuccess)
            .catch(onError !== null && onError !== void 0 ? onError : console.error)
            .finally(() => {
            if (staysMounted) {
                setPerformingAction(false);
                onChange === null || onChange === void 0 ? void 0 : onChange(false);
            }
        });
    };
    return { performingAction, handlePerformAction };
};
exports.useAsyncAction = useAsyncAction;
const AsyncIconButton = ({ Icon, ...props }) => {
    var _a, _b;
    const { performingAction, handlePerformAction } = (0, exports.useAsyncAction)(props);
    props.size = ((_a = props.size) !== null && _a !== void 0 ? _a : exports.DEFAULT_ICON_BUTTON_SIZE);
    if (props.size > 10) {
        props.size -= 5;
    } // reasonable size adjustment for default size of icon button
    return (0, jsx_runtime_1.jsx)(exports.LabeledIconButton, { ...props, disabled: (_b = props.disabled) !== null && _b !== void 0 ? _b : performingAction, onClick: handlePerformAction, Icon: performingAction
            ? () => ((0, jsx_runtime_1.jsx)(CircularProgressIcon, { style: {
                    minHeight: props.size, minWidth: props.size,
                    maxHeight: props.size, maxWidth: props.size,
                } })) : Icon });
};
exports.AsyncIconButton = AsyncIconButton;
const AsyncButton = ({ text, loadingText = text, variant, ...props }) => {
    const { performingAction, handlePerformAction } = (0, exports.useAsyncAction)(props);
    return ((0, jsx_runtime_1.jsx)(mui_1.Button, { disabled: performingAction, onClick: handlePerformAction, variant: variant, children: performingAction ? loadingText : text }));
};
exports.AsyncButton = AsyncButton;
const ClickToDownloadFileComponent = ({ secureName, onDownload, onError, children, }) => {
    const session = (0, index_1.useResolvedSession)();
    return ((0, jsx_runtime_1.jsx)(layout_1.Flex, { onClick: async () => {
            try {
                // should be cached by API so no need to optimize with client-side state
                const { downloadURL } = await session.api.files.file_download_URL({ secureName });
                onDownload(downloadURL);
            }
            catch (err) {
                onError === null || onError === void 0 ? void 0 : onError(err === null || err === void 0 ? void 0 : err.message);
            }
        }, children: children }));
};
exports.ClickToDownloadFileComponent = ClickToDownloadFileComponent;
const useDownloadSecureFile = (options) => {
    const session = (0, index_1.useResolvedSession)();
    return {
        downloadFile: async (secureName) => {
            // should be cached by API so no need to optimize with client-side state
            const { downloadURL } = await session.api.files.file_download_URL({ secureName, ...options });
            return downloadURL;
        }
    };
};
exports.useDownloadSecureFile = useDownloadSecureFile;
const DownloadFileIconButton = ({ preferInBrowser, publicURL, secureName, label = "Download File", Icon = mui_1.DownloadIcon, onDownload, onError, ...props }) => {
    const session = (0, index_1.useResolvedSession)();
    const [downloadURL, setDownloadURL] = (0, react_1.useState)(publicURL !== null && publicURL !== void 0 ? publicURL : '');
    return ((0, jsx_runtime_1.jsx)(exports.AsyncIconButton, { Icon: Icon, ...props, label: label, ariaLabel: 'download icon', action: async () => {
            var _a;
            if (downloadURL) {
                onDownload(downloadURL);
                return;
            }
            try {
                if (!secureName)
                    return;
                const { downloadURL } = await session.api.files.file_download_URL({ secureName, preferInBrowser });
                setDownloadURL(downloadURL);
                onDownload(downloadURL);
            }
            catch (err) {
                onError === null || onError === void 0 ? void 0 : onError((_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : '');
            }
        } }));
};
exports.DownloadFileIconButton = DownloadFileIconButton;
const useModalIconButton = (props) => {
    const [open, setOpen] = react_1.default.useState(false);
    return {
        open,
        setOpen,
        ...props,
    };
};
exports.useModalIconButton = useModalIconButton;
exports.defaultModalStyle = {
    backgroundColor: '#ffffff',
    marginTop: '10vh',
    marginLeft: '10vw',
    height: '80vh',
    width: '80vw',
    borderRadius: 10,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    overflowY: 'auto',
};
const IconModal = ({ open, setOpen, children, disabled, onClick, style, ModalComponent, ...props }) => {
    const defaultStyle = ModalComponent ? undefined : exports.defaultModalStyle;
    const ModalResolved = ModalComponent !== null && ModalComponent !== void 0 ? ModalComponent : mui_1.Modal;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(ModalResolved, { open: open, setOpen: setOpen, style: style !== null && style !== void 0 ? style : defaultStyle, children: children }), (0, jsx_runtime_1.jsx)(exports.LabeledIconButton, { disabled: disabled || open, ...props, onClick: e => {
                    setOpen(o => !o);
                    onClick === null || onClick === void 0 ? void 0 : onClick(e);
                } })] }));
};
exports.IconModal = IconModal;
//# sourceMappingURL=controls.js.map