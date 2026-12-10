import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Box, IconButton, Button, Dialog, DialogTitle, DialogContent, DialogActions, FormControlLabel, Checkbox, } from '@mui/material';
import { Mic as MicIcon, MicOff as MicOffIcon, Videocam as VideocamIcon, VideocamOff as VideocamOffIcon, CallEnd as CallEndIcon, ScreenShare as ScreenShareIcon, StopScreenShare as StopScreenShareIcon, } from '@mui/icons-material';
import { useTwilioVideo } from './TwilioVideoContext';
import { BackgroundEffectSelector } from './BackgroundEffectSelector';
export const TwilioControlBar = ({ onLeave, onEndForAll, style, showScreenShare: showScreenShareProp = true, }) => {
    const { isVideoEnabled, isAudioEnabled, isScreenSharing, backgroundEffect, isBackgroundEffectSupported, isImageBackgroundAvailable, isEffectLoading, toggleVideo, toggleAudio, toggleScreenShare, setBackgroundEffect, disconnect, isHost, room, } = useTwilioVideo();
    const [shareDialogOpen, setShareDialogOpen] = useState(false);
    const [shareAudio, setShareAudio] = useState(true);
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
    return (_jsxs(_Fragment, { children: [_jsxs(Box, { sx: {
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 2,
                    backgroundColor: '#1a1a1a',
                    padding: '12px 24px',
                    ...style,
                }, children: [_jsx(IconButton, { onClick: toggleAudio, sx: {
                            color: isAudioEnabled ? 'white' : '#ff4444',
                            '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.1)',
                            },
                        }, children: isAudioEnabled ? _jsx(MicIcon, {}) : _jsx(MicOffIcon, {}) }), _jsx(IconButton, { onClick: toggleVideo, sx: {
                            color: isVideoEnabled ? 'white' : '#ff4444',
                            '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.1)',
                            },
                        }, children: isVideoEnabled ? _jsx(VideocamIcon, {}) : _jsx(VideocamOffIcon, {}) }), isBackgroundEffectSupported && (_jsx(BackgroundEffectSelector, { effect: backgroundEffect, setEffect: setBackgroundEffect, isImageAvailable: isImageBackgroundAvailable, isLoading: isEffectLoading })), showScreenShareProp && supportsScreenShare && (_jsx(IconButton, { onClick: handleScreenShareClick, disabled: !room, sx: {
                            color: isScreenSharing ? '#4caf50' : 'white',
                            '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.1)',
                            },
                            '&.Mui-disabled': {
                                color: 'rgba(255,255,255,0.3)',
                            },
                        }, children: isScreenSharing ? _jsx(StopScreenShareIcon, {}) : _jsx(ScreenShareIcon, {}) })), _jsx(IconButton, { onClick: handleLeave, sx: {
                            backgroundColor: '#ff4444',
                            color: 'white',
                            '&:hover': {
                                backgroundColor: '#cc3333',
                            },
                        }, children: _jsx(CallEndIcon, {}) }), isHost && onEndForAll && (_jsx(Button, { variant: "outlined", onClick: handleEndForAll, sx: {
                            color: 'white',
                            borderColor: 'white',
                            marginLeft: 2,
                            '&:hover': {
                                borderColor: '#ff4444',
                                color: '#ff4444',
                            },
                        }, children: "End For All" }))] }), _jsxs(Dialog, { open: shareDialogOpen, onClose: () => setShareDialogOpen(false), children: [_jsx(DialogTitle, { children: "Share your screen" }), _jsx(DialogContent, { children: _jsx(FormControlLabel, { control: (_jsx(Checkbox, { checked: shareAudio, onChange: e => setShareAudio(e.target.checked) })), label: "Also share audio" }) }), _jsxs(DialogActions, { children: [_jsx(Button, { onClick: () => setShareDialogOpen(false), children: "Cancel" }), _jsx(Button, { variant: "contained", onClick: handleConfirmShare, children: "Share" })] })] })] }));
};
//# sourceMappingURL=TwilioControls.js.map