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
exports.BackgroundEffectController = exports.loadBackgroundImage = exports.writeEffectPreference = exports.readEffectPreference = exports.loadTwilioVideoProcessorsModule = exports.BLUR_BACKGROUND_STORAGE_KEY = exports.BACKGROUND_EFFECT_STORAGE_KEY = exports.getBackgroundEffectsAssetsPath = exports.setBackgroundEffectsAssetsPath = exports.BLUR_BACKGROUND_ASSETS_PATH = void 0;
exports.BLUR_BACKGROUND_ASSETS_PATH = '/twilio-video-processors';
// The processors fetch their model + wasm from this path at runtime, so an app served from a non-root
// base (preview deploys, a Vite `base`) has to point it at `${BASE_URL}twilio-video-processors`. A
// plain setter keeps this library free of bundler-specific globals such as import.meta.env; call it
// once at app startup, before any video call is joined.
let backgroundEffectsAssetsPath = exports.BLUR_BACKGROUND_ASSETS_PATH;
const setBackgroundEffectsAssetsPath = (path) => { backgroundEffectsAssetsPath = path; };
exports.setBackgroundEffectsAssetsPath = setBackgroundEffectsAssetsPath;
const getBackgroundEffectsAssetsPath = () => backgroundEffectsAssetsPath;
exports.getBackgroundEffectsAssetsPath = getBackgroundEffectsAssetsPath;
// Current (three-state) preference key
exports.BACKGROUND_EFFECT_STORAGE_KEY = 'tellescope.twilio.backgroundEffect';
// Legacy boolean blur preference key, kept for backward-compatible migration
exports.BLUR_BACKGROUND_STORAGE_KEY = 'tellescope.twilio.blurBackground';
let videoProcessorsModulePromise = null;
const loadTwilioVideoProcessorsModule = () => {
    if (!videoProcessorsModulePromise) {
        videoProcessorsModulePromise = Promise.resolve().then(() => __importStar(require('@twilio/video-processors')));
    }
    return videoProcessorsModulePromise;
};
exports.loadTwilioVideoProcessorsModule = loadTwilioVideoProcessorsModule;
/**
 * Reads the persisted background-effect preference, migrating the legacy
 * boolean blur preference (`tellescope.twilio.blurBackground === 'true'`) to
 * the new 'blur' value on first read.
 */
const readEffectPreference = () => {
    try {
        if (typeof localStorage === 'undefined')
            return 'none';
        const stored = localStorage.getItem(exports.BACKGROUND_EFFECT_STORAGE_KEY);
        if (stored === 'none' || stored === 'blur' || stored === 'image')
            return stored;
        // Migrate legacy boolean blur preference for backward compatibility
        if (localStorage.getItem(exports.BLUR_BACKGROUND_STORAGE_KEY) === 'true') {
            localStorage.setItem(exports.BACKGROUND_EFFECT_STORAGE_KEY, 'blur');
            return 'blur';
        }
        return 'none';
    }
    catch (_a) {
        return 'none';
    }
};
exports.readEffectPreference = readEffectPreference;
const writeEffectPreference = (effect) => {
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(exports.BACKGROUND_EFFECT_STORAGE_KEY, effect);
        }
    }
    catch (_a) { /* ignore */ }
};
exports.writeEffectPreference = writeEffectPreference;
/**
 * Loads an image for compositing as a virtual background. The image is fetched
 * with `crossOrigin = 'anonymous'` so the resulting canvas is not tainted
 * (the file is served from the public S3 bucket, which the Chime path already
 * relies on for CORS).
 */
const loadBackgroundImage = (url) => new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load background image: ${url}`));
    img.src = url;
});
exports.loadBackgroundImage = loadBackgroundImage;
/**
 * Centralizes the attach/detach lifecycle for Twilio video background
 * processors so the in-call context and the pre-join preview don't have to
 * duplicate near-identical logic. Only one processor can be attached to a
 * track at a time, so switching effects tears down the previous processor.
 */
class BackgroundEffectController {
    constructor() {
        this.processor = null;
        this.processorEffect = 'none';
        this.attachedTrack = null;
        // Last-call-wins guard against overlapping async apply() invocations
        this.applyToken = 0;
    }
    detachFromTrack() {
        if (this.attachedTrack && this.processor) {
            try {
                this.attachedTrack.removeProcessor(this.processor);
            }
            catch (_a) { /* ignore */ }
        }
        this.attachedTrack = null;
    }
    dropProcessor() {
        this.detachFromTrack();
        this.processor = null;
        this.processorEffect = 'none';
    }
    /**
     * Reconciles the given track/effect with the currently-attached processor.
     * Building a processor and loading its model is async; if a newer apply()
     * call supersedes this one mid-flight, this call bails out to avoid
     * double-attaching.
     */
    async apply(track, effect, imageEl) {
        const token = ++this.applyToken;
        const isStale = () => token !== this.applyToken;
        // Detach from a previously-attached track if it differs from the current one
        if (this.attachedTrack && this.attachedTrack !== track) {
            this.detachFromTrack();
        }
        // Nothing to attach to, or effect disabled, or image effect without an image
        if (!track || effect === 'none' || (effect === 'image' && !imageEl)) {
            this.detachFromTrack();
            return;
        }
        // If a different effect is active, tear down the old processor first
        if (this.processor && this.processorEffect !== effect) {
            this.dropProcessor();
        }
        // Build the processor for the requested effect if we don't have one yet
        if (!this.processor) {
            const mod = await (0, exports.loadTwilioVideoProcessorsModule)();
            if (isStale())
                return;
            let processor;
            if (effect === 'blur') {
                processor = new mod.GaussianBlurBackgroundProcessor({
                    assetsPath: (0, exports.getBackgroundEffectsAssetsPath)(),
                });
            }
            else {
                processor = new mod.VirtualBackgroundProcessor({
                    assetsPath: (0, exports.getBackgroundEffectsAssetsPath)(),
                    backgroundImage: imageEl,
                    fitType: mod.ImageFit.Cover,
                });
            }
            await processor.loadModel();
            if (isStale())
                return;
            this.processor = processor;
            this.processorEffect = effect;
        }
        // Attach the processor to the track if not already attached
        if (this.attachedTrack !== track && this.processor) {
            track.addProcessor(this.processor, {
                inputFrameBufferType: 'videoframe',
                outputFrameBufferContextType: 'bitmaprenderer',
            });
            this.attachedTrack = track;
        }
    }
    /** Detaches and discards any active processor. Use for cleanup on unmount. */
    detach() {
        this.applyToken++;
        this.dropProcessor();
    }
}
exports.BackgroundEffectController = BackgroundEffectController;
//# sourceMappingURL=backgroundEffects.js.map