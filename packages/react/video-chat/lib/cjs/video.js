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
exports.ToggleBackgroundImageButton = exports.BlurToggleIcon = exports.ScreenShareIcon = exports.VideoCallNative = exports.VideoTileGrid = exports.LocalPreview = exports.useRemoteViews = exports.SelfView = exports.useJoinVideoCall = exports.useStartVideoCall = exports.WithVideo = exports.useJoinMeeting = exports.useStartAndJoinMeetingForCalendarEvent = exports.useMeetingForCalendarEvent = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const react_components_1 = require("@tellescope/react-components");
const styled_components_1 = require("styled-components");
const amazon_chime_sdk_component_library_react_1 = require("amazon-chime-sdk-component-library-react");
Object.defineProperty(exports, "VideoTileGrid", { enumerable: true, get: function () { return 
    // LocalVideo,
    amazon_chime_sdk_component_library_react_1.VideoTileGrid; } });
const index_1 = require("./index");
const amazon_chime_sdk_js_1 = require("amazon-chime-sdk-js");
const react_components_2 = require("@tellescope/react-components");
const index_2 = require("./index");
const useMeetingForCalendarEvent = (event) => {
    const { meeting } = (0, index_2.useCurrentCallContext)();
    const { startAndJoinMeeting } = (0, exports.useStartAndJoinMeetingForCalendarEvent)(event.id);
    const { joinMeeting } = (0, exports.useJoinMeeting)();
    return {
        startAndJoinMeeting,
        joinMeeting,
        meeting,
        meetingStatus: (!event.enableVideoCall
            ? 'disabled'
            : !(event.meetingId)
                ? 'waiting-room'
                : !!meeting
                    ? 'joined'
                    : 'loading')
    };
};
exports.useMeetingForCalendarEvent = useMeetingForCalendarEvent;
const useStartAndJoinMeetingForCalendarEvent = (calendarEventId) => {
    const session = (0, react_components_1.useSession)();
    const [, { updateLocalElement: updateLocalEvent }] = (0, react_components_2.useCalendarEvents)();
    const meetingManager = (0, amazon_chime_sdk_component_library_react_1.useMeetingManager)();
    const { setMeeting, setIsHost } = (0, react_1.useContext)(index_1.CurrentCallContext);
    if (!(!!setMeeting && setIsHost)) {
        throw new Error("Missing CurrentCallContext");
    }
    const startAndJoinMeeting = (0, react_1.useCallback)(async () => {
        const { meeting, host, id } = await session.api.meetings.start_meeting_for_event({ calendarEventId });
        updateLocalEvent(calendarEventId, { meetingId: id });
        setMeeting(meeting);
        const meetingSessionConfiguration = new amazon_chime_sdk_js_1.MeetingSessionConfiguration(meeting, host.info);
        await meetingManager.join(meetingSessionConfiguration); // Use the join API to create a meeting session
        await meetingManager.start(); // At this point you can let users setup their devices, or start the session immediately
        setMeeting(meeting.Meeting);
        setIsHost(true);
    }, [session, calendarEventId, updateLocalEvent, meetingManager, setMeeting, setIsHost]);
    return {
        startAndJoinMeeting,
    };
};
exports.useStartAndJoinMeetingForCalendarEvent = useStartAndJoinMeetingForCalendarEvent;
const useJoinMeeting = () => {
    const session = (0, react_components_1.useResolvedSession)();
    const meetingManager = (0, amazon_chime_sdk_component_library_react_1.useMeetingManager)();
    const { setMeeting, setIsHost } = (0, react_1.useContext)(index_1.CurrentCallContext);
    if (!(!!setMeeting && setIsHost)) {
        throw new Error("Missing CurrentCallContext");
    }
    const joinMeeting = (0, react_1.useCallback)(async (meeting) => {
        var _a;
        let attendeeInfo = (_a = meeting.attendees.find(a => a.id === session.userInfo.id)) === null || _a === void 0 ? void 0 : _a.info;
        if (!attendeeInfo) {
            const calendarEventId = meeting.calendarEventId;
            if (calendarEventId) {
                const result = await session.api.meetings.join_meeting_for_event({ calendarEventId });
                attendeeInfo = result.attendee.info;
            }
            if (!attendeeInfo) {
                console.error("Could not find attendee info for joining meeting and failed to join");
                return;
            }
        }
        const meetingSessionConfiguration = new amazon_chime_sdk_js_1.MeetingSessionConfiguration(meeting.meetingInfo, attendeeInfo);
        await meetingManager.join(meetingSessionConfiguration); // Use the join API to create a meeting session
        await meetingManager.start(); // At this point you can let users setup their devices, or start the session immediately
        setMeeting(meeting.meetingInfo.Meeting);
        setIsHost(meeting.creator === session.userInfo.id);
    }, [setMeeting, meetingManager, setMeeting, setIsHost]);
    return {
        joinMeeting,
    };
};
exports.useJoinMeeting = useJoinMeeting;
const useHandleDataMessages = () => {
    var _a;
    try {
        const session = (0, react_components_1.useResolvedSession)();
        const audioVideo = (0, amazon_chime_sdk_component_library_react_1.useAudioVideo)();
        const { muted, toggleMute } = (0, amazon_chime_sdk_component_library_react_1.useToggleLocalMute)();
        (0, react_1.useEffect)(() => {
            if (!audioVideo) {
                return;
            }
            audioVideo.realtimeSubscribeToReceiveDataMessage('Message', (data) => {
                const message = (data && data.json()) || {};
                if (message.type === 'mute' && message.userId === session.userInfo.id && !muted) {
                    toggleMute();
                }
            });
            return () => {
                audioVideo.realtimeUnsubscribeFromReceiveDataMessage('Message');
            };
        }, [audioVideo, muted, toggleMute, (_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.id]);
    }
    catch (err) {
        console.error(err);
    }
};
const WithContext = ({ children }) => {
    const [meeting, setMeeting] = (0, react_1.useState)(undefined);
    const [isHost, setIsHost] = (0, react_1.useState)(false);
    const { toggleVideo, isVideoEnabled: videoIsEnabled, tileId: localTileId } = (0, amazon_chime_sdk_component_library_react_1.useLocalVideo)();
    const { roster } = (0, amazon_chime_sdk_component_library_react_1.useRosterState)();
    const { tileId } = (0, amazon_chime_sdk_component_library_react_1.useContentShareState)();
    const { tiles } = (0, amazon_chime_sdk_component_library_react_1.useRemoteVideoTileState)();
    const { muted, toggleMute } = (0, amazon_chime_sdk_component_library_react_1.useToggleLocalMute)();
    useHandleDataMessages();
    const attendees = [];
    for (const attendeeId in roster) {
        const { externalUserId } = roster[attendeeId];
        attendees.push({ attendeeId, externalUserId: externalUserId });
    }
    return ((0, jsx_runtime_1.jsx)(index_1.CurrentCallContext.Provider, { value: {
            isHost, setIsHost,
            attendees,
            localTileId,
            videoTiles: tiles,
            shareScreenId: tileId,
            meeting,
            setMeeting,
            videoIsEnabled,
            toggleVideo,
            microphoneIsEnabled: !muted,
            toggleMicrophone: async () => toggleMute(),
        }, children: children }));
};
// const load_image_blob = async () => (
//   (await fetch('https://pathtoimage.jpeg')).blob()
// )
// export const WithVideo = ({ children }: VideoProps) => {
//   const [imageBlob, setImageBlob] = useState<Blob>()
//   useEffect(() => {
//     load_image_blob()
//     .then(setImageBlob)
//     .catch(console.error)
//   }, [])
//   return (
//     <ThemeProvider theme={darkTheme}>
//     <BackgroundReplacementProvider options={{ imageBlob }}>
//     <MeetingProvider>
//     <WithContext>
//       {children}
//     </WithContext>
//     </MeetingProvider>
//     </BackgroundReplacementProvider>
//     </ThemeProvider>
//   )
// }
const WithVideo = ({ children }) => ((0, jsx_runtime_1.jsx)(styled_components_1.ThemeProvider, { theme: amazon_chime_sdk_component_library_react_1.darkTheme, children: (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.MeetingProvider, { children: (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.BackgroundBlurProvider, { children: (0, jsx_runtime_1.jsx)(WithContext, { children: children }) }) }) }));
exports.WithVideo = WithVideo;
const useStartVideoCall = () => {
    const [starting, setStarting] = (0, react_1.useState)(false);
    const [ending, setEnding] = (0, react_1.useState)(false);
    const { meeting, setMeeting, toggleVideo, videoIsEnabled, setIsHost } = react_1.default.useContext(index_1.CurrentCallContext);
    const session = (0, react_components_1.useSession)(); // meetings can only be started by users, not endusers (for now)
    const meetingManager = (0, amazon_chime_sdk_component_library_react_1.useMeetingManager)();
    const createAndStartMeeting = async (initialAttendees) => {
        setStarting(true);
        try {
            const { id, meeting, host } = await session.api.meetings.start_meeting({ attendees: initialAttendees });
            const meetingSessionConfiguration = new amazon_chime_sdk_js_1.MeetingSessionConfiguration(meeting, host.info);
            await meetingManager.join(meetingSessionConfiguration); // Use the join API to create a meeting session
            await meetingManager.start(); // At this point you can let users setup their devices, or start the session immediately
            setMeeting(meeting.Meeting);
            setIsHost(true);
            return id;
        }
        catch (err) {
            console.error(err);
            throw err;
        }
        finally {
            setStarting(false);
        }
    };
    const addAttendees = (0, react_1.useCallback)(async (attendees) => {
        if (!meeting)
            return;
        await session.api.meetings.add_attendees_to_meeting({ id: meeting === null || meeting === void 0 ? void 0 : meeting.ExternalMeetingId, attendees });
    }, [session, meeting]);
    const endMeeting = async () => {
        if (!meeting)
            return;
        setEnding(true);
        try {
            await session.api.meetings.end_meeting({ id: meeting.ExternalMeetingId });
        }
        catch (err) {
            console.error(err);
        }
        setEnding(false);
        setMeeting(undefined);
    };
    return { starting, ending, meeting, videoIsEnabled, toggleVideo, createAndStartMeeting, addAttendees, endMeeting };
};
exports.useStartVideoCall = useStartVideoCall;
const useJoinVideoCall = (props) => {
    const { onCallEnd } = props !== null && props !== void 0 ? props : {};
    const session = (0, react_components_1.useResolvedSession)();
    const meetingManager = (0, amazon_chime_sdk_component_library_react_1.useMeetingManager)();
    const { meeting, setMeeting, toggleVideo, videoIsEnabled } = react_1.default.useContext(index_1.CurrentCallContext);
    const status = (0, amazon_chime_sdk_component_library_react_1.useMeetingStatus)();
    // meetingInfo may be meetingId as string
    const joinMeeting = async (meetingInfo, attendeeInfo) => {
        var _a, _b, _c;
        if (typeof meetingInfo == 'string') {
            const meetings = await session.api.meetings.my_meetings();
            const meeting = meetings.find(m => m.id === meetingInfo);
            meetingInfo = meeting === null || meeting === void 0 ? void 0 : meeting.meetingInfo;
            attendeeInfo = { Attendee: (_c = (_b = meeting === null || meeting === void 0 ? void 0 : (_a = meeting.attendees).find) === null || _b === void 0 ? void 0 : _b.call(_a, a => a.id === session.userInfo.id)) === null || _c === void 0 ? void 0 : _c.info };
        }
        if (!meetingInfo || typeof meetingInfo === 'string' || !attendeeInfo)
            return;
        const meetingSessionConfiguration = new amazon_chime_sdk_js_1.MeetingSessionConfiguration(meetingInfo, attendeeInfo);
        await meetingManager.join(meetingSessionConfiguration); // Use the join API to create a meeting session
        await meetingManager.start(); // At this point you can let users setup their devices, or start the session immediately
        setMeeting(meetingInfo.Meeting);
    };
    const leaveMeeting = () => {
        if (meetingManager.audioVideo) {
            meetingManager.audioVideo.stop();
            // Stop local video tile (stops sharing the video tile in the meeting)
            meetingManager.audioVideo.stopLocalVideoTile();
            // Stop a video preview that was previously started (before session starts)
            // meetingManager.audioVideo.stopVideoPreviewForVideoInput(previewVideoElement);
            // Stop the meeting session (audio and video)
            meetingManager.audioVideo && meetingManager.audioVideo.stop();
        }
        setMeeting(undefined);
    };
    (0, react_1.useEffect)(() => {
        if (!meeting)
            return;
        if (status === amazon_chime_sdk_component_library_react_1.MeetingStatus.Ended) {
            leaveMeeting();
            onCallEnd === null || onCallEnd === void 0 ? void 0 : onCallEnd();
        }
    }, [meeting, status, leaveMeeting]);
    return { meeting, videoIsEnabled: videoIsEnabled, toggleVideo, joinMeeting, leaveMeeting };
};
exports.useJoinVideoCall = useJoinVideoCall;
const SelfView = ({ style }) => (0, jsx_runtime_1.jsx)("div", { style: style, children: (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.LocalVideo, {}) });
exports.SelfView = SelfView;
const useRemoteViews = (props = {}) => {
    const { localTileId, videoTiles } = react_1.default.useContext(index_1.CurrentCallContext);
    const nonLocal = videoTiles.filter(v => v !== localTileId);
    return nonLocal.map(tileId => (0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.RemoteVideo, { style: props.style, tileId: tileId }, tileId));
};
exports.useRemoteViews = useRemoteViews;
class SwappableLogger {
    constructor(inner) {
        this.inner = inner;
    }
    debug(debugFunction) {
        this.inner.debug(debugFunction);
    }
    info(msg) {
        this.inner.info(msg);
    }
    error(msg) {
        this.inner.error(msg);
    }
    warn(msg) {
        this.inner.warn(msg);
    }
    setLogLevel(level) {
        this.inner.setLogLevel(level);
    }
    getLogLevel() {
        return this.inner.getLogLevel();
    }
}
const PREVIEW_ELEMENT_ID = 'video-preview';
const defaultPreviewStyle = {
    width: 400,
    minHeight: 200,
    height: 'auto',
    maxHeight: 600,
    backgroundColor: '#f0f0f0'
};
const LocalPreview = ({ style = defaultPreviewStyle }) => {
    (0, react_1.useEffect)(() => {
        const videoElement = document.getElementById(PREVIEW_ELEMENT_ID);
        if (!videoElement)
            return;
        const deviceController = new amazon_chime_sdk_js_1.DefaultDeviceController(new SwappableLogger(new amazon_chime_sdk_js_1.ConsoleLogger('SDK', amazon_chime_sdk_js_1.LogLevel.WARN)), { enableWebAudio: true });
        //List the video device list
        deviceController.listVideoInputDevices()
            .then(deviceList => {
            //Choose video device
            deviceController.startVideoInput(deviceList[0].deviceId)
                .then(() => {
                deviceController.startVideoPreviewForVideoInput(videoElement);
            })
                .catch(console.error);
        })
            .catch(console.error);
        // disconnect camera 
        return () => {
            deviceController.destroy();
        };
    }, []);
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: (0, jsx_runtime_1.jsx)("video", { id: PREVIEW_ELEMENT_ID, style: style }) }));
};
exports.LocalPreview = LocalPreview;
// unimplemented for web
const VideoCallNative = () => (null);
exports.VideoCallNative = VideoCallNative;
const ScreenShareIcon = () => ((0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.ContentShareControl, { iconTitle: "Screen Share", label: "Share Screen" }));
exports.ScreenShareIcon = ScreenShareIcon;
const BlurToggleIcon = () => ((0, jsx_runtime_1.jsx)(amazon_chime_sdk_component_library_react_1.VideoInputBackgroundBlurControl, {}));
exports.BlurToggleIcon = BlurToggleIcon;
const ToggleBackgroundImageButton = () => {
    const meetingManager = (0, amazon_chime_sdk_component_library_react_1.useMeetingManager)();
    const { selectedDevice } = (0, amazon_chime_sdk_component_library_react_1.useVideoInputs)();
    const [isVideoTransformCheckBoxOn, setisVideoTransformCheckBoxOn] = (0, react_1.useState)(false);
    const { isBackgroundReplacementSupported, createBackgroundReplacementDevice } = (0, amazon_chime_sdk_component_library_react_1.useBackgroundReplacement)();
    (0, react_1.useEffect)(() => {
        async function toggleBackgroundReplacement() {
            try {
                let current = selectedDevice;
                if (isVideoTransformCheckBoxOn) {
                    current = await createBackgroundReplacementDevice(selectedDevice);
                }
                else {
                    if ((0, amazon_chime_sdk_js_1.isVideoTransformDevice)(selectedDevice)) {
                        let intrinsicDevice = await selectedDevice.intrinsicDevice();
                        selectedDevice.stop();
                        current = intrinsicDevice;
                    }
                }
                await meetingManager.startVideoInputDevice(current);
            }
            catch (error) {
                // Handle device selection failure here
                console.error('Failed to toggle BackgroundReplacement');
            }
        }
        toggleBackgroundReplacement();
    }, [isVideoTransformCheckBoxOn]);
    const onClick = () => {
        setisVideoTransformCheckBoxOn((current) => !current);
    };
    return ((0, jsx_runtime_1.jsx)("div", { children: isBackgroundReplacementSupported && ((0, jsx_runtime_1.jsx)("button", { onClick: onClick, children: (0, amazon_chime_sdk_js_1.isVideoTransformDevice)(selectedDevice)
                ? 'Background Replacement Enabled'
                : 'Enable Background Replacement' })) }));
};
exports.ToggleBackgroundImageButton = ToggleBackgroundImageButton;
//# sourceMappingURL=video.js.map