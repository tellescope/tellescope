import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Box, Grid } from '@mui/material';
import { useTwilioVideo } from './TwilioVideoContext';
import { TwilioParticipant } from './TwilioParticipant';
import { TwilioControlBar } from './TwilioControls';
export const TwilioVideoRoom = ({ onLeave, onEndForAll, style, resolveIdentity, showScreenShare: showScreenShareProp = true, }) => {
    const { room, participants, isScreenSharing, screenSharingParticipantSid } = useTwilioVideo();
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
        return (_jsxs(Box, { sx: {
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                width: '100%',
                backgroundColor: '#1a1a1a',
                ...style,
                boxSizing: 'border-box',
                overflow: 'hidden',
            }, children: [_jsx(Box, { sx: {
                        flex: 1,
                        overflow: 'hidden',
                        minHeight: 0,
                    }, children: _jsx(TwilioParticipant, { participant: screenShareParticipant, isLocal: screenShareParticipant === localParticipant, showScreenShare: true, resolveIdentity: resolveIdentity }) }), _jsx(Box, { sx: {
                        height: 120,
                        display: 'flex',
                        flexDirection: 'row',
                        gap: 1,
                        padding: 1,
                        overflowX: 'auto',
                        flexShrink: 0,
                    }, children: allParticipants.map((p) => (_jsx(Box, { sx: {
                            height: '100%',
                            aspectRatio: '4/3',
                            flexShrink: 0,
                            borderRadius: 1,
                            overflow: 'hidden',
                        }, children: _jsx(TwilioParticipant, { participant: p, isLocal: p === localParticipant, showScreenShare: false, resolveIdentity: resolveIdentity }) }, p.sid))) }), _jsx(TwilioControlBar, { onLeave: onLeave, onEndForAll: onEndForAll, showScreenShare: showScreenShareProp })] }));
    }
    // Normal layout (no screen share active)
    return (_jsxs(Box, { sx: {
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            width: '100%',
            backgroundColor: '#1a1a1a',
            ...style,
            boxSizing: 'border-box',
            overflow: 'hidden',
        }, children: [_jsxs(Box, { sx: {
                    flex: 1,
                    position: 'relative',
                    overflow: 'hidden',
                    // when the caller gives the room a definite height, allow shrinking below
                    // the video's intrinsic height so object-fit fits it to the visible area;
                    // otherwise (content-sized windows) keep growing to the video's natural size
                    minHeight: (style === null || style === void 0 ? void 0 : style.height) !== undefined ? 0 : undefined,
                }, children: [hasRemoteParticipants ? (_jsx(Grid, { container: true, sx: {
                            height: '100%',
                            width: '100%',
                        }, children: participants.map((participant) => (_jsx(Grid, { item: true, xs: participants.length === 1 ? 12 : 6, sx: { height: participants.length <= 2 ? '100%' : '50%' }, children: _jsx(TwilioParticipant, { participant: participant, resolveIdentity: resolveIdentity, videoFit: "contain" }) }, participant.sid))) })) : (_jsx(Box, { sx: { height: '100%', width: '100%' }, children: _jsx(TwilioParticipant, { participant: localParticipant, isLocal: true, resolveIdentity: resolveIdentity }) })), hasRemoteParticipants && (_jsx(Box, { sx: {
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
                        }, children: _jsx(TwilioParticipant, { participant: localParticipant, isLocal: true, resolveIdentity: resolveIdentity }) }))] }), _jsx(TwilioControlBar, { onLeave: onLeave, onEndForAll: onEndForAll, showScreenShare: showScreenShareProp })] }));
};
//# sourceMappingURL=TwilioVideoRoom.js.map