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
exports.ControlBar = exports.LeaveMeeting = exports.EndMeeting = exports.MicrophoneToggle = exports.VideoToggle = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
// components that work with web or native
const react_1 = __importStar(require("react"));
const react_components_1 = require("@tellescope/react-components");
const video_shared_1 = require("./video_shared");
const video_1 = require("./video");
const _1 = require(".");
const amazon_chime_sdk_component_library_react_1 = require("amazon-chime-sdk-component-library-react");
const amazon_chime_sdk_js_1 = require("amazon-chime-sdk-js");
const DEFAULT_BUTTON_SIZE = 30;
const VideoToggle = ({ size = DEFAULT_BUTTON_SIZE }) => {
    const { toggleVideo, videoIsEnabled } = react_1.default.useContext(video_shared_1.CurrentCallContext);
    return ((0, jsx_runtime_1.jsx)(react_components_1.LabeledIconButton, { color: "white", size: size, Icon: videoIsEnabled ? react_components_1.VideoIcon : react_components_1.VideoOffIcon, onClick: toggleVideo, label: videoIsEnabled ? "Turn Camera Off" : "Turn Camera On" }));
};
exports.VideoToggle = VideoToggle;
const MicrophoneToggle = ({ size = DEFAULT_BUTTON_SIZE }) => {
    const { microphoneIsEnabled, toggleMicrophone } = react_1.default.useContext(video_shared_1.CurrentCallContext);
    return ((0, jsx_runtime_1.jsx)(react_components_1.LabeledIconButton, { color: "white", size: size, Icon: microphoneIsEnabled ? react_components_1.MicrophoneIcon : react_components_1.MicrophoneOffIcon, onClick: toggleMicrophone, label: microphoneIsEnabled ? "Turn Microphone Off" : "Turn Microphone On" }));
};
exports.MicrophoneToggle = MicrophoneToggle;
// ends meeting if host, otherwise leaves meeting
const EndMeeting = ({ size = DEFAULT_BUTTON_SIZE, onLeave }) => {
    const { endMeeting } = (0, video_1.useStartVideoCall)();
    return ((0, jsx_runtime_1.jsx)(react_components_1.Button, { variant: "outlined", style: { width: 200, color: 'white', borderColor: 'white' }, onClick: () => {
            onLeave === null || onLeave === void 0 ? void 0 : onLeave();
            endMeeting();
        }, children: "End Meeting for All" }));
};
exports.EndMeeting = EndMeeting;
const LeaveMeeting = ({ onLeave, size = DEFAULT_BUTTON_SIZE }) => {
    const { leaveMeeting } = (0, _1.useJoinVideoCall)();
    return ((0, jsx_runtime_1.jsx)(react_components_1.LabeledIconButton, { size: size, Icon: react_components_1.CallEndIcon, label: "Leave Meeting", color: "white", onClick: () => {
            leaveMeeting();
            onLeave === null || onLeave === void 0 ? void 0 : onLeave();
        } }));
};
exports.LeaveMeeting = LeaveMeeting;
const useToggleBlur = () => {
    const meetingManager = (0, amazon_chime_sdk_component_library_react_1.useMeetingManager)();
    const { selectedDevice } = (0, amazon_chime_sdk_component_library_react_1.useVideoInputs)();
    const { isBackgroundBlurSupported, createBackgroundBlurDevice } = (0, amazon_chime_sdk_component_library_react_1.useBackgroundBlur)();
    const [isVideoTransformCheckBoxOn, setisVideoTransformCheckBoxOn] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        async function toggleBackgroundBlur() {
            try {
                let current = selectedDevice;
                if (isVideoTransformCheckBoxOn) {
                    current = await createBackgroundBlurDevice(selectedDevice);
                }
                else {
                    if ((0, amazon_chime_sdk_js_1.isVideoTransformDevice)(selectedDevice)) {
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
    const toggleBlur = (0, react_1.useCallback)(() => setisVideoTransformCheckBoxOn((current) => !current), []);
    return {
        blurIsActive: isVideoTransformCheckBoxOn,
        isBackgroundBlurSupported,
        toggleBlur,
    };
};
const ControlBar = ({ autoCamera, onLeave, style, spacing = 15, size, showEndMeeting, showScreenShare, showBlurToggle }) => {
    const { isHost } = react_1.default.useContext(video_shared_1.CurrentCallContext);
    const { leaveMeeting } = (0, _1.useJoinVideoCall)();
    const { toggleVideo, videoIsEnabled: cameraActive } = react_1.default.useContext(video_shared_1.CurrentCallContext);
    const { devices, selectedDevice } = (0, amazon_chime_sdk_component_library_react_1.useVideoInputs)();
    const { selectVideoInputDevice } = (0, amazon_chime_sdk_component_library_react_1.useMeetingManager)();
    const [restartVideo, setRestartVideo] = (0, react_1.useState)(2);
    (0, react_1.useEffect)(() => {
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
    const startCameraRef = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(() => {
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
        icon: cameraActive ? (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.Camera, {}) : (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.Camera, { disabled: true }),
        isSelected: true,
        popOver: ([
            ...(isBackgroundBlurSupported ?
                [{
                        onClick: toggleBlur,
                        children: ((0, jsx_runtime_1.jsx)("span", { style: { fontWeight: blurIsActive ? 'bold' : undefined }, children: blurIsActive ? "Disable Blur" : "Blur Background" }))
                    }]
                : []),
            ...devices.map(d => ({
                onClick: () => {
                    selectVideoInputDevice(d.deviceId);
                    if (cameraActive) {
                        setRestartVideo(0);
                    }
                },
                children: ((0, jsx_runtime_1.jsx)("span", { style: { fontWeight: (selectedDevice === null || selectedDevice === void 0 ? void 0 : selectedDevice.toString()) === d.deviceId ? 'bold' : undefined }, children: d.label }))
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
        icon: (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.Phone, {}),
        onClick: leaveMeeting,
        label: 'Leave',
    };
    return ((0, jsx_runtime_1.jsxs)(amazon_chime_sdk_component_library_react_1.ControlBar, { showLabels: true, layout: "bottom", css: "position: absolute;", style: style, children: [(0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.AudioInputControl, {}), (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.AudioOutputControl, {}), (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.ControlBarButton, { ...cameraButtonProps }), showScreenShare && (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.ContentShareControl, { iconTitle: "Screen", label: "Share" }), (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.ControlBarButton, { ...hangUpButtonProps }), (isHost || showEndMeeting) &&
                (0, jsx_runtime_1.jsx)(react_components_1.Flex, { style: { marginLeft: 30, marginRight: 20 }, children: (0, jsx_runtime_1.jsx)(exports.EndMeeting, { size: size, onLeave: onLeave }) })] }));
};
exports.ControlBar = ControlBar;
//# sourceMappingURL=controls.js.map