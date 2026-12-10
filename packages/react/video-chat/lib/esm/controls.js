import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// components that work with web or native
import React, { useCallback, useEffect, useRef, useState } from "react";
import { VideoIcon, VideoOffIcon, MicrophoneIcon, MicrophoneOffIcon, CallEndIcon, LabeledIconButton, Flex, Button, } from "@tellescope/react-components";
import { CurrentCallContext } from "./video_shared";
import { useStartVideoCall } from "./video";
import { useJoinVideoCall } from ".";
import { AudioInputControl, AudioOutputControl, ControlBar as BaseControlBar, Camera, ContentShareControl, ControlBarButton, Phone, useBackgroundBlur, useMeetingManager, useVideoInputs } from "amazon-chime-sdk-component-library-react";
import { isVideoTransformDevice } from "amazon-chime-sdk-js";
const DEFAULT_BUTTON_SIZE = 30;
export const VideoToggle = ({ size = DEFAULT_BUTTON_SIZE }) => {
    const { toggleVideo, videoIsEnabled } = React.useContext(CurrentCallContext);
    return (_jsx(LabeledIconButton, { color: "white", size: size, Icon: videoIsEnabled ? VideoIcon : VideoOffIcon, onClick: toggleVideo, label: videoIsEnabled ? "Turn Camera Off" : "Turn Camera On" }));
};
export const MicrophoneToggle = ({ size = DEFAULT_BUTTON_SIZE }) => {
    const { microphoneIsEnabled, toggleMicrophone } = React.useContext(CurrentCallContext);
    return (_jsx(LabeledIconButton, { color: "white", size: size, Icon: microphoneIsEnabled ? MicrophoneIcon : MicrophoneOffIcon, onClick: toggleMicrophone, label: microphoneIsEnabled ? "Turn Microphone Off" : "Turn Microphone On" }));
};
// ends meeting if host, otherwise leaves meeting
export const EndMeeting = ({ size = DEFAULT_BUTTON_SIZE, onLeave }) => {
    const { endMeeting } = useStartVideoCall();
    return (_jsx(Button, { variant: "outlined", style: { width: 200, color: 'white', borderColor: 'white' }, onClick: () => {
            onLeave === null || onLeave === void 0 ? void 0 : onLeave();
            endMeeting();
        }, children: "End Meeting for All" }));
};
export const LeaveMeeting = ({ onLeave, size = DEFAULT_BUTTON_SIZE }) => {
    const { leaveMeeting } = useJoinVideoCall();
    return (_jsx(LabeledIconButton, { size: size, Icon: CallEndIcon, label: "Leave Meeting", color: "white", onClick: () => {
            leaveMeeting();
            onLeave === null || onLeave === void 0 ? void 0 : onLeave();
        } }));
};
const useToggleBlur = () => {
    const meetingManager = useMeetingManager();
    const { selectedDevice } = useVideoInputs();
    const { isBackgroundBlurSupported, createBackgroundBlurDevice } = useBackgroundBlur();
    const [isVideoTransformCheckBoxOn, setisVideoTransformCheckBoxOn] = useState(false);
    useEffect(() => {
        async function toggleBackgroundBlur() {
            try {
                let current = selectedDevice;
                if (isVideoTransformCheckBoxOn) {
                    current = await createBackgroundBlurDevice(selectedDevice);
                }
                else {
                    if (isVideoTransformDevice(selectedDevice)) {
                        current = await selectedDevice.intrinsicDevice();
                    }
                }
                await meetingManager.startVideoInputDevice(current);
            }
            catch (error) {
                // Handle device selection failure here
                console.error('Failed to toggle Background Blur');
            }
        }
        toggleBackgroundBlur();
        // eslint-disable-next-line
    }, [isVideoTransformCheckBoxOn]);
    const toggleBlur = useCallback(() => setisVideoTransformCheckBoxOn((current) => !current), []);
    return {
        blurIsActive: isVideoTransformCheckBoxOn,
        isBackgroundBlurSupported,
        toggleBlur,
    };
};
export const ControlBar = ({ autoCamera, onLeave, style, spacing = 15, size, showEndMeeting, showScreenShare, showBlurToggle }) => {
    const { isHost } = React.useContext(CurrentCallContext);
    const { leaveMeeting } = useJoinVideoCall();
    const { toggleVideo, videoIsEnabled: cameraActive } = React.useContext(CurrentCallContext);
    const { devices, selectedDevice } = useVideoInputs();
    const { selectVideoInputDevice } = useMeetingManager();
    const [restartVideo, setRestartVideo] = useState(2);
    useEffect(() => {
        if (restartVideo >= 2)
            return;
        const t = setTimeout(() => {
            toggleVideo();
            setRestartVideo(r => r + 1);
        }, 500);
        return () => { clearTimeout(t); };
    }, [restartVideo, toggleVideo]);
    const { blurIsActive, isBackgroundBlurSupported, toggleBlur } = useToggleBlur();
    // const { backgroundIsActive, isBackgroundReplacementSupported, toggleBackground } = useToggleReplacement()
    const startCameraRef = useRef(false);
    useEffect(() => {
        if (startCameraRef.current)
            return;
        startCameraRef.current = true;
        if (!autoCamera)
            return;
        if (cameraActive)
            return;
        toggleVideo();
    }, [autoCamera, cameraActive, toggleVideo]);
    const cameraButtonProps = {
        icon: cameraActive ? _jsx(Camera, {}) : _jsx(Camera, { disabled: true }),
        isSelected: true,
        popOver: ([
            ...(isBackgroundBlurSupported ?
                [{
                        onClick: toggleBlur,
                        children: (_jsx("span", { style: { fontWeight: blurIsActive ? 'bold' : undefined }, children: blurIsActive ? "Disable Blur" : "Blur Background" }))
                    }]
                : []),
            ...devices.map(d => ({
                onClick: () => {
                    selectVideoInputDevice(d.deviceId);
                    if (cameraActive) {
                        setRestartVideo(0);
                    }
                },
                children: (_jsx("span", { style: { fontWeight: (selectedDevice === null || selectedDevice === void 0 ? void 0 : selectedDevice.toString()) === d.deviceId ? 'bold' : undefined }, children: d.label }))
            })),
            // ...(
            //   isBackgroundReplacementSupported ? 
            //     [{
            //       onClick: toggleBackground,
            //       children: (
            //         <span style={{ fontWeight: backgroundIsActive ? 'bold' : undefined}}>
            //           {backgroundIsActive ? "Remove Background Image" : "Use Background Image"}
            //         </span>
            //       )
            //     }] 
            //     : []
            // ),
        ]),
        onClick: toggleVideo,
        label: 'Camera',
    };
    const hangUpButtonProps = {
        icon: _jsx(Phone, {}),
        onClick: leaveMeeting,
        label: 'Leave',
    };
    return (_jsxs(BaseControlBar, { showLabels: true, layout: "bottom", css: "position: absolute;", style: style, children: [_jsx(AudioInputControl, {}), _jsx(AudioOutputControl, {}), _jsx(ControlBarButton, { ...cameraButtonProps }), showScreenShare && _jsx(ContentShareControl, { iconTitle: "Screen", label: "Share" }), _jsx(ControlBarButton, { ...hangUpButtonProps }), (isHost || showEndMeeting) &&
                _jsx(Flex, { style: { marginLeft: 30, marginRight: 20 }, children: _jsx(EndMeeting, { size: size, onLeave: onLeave }) })] }));
};
//# sourceMappingURL=controls.js.map