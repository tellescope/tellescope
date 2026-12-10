"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwilioVideoRoom = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const material_1 = require("@mui/material");
const TwilioVideoContext_1 = require("./TwilioVideoContext");
const TwilioParticipant_1 = require("./TwilioParticipant");
const TwilioControls_1 = require("./TwilioControls");
const TwilioVideoRoom = ({ onLeave, onEndForAll, style, resolveIdentity, showScreenShare: showScreenShareProp = true, }) => {
    const { room, participants, isScreenSharing, screenSharingParticipantSid } = (0, TwilioVideoContext_1.useTwilioVideo)();
    if (!room)
        return null;
    const localParticipant = room.localParticipant;
    const hasRemoteParticipants = participants.length > 0;
    // Find who is sharing their screen (context-driven so React re-renders properly)
    const screenShareParticipant = (() => {
        if (isScreenSharing)
            return localParticipant;
        if (screenSharingParticipantSid) {
            return participants.find(p => p.sid === screenSharingParticipantSid) || null;
        }
        return null;
    })();
    const isScreenShareActive = screenShareParticipant !== null;
    // All participants for the camera strip (local + remote)
    const allParticipants = [
        localParticipant,
        ...participants,
    ];
    if (isScreenShareActive) {
        // Presentation layout: screen share large on top, camera strip on bottom
        return ((0, jsx_runtime_1.jsxs)(material_1.Box, { sx: {
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                width: '100%',
                backgroundColor: '#1a1a1a',
                ...style,
                boxSizing: 'border-box',
                overflow: 'hidden',
            }, children: [(0, jsx_runtime_1.jsx)(material_1.Box, { sx: {
                        flex: 1,
                        overflow: 'hidden',
                        minHeight: 0,
                    }, children: (0, jsx_runtime_1.jsx)(TwilioParticipant_1.TwilioParticipant, { participant: screenShareParticipant, isLocal: screenShareParticipant === localParticipant, showScreenShare: true, resolveIdentity: resolveIdentity }) }), (0, jsx_runtime_1.jsx)(material_1.Box, { sx: {
                        height: 120,
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 1,
                        padding: 1,
                        overflowX: 'auto',
                        flexShrink: 0,
                    }, children: allParticipants.map((p) => ((0, jsx_runtime_1.jsx)(material_1.Box, { sx: {
                            height: '100%',
                            aspectRatio: '4/3',
                            flexShrink: 0,
                            borderRadius: 1,
                            overflow: 'hidden',
                        }, children: (0, jsx_runtime_1.jsx)(TwilioParticipant_1.TwilioParticipant, { participant: p, isLocal: p === localParticipant, showScreenShare: false, resolveIdentity: resolveIdentity }) }, p.sid))) }), (0, jsx_runtime_1.jsx)(TwilioControls_1.TwilioControlBar, { onLeave: onLeave, onEndForAll: onEndForAll, showScreenShare: showScreenShareProp })] }));
    }
    // Normal layout (no screen share active)
    return ((0, jsx_runtime_1.jsxs)(material_1.Box, { sx: {
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            width: '100%',
            backgroundColor: '#1a1a1a',
            ...style,
            boxSizing: 'border-box',
            overflow: 'hidden',
        }, children: [(0, jsx_runtime_1.jsxs)(material_1.Box, { sx: {
                    flex: 1,
                    position: 'relative',
                    overflow: 'hidden',
                    // when the caller gives the room a definite height, allow shrinking below
                    // the video's intrinsic height so object-fit fits it to the visible area;
                    // otherwise (content-sized windows) keep growing to the video's natural size
                    minHeight: (style === null || style === void 0 ? void 0 : style.height) !== undefined ? 0 : undefined,
                }, children: [hasRemoteParticipants ? ((0, jsx_runtime_1.jsx)(material_1.Grid, { container: true, sx: {
                            height: '100%',
                            width: '100%',
                        }, children: participants.map((participant) => ((0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, xs: participants.length === 1 ? 12 : 6, sx: { height: participants.length <= 2 ? '100%' : '50%' }, children: (0, jsx_runtime_1.jsx)(TwilioParticipant_1.TwilioParticipant, { participant: participant, resolveIdentity: resolveIdentity, videoFit: "contain" }) }, participant.sid))) })) : ((0, jsx_runtime_1.jsx)(material_1.Box, { sx: { height: '100%', width: '100%' }, children: (0, jsx_runtime_1.jsx)(TwilioParticipant_1.TwilioParticipant, { participant: localParticipant, isLocal: true, resolveIdentity: resolveIdentity }) })), hasRemoteParticipants && ((0, jsx_runtime_1.jsx)(material_1.Box, { sx: {
                            position: 'absolute',
                            top: 16,
                            right: 16,
                            width: '22%',
                            maxWidth: 200,
                            minWidth: 110,
                            aspectRatio: '4/3',
                            zIndex: 10,
                            borderRadius: 1,
                            overflow: 'hidden',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                        }, children: (0, jsx_runtime_1.jsx)(TwilioParticipant_1.TwilioParticipant, { participant: localParticipant, isLocal: true, resolveIdentity: resolveIdentity }) }))] }), (0, jsx_runtime_1.jsx)(TwilioControls_1.TwilioControlBar, { onLeave: onLeave, onEndForAll: onEndForAll, showScreenShare: showScreenShareProp })] }));
};
exports.TwilioVideoRoom = TwilioVideoRoom;
//# sourceMappingURL=TwilioVideoRoom.js.map