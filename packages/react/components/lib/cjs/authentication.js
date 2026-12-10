"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useResolvedSession = exports.Logout = exports.EnduserLogin = exports.UserLogin = exports.LoginForm = exports.useEnduserSession = exports.EnduserSession = exports.useSession = exports.useEnduserSessionContext = exports.WithEnduserSession = exports.EnduserSessionContext = exports.useSessionContext = exports.WithSession = exports.SessionContext = exports.useRunOnce = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const sdk_1 = require("@tellescope/sdk");
Object.defineProperty(exports, "EnduserSession", { enumerable: true, get: function () { return sdk_1.EnduserSession; } });
const forms_1 = require("./forms");
const useRunOnce = (action) => {
    const ref = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(() => {
        if (ref.current)
            return;
        ref.current = true;
        action();
    }, [action]);
};
exports.useRunOnce = useRunOnce;
exports.SessionContext = (0, react_1.createContext)({});
const WithSession = (p) => {
    const [session, setSession] = (0, react_1.useState)(() => new sdk_1.Session(p.sessionOptions));
    const [updateCount, setUpdateCount] = (0, react_1.useState)(0); // trigger refresh when keeping reference to session the same
    const lastRefreshRef = (0, react_1.useRef)(Date.now());
    const logout = () => {
        setSession(s => new sdk_1.Session(p.sessionOptions));
        return session.logout();
    };
    const updateLocalSessionInfo = (u, a) => {
        session.setUserInfo({ ...session.userInfo, ...u });
        session.setAuthToken(a || session.authToken);
        setSession(session);
        setUpdateCount(u => u + 1);
    };
    const refresh = async (options) => {
        var _a;
        if (!session.authToken)
            return; // refresh will fail
        if ((_a = session.userInfo) === null || _a === void 0 ? void 0 : _a.requiresMFA)
            return; // refresh will fail
        // console.log('refreshing session')
        await session.refresh_session({ invalidatePreviousToken: options === null || options === void 0 ? void 0 : options.invalidatePreviousToken })
            .then(({ authToken, user }) => updateLocalSessionInfo(user, authToken))
            .catch(e => console.error('error refreshing', e));
    };
    (0, exports.useRunOnce)(refresh); // refresh on load
    (0, react_1.useEffect)(() => {
        // poll to automatically refresh session every hour
        const i = setInterval(() => {
            if (!session.authToken)
                return;
            if (lastRefreshRef.current > Date.now() - 10000)
                return; // don't refresh if last refresh was under 10 seconds ago
            lastRefreshRef.current = Date.now();
            session.refresh_session()
                .then(({ authToken, user }) => updateLocalSessionInfo(user, authToken))
                .catch(console.error);
        }, 1000 * 60 * 60);
        return () => { clearInterval(i); };
    }, [session, updateLocalSessionInfo]);
    const updateUserInfo = async (updates, options) => {
        const updated = await session.api.users.updateOne(session.userInfo.id, updates, options);
        await refresh();
        return updated;
    };
    return ((0, jsx_runtime_1.jsx)(exports.SessionContext.Provider, { value: {
            session, //setSession,
            updateCount,
            refresh,
            logout,
            updateUserInfo,
            updateLocalSessionInfo,
        }, children: p.children }));
};
exports.WithSession = WithSession;
const useSessionContext = () => (0, react_1.useContext)(exports.SessionContext);
exports.useSessionContext = useSessionContext;
exports.EnduserSessionContext = (0, react_1.createContext)({});
const WithEnduserSession = (p) => {
    const [enduserSession, setEnduserSession] = (0, react_1.useState)(() => new sdk_1.EnduserSession(p.sessionOptions));
    const logout = () => {
        setEnduserSession(s => new sdk_1.EnduserSession(p.sessionOptions));
        return enduserSession.logout();
    };
    const updateLocalSessionInfo = (u, a) => {
        setEnduserSession(s => {
            var _a;
            return new sdk_1.EnduserSession({
                ...s,
                handleUnauthenticated: s.handleUnauthenticated,
                host: s.host, apiKey: s.apiKey, authToken: a !== null && a !== void 0 ? a : s.authToken, // preserve other important info
                businessId: (_a = u.businessId) !== null && _a !== void 0 ? _a : s.businessId,
                enduser: { ...s.userInfo, ...u }
            });
        });
    };
    const refresh = async (args) => {
        const { authToken, enduser } = await enduserSession.refresh_session(args);
        updateLocalSessionInfo(enduser, authToken);
    };
    const updateUserInfo = async (updates, options) => {
        await enduserSession.api.endusers.updateOne(enduserSession.userInfo.id, updates, options);
        const { enduser, authToken } = await enduserSession.refresh_session();
        updateLocalSessionInfo(enduser, authToken);
    };
    return ((0, jsx_runtime_1.jsx)(exports.EnduserSessionContext.Provider, { value: {
            enduserSession,
            refresh,
            logout,
            updateUserInfo,
            updateLocalSessionInfo,
        }, children: p.children }));
};
exports.WithEnduserSession = WithEnduserSession;
const useEnduserSessionContext = () => (0, react_1.useContext)(exports.EnduserSessionContext);
exports.useEnduserSessionContext = useEnduserSessionContext;
const useSession = (o = {}) => {
    const { session } = (0, react_1.useContext)(exports.SessionContext);
    if (!session && o.throwIfMissingContext !== false) {
        throw new Error("useSession used outside of WithSession");
    }
    return session !== null && session !== void 0 ? session : null;
};
exports.useSession = useSession;
const useEnduserSession = (o = {}) => {
    const { enduserSession } = (0, react_1.useContext)(exports.EnduserSessionContext);
    if (!enduserSession && o.throwIfMissingContext !== false) {
        throw new Error("useEnduserSession used outside of WithEnduserSession");
    }
    return enduserSession !== null && enduserSession !== void 0 ? enduserSession : null;
};
exports.useEnduserSession = useEnduserSession;
const LoginForm = ({ onSubmit, style, fillEmail, fillPassword }) => ((0, jsx_runtime_1.jsx)(forms_1.FormBuilder, { disabledIfUnchanged: false, style: style, fields: {
        email: (0, forms_1.emailInput)({ id: 'email', initialValue: fillEmail }),
        password: (0, forms_1.passwordInput)({ id: 'password', initialValue: fillPassword }),
    }, submitText: "Login", submittingText: "Logging in", onSubmit: onSubmit }));
