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
exports.WaitingRoom = exports.CreateCalendarEventForAttendees = exports.useCurrentCallContext = exports.CurrentCallContext = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const react_components_1 = require("@tellescope/react-components");
const video_1 = require("./video");
exports.CurrentCallContext = react_1.default.createContext({});
const useCurrentCallContext = () => {
    return react_1.default.useContext(exports.CurrentCallContext);
};
exports.useCurrentCallContext = useCurrentCallContext;
const CreateCalendarEventForAttendees = ({ onSuccess, onError, eventProps, ...props }) => {
    var _a;
    const [, { createElement: createEvent }] = (0, react_components_1.useCalendarEvents)({ dontFetch: true });
    const [eventTitle, /*setEventTitle*/] = (0, react_1.useState)((_a = eventProps === null || eventProps === void 0 ? void 0 : eventProps.title) !== null && _a !== void 0 ? _a : 'Video Call');
    const session = (0, react_components_1.useResolvedSession)();
    const handleCreateRoom = (0, react_1.useCallback)(({ users, endusers }) => {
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
    return ((0, jsx_runtime_1.jsx)(react_components_1.UserAndEnduserSelector, { ...props, onSelect: handleCreateRoom }));
};
exports.CreateCalendarEventForAttendees = CreateCalendarEventForAttendees;
const WaitingRoomShared = ({ calendarEvent, join, start, onGoBack }) => {
    var _a;
    const session = (0, react_components_1.useResolvedSession)();
    const [, { findById: findEvent }] = (0, react_components_1.useCalendarEvents)();
    const [, { findById: findMeeting }] = (0, react_components_1.useMeetings)();
    const tsMeeting = findMeeting((_a = calendarEvent === null || calendarEvent === void 0 ? void 0 : calendarEvent.meetingId) !== null && _a !== void 0 ? _a : '');
    // poll to check for started meeting
    (0, react_1.useEffect)(() => {
        const t = setInterval(() => {
            var _a;
            const event = findEvent(calendarEvent.id, { reload: true });
            findMeeting((_a = event === null || event === void 0 ? void 0 : event.meetingId) !== null && _a !== void 0 ? _a : '', { reload: true }); // reloads tsMeeting
        }, 2500);
        return () => { clearInterval(t); };
    }, [calendarEvent, findMeeting, findEvent]);
    const meetingIsStarted = (tsMeeting === null || tsMeeting === void 0 ? void 0 : tsMeeting.status) === 'live';
    const isHost = session.userInfo.id === (calendarEvent === null || calendarEvent === void 0 ? void 0 : calendarEvent.creator);
    return ((0, jsx_runtime_1.jsxs)(react_components_1.Flex, { flex: 1, column: true, alignItems: "center", justifyContent: "center", children: [(0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: { fontSize: 20, fontWeight: 'bold' }, children: calendarEvent.title }), (0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: { marginBottom: 15 }, children: "Waiting Room" }), (0, jsx_runtime_1.jsx)(video_1.LocalPreview, {}), (0, jsx_runtime_1.jsx)(react_components_1.LoadingButton, { variant: "contained", disabled: (!meetingIsStarted && !isHost)
                    || (!meetingIsStarted && !start)
                    || (meetingIsStarted && !tsMeeting), onClick: meetingIsStarted
                    ? () => join(tsMeeting.id)
                    : start, submitText: meetingIsStarted ? "Join Meeting" : "Start Meeting", submittingText: meetingIsStarted ? "Joining" : "Starting", style: {
                    marginTop: 15,
                } }), onGoBack &&
                (0, jsx_runtime_1.jsx)(react_components_1.Button, { onClick: onGoBack, style: { width: '100%' }, children: "Back" }), !meetingIsStarted && !isHost &&
                (0, jsx_runtime_1.jsx)(react_components_1.Typography, { style: { marginTop: 5 }, children: "Waiting for the host to start the meeting" })] }));
};
// Only users can start meeting, avoid using useStartAndJoin... hook as enduser
const WaitingRoomUser = (props) => {
    const { startAndJoinMeeting } = (0, video_1.useStartAndJoinMeetingForCalendarEvent)(props.calendarEvent.id);
    const { joinMeeting } = (0, video_1.useJoinVideoCall)();
    return (0, jsx_runtime_1.jsx)(WaitingRoomShared, { ...props, start: startAndJoinMeeting, join: joinMeeting });
};
const WaitingRoomEnduser = (props) => {
    const { joinMeeting } = (0, video_1.useJoinVideoCall)();
    return (0, jsx_runtime_1.jsx)(WaitingRoomShared, { ...props, join: joinMeeting });
};
const WaitingRoom = (props) => {
    const session = (0, react_components_1.useResolvedSession)();
    const Component = session.type === 'user' ? WaitingRoomUser : WaitingRoomEnduser;
    return (0, jsx_runtime_1.jsx)(Component, { ...props });
};
exports.WaitingRoom = WaitingRoom;
//# sourceMappingURL=video_shared.js.map