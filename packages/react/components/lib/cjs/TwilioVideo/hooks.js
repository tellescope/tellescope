"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useTwilioMeetingForCalendarEvent = exports.useJoinTwilioVideoCall = exports.useStartTwilioVideoCall = void 0;
const react_1 = require("react");
const authentication_1 = require("../authentication");
const state_1 = require("../state");
const TwilioVideoContext_1 = require("./TwilioVideoContext");
/**
 * Hook for hosts to start a Twilio Video call for a calendar event
 */
const useStartTwilioVideoCall = (calendarEventId) => {
    const session = (0, authentication_1.useSession)();
    const { connect, disconnect, setIsHost, room, isConnected } = (0, TwilioVideoContext_1.useTwilioVideo)();
    const [, { updateLocalElement: updateLocalEvent }] = (0, state_1.useCalendarEvents)();
    const [starting, setStarting] = (0, react_1.useState)(false);
    const [ending, setEnding] = (0, react_1.useState)(false);
    const startMeeting = (0, react_1.useCallback)(async (eventId) => {
        const targetEventId = eventId || calendarEventId;
        if (!targetEventId) {
            throw new Error('No calendar event ID provided');
        }
        setStarting(true);
        try {
            // Call backend to create Twilio room and get access token
            const response = await session.api.meetings.start_meeting_for_event({
                calendarEventId: targetEventId,
            });
            // Update local event with meetingId
            updateLocalEvent(targetEventId, { meetingId: response.id });
            // The host info contains the Twilio token (mapped to JoinToken field)
            const hostInfo = response.host.info;
            const roomName = response.meeting.Meeting.ExternalMeetingId || response.id;
            setIsHost(true);
            await connect(hostInfo.JoinToken, roomName);
            return response.id;
        }
        catch (err) {
            console.error('Failed to start Twilio meeting:', err);
            throw err;
        }
        finally {
            setStarting(false);
        }
    }, [session, calendarEventId, connect, setIsHost, updateLocalEvent]);
    const endMeeting = (0, react_1.useCallback)(async (meetingId) => {
        setEnding(true);
        try {
            await session.api.meetings.end_meeting({ id: meetingId });
            disconnect();
        }
        catch (err) {
            console.error('Failed to end Twilio meeting:', err);
            throw err;
        }
        finally {
            setEnding(false);
        }
    }, [session, disconnect]);
    return {
        starting,
        ending,
        room,
        isConnected,
        startMeeting,
        endMeeting,
    };
};
exports.useStartTwilioVideoCall = useStartTwilioVideoCall;
/**
 * Hook for participants to join a Twilio Video call
 */
const useJoinTwilioVideoCall = () => {
    const session = (0, authentication_1.useResolvedSession)();
    const { connect, disconnect, room, isConnected } = (0, TwilioVideoContext_1.useTwilioVideo)();
    const [joining, setJoining] = (0, react_1.useState)(false);
    const joinMeeting = (0, react_1.useCallback)(async (calendarEventId) => {
        setJoining(true);
        try {
            // Call backend to get access token for the room
            const response = await session.api.meetings.join_meeting_for_event({
                calendarEventId,
            });
            const attendeeInfo = response.attendee.info;
            const roomName = response.meeting.Meeting.ExternalMeetingId || response.id;
            await connect(attendeeInfo.JoinToken, roomName);
        }
        catch (err) {
            console.error('Failed to join Twilio meeting:', err);
            throw err;
        }
        finally {
            setJoining(false);
        }
    }, [session, connect]);
    const leaveMeeting = (0, react_1.useCallback)(() => {
        disconnect();
    }, [disconnect]);
    return {
        joining,
        room,
        isConnected,
        joinMeeting,
        leaveMeeting,
    };
};
exports.useJoinTwilioVideoCall = useJoinTwilioVideoCall;
/**
 * Hook for calendar event-based Twilio Video calls
 * Combines start and join functionality with meeting status polling
 */
const useTwilioMeetingForCalendarEvent = (calendarEventId) => {
    const session = (0, authentication_1.useResolvedSession)();
    const { room, isConnected } = (0, TwilioVideoContext_1.useTwilioVideo)();
    const { startMeeting, starting } = (0, exports.useStartTwilioVideoCall)(calendarEventId);
    const { joinMeeting, joining } = (0, exports.useJoinTwilioVideoCall)();
    const [, { findById: findEvent }] = (0, state_1.useCalendarEvents)();
    const [, { findById: findMeeting }] = (0, state_1.useMeetings)();
    const event = findEvent(calendarEventId);
    const meeting = (event === null || event === void 0 ? void 0 : event.meetingId) ? findMeeting(event.meetingId) : undefined;
    const startAndJoinMeeting = (0, react_1.useCallback)(async () => {
        await startMeeting(calendarEventId);
    }, [startMeeting, calendarEventId]);
    const join = (0, react_1.useCallback)(async () => {
        await joinMeeting(calendarEventId);
    }, [joinMeeting, calendarEventId]);
    const isHost = session.userInfo.id === (event === null || event === void 0 ? void 0 : event.creator);
    return {
        event,
        meeting,
        room,
        isConnected,
        isHost,
        starting,
        joining,
        startAndJoinMeeting,
        joinMeeting: join,
        meetingStatus: ((event === null || event === void 0 ? void 0 : event.videoIntegration) !== 'Twilio'
            ? 'disabled'
            : !(event === null || event === void 0 ? void 0 : event.meetingId)
                ? 'waiting-room'
                : isConnected
                    ? 'joined'
                    : 'loading'),
    };
};
exports.useTwilioMeetingForCalendarEvent = useTwilioMeetingForCalendarEvent;
//# sourceMappingURL=hooks.js.map