exports.LoginForm = LoginForm;
const UserLogin = ({ onLogin, ...props }) => {
    const { session, updateLocalSessionInfo } = (0, react_1.useContext)(exports.SessionContext);
    if (!(session && updateLocalSessionInfo))
        throw new Error("UserLogin used outside of WithSession");
    return ((0, jsx_runtime_1.jsx)(exports.LoginForm, { ...props, onSubmit: async ({ email, password }) => {
            const { authToken, ...userInfo } = await session.authenticate(email, password);
            updateLocalSessionInfo === null || updateLocalSessionInfo === void 0 ? void 0 : updateLocalSessionInfo(userInfo, authToken);
            onLogin === null || onLogin === void 0 ? void 0 : onLogin({ authToken, ...userInfo });
        } }));
};
exports.UserLogin = UserLogin;
const EnduserLogin = ({ onLogin, ...props }) => {
    const { enduserSession, updateLocalSessionInfo } = (0, react_1.useContext)(exports.EnduserSessionContext);
    if (!(enduserSession && updateLocalSessionInfo))
        throw new Error("EnduserLogin used outside of WithEnduserSession");
    return ((0, jsx_runtime_1.jsx)(exports.LoginForm, { ...props, onSubmit: async ({ email, password }) => {
            const { authToken, enduser } = await enduserSession.authenticate(email, password);
            updateLocalSessionInfo === null || updateLocalSessionInfo === void 0 ? void 0 : updateLocalSessionInfo(enduser, authToken);
            onLogin === null || onLogin === void 0 ? void 0 : onLogin({ authToken, ...enduser });
        } }));
};
exports.EnduserLogin = EnduserLogin;
const Logout = ({ onLogout, children }) => {
    var _a, _b;
    const { session, updateLocalSessionInfo, logout: logoutUser } = (_a = (0, react_1.useContext)(exports.SessionContext)) !== null && _a !== void 0 ? _a : {};
    const { enduserSession, updateLocalSessionInfo: updateLocalEnduserSessionInfo, logout: logoutEnduser } = (_b = (0, react_1.useContext)(exports.EnduserSessionContext)) !== null && _b !== void 0 ? _b : {};
    const loggedOut = (0, react_1.useRef)(false);
    (0, react_1.useEffect)(() => {
        if (loggedOut.current)
            return;
        loggedOut.current = true;
        const s = (session !== null && session !== void 0 ? session : enduserSession);
        if (!s)
            throw new Error("Missing SessionContext and EnduserSessionContext");
        s.logout()
            .finally(() => {
            if (session) {
                logoutUser().catch(console.error);
            }
            else {
                logoutEnduser().catch(console.error);
            }
            onLogout === null || onLogout === void 0 ? void 0 : onLogout();
        });
    }, [session, enduserSession, updateLocalSessionInfo, updateLocalEnduserSessionInfo, loggedOut]);
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: children });
};
exports.Logout = Logout;
const useResolvedSession = (type) => {
    const u_session = (0, exports.useSession)({ throwIfMissingContext: type === 'user' });
    const e_session = (0, exports.useEnduserSession)({ throwIfMissingContext: type === 'enduser' });
    if (u_session === null && e_session === null) {
        throw new Error("Could not resolve session for user or enduser. Ensure you are using the proper WithSession or WithEnduserSession provider.");
    }
    return (type === 'user' ? u_session
        : type === 'enduser' ? e_session
            : (u_session !== null && u_session !== void 0 ? u_session : e_session));
};
exports.useResolvedSession = useResolvedSession;
//# sourceMappingURL=authentication.js.map