import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Session, EnduserSession, } from "@tellescope/sdk";
import { emailInput, passwordInput, FormBuilder, } from "./forms";
export const useRunOnce = (action) => {
    const ref = useRef(false);
    useEffect(() => {
        if (ref.current)
            return;
        ref.current = true;
        action();
    }, [action]);
};
export const SessionContext = createContext({});
export const WithSession = (p) => {
    const [session, setSession] = useState(() => new Session(p.sessionOptions));
    const [updateCount, setUpdateCount] = useState(0); // trigger refresh when keeping reference to session the same
    const lastRefreshRef = useRef(Date.now());
    const logout = () => {
        setSession(s => new Session(p.sessionOptions));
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
    useRunOnce(refresh); // refresh on load
    useEffect(() => {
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
    return (_jsx(SessionContext.Provider, { value: {
            session, //setSession,
            updateCount,
            refresh,
            logout,
            updateUserInfo,
            updateLocalSessionInfo,
        }, children: p.children }));
};
export const useSessionContext = () => useContext(SessionContext);
export const EnduserSessionContext = createContext({});
export const WithEnduserSession = (p) => {
    const [enduserSession, setEnduserSession] = useState(() => new EnduserSession(p.sessionOptions));
    const logout = () => {
        setEnduserSession(s => new EnduserSession(p.sessionOptions));
        return enduserSession.logout();
    };
    const updateLocalSessionInfo = (u, a) => {
        setEnduserSession(s => {
            var _a;
            return new EnduserSession({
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
    return (_jsx(EnduserSessionContext.Provider, { value: {
            enduserSession,
            refresh,
            logout,
            updateUserInfo,
            updateLocalSessionInfo,
        }, children: p.children }));
};
export const useEnduserSessionContext = () => useContext(EnduserSessionContext);
export const useSession = (o = {}) => {
    const { session } = useContext(SessionContext);
    if (!session && o.throwIfMissingContext !== false) {
        throw new Error("useSession used outside of WithSession");
    }
    return session !== null && session !== void 0 ? session : null;
};
export { EnduserSession };
export const useEnduserSession = (o = {}) => {
    const { enduserSession } = useContext(EnduserSessionContext);
    if (!enduserSession && o.throwIfMissingContext !== false) {
        throw new Error("useEnduserSession used outside of WithEnduserSession");
    }
    return enduserSession !== null && enduserSession !== void 0 ? enduserSession : null;
};
export const LoginForm = ({ onSubmit, style, fillEmail, fillPassword }) => (_jsx(FormBuilder, { disabledIfUnchanged: false, style: style, fields: {
        email: emailInput({ id: 'email', initialValue: fillEmail }),
        password: passwordInput({ id: 'password', initialValue: fillPassword }),
    }, submitText: "Login", submittingText: "Logging in", onSubmit: onSubmit }));
export const UserLogin = ({ onLogin, ...props }) => {
    const { session, updateLocalSessionInfo } = useContext(SessionContext);
    if (!(session && updateLocalSessionInfo))
        throw new Error("UserLogin used outside of WithSession");
    return (_jsx(LoginForm, { ...props, onSubmit: async ({ email, password }) => {
            const { authToken, ...userInfo } = await session.authenticate(email, password);
            updateLocalSessionInfo === null || updateLocalSessionInfo === void 0 ? void 0 : updateLocalSessionInfo(userInfo, authToken);
            onLogin === null || onLogin === void 0 ? void 0 : onLogin({ authToken, ...userInfo });
        } }));
};
export const EnduserLogin = ({ onLogin, ...props }) => {
    const { enduserSession, updateLocalSessionInfo } = useContext(EnduserSessionContext);
    if (!(enduserSession && updateLocalSessionInfo))
        throw new Error("EnduserLogin used outside of WithEnduserSession");
    return (_jsx(LoginForm, { ...props, onSubmit: async ({ email, password }) => {
            const { authToken, enduser } = await enduserSession.authenticate(email, password);
            updateLocalSessionInfo === null || updateLocalSessionInfo === void 0 ? void 0 : updateLocalSessionInfo(enduser, authToken);
            onLogin === null || onLogin === void 0 ? void 0 : onLogin({ authToken, ...enduser });
        } }));
};
export const Logout = ({ onLogout, children }) => {
    var _a, _b;
    const { session, updateLocalSessionInfo, logout: logoutUser } = (_a = useContext(SessionContext)) !== null && _a !== void 0 ? _a : {};
    const { enduserSession, updateLocalSessionInfo: updateLocalEnduserSessionInfo, logout: logoutEnduser } = (_b = useContext(EnduserSessionContext)) !== null && _b !== void 0 ? _b : {};
    const loggedOut = useRef(false);
    useEffect(() => {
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
    return _jsx(_Fragment, { children: children });
};
export const useResolvedSession = (type) => {
    const u_session = useSession({ throwIfMissingContext: type === 'user' });
    const e_session = useEnduserSession({ throwIfMissingContext: type === 'enduser' });
    if (u_session === null && e_session === null) {
        throw new Error("Could not resolve session for user or enduser. Ensure you are using the proper WithSession or WithEnduserSession provider.");
    }
    return (type === 'user' ? u_session
        : type === 'enduser' ? e_session
            : (u_session !== null && u_session !== void 0 ? u_session : e_session));
};
//# sourceMappingURL=authentication.js.map