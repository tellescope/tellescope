"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwilioControlBar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const material_1 = require("@mui/material");
const icons_material_1 = require("@mui/icons-material");
const TwilioVideoContext_1 = require("./TwilioVideoContext");
const BackgroundEffectSelector_1 = require("./BackgroundEffectSelector");
const TwilioControlBar = ({ onLeave, onEndForAll, style, showScreenShare: showScreenShareProp = true, }) => {
    const { isVideoEnabled, isAudioEnabled, isScreenSharing, backgroundEffect, isBackgroundEffectSupported, isImageBackgroundAvailable, isEffectLoading, toggleVideo, toggleAudio, toggleScreenShare, setBackgroundEffect, disconnect, isHost, room, } = (0, TwilioVideoContext_1.useTwilioVideo)();
    const [shareDialogOpen, setShareDialogOpen] = (0, react_1.useState)(false);
    const [shareAudio, setShareAudio] = (0, react_1.useState)(true);
    const handleScreenShareClick = () => {
        if (isScreenSharing) {
            // Already sharing — stop immediately, no dialog
            toggleScreenShare();
        }
        else {
            setShareDialogOpen(true);
        }
    };
    const handleConfirmShare = () => {
        // This click is a user gesture, so getDisplayMedia is allowed
        toggleScreenShare({ shareAudio });
        setShareDialogOpen(false);
    };
    const handleLeave = () => {
        disconnect();
        onLeave === null || onLeave === void 0 ? void 0 : onLeave();
    };
    const handleEndForAll = () => {
        onEndForAll === null || onEndForAll === void 0 ? void 0 : onEndForAll();
        disconnect();
    };
    const supportsScreenShare = typeof navigator !== 'undefined'
        && navigator.mediaDevices
        && typeof navigator.mediaDevices.getDisplayMedia === 'function';
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)(material_1.Box, { sx: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 2,
                    backgroundColor: '#1a1a1a',
                    padding: '12px 24px',
                    ...style,
                }, children: [(0, jsx_runtime_1.jsx)(material_1.IconButton, { onClick: toggleAudio, sx: {
                            color: isAudioEnabled ? 'white' : '#ff4444',
                            '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.1)',
                            },
                        }, children: isAudioEnabled ? (0, jsx_runtime_1.jsx)(icons_material_1.Mic, {}) : (0, jsx_runtime_1.jsx)(icons_material_1.MicOff, {}) }), (0, jsx_runtime_1.jsx)(material_1.IconButton, { onClick: toggleVideo, sx: {
                            color: isVideoEnabled ? 'white' : '#ff4444',
                            '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.1)',
                            },
                        }, children: isVideoEnabled ? (0, jsx_runtime_1.jsx)(icons_material_1.Videocam, {}) : (0, jsx_runtime_1.jsx)(icons_material_1.VideocamOff, {}) }), isBackgroundEffectSupported && ((0, jsx_runtime_1.jsx)(BackgroundEffectSelector_1.BackgroundEffectSelector, { effect: backgroundEffect, setEffect: setBackgroundEffect, isImageAvailable: isImageBackgroundAvailable, isLoading: isEffectLoading })), showScreenShareProp && supportsScreenShare && ((0, jsx_runtime_1.jsx)(material_1.IconButton, { onClick: handleScreenShareClick, disabled: !room, sx: {
                            color: isScreenSharing ? '#4caf50' : 'white',
                            '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.1)',
                            },
                            '&.Mui-disabled': {
                                color: 'rgba(255,255,255,0.3)',
                            },
                        }, children: isScreenSharing ? (0, jsx_runtime_1.jsx)(icons_material_1.StopScreenShare, {}) : (0, jsx_runtime_1.jsx)(icons_material_1.ScreenShare, {}) })), (0, jsx_runtime_1.jsx)(material_1.IconButton, { onClick: handleLeave, sx: {
                            backgroundColor: '#ff4444',
                            color: 'white',
                            '&:hover': {
                                backgroundColor: '#cc3333',
                            },
                        }, children: (0, jsx_runtime_1.jsx)(icons_material_1.CallEnd, {}) }), isHost && onEndForAll && ((0, jsx_runtime_1.jsx)(material_1.Button, { variant: "outlined", onClick: handleEndForAll, sx: {
                            color: 'white',
                            borderColor: 'white',
                            marginLeft: 2,
                            '&:hover': {
                                borderColor: '#ff4444',
                                color: '#ff4444',
                            },
                        }, children: "End For All" }))] }), (0, jsx_runtime_1.jsxs)(material_1.Dialog, { open: shareDialogOpen, onClose: () => setShareDialogOpen(false), children: [(0, jsx_runtime_1.jsx)(material_1.DialogTitle, { children: "Share your screen" }), (0, jsx_runtime_1.jsx)(material_1.DialogContent, { children: (0, jsx_runtime_1.jsx)(material_1.FormControlLabel, { control: ((0, jsx_runtime_1.jsx)(material_1.Checkbox, { checked: shareAudio, onChange: e => setShareAudio(e.target.checked) })), label: "Also share audio" }) }), (0, jsx_runtime_1.jsxs)(material_1.DialogActions, { children: [(0, jsx_runtime_1.jsx)(material_1.Button, { onClick: () => setShareDialogOpen(false), children: "Cancel" }), (0, jsx_runtime_1.jsx)(material_1.Button, { variant: "contained", onClick: handleConfirmShare, children: "Share" })] })] })] }));
};
exports.TwilioControlBar = TwilioControlBar;
//# sourceMappingURL=TwilioControls.js.map