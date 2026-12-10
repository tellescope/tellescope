import { jsx as _jsx } from "react/jsx-runtime";
import React, { useCallback, useState } from "react";
import { Typography } from '.';
import { UNIQUENESS_VIOLATION } from '@tellescope/constants';
export class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true };
    }
    componentDidCatch(error, errorInfo) {
        // You can also log the error to an error reporting service
        // logErrorToMyService(error, errorInfo);
        console.error(error, errorInfo);
    }
    render() {
        var _a;
        if (this.state.hasError) {
            // You can render any custom fallback UI
            return _jsx("h1", { children: (_a = this.props.errorMessage) !== null && _a !== void 0 ? _a : "Something went wrong." });
        }
        return this.props.children;
    }
}
export const stringForError = (err) => {
    var _a, _b;
    const toReturn = (_b = (_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : err === null || err === void 0 ? void 0 : err.toString()) !== null && _b !== void 0 ? _b : 'An unexpected error occurred';
    // if ?.message isn't a string (by mistake), handle gracefully
    if (typeof toReturn === 'object') {
        return JSON.stringify(toReturn, null, 2);
    }
    return toReturn;
};
export const parseUniquenessError = (err, uniquenessMessage) => {
    const message = stringForError(err);
    if (message === UNIQUENESS_VIOLATION)
        return uniquenessMessage;
    return message;
};
export const useHandleError = (props) => {
    const { uniquenessError } = props !== null && props !== void 0 ? props : {};
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const handleAPIError = useCallback(async (handler) => {
        var _a;
        try {
            setError('');
            setLoading(true);
            await handler();
        }
        catch (err) {
            const errorMessage = stringForError(err);
            setError(errorMessage === UNIQUENESS_VIOLATION && uniquenessError
                ? uniquenessError
                : errorMessage);
            (_a = props === null || props === void 0 ? void 0 : props.onError) === null || _a === void 0 ? void 0 : _a.call(props, { message: errorMessage });
            if (props === null || props === void 0 ? void 0 : props.throwOnError)
                throw err;
        }
        finally {
            setLoading(false);
        }
    }, [uniquenessError]);
    const errorDisplay = (error
        ? _jsx(Typography, { style: { marginTop: 3 }, color: "error", children: error })
        : null);
    return {
        handleAPIError,
        error,
        loading,
        errorDisplay
    };
};
//# sourceMappingURL=errors.js.map