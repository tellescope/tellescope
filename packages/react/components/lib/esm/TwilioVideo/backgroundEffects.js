export const BLUR_BACKGROUND_ASSETS_PATH = '/twilio-video-processors';
// The processors fetch their model + wasm from this path at runtime, so an app served from a non-root
// base (preview deploys, a Vite `base`) has to point it at `${BASE_URL}twilio-video-processors`. A
// plain setter keeps this library free of bundler-specific globals such as import.meta.env; call it
// once at app startup, before any video call is joined.
let backgroundEffectsAssetsPath = BLUR_BACKGROUND_ASSETS_PATH;
export const setBackgroundEffectsAssetsPath = (path) => { backgroundEffectsAssetsPath = path; };
export const getBackgroundEffectsAssetsPath = () => backgroundEffectsAssetsPath;
// Current (three-state) preference key
export const BACKGROUND_EFFECT_STORAGE_KEY = 'tellescope.twilio.backgroundEffect';
// Legacy boolean blur preference key, kept for backward-compatible migration
export const BLUR_BACKGROUND_STORAGE_KEY = 'tellescope.twilio.blurBackground';
let videoProcessorsModulePromise = null;
export const loadTwilioVideoProcessorsModule = () => {
    if (!videoProcessorsModulePromise) {
        videoProcessorsModulePromise = import('@twilio/video-processors');
    }
    return videoProcessorsModulePromise;
};
/**
 * Reads the persisted background-effect preference, migrating the legacy
 * boolean blur preference (`tellescope.twilio.blurBackground === 'true'`) to
 * the new 'blur' value on first read.
 */
export const readEffectPreference = () => {
    try {
        if (typeof localStorage === 'undefined')
            return 'none';
        const stored = localStorage.getItem(BACKGROUND_EFFECT_STORAGE_KEY);
        if (stored === 'none' || stored === 'blur' || stored === 'image')
            return stored;
        // Migrate legacy boolean blur preference for backward compatibility
        if (localStorage.getItem(BLUR_BACKGROUND_STORAGE_KEY) === 'true') {
            localStorage.setItem(BACKGROUND_EFFECT_STORAGE_KEY, 'blur');
            return 'blur';
        }
        return 'none';
    }
    catch (_a) {
        return 'none';
    }
};
export const writeEffectPreference = (effect) => {
    try {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(BACKGROUND_EFFECT_STORAGE_KEY, effect);
        }
    }
    catch (_a) { /* ignore */ }
};
/**
 * Loads an image for compositing as a virtual background. The image is fetched
 * with `crossOrigin = 'anonymous'` so the resulting canvas is not tainted
 * (the file is served from the public S3 bucket, which the Chime path already
 * relies on for CORS).
 */
export const loadBackgroundImage = (url) => new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load background image: ${url}`));
    img.src = url;
});
/**
 * Centralizes the attach/detach lifecycle for Twilio video background
 * processors so the in-call context and the pre-join preview don't have to
 * duplicate near-identical logic. Only one processor can be attached to a
 * track at a time, so switching effects tears down the previous processor.
 */
export class BackgroundEffectController {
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
            const mod = await loadTwilioVideoProcessorsModule();
            if (isStale())
                return;
            let processor;
            if (effect === 'blur') {
                processor = new mod.GaussianBlurBackgroundProcessor({
                    assetsPath: getBackgroundEffectsAssetsPath(),
                });
            }
            else {
                processor = new mod.VirtualBackgroundProcessor({
                    assetsPath: getBackgroundEffectsAssetsPath(),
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
//# sourceMappingURL=backgroundEffects.js.map