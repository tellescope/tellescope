import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
// import DefaultIcon from '@mui/icons-material/Info';
import { Button, Tooltip, IconButton, CircularProgress, DownloadIcon, Modal, } from "./mui";
import { Flex, } from "./layout";
import { useResolvedSession } from './index';
export const DEFAULT_ICON_BUTTON_SIZE = 25;
export const LabeledIconButton = ({ Icon = () => null, label, id = undefined, ariaLabel = label, disabled = false, color = "primary", placement = 'top', onClick = console.warn, showArrow = true, padding = 5, open = undefined, size = DEFAULT_ICON_BUTTON_SIZE, offsetX = 0, offsetY = 0, enterDelay = 0, enterNextDelay = enterDelay, style, }) => {
    const positionStyle = {
        position: "relative", top: offsetY, left: offsetX,
    };
    const Button = (_jsx(IconButton, { color: color !== 'white' ? color : undefined, "aria-label": label !== null && label !== void 0 ? label : ariaLabel, style: {
            padding,
            ...disabled ? positionStyle : {},
            ...(color === 'white' ? { color: disabled ? '#bdbdbd' : 'white' } : {}),
            ...style,
        }, onClick: onClick, id: id, disabled: disabled, children: _jsx(Icon, { size: size, style: { fontSize: size } }) }));
    // don't include tooltip when disabled
    if (disabled)
        return Button;
    return (_jsx(Tooltip, { label: label, placement: placement, arrow: showArrow, open: open, enterDelay: enterDelay, enterNextDelay: enterNextDelay, style: positionStyle, children: Button }));
};
const CircularProgressIcon = ({ style }) => _jsx(Flex, { style: style, children: _jsx(CircularProgress, { style: style }) });
export const useAsyncAction = ({ action, staysMounted = true, onSuccess, onError, onChange }) => {
    const [performingAction, setPerformingAction] = useState(false);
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
export const AsyncIconButton = ({ Icon, ...props }) => {
    var _a, _b;
    const { performingAction, handlePerformAction } = useAsyncAction(props);
    props.size = ((_a = props.size) !== null && _a !== void 0 ? _a : DEFAULT_ICON_BUTTON_SIZE);
    if (props.size > 10) {
        props.size -= 5;
    } // reasonable size adjustment for default size of icon button
    return _jsx(LabeledIconButton, { ...props, disabled: (_b = props.disabled) !== null && _b !== void 0 ? _b : performingAction, onClick: handlePerformAction, Icon: performingAction
            ? () => (_jsx(CircularProgressIcon, { style: {
                    minHeight: props.size, minWidth: props.size,
                    maxHeight: props.size, maxWidth: props.size,
                } })) : Icon });
};
export const AsyncButton = ({ text, loadingText = text, variant, ...props }) => {
    const { performingAction, handlePerformAction } = useAsyncAction(props);
    return (_jsx(Button, { disabled: performingAction, onClick: handlePerformAction, variant: variant, children: performingAction ? loadingText : text }));
};
export const ClickToDownloadFileComponent = ({ secureName, onDownload, onError, children, }) => {
    const session = useResolvedSession();
    return (_jsx(Flex, { onClick: async () => {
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
export const useDownloadSecureFile = (options) => {
    const session = useResolvedSession();
    return {
        downloadFile: async (secureName) => {
            // should be cached by API so no need to optimize with client-side state
            const { downloadURL } = await session.api.files.file_download_URL({ secureName, ...options });
            return downloadURL;
        }
    };
};
export const DownloadFileIconButton = ({ preferInBrowser, publicURL, secureName, label = "Download File", Icon = DownloadIcon, onDownload, onError, ...props }) => {
    const session = useResolvedSession();
    const [downloadURL, setDownloadURL] = useState(publicURL !== null && publicURL !== void 0 ? publicURL : '');
    return (_jsx(AsyncIconButton, { Icon: Icon, ...props, label: label, ariaLabel: 'download icon', action: async () => {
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
export const useModalIconButton = (props) => {
    const [open, setOpen] = React.useState(false);
    return {
        open,
        setOpen,
        ...props,
    };
};
export const defaultModalStyle = {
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
export const IconModal = ({ open, setOpen, children, disabled, onClick, style, ModalComponent, ...props }) => {
    const defaultStyle = ModalComponent ? undefined : defaultModalStyle;
    const ModalResolved = ModalComponent !== null && ModalComponent !== void 0 ? ModalComponent : Modal;
    return (_jsxs(_Fragment, { children: [_jsx(ModalResolved, { open: open, setOpen: setOpen, style: style !== null && style !== void 0 ? style : defaultStyle, children: children }), _jsx(LabeledIconButton, { disabled: disabled || open, ...props, onClick: e => {
                    setOpen(o => !o);
                    onClick === null || onClick === void 0 ? void 0 : onClick(e);
                } })] }));
};
//# sourceMappingURL=controls.js.map