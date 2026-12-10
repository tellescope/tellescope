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
exports.useHandleError = exports.parseUniquenessError = exports.stringForError = exports.ErrorBoundary = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const _1 = require(".");
const constants_1 = require("@tellescope/constants");
class ErrorBoundary extends react_1.default.Component {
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
            return (0, jsx_runtime_1.jsx)("h1", { children: (_a = this.props.errorMessage) !== null && _a !== void 0 ? _a : "Something went wrong." });
        }
        return this.props.children;
    }
}
exports.ErrorBoundary = ErrorBoundary;
const stringForError = (err) => {
    var _a, _b;
    const toReturn = (_b = (_a = err === null || err === void 0 ? void 0 : err.message) !== null && _a !== void 0 ? _a : err === null || err === void 0 ? void 0 : err.toString()) !== null && _b !== void 0 ? _b : 'An unexpected error occurred';
    // if ?.message isn't a string (by mistake), handle gracefully
    if (typeof toReturn === 'object') {
        return JSON.stringify(toReturn, null, 2);
    }
    return toReturn;
};
exports.stringForError = stringForError;
const parseUniquenessError = (err, uniquenessMessage) => {
    const message = (0, exports.stringForError)(err);
    if (message === constants_1.UNIQUENESS_VIOLATION)
        return uniquenessMessage;
    return message;
};
exports.parseUniquenessError = parseUniquenessError;
const useHandleError = (props) => {
    const { uniquenessError } = props !== null && props !== void 0 ? props : {};
    const [loading, setLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)('');
    const handleAPIError = (0, react_1.useCallback)(async (handler) => {
        var _a;
        try {
            setError('');
            setLoading(true);
            await handler();
        }
        catch (err) {
            const errorMessage = (0, exports.stringForError)(err);
            setError(errorMessage === constants_1.UNIQUENESS_VIOLATION && uniquenessError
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
        ? (0, jsx_runtime_1.jsx)(_1.Typography, { style: { marginTop: 3 }, color: "error", children: error })
        : null);
    return {
        handleAPIError,
        error,
        loading,
        errorDisplay
    };
};
exports.useHandleError = useHandleError;
//# sourceMappingURL=errors.js.map