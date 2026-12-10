"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwilioParticipant = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const material_1 = require("@mui/material");
const TwilioVideoContext_1 = require("./TwilioVideoContext");
/** Renders a single remote audio track into its own <audio> element. */
const RemoteAudioTrackElement = ({ track }) => {
    const audioRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => {
        if (audioRef.current) {
            const el = audioRef.current;
            track.attach(el);
            return () => {
                track.detach(el);
            };
        }
    }, [track]);
    return (0, jsx_runtime_1.jsx)("audio", { ref: audioRef, autoPlay: true });
};
const TwilioParticipant = ({ participant, isLocal = false, style, resolveIdentity = () => '', showScreenShare = false, videoFit = 'cover', }) => {
    const videoRef = (0, react_1.useRef)(null);
    const [cameraTrack, setCameraTrack] = (0, react_1.useState)(null);
    const [screenTrack, setScreenTrack] = (0, react_1.useState)(null);
    const [audioTracks, setAudioTracks] = (0, react_1.useState)([]);
    (0, react_1.useEffect)(() => {
        const handleTrackSubscribed = (track) => {
            if (track.kind === 'video') {
                if (track.name === TwilioVideoContext_1.SCREEN_SHARE_TRACK_NAME) {
                    setScreenTrack(track);
                }
                else {
                    setCameraTrack(track);
                }
            }
            else if (track.kind === 'audio') {
                // Support multiple simultaneous audio tracks (e.g. microphone + screen-share audio).
                // Add by identity, deduping so the same track isn't attached twice.
                setAudioTracks(prev => (prev.includes(track) ? prev : [...prev, track]));
            }
        };
        const handleTrackUnsubscribed = (track) => {
            if (track.kind === 'video') {
                if (track.name === TwilioVideoContext_1.SCREEN_SHARE_TRACK_NAME) {
                    setScreenTrack(null);
                }
                else {
                    setCameraTrack(null);
                }
            }
            else if (track.kind === 'audio') {
                setAudioTracks(prev => prev.filter(t => t !== track));
            }
        };
        // Get existing tracks
        participant.tracks.forEach((publication) => {
            if (publication.track) {
                handleTrackSubscribed(publication.track);
            }
        });
        if (isLocal) {
            // For local participants, listen for track publications (trackSubscribed doesn't fire for local)
            const handleTrackPublished = (publication) => {
                if (publication.track) {
                    handleTrackSubscribed(publication.track);
                }
            };
            const handleTrackStopped = (track) => {
                handleTrackUnsubscribed(track);
            };
            participant.on('trackPublished', handleTrackPublished);
            participant.on('trackStopped', handleTrackStopped);
            return () => {
                participant.off('trackPublished', handleTrackPublished);
                participant.off('trackStopped', handleTrackStopped);
            };
        }
        else {
            // For remote participants, listen for track subscriptions
            participant.on('trackSubscribed', handleTrackSubscribed);
            participant.on('trackUnsubscribed', handleTrackUnsubscribed);
            return () => {
                participant.off('trackSubscribed', handleTrackSubscribed);
                participant.off('trackUnsubscribed', handleTrackUnsubscribed);
            };
        }
    }, [participant, isLocal]);
    const activeVideoTrack = showScreenShare ? screenTrack : cameraTrack;
    // Attach video track
    (0, react_1.useEffect)(() => {
        if (activeVideoTrack && videoRef.current) {
            const el = videoRef.current;
            activeVideoTrack.attach(el);
            return () => {
                activeVideoTrack.detach(el);
            };
        }
    }, [activeVideoTrack]);
    const shouldMirror = isLocal && !showScreenShare;
    return ((0, jsx_runtime_1.jsxs)(material_1.Box, { sx: {
            position: 'relative',
            width: '100%',
            height: '100%',
            backgroundColor: '#1a1a1a',
            borderRadius: 1,
            overflow: 'hidden',
            ...style,
        }, children: [(0, jsx_runtime_1.jsx)("video", { ref: videoRef, autoPlay: true, muted: isLocal, playsInline: true, style: {
                    width: '100%',
                    height: '100%',
                    objectFit: showScreenShare ? 'contain' : videoFit,
                    transform: shouldMirror ? 'scaleX(-1)' : 'none',
                } }), !isLocal && audioTracks.map(track => ((0, jsx_runtime_1.jsx)(RemoteAudioTrackElement, { track: track }, track.sid))), (() => {
                const label = resolveIdentity(participant.identity);
                if (!label && !isLocal)
                    return null;
                return ((0, jsx_runtime_1.jsxs)(material_1.Typography, { variant: "caption", sx: {
                        position: 'absolute',
                        bottom: 8,
                        left: 8,
                        color: 'white',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        padding: '2px 8px',
                        borderRadius: 1,
                    }, children: [label, isLocal && (label ? ' (You)' : '(You)')] }));
            })()] }));
};
exports.TwilioParticipant = TwilioParticipant;
//# sourceMappingURL=TwilioParticipant.js.map