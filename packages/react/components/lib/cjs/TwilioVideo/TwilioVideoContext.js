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
exports.TwilioVideoProvider = exports.useTwilioVideo = exports.BLUR_BACKGROUND_ASSETS_PATH = exports.loadTwilioVideoProcessorsModule = exports.SCREEN_SHARE_AUDIO_TRACK_NAME = exports.SCREEN_SHARE_TRACK_NAME = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const twilio_video_1 = __importStar(require("twilio-video"));
const backgroundEffects_1 = require("./backgroundEffects");
exports.SCREEN_SHARE_TRACK_NAME = 'screen-share';
exports.SCREEN_SHARE_AUDIO_TRACK_NAME = 'screen-share-audio';
// Re-exported for convenience / backward compatibility
var backgroundEffects_2 = require("./backgroundEffects");
Object.defineProperty(exports, "loadTwilioVideoProcessorsModule", { enumerable: true, get: function () { return backgroundEffects_2.loadTwilioVideoProcessorsModule; } });
Object.defineProperty(exports, "BLUR_BACKGROUND_ASSETS_PATH", { enumerable: true, get: function () { return backgroundEffects_2.BLUR_BACKGROUND_ASSETS_PATH; } });
const TwilioVideoContext = (0, react_1.createContext)(null);
const useTwilioVideo = () => {
    const context = (0, react_1.useContext)(TwilioVideoContext);
    if (!context) {
        throw new Error('useTwilioVideo must be used within TwilioVideoProvider');
    }
    return context;
};
exports.useTwilioVideo = useTwilioVideo;
const TwilioVideoProvider = ({ children, backgroundImageURL }) => {
    const [room, setRoom] = (0, react_1.useState)(null);
    const [isConnecting, setIsConnecting] = (0, react_1.useState)(false);
    const [localVideoTrack, setLocalVideoTrack] = (0, react_1.useState)(null);
    const [localAudioTrack, setLocalAudioTrack] = (0, react_1.useState)(null);
    const [participants, setParticipants] = (0, react_1.useState)([]);
    const [error, setError] = (0, react_1.useState)(null);
    const [isHost, setIsHost] = (0, react_1.useState)(false);
    const [isVideoEnabled, setIsVideoEnabled] = (0, react_1.useState)(true);
    const [isAudioEnabled, setIsAudioEnabled] = (0, react_1.useState)(true);
    const [localScreenTrack, setLocalScreenTrack] = (0, react_1.useState)(null);
    const [isScreenSharing, setIsScreenSharing] = (0, react_1.useState)(false);
    const [screenSharingParticipantSid, setScreenSharingParticipantSid] = (0, react_1.useState)(null);
    const [isBackgroundEffectSupported, setIsBackgroundEffectSupported] = (0, react_1.useState)(false);
    const [backgroundEffect, setBackgroundEffectState] = (0, react_1.useState)(backgroundEffects_1.readEffectPreference);
    const [isEffectLoading, setIsEffectLoading] = (0, react_1.useState)(false);
    const [backgroundImageEl, setBackgroundImageEl] = (0, react_1.useState)(null);
    const localTracksRef = (0, react_1.useRef)([]);
    // Mirrors the room state so unmount/page-unload cleanup can reach the live
    // room without re-registering listeners (state closures go stale)
    const roomRef = (0, react_1.useRef)(null);
    const screenAudioTrackRef = (0, react_1.useRef)(null);
    const backgroundControllerRef = (0, react_1.useRef)(new backgroundEffects_1.BackgroundEffectController());
    const isImageBackgroundAvailable = isBackgroundEffectSupported && !!backgroundImageURL;
    const connect = (0, react_1.useCallback)(async (token, roomName) => {
        setIsConnecting(true);
        setError(null);
        // Pick up any preference set by the pre-call preview, which lives outside
        // this provider and only persists via localStorage.
        setBackgroundEffectState((0, backgroundEffects_1.readEffectPreference)());
        try {
            // Create local tracks
            const tracks = await twilio_video_1.default.createLocalTracks({
                audio: true,
                video: { width: 640 },
            });
            localTracksRef.current = tracks;
            const videoTrack = tracks.find((track) => track.kind === 'video');
            const audioTrack = tracks.find((track) => track.kind === 'audio');
            if (videoTrack)
                setLocalVideoTrack(videoTrack);
            if (audioTrack)
                setLocalAudioTrack(audioTrack);
            // Connect to room
            const newRoom = await twilio_video_1.default.connect(token, {
                name: roomName,
                tracks,
                dominantSpeaker: true,
                networkQuality: { local: 1, remote: 1 },
            });
            setRoom(newRoom);
            roomRef.current = newRoom;
            // Handle existing participants
            const existingParticipants = Array.from(newRoom.participants.values());
            setParticipants(existingParticipants);
            // Listen for new participants
            newRoom.on('participantConnected', (participant) => {
                setParticipants(prev => [...prev, participant]);
            });
            newRoom.on('participantDisconnected', (participant) => {
                setParticipants(prev => prev.filter(p => p.sid !== participant.sid));
            });
            // Track remote screen sharing for React re-renders
            newRoom.on('trackSubscribed', (track, publication, participant) => {
                if (track.kind === 'video' && track.name === exports.SCREEN_SHARE_TRACK_NAME) {
                    setScreenSharingParticipantSid(participant.sid);
                }
            });
            newRoom.on('trackUnsubscribed', (track, publication, participant) => {
                if (track.kind === 'video' && track.name === exports.SCREEN_SHARE_TRACK_NAME) {
                    setScreenSharingParticipantSid(null);
                }
            });
            newRoom.on('disconnected', () => {
                // Stop all local tracks when disconnected
                localTracksRef.current.forEach(track => {
                    track.stop();
                });
                localTracksRef.current = [];
                screenAudioTrackRef.current = null;
                roomRef.current = null;
                setRoom(null);
                setLocalVideoTrack(null);
                setLocalAudioTrack(null);
                setLocalScreenTrack(null);
                setIsScreenSharing(false);
                setScreenSharingParticipantSid(null);
                setParticipants([]);
            });
        }
        catch (err) {
            setError(err);
            console.error('Failed to connect to Twilio Video:', err);
        }
        finally {
            setIsConnecting(false);
        }
    }, []);
    const disconnect = (0, react_1.useCallback)(() => {
        if (room) {
            room.disconnect();
        }
        // Stop local tracks
        localTracksRef.current.forEach(track => {
            track.stop();
        });
        localTracksRef.current = [];
        screenAudioTrackRef.current = null;
        roomRef.current = null;
        setRoom(null);
        setLocalVideoTrack(null);
        setLocalAudioTrack(null);
        setLocalScreenTrack(null);
        setIsScreenSharing(false);
        setScreenSharingParticipantSid(null);
        setParticipants([]);
    }, [room]);
    const toggleVideo = (0, react_1.useCallback)(async () => {
        if (localVideoTrack) {
            if (isVideoEnabled) {
                localVideoTrack.disable();
            }
            else {
                localVideoTrack.enable();
            }
            setIsVideoEnabled(!isVideoEnabled);
        }
    }, [localVideoTrack, isVideoEnabled]);
    const toggleAudio = (0, react_1.useCallback)(() => {
        if (localAudioTrack) {
            if (isAudioEnabled) {
                localAudioTrack.disable();
            }
            else {
                localAudioTrack.enable();
            }
            setIsAudioEnabled(!isAudioEnabled);
        }
    }, [localAudioTrack, isAudioEnabled]);
    const stopScreenShare = (0, react_1.useCallback)(() => {
        if (localScreenTrack) {
            if (room) {
                room.localParticipant.unpublishTrack(localScreenTrack);
            }
            localScreenTrack.stop();
            localTracksRef.current = localTracksRef.current.filter(t => t !== localScreenTrack);
            setLocalScreenTrack(null);
            setIsScreenSharing(false);
        }
        // Tear down the accompanying screen-share audio track, if any
        if (screenAudioTrackRef.current) {
            const audioTrack = screenAudioTrackRef.current;
            if (room) {
                room.localParticipant.unpublishTrack(audioTrack);
            }
            audioTrack.stop();
            localTracksRef.current = localTracksRef.current.filter(t => t !== audioTrack);
            screenAudioTrackRef.current = null;
        }
    }, [localScreenTrack, room]);
    const toggleScreenShare = (0, react_1.useCallback)(async (options) => {
        if (isScreenSharing) {
            stopScreenShare();
            return;
        }
        try {
            const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: !!(options === null || options === void 0 ? void 0 : options.shareAudio) });
            const mediaStreamTrack = stream.getVideoTracks()[0];
            const screenTrack = new twilio_video_1.LocalVideoTrack(mediaStreamTrack, { name: exports.SCREEN_SHARE_TRACK_NAME });
            if (room) {
                await room.localParticipant.publishTrack(screenTrack);
            }
            localTracksRef.current.push(screenTrack);
            setLocalScreenTrack(screenTrack);
            setIsScreenSharing(true);
            // Capture & publish screen/tab audio if the browser provided an audio track
            const audioMediaStreamTrack = stream.getAudioTracks()[0];
            let screenAudioTrack = null;
            if (audioMediaStreamTrack) {
                screenAudioTrack = new twilio_video_1.LocalAudioTrack(audioMediaStreamTrack, { name: exports.SCREEN_SHARE_AUDIO_TRACK_NAME });
                if (room) {
                    await room.localParticipant.publishTrack(screenAudioTrack);
                }
                localTracksRef.current.push(screenAudioTrack);
                screenAudioTrackRef.current = screenAudioTrack;
            }
            // Handle browser "Stop sharing" button
            mediaStreamTrack.onended = () => {
                if (room) {
                    room.localParticipant.unpublishTrack(screenTrack);
                }
                screenTrack.stop();
                localTracksRef.current = localTracksRef.current.filter(t => t !== screenTrack);
                setLocalScreenTrack(null);
                setIsScreenSharing(false);
                if (screenAudioTrack) {
                    if (room) {
                        room.localParticipant.unpublishTrack(screenAudioTrack);
                    }
                    screenAudioTrack.stop();
                    localTracksRef.current = localTracksRef.current.filter(t => t !== screenAudioTrack);
                    screenAudioTrackRef.current = null;
                }
            };
        }
        catch (err) {
            // User cancelled the screen share picker — not an error
            console.log('Screen share cancelled or failed:', err);
        }
    }, [isScreenSharing, stopScreenShare, room]);
    const setBackgroundEffect = (0, react_1.useCallback)((effect) => {
        setBackgroundEffectState(effect);
        (0, backgroundEffects_1.writeEffectPreference)(effect);
    }, []);
    // Probe video-processors support once on mount
    (0, react_1.useEffect)(() => {
        let mounted = true;
        (0, backgroundEffects_1.loadTwilioVideoProcessorsModule)()
            .then(({ isSupported }) => { if (mounted)
            setIsBackgroundEffectSupported(!!isSupported); })
            .catch(() => { });
        return () => { mounted = false; };
    }, []);
    // Load the background image once per URL
    (0, react_1.useEffect)(() => {
        if (!backgroundImageURL) {
            setBackgroundImageEl(null);
            return;
        }
        let cancelled = false;
        (0, backgroundEffects_1.loadBackgroundImage)(backgroundImageURL)
            .then(img => { if (!cancelled)
            setBackgroundImageEl(img); })
            .catch(err => {
            console.error('Failed to load Twilio background image:', err);
            if (!cancelled)
                setBackgroundImageEl(null);
        });
        return () => { cancelled = true; };
    }, [backgroundImageURL]);
    // Sync the background-effect processor with the current local video track + effect
    (0, react_1.useEffect)(() => {
        if (!isBackgroundEffectSupported)
            return;
        let cancelled = false;
        const controller = backgroundControllerRef.current;
        const run = async () => {
            if (backgroundEffect !== 'none')
                setIsEffectLoading(true);
            try {
                await controller.apply(localVideoTrack, backgroundEffect, backgroundImageEl);
            }
            catch (err) {
                console.error('Failed to apply Twilio background effect:', err);
                // Fall back to no effect if the processor/image failed to load
                if (!cancelled)
                    setBackgroundEffect('none');
            }
            finally {
                if (!cancelled)
                    setIsEffectLoading(false);
            }
        };
        run();
        return () => { cancelled = true; };
    }, [localVideoTrack, backgroundEffect, isBackgroundEffectSupported, backgroundImageEl, setBackgroundEffect]);
    // Cleanup on unmount (e.g. SPA navigation away from the call)
    (0, react_1.useEffect)(() => {
        const controller = backgroundControllerRef.current;
        return () => {
            var _a;
            controller.detach();
            (_a = roomRef.current) === null || _a === void 0 ? void 0 : _a.disconnect();
            localTracksRef.current.forEach(track => {
                track.stop();
            });
        };
    }, []);
    // Disconnect on page unload (tab close, browser back out of the SPA) so the
    // remote side gets participantDisconnected immediately instead of a frozen
    // frame until Twilio's media timeout. pagehide covers modern browsers
    // (including mobile Safari + bfcache); beforeunload is an older fallback.
    // Disconnecting an already-disconnected room is a no-op.
    (0, react_1.useEffect)(() => {
        const handleUnload = () => {
            var _a;
            (_a = roomRef.current) === null || _a === void 0 ? void 0 : _a.disconnect();
        };
        window.addEventListener('pagehide', handleUnload);
        window.addEventListener('beforeunload', handleUnload);
        return () => {
            window.removeEventListener('pagehide', handleUnload);
            window.removeEventListener('beforeunload', handleUnload);
        };
    }, []);
    const value = {
        room,
        isConnecting,
        isConnected: !!room,
        localVideoTrack,
        localAudioTrack,
        localScreenTrack,
        isScreenSharing,
        screenSharingParticipantSid,
        participants,
        error,
        isHost,
        isVideoEnabled,
        isAudioEnabled,
        backgroundEffect,
        isBackgroundEffectSupported,
        isImageBackgroundAvailable,
        isEffectLoading,
        connect,
        disconnect,
        toggleVideo,
        toggleAudio,
        toggleScreenShare,
        setBackgroundEffect,
        setIsHost,
    };
    return ((0, jsx_runtime_1.jsx)(TwilioVideoContext.Provider, { value: value, children: children }));
};
exports.TwilioVideoProvider = TwilioVideoProvider;
//# sourceMappingURL=TwilioVideoContext.js.map