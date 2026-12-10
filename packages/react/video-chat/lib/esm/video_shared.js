import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback, useEffect, useState } from "react";
import { useMeetings, UserAndEnduserSelector, useCalendarEvents, Flex, Typography, LoadingButton, useResolvedSession, Button, } from "@tellescope/react-components";
import { LocalPreview, useJoinVideoCall, useStartAndJoinMeetingForCalendarEvent } from "./video";
export const CurrentCallContext = React.createContext({});
export const useCurrentCallContext = () => {
    return React.useContext(CurrentCallContext);
};
export const CreateCalendarEventForAttendees = ({ onSuccess, onError, eventProps, ...props }) => {
    var _a;
    const [, { createElement: createEvent }] = useCalendarEvents({ dontFetch: true });
    const [eventTitle, /*setEventTitle*/] = useState((_a = eventProps === null || eventProps === void 0 ? void 0 : eventProps.title) !== null && _a !== void 0 ? _a : 'Video Call');
    const session = useResolvedSession();
    const handleCreateRoom = useCallback(({ users, endusers }) => {
        var _a;
        const userIds = users.map(u => u.id);
        const enduserIds = endusers.map(e => e.id);
        createEvent({
            title: eventTitle,
            attendees: ([
                ...userIds.map(id => ({ type: 'user', id })),
                ...enduserIds.map(id => ({ type: 'enduser', id })),
            ]),
            startTimeInMS: (_a = eventProps === null || eventProps === void 0 ? void 0 : eventProps.startTimeInMS) !== null && _a !== void 0 ? _a : Date.now(),
            durationInMinutes: (eventProps === null || eventProps === void 0 ? void 0 : eventProps.durationInMinutes) || 30,
            enableVideoCall: true,
        })
            .then(r => {
            onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess(r);
        })
            .catch(onError);
    }, [session, onSuccess, onError]);
    return (_jsx(UserAndEnduserSelector, { ...props, onSelect: handleCreateRoom }));
};
const WaitingRoomShared = ({ calendarEvent, join, start, onGoBack }) => {
    var _a;
    const session = useResolvedSession();
    const [, { findById: findEvent }] = useCalendarEvents();
    const [, { findById: findMeeting }] = useMeetings();
    const tsMeeting = findMeeting((_a = calendarEvent === null || calendarEvent === void 0 ? void 0 : calendarEvent.meetingId) !== null && _a !== void 0 ? _a : '');
    // poll to check for started meeting
    useEffect(() => {
        const t = setInterval(() => {
            var _a;
            const event = findEvent(calendarEvent.id, { reload: true });
            findMeeting((_a = event === null || event === void 0 ? void 0 : event.meetingId) !== null && _a !== void 0 ? _a : '', { reload: true }); // reloads tsMeeting
        }, 2500);
        return () => { clearInterval(t); };
    }, [calendarEvent, findMeeting, findEvent]);
    const meetingIsStarted = (tsMeeting === null || tsMeeting === void 0 ? void 0 : tsMeeting.status) === 'live';
    const isHost = session.userInfo.id === (calendarEvent === null || calendarEvent === void 0 ? void 0 : calendarEvent.creator);
    return (_jsxs(Flex, { flex: 1, column: true, alignItems: "center", justifyContent: "center", children: [_jsx(Typography, { style: { fontSize: 20, fontWeight: 'bold' }, children: calendarEvent.title }), _jsx(Typography, { style: { marginBottom: 15 }, children: "Waiting Room" }), _jsx(LocalPreview, {}), _jsx(LoadingButton, { variant: "contained", disabled: (!meetingIsStarted && !isHost)
                    || (!meetingIsStarted && !start)
                    || (meetingIsStarted && !tsMeeting), onClick: meetingIsStarted
                    ? () => join(tsMeeting.id)
                    : start, submitText: meetingIsStarted ? "Join Meeting" : "Start Meeting", submittingText: meetingIsStarted ? "Joining" : "Starting", style: {
                    marginTop: 15,
                } }), onGoBack &&
                _jsx(Button, { onClick: onGoBack, style: { width: '100%' }, children: "Back" }), !meetingIsStarted && !isHost &&
                _jsx(Typography, { style: { marginTop: 5 }, children: "Waiting for the host to start the meeting" })] }));
};
// Only users can start meeting, avoid using useStartAndJoin... hook as enduser
const WaitingRoomUser = (props) => {
    const { startAndJoinMeeting } = useStartAndJoinMeetingForCalendarEvent(props.calendarEvent.id);
    const { joinMeeting } = useJoinVideoCall();
    return _jsx(WaitingRoomShared, { ...props, start: startAndJoinMeeting, join: joinMeeting });
};
const WaitingRoomEnduser = (props) => {
    const { joinMeeting } = useJoinVideoCall();
    return _jsx(WaitingRoomShared, { ...props, join: joinMeeting });
};
export const WaitingRoom = (props) => {
    const session = useResolvedSession();
    const Component = session.type === 'user' ? WaitingRoomUser : WaitingRoomEnduser;
    return _jsx(Component, { ...props });
};
//# sourceMappingURL=video_shared.js.map