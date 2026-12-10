import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import React, { useCallback, useContext, useState, useEffect } from "react";
import { useResolvedSession, useSession, } from "@tellescope/react-components";
import { ThemeProvider } from 'styled-components';
import { MeetingProvider, darkTheme, useContentShareState, 
// LocalVideo,
VideoTileGrid, 
// VideoGrid,
// VideoTile,
// PreviewVideo,
RemoteVideo, 
// useAttendeeAudioStatus,
LocalVideo, useLocalVideo, useMeetingManager, useRosterState, useRemoteVideoTileState, useToggleLocalMute, useMeetingStatus, MeetingStatus, ContentShareControl, VideoInputBackgroundBlurControl, 
// CameraSelection,
useVideoInputs, useBackgroundReplacement, useAudioVideo, BackgroundBlurProvider,
// useRemoteVideoTileState,
// useContentShareControls, // screen sharing
 } from 'amazon-chime-sdk-component-library-react';
import { CurrentCallContext, } from "./index";
import { ConsoleLogger, DefaultDeviceController, isVideoTransformDevice, LogLevel, MeetingSessionConfiguration } from "amazon-chime-sdk-js";
import { useCalendarEvents } from "@tellescope/react-components";
import { useCurrentCallContext } from "./index";
export const useMeetingForCalendarEvent = (event) => {
    const { meeting } = useCurrentCallContext();
    const { startAndJoinMeeting } = useStartAndJoinMeetingForCalendarEvent(event.id);
    const { joinMeeting } = useJoinMeeting();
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
export const useStartAndJoinMeetingForCalendarEvent = (calendarEventId) => {
    const session = useSession();
    const [, { updateLocalElement: updateLocalEvent }] = useCalendarEvents();
    const meetingManager = useMeetingManager();
    const { setMeeting, setIsHost } = useContext(CurrentCallContext);
    if (!(!!setMeeting && setIsHost)) {
        throw new Error("Missing CurrentCallContext");
    }
    const startAndJoinMeeting = useCallback(async () => {
        const { meeting, host, id } = await session.api.meetings.start_meeting_for_event({ calendarEventId });
        updateLocalEvent(calendarEventId, { meetingId: id });
        setMeeting(meeting);
        const meetingSessionConfiguration = new MeetingSessionConfiguration(meeting, host.info);
        await meetingManager.join(meetingSessionConfiguration); // Use the join API to create a meeting session
        await meetingManager.start(); // At this point you can let users setup their devices, or start the session immediately
        setMeeting(meeting.Meeting);
        setIsHost(true);
    }, [session, calendarEventId, updateLocalEvent, meetingManager, setMeeting, setIsHost]);
    return {
        startAndJoinMeeting,
    };
};
export const useJoinMeeting = () => {
    const session = useResolvedSession();
    const meetingManager = useMeetingManager();
    const { setMeeting, setIsHost } = useContext(CurrentCallContext);
    if (!(!!setMeeting && setIsHost)) {
        throw new Error("Missing CurrentCallContext");
    }
    const joinMeeting = useCallback(async (meeting) => {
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
        const meetingSessionConfiguration = new MeetingSessionConfiguration(meeting.meetingInfo, attendeeInfo);
        await meetingManager.join(meetingSessionConfiguration); // Use the join API to create a meeting session
        await meetingManager.start(); // At this point you can let users setup their devices, or start the session immediately
        setMeeting(meeting.meetingInfo.Meeting);
        setIsHost(meeting.creator === session.userInfo.id);
    }, [setMeeting, meetingManager, setMeeting, setIsHost]);
    return {
        joinMeeting,
    };
};
const useHandleDataMessages = () => {
    var _a;
    try {
        const session = useResolvedSession();
        const audioVideo = useAudioVideo();
        const { muted, toggleMute } = useToggleLocalMute();
        useEffect(() => {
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
    const [meeting, setMeeting] = useState(undefined);
    const [isHost, setIsHost] = useState(false);
    const { toggleVideo, isVideoEnabled: videoIsEnabled, tileId: localTileId } = useLocalVideo();
    const { roster } = useRosterState();
    const { tileId } = useContentShareState();
    const { tiles } = useRemoteVideoTileState();
    const { muted, toggleMute } = useToggleLocalMute();
    useHandleDataMessages();
    const attendees = [];
    for (const attendeeId in roster) {
        const { externalUserId } = roster[attendeeId];
        attendees.push({ attendeeId, externalUserId: externalUserId });
    }
    return (_jsx(CurrentCallContext.Provider, { value: {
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
export const WithVideo = ({ children }) => (_jsx(ThemeProvider, { theme: darkTheme, children: _jsx(MeetingProvider, { children: _jsx(BackgroundBlurProvider, { children: _jsx(WithContext, { children: children }) }) }) }));
export const useStartVideoCall = () => {
    const [starting, setStarting] = useState(false);
    const [ending, setEnding] = useState(false);
    const { meeting, setMeeting, toggleVideo, videoIsEnabled, setIsHost } = React.useContext(CurrentCallContext);
    const session = useSession(); // meetings can only be started by users, not endusers (for now)
    const meetingManager = useMeetingManager();
    const createAndStartMeeting = async (initialAttendees) => {
        setStarting(true);
        try {
            const { id, meeting, host } = await session.api.meetings.start_meeting({ attendees: initialAttendees });
            const meetingSessionConfiguration = new MeetingSessionConfiguration(meeting, host.info);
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
    const addAttendees = useCallback(async (attendees) => {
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
export const useJoinVideoCall = (props) => {
    const { onCallEnd } = props !== null && props !== void 0 ? props : {};
    const session = useResolvedSession();
    const meetingManager = useMeetingManager();
    const { meeting, setMeeting, toggleVideo, videoIsEnabled } = React.useContext(CurrentCallContext);
    const status = useMeetingStatus();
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
        const meetingSessionConfiguration = new MeetingSessionConfiguration(meetingInfo, attendeeInfo);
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
    useEffect(() => {
        if (!meeting)
            return;
        if (status === MeetingStatus.Ended) {
            leaveMeeting();
            onCallEnd === null || onCallEnd === void 0 ? void 0 : onCallEnd();
        }
    }, [meeting, status, leaveMeeting]);
    return { meeting, videoIsEnabled: videoIsEnabled, toggleVideo, joinMeeting, leaveMeeting };
};
export const SelfView = ({ style }) => _jsx("div", { style: style, children: _jsx(LocalVideo, {}) });
export const useRemoteViews = (props = {}) => {
    const { localTileId, videoTiles } = React.useContext(CurrentCallContext);
    const nonLocal = videoTiles.filter(v => v !== localTileId);
    return nonLocal.map(tileId => _jsx(RemoteVideo, { style: props.style, tileId: tileId }, tileId));
};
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
export const LocalPreview = ({ style = defaultPreviewStyle }) => {
    useEffect(() => {
        const videoElement = document.getElementById(PREVIEW_ELEMENT_ID);
        if (!videoElement)
            return;
        const deviceController = new DefaultDeviceController(new SwappableLogger(new ConsoleLogger('SDK', LogLevel.WARN)), { enableWebAudio: true });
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
    return (_jsx(_Fragment, { children: _jsx("video", { id: PREVIEW_ELEMENT_ID, style: style }) }));
};
export { VideoTileGrid };
// unimplemented for web
export const VideoCallNative = () => (null);
export const ScreenShareIcon = () => (_jsx(ContentShareControl, { iconTitle: "Screen Share", label: "Share Screen" }));
export const BlurToggleIcon = () => (_jsx(VideoInputBackgroundBlurControl, {}));
export const ToggleBackgroundImageButton = () => {
    const meetingManager = useMeetingManager();
    const { selectedDevice } = useVideoInputs();
    const [isVideoTransformCheckBoxOn, setisVideoTransformCheckBoxOn] = useState(false);
    const { isBackgroundReplacementSupported, createBackgroundReplacementDevice } = useBackgroundReplacement();
    useEffect(() => {
        async function toggleBackgroundReplacement() {
            try {
                let current = selectedDevice;
                if (isVideoTransformCheckBoxOn) {
                    current = await createBackgroundReplacementDevice(selectedDevice);
                }
                else {
                    if (isVideoTransformDevice(selectedDevice)) {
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
    return (_jsx("div", { children: isBackgroundReplacementSupported && (_jsx("button", { onClick: onClick, children: isVideoTransformDevice(selectedDevice)
                ? 'Background Replacement Enabled'
                : 'Enable Background Replacement' })) }));
};
//# sourceMappingURL=video.js.map