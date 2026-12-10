"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAddGTMTag = exports.initialize_sanitized_ga4 = exports.useSearchAPI = exports.useLoadedState = void 0;
const react_1 = require("react");
const types_utilities_1 = require("@tellescope/types-utilities");
const utilities_1 = require("@tellescope/utilities");
const react_ga4_1 = __importDefault(require("react-ga4"));
const useLoadedState = (fetch, dependencies) => {
    const fetchedRef = (0, react_1.useRef)(undefined);
    const [data, setData] = (0, react_1.useState)(types_utilities_1.UNLOADED);
    (0, react_1.useEffect)(() => {
        var _a;
        if (!fetch)
            return;
        if (dependencies && (0, utilities_1.objects_equivalent)(dependencies, (_a = fetchedRef.current) !== null && _a !== void 0 ? _a : undefined))
            return;
        if (fetchedRef.current === null)
            return;
        fetchedRef.current = dependencies !== null && dependencies !== void 0 ? dependencies : null;
        fetch(dependencies !== null && dependencies !== void 0 ? dependencies : {})
            .then(value => setData(value ? { status: types_utilities_1.LoadingStatus.Loaded, value } : types_utilities_1.UNLOADED))
            .catch(error => setData({ status: types_utilities_1.LoadingStatus.Error, value: error }));
    }, [fetch, ...Object.values(dependencies !== null && dependencies !== void 0 ? dependencies : []), fetchedRef]);
    return [data, setData];
};
exports.useLoadedState = useLoadedState;
const useSearchAPI = ({ query, onLoad, searchAPI, debounceMS = 300 }) => {
    const searchedRef = (0, react_1.useRef)('');
    (0, react_1.useEffect)(() => {
        const trimmed = query === null || query === void 0 ? void 0 : query.trim();
        // don't search empty strings
        if (!trimmed)
            return;
        if (!searchAPI)
            return;
        if (searchedRef.current === trimmed)
            return;
        // unbounce  
        const t = setTimeout(() => {
            searchedRef.current = trimmed; // only update on successful trigger of search
            // console.log('searching')
            searchAPI({ search: { query: trimmed } })
                .then(results => {
                // console.log('got results', results)
                if (results.length === 0) {
                    return;
                }
                onLoad === null || onLoad === void 0 ? void 0 : onLoad(results);
            })
                .catch(console.error);
        }, debounceMS);
        return () => { clearTimeout(t); };
    }, [query, searchAPI, onLoad, searchedRef, debounceMS]);
};
exports.useSearchAPI = useSearchAPI;
/**
 * Starts a GA4 measurement ID with the page address and the referring address each limited to origin, path and
 * utm_* parameters. Both are set in the config, so every hit (page_view, Form Progress, booking events) carries
 * them rather than the address bar or document.referrer (which gtag.js otherwise reports as page_referrer, and
 * which holds the full previous address after a same-origin page load), then one page_view is sent. An empty
 * page_referrer still replaces gtag's default. Later calls in the same page load do nothing.
 */
const initialize_sanitized_ga4 = (ga4measurementId) => {
    if (!ga4measurementId)
        return;
    if (react_ga4_1.default.isInitialized)
        return;
    const page_location = (0, utilities_1.sanitized_page_location)();
    const page_referrer = (0, utilities_1.sanitized_page_location)(document.referrer);
    react_ga4_1.default.initialize(ga4measurementId, {
        gtagOptions: { send_page_view: false, page_location, page_referrer },
    });
    react_ga4_1.default.gtag('event', 'page_view', { page_location, page_referrer });
};
exports.initialize_sanitized_ga4 = initialize_sanitized_ga4;
const useAddGTMTag = (gtmTag) => {
    (0, react_1.useEffect)(() => {
        if (!gtmTag)
            return;
        try {
            const existingScript = document.querySelector(`script[src*="https://www.googletagmanager.com/gtm.js?id=${gtmTag}"]`);
            if (existingScript)
                return;
            // credentials leave the address bar before the container loads, and its tags get a sanitized address
            // to read as the page_location and page_referrer Data Layer Variables. main.tsx has already scrubbed at startup, so this
            // normally removes nothing; when it does, the router's location keeps the old query until it next navigates.
            (0, utilities_1.scrub_url_credentials)();
            const w = window;
            w.dataLayer = w.dataLayer || [];
            w.dataLayer.push({
                page_location: (0, utilities_1.sanitized_page_location)(),
                page_referrer: (0, utilities_1.sanitized_page_location)(document.referrer),
            });
            const script = document.createElement('script');
            script.type = 'text/javascript';
            script.text = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','${gtmTag}');`;
            document.head.appendChild(script);
        }
        catch (err) {
            console.warn(err);
        }
    }, [gtmTag]);
};
exports.useAddGTMTag = useAddGTMTag;
//# sourceMappingURL=hooks.js.map