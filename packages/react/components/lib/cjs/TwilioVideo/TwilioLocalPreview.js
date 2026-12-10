"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TwilioLocalPreview = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const twilio_video_1 = __importDefault(require("twilio-video"));
const material_1 = require("@mui/material");
const backgroundEffects_1 = require("./backgroundEffects");
const BackgroundEffectSelector_1 = require("./BackgroundEffectSelector");
const TwilioLocalPreview = ({ style, backgroundImageURL }) => {
    const containerRef = (0, react_1.useRef)(null);
    const trackRef = (0, react_1.useRef)(null);
    const backgroundControllerRef = (0, react_1.useRef)(new backgroundEffects_1.BackgroundEffectController());
    const [error, setError] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [devices, setDevices] = (0, react_1.useState)([]);
    const [selectedDeviceId, setSelectedDeviceId] = (0, react_1.useState)('');
    const [isBackgroundEffectSupported, setIsBackgroundEffectSupported] = (0, react_1.useState)(false);
    const [backgroundEffect, setBackgroundEffectState] = (0, react_1.useState)(backgroundEffects_1.readEffectPreference);
    const [isEffectLoading, setIsEffectLoading] = (0, react_1.useState)(false);
    const [backgroundImageEl, setBackgroundImageEl] = (0, react_1.useState)(null);
    const [trackVersion, setTrackVersion] = (0, react_1.useState)(0);
    const isImageBackgroundAvailable = isBackgroundEffectSupported && !!backgroundImageURL;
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
    const setBackgroundEffect = (effect) => {
        setBackgroundEffectState(effect);
        (0, backgroundEffects_1.writeEffectPreference)(effect);
    };
    // Enumerate video devices
    (0, react_1.useEffect)(() => {
        const getDevices = async () => {
            try {
                // Request permission first to get device labels, then immediately stop
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                stream.getTracks().forEach(track => track.stop());
                const allDevices = await navigator.mediaDevices.enumerateDevices();
                const videoDevices = allDevices.filter(d => d.kind === 'videoinput');
                setDevices(videoDevices);
                if (videoDevices.length > 0 && !selectedDeviceId) {
                    setSelectedDeviceId(videoDevices[0].deviceId);
                }
            }
            catch (err) {
                setError((err === null || err === void 0 ? void 0 : err.message) || 'Failed to enumerate devices');
                setLoading(false);
            }
        };
        getDevices();
    }, []);
    // Create video track when device is selected
    (0, react_1.useEffect)(() => {
        if (!selectedDeviceId)
            return;
        let mounted = true;
        const getVideoTrack = async () => {
            // Detach any effect from the previous track
            backgroundControllerRef.current.detach();
            // Stop existing track
            if (trackRef.current) {
                trackRef.current.stop();
                trackRef.current = null;
            }
            // Clear container
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
            setLoading(true);
            setError(null);
            try {
                const track = await twilio_video_1.default.createLocalVideoTrack({
                    deviceId: { exact: selectedDeviceId },
                    width: 640,
                    height: 480,
                });
                if (mounted && containerRef.current) {
                    trackRef.current = track;
                    const videoElement = track.attach();
                    videoElement.style.width = '100%';
                    videoElement.style.height = '100%';
                    videoElement.style.objectFit = 'cover';
                    videoElement.style.transform = 'scaleX(-1)';
                    containerRef.current.appendChild(videoElement);
                    setLoading(false);
                    setTrackVersion(v => v + 1);
                }
                else if (!mounted) {
                    track.stop();
                }
            }
            catch (err) {
                if (mounted) {
                    setError((err === null || err === void 0 ? void 0 : err.message) || 'Failed to access camera');
                    setLoading(false);
                }
            }
        };
        getVideoTrack();
        return () => {
            mounted = false;
            backgroundControllerRef.current.detach();
            if (trackRef.current) {
                trackRef.current.stop();
                trackRef.current = null;
            }
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
        };
    }, [selectedDeviceId]);
    // Sync the background-effect processor with the current preview track + effect
    (0, react_1.useEffect)(() => {
        if (!isBackgroundEffectSupported)
            return;
        const track = trackRef.current;
        if (!track)
            return;
        let cancelled = false;
        const controller = backgroundControllerRef.current;
        const run = async () => {
            if (backgroundEffect !== 'none')
                setIsEffectLoading(true);
            try {
                await controller.apply(track, backgroundEffect, backgroundImageEl);
            }
            catch (err) {
                console.error('Failed to apply Twilio background effect:', err);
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
    }, [trackVersion, backgroundEffect, isBackgroundEffectSupported, backgroundImageEl]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Box, { sx: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }, children: [devices.length > 0 && ((0, jsx_runtime_1.jsxs)(material_1.FormControl, { size: "small", sx: { minWidth: 320 }, children: [(0, jsx_runtime_1.jsx)(material_1.InputLabel, { id: "camera-select-label", children: "Camera" }), (0, jsx_runtime_1.jsx)(material_1.Select, { labelId: "camera-select-label", value: selectedDeviceId, label: "Camera", onChange: (e) => setSelectedDeviceId(e.target.value), children: devices.map((device) => ((0, jsx_runtime_1.jsx)(material_1.MenuItem, { value: device.deviceId, children: device.label || `Camera ${devices.indexOf(device) + 1}` }, device.deviceId))) })] })), (0, jsx_runtime_1.jsxs)(material_1.Box, { sx: {
                    width: 320,
                    height: 240,
                    backgroundColor: '#1a1a1a',
                    borderRadius: 1,
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    ...style,
                }, children: [loading && (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: 24, sx: { color: 'white' } }), error && ((0, jsx_runtime_1.jsx)(material_1.Typography, { color: "error", variant: "body2", textAlign: "center", sx: { p: 2 }, children: error })), (0, jsx_runtime_1.jsx)(material_1.Box, { ref: containerRef, sx: {
                            width: '100%',
                            height: '100%',
                            display: loading || error ? 'none' : 'block',
                        } }), isBackgroundEffectSupported && !error && ((0, jsx_runtime_1.jsx)(BackgroundEffectSelector_1.BackgroundEffectSelector, { effect: backgroundEffect, setEffect: setBackgroundEffect, isImageAvailable: isImageBackgroundAvailable, isLoading: isEffectLoading, disabled: loading, size: "small", sx: {
                            position: 'absolute',
                            bottom: 8,
                            right: 8,
                            backgroundColor: 'rgba(0,0,0,0.5)',
                            '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                        } }))] })] }));
};
exports.TwilioLocalPreview = TwilioLocalPreview;
//# sourceMappingURL=TwilioLocalPreview.js.map