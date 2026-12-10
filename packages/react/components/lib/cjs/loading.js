"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Resolver = exports.LoadingData = exports.value_is_loaded = exports.LoadingLinear = exports.renderDefaultError = exports.LoadingStatus = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const types_utilities_1 = require("@tellescope/types-utilities");
Object.defineProperty(exports, "LoadingStatus", { enumerable: true, get: function () { return types_utilities_1.LoadingStatus; } });
const mui_1 = require("./mui");
const renderDefaultError = (error) => {
    var _a;
    console.error(error);
    return (0, jsx_runtime_1.jsx)(mui_1.Typography, { children: (_a = error === null || error === void 0 ? void 0 : error.message) !== null && _a !== void 0 ? _a : 'An error occurred' });
};
exports.renderDefaultError = renderDefaultError;
const LoadingLinear = ({ data, render, onError = exports.renderDefaultError }) => {
    if (data.status === types_utilities_1.LoadingStatus.Loaded)
        return render(data.value);
    if (data.status === types_utilities_1.LoadingStatus.Error)
        return onError(data.value);
    return (0, jsx_runtime_1.jsx)(mui_1.LinearProgress, {});
};
exports.LoadingLinear = LoadingLinear;
const value_is_loaded = (data) => (data.status === types_utilities_1.LoadingStatus.Loaded);
exports.value_is_loaded = value_is_loaded;
const LoadingData = ({ data, render, onError = exports.renderDefaultError }) => {
    const values = Object.values(data);
    const error = values.find(v => v.status === types_utilities_1.LoadingStatus.Error);
    if (error) {
        return onError(error.value);
    }
    // if anything is still loading
    if (values.find(v => v.status !== types_utilities_1.LoadingStatus.Loaded)) {
        return (0, jsx_runtime_1.jsx)(mui_1.LinearProgress, {});
    }
    const loadedData = {};
    for (const k in data) {
        loadedData[k] = data[k].value;
    }
    return render(loadedData);
};
exports.LoadingData = LoadingData;
const Resolver = (p) => {
    const { item, resolver, initialValue } = p;
    const [resolved, setResolved] = (0, react_1.useState)(initialValue !== null && initialValue !== void 0 ? initialValue : null);
    (0, react_1.useEffect)(() => {
        setResolved(resolver(item));
    }, [resolver]);
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: resolved });
};
exports.Resolver = Resolver;
//# sourceMappingURL=loading.js.map