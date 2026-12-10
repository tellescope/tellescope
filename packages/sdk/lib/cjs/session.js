"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Session = exports.SOCKET_POLLING_DELAY = exports.id_path_segment = exports.wait = exports.DEFAULT_HOST = void 0;
const axios_1 = __importDefault(require("axios"));
const form_data_1 = __importDefault(require("form-data"));
exports.DEFAULT_HOST = 'https://api.tellescope.com';
const wait = (f, ms = 1000) => new Promise((resolve, reject) => {
    setTimeout(() => f ? f.then(resolve).catch(reject) : resolve(), ms);
});
exports.wait = wait;
/**
 * Writes a record id as exactly one request path segment. A 24-hex id comes back unchanged.
 *
 * Throws for "." and "..", which no URL can carry as a segment of its own (parsers resolve them, and
 * their percent-encoded forms, as dot segments), and for a string encodeURIComponent cannot encode.
 * Call it only inside an async function, so callers see a rejected promise, never a synchronous throw.
 */
const id_path_segment = (id) => {
    const value = String(id);
    if (value === '.' || value === '..') {
        throw new Error(`Invalid id: ${JSON.stringify(value)}`);
    }
    return encodeURIComponent(value);
};
exports.id_path_segment = id_path_segment;
const generateBearer = (authToken) => `Bearer ${authToken}`;
const generateAPIKeyHeader = (authToken) => `API_KEY ${authToken}`;
const parseError = (err) => {
    var _a, _b;
    if (((_a = err.response) === null || _a === void 0 ? void 0 : _a.status) === 413)
        return "Please try again with less data or a smaller file.";
    if (((_b = err.response) === null || _b === void 0 ? void 0 : _b.status) === 500)
        return "Something went wrong on our end, and our team has been notified. Please try again later.";
    if (err.response && err.response.data)
        return err.response.data;
    // worker uses string match to detect API down and allow retry, do not change
    if (err.request)
        return "No response - please check your Internet connection and try again";
    if (err.message)
        return err.message;
    return err;
};
const DEFAULT_AUTHTOKEN_KEY = 'tellescope_authToken';
const has_local_storage = () => {
    try {
        return (typeof window !== 'undefined' && !!window.localStorage);
    }
    catch (err) { // no access due to incognito browser, etc.
        console.log('error caught in has_local_storage', err);
        return false;
    }
};
const set_cache = (key, authToken) => {
    if (!has_local_storage())
        return;
    try {
        window.localStorage[key] = authToken; // browser settings may still deny access, need to catch the error
    }
    catch (err) { }
};
const access_cache = (key = DEFAULT_AUTHTOKEN_KEY) => {
    if (!has_local_storage())
        return;
    try {
        return window.localStorage[key]; // browser settings may still deny access, need to catch the error
    }
    catch (err) {
        return '';
    }
};
exports.SOCKET_POLLING_DELAY = 250;
// Custom paramsSerializer function that replicates axios 0.21.4 default behavior
function defaultParamsSerializer(params) {
    const parts = [];
    // Helper function to check if value is an array
    function isArray(val) {
        return Array.isArray(val);
    }
    // Helper function to check if value is a date
    function isDate(val) {
        return Object.prototype.toString.call(val) === '[object Date]';
    }
    // Helper function to check if value is an object
    function isObject(val) {
        return val !== null && typeof val === 'object' && !isArray(val) && !isDate(val);
    }
    // Helper function to iterate over object properties
    function forEach(obj, fn) {
        if (obj === null || typeof obj === "undefined") {
            return;
        }
        let processObj;
        if (typeof obj !== "object") {
            processObj = [obj];
        }
        else {
            processObj = obj;
        }
        if (isArray(processObj)) {
            for (let i = 0, l = processObj.length; i < l; i++) {
                fn.call(null, processObj[i], i, processObj);
            }
        }
        else {
            for (const key in processObj) {
                if (Object.prototype.hasOwnProperty.call(processObj, key)) {
                    fn.call(null, processObj[key], key, processObj);
                }
            }
        }
    }
    forEach(params, function serialize(val, key) {
        if (val === null || typeof val === "undefined") {
            return;
        }
        let processKey = String(key);
        let processVal;
        if (isArray(val)) {
            processKey = processKey + '[]';
            processVal = val;
        }
        else {
            processVal = [val];
        }
        forEach(processVal, function parseValue(v) {
            let stringValue;
            if (isDate(v)) {
                stringValue = v.toISOString();
            }
            else if (isObject(v)) {
                stringValue = JSON.stringify(v);
            }
            else {
                stringValue = String(v);
            }
            parts.push(encodeURIComponent(processKey) + '=' + encodeURIComponent(stringValue));
        });
    });
    return parts.join('&');
}
class Session {
    constructor(o = {}) {
        var _a;
        var _b, _c, _d, _e, _f, _g, _h;
        this.sessionStart = Date.now();
        this.AUTO_REFRESH_MS = 3600000; // 1hr elapsed
        this.resolve_field = async (p, field) => (await p())[field];
        this.setAuthToken = (a) => {
            this.authToken = a;
            this.config.headers.Authorization = generateBearer(a);
            set_cache(this.cacheKey, a);
        };
        this.setUserInfo = (u) => {
            var _a;
            this.userInfo = u;
            this.organizationIds = (_a = this.organizationIds) !== null && _a !== void 0 ? _a : u.organizationIds;
            set_cache(this.cacheKey + 'userInfo', JSON.stringify(u));
        };
        this.clearCache = () => {
            set_cache(this.cacheKey, '');
            set_cache(this.cacheKey + 'userInfo', '');
        };
        this.clearState = (keepSocket) => {
            this.apiKey = '';
            this.authToken = '';
            this.userInfo = {};
            this.clearCache();
        };
        this.getAuthInfo = (requiresAuth) => requiresAuth && (this.apiKey ? {} // included in headers
            : this.servicesSecret ? {
                servicesSecret: this.servicesSecret,
                sessionInfo: {
                    ...this.userSessionInfo,
                    businessId: this.businessId,
                    organization: this.businessId,
                },
            }
                : {});
        this.errorHandler = async (_err) => {
            var _a;
            const err = parseError(_err);
            if (err === 'Unauthenticated') {
                const refreshed = await ((_a = this.handleUnauthenticated) === null || _a === void 0 ? void 0 : _a.call(this));
                if (!refreshed) {
                    this.clearState();
                }
            }
            return err;
        };
        this.POST = async (endpoint, args, authenticated = true, o) => {
            try {
                return (await axios_1.default.post(this.host + endpoint, { ...args, ...this.getAuthInfo(authenticated) }, { ...this.config, ...o })).data;
            }
            catch (err) {
                throw await this.errorHandler(err);
            }
        };
        this.GET = async (endpoint, params, authenticated = true, options) => {
            try {
                return (await axios_1.default.get(this.host + endpoint, {
                    params: { ...params, ...this.getAuthInfo(authenticated) },
                    headers: this.config.headers,
                    paramsSerializer: defaultParamsSerializer,
                    ...options,
                })).data;
            }
            catch (err) {
                throw await this.errorHandler(err);
            }
        };
        this.PATCH = async (endpoint, params, authenticated = true) => {
            try {
                return (await axios_1.default.patch(this.host + endpoint, { ...params, ...this.getAuthInfo(authenticated) }, this.config)).data;
            }
            catch (err) {
                throw await this.errorHandler(err);
            }
        };
        this.DELETE = async (endpoint, args, authenticated = true) => {
            try {
                return (await axios_1.default.delete(this.host + endpoint, { data: { ...args, ...this.getAuthInfo(authenticated) },
                    headers: this.config.headers })).data;
            }
            catch (err) {
                throw await this.errorHandler(err);
            }
        };
        this.UPLOAD = async (presigned, file) => {
            const formData = new form_data_1.default();
            Object.keys(presigned.fields).forEach(key => {
                formData.append(key, presigned.fields[key]);
            });
            formData.append("file", file); // must be appended last
            const headers = formData.getHeaders ? { ...formData.getHeaders(), 'Content-Length': formData.maxDataSize }
                : { 'Content-Type': 'multipart/form-data' };
            await axios_1.default.post(presigned.url, formData, { headers });
        };
        this.DOWNLOAD = async (downloadURL) => {
            const content = await axios_1.default.get(downloadURL);
            return content.data;
        };
        this.EMIT = async (route, args, authenticated = true, options = {}) => {
            // if (!this.socket) {
            //   if (this.enableSocketLogging) { 
            //     console.log('attempted emit with !this.socket')
            //   }
            //   this.authenticate_socket() // sets namespace correctly
            // }
            // this.socket?.emit(route, { ...args, ...authenticated ? { authToken: this.authToken } : {} } )
        };
        this.ON = (s, callback) => {
            //this.socket?.on(s, callback)
        };
        /**
        * @deprecated Use handle_events, subscription is no longer necessary
        */
        this.subscribe = (rooms, handlers) => {
            console.warn("subscribe is deprecated in favor of handle_events, as they are now functionally the same");
            if (handlers) {
                this.handle_events(handlers);
            }
        };
        this.handle_events = (handlers) => {
            for (const handler in handlers) {
                // load any data that was pushed to this event while handler was off
                const loadedData = this.loadedSocketEvents[handler];
                if (Array.isArray(loadedData) && loadedData.length > 0) {
                    this.loadedSocketEvents[handler] = [];
                    handlers[handler](loadedData);
                }
                // set handler on to load data directly for an event
                this.handlers[handler] = handlers[handler];
            }
        };
        this.unsubscribe = (roomIds) => this.EMIT('leave-rooms', { roomIds });
        this.removeAllSocketListeners = () => {
            if (this.enableSocketLogging) {
                console.log('removeAllSocketListeners');
            }
            this.handlers = {};
        };
        this.removeListenersForEvent = (event) => {
            delete this.handlers[event];
        };
        this.socket_log = (message) => {
            console.log(`${this.type} ${this.userInfo.id} got socket message: ${message}`);
        };
        this.initialize_socket = () => {
            var _a;
            if (!(((_a = this.userInfo) === null || _a === void 0 ? void 0 : _a.businessId) || this.businessId)) {
                if (this.enableSocketLogging) {
                    console.warn("Attempting to initialize_socket without businessId set");
                }
                return;
            }
            if (!this.authToken)
                return;
            if (this.userInfo.denySocket) {
                console.warn("not attempting socket connection since denySocket: true");
                return;
            }
        };
        this.socket_ping = (handler) => { };
        this.authenticate_socket = () => {
            // if (this.userInfo.requiresMFA) return
            // if (this.lastSocketConnection + 2500 > Date.now()) return
            // this.lastSocketConnection = Date.now()
            // if (this.enableSocketLogging) console.log('authenticating socket')
            // this.initialize_socket()
            // if (!this.socket) {
            //   console.warn("failed to initialize_socket")
            //   return
            // }
            // this.socket.removeAllListeners()
            // this.socket.on('ping', () => {
            //   if (this.enableSocketLogging) { this.socket_log("pong") }
            // })
            // // handle events which are sent when handlers may be off
            // this.socket?.onAny((e, v)=> {
            //   if (this.handlers[e] && v) {
            //     this.handlers[e](v)
            //   } else if (Array.isArray(v)) {
            //     if (!this.loadedSocketEvents[e]) {
            //       this.loadedSocketEvents[e] = []
            //     }
            //     this.loadedSocketEvents[e].push(...v)
            //   }
            // })
            // this.socket.on('connect', () => {
            //   if (this.enableSocketLogging) { this.socket_log(`connect, authenticated=${this.socketAuthenticated}`) }
            // })
            // this.socket.on('disconnect', () => { 
            //   this.socketAuthenticated = false 
            //   if (this.enableSocketLogging) { this.socket_log("disconnect") }
            // })
            // this.socket.on('authenticated', () => { 
            //   this.socketAuthenticated = true 
            //   // if (this.enableSocketLogging) { 
            //   this.socket_log("authenticated") 
            //   // }
            // })
            // this.socket.on('error', (error: any) => {
            //   console.warn('socket error: ', error)
            // })
            // this.socket.on('connect_error', (error: any) => {
            //   console.warn('connect_error: ', error)
            //   // setTimeout(() => {
            //   //   this.socket?.connect()
            //   // })
            // })
        };
        /** @deprecated */
        this.connectSocket = async () => {
            if (this.socketAuthenticated)
                return;
            let loopCount = 0;
            // await wait(undefined, SOCKET_POLLING_DELAY)
            this.authenticate_socket();
            while (!(this.socketAuthenticated) && ++loopCount < 10) {
                await (0, exports.wait)(undefined, exports.SOCKET_POLLING_DELAY);
            }
            if (loopCount === 10) {
                console.error(`Failed to authenticate ${this.type} ${this.userInfo.id} after 10 attempts`);
                return;
            }
            if (this.enableSocketLogging) {
                console.log(`Authenticated ${this.type} ${this.userInfo.id} after ${loopCount} reconnection attempts`);
            }
        };
        if (o.servicesSecret && !o.businessId)
            throw new Error("Services secret provided without businessId");
        if (o.enableSocketLogging) {
            console.log("socket log: Creating new Session");
        }
        this.lastSocketConnection = 0;
        this.handlers = {};
        this.loadedSocketEvents = {};
        this.host = (_b = o.host) !== null && _b !== void 0 ? _b : exports.DEFAULT_HOST;
        this.apiKey = (_c = o.apiKey) !== null && _c !== void 0 ? _c : '';
        this.servicesSecret = o.servicesSecret;
        this.businessId = o.businessId;
        this.organizationIds = (_d = o.organizationIds) !== null && _d !== void 0 ? _d : (_a = o.user) === null || _a === void 0 ? void 0 : _a.organizationIds;
        this.expirationInSeconds = o.expirationInSeconds;
        this.socketAuthenticated = false;
        this.handleUnauthenticated = o.handleUnauthenticated;
        this.enableSocketLogging = o.enableSocketLogging;
        this.type = o.type;
        this.cacheKey = o.cacheKey || DEFAULT_AUTHTOKEN_KEY;
        // keep ?? over || to allow '' argument to avoid access_cache
        this.authToken = (_f = (_e = o.authToken) !== null && _e !== void 0 ? _e : access_cache(o.cacheKey)) !== null && _f !== void 0 ? _f : '';
        this.userInfo = (_g = o === null || o === void 0 ? void 0 : o.user) !== null && _g !== void 0 ? _g : JSON.parse(access_cache(o.cacheKey + 'userInfo') || '{}');
        if (this.authToken) {
            set_cache(this.cacheKey, this.authToken);
            if ((this.businessId || this.userInfo.businessId)) {
                this.authenticate_socket();
            }
        }
        this.config = {
            headers: {
                Authorization: (this.apiKey
                    ? generateAPIKeyHeader(this.apiKey)
                    : generateBearer((_h = this.authToken) !== null && _h !== void 0 ? _h : '')),
                ...o.headers,
            }
        }; // initialize after authToken
    }
}
exports.Session = Session;
//# sourceMappingURL=session.js.map