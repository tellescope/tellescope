import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { LoadingStatus, } from "@tellescope/types-utilities";
import { LinearProgress, Typography, } from "./mui";
export { LoadingStatus };
export const renderDefaultError = (error) => {
    var _a;
    console.error(error);
    return _jsx(Typography, { children: (_a = error === null || error === void 0 ? void 0 : error.message) !== null && _a !== void 0 ? _a : 'An error occurred' });
};
export const LoadingLinear = ({ data, render, onError = renderDefaultError }) => {
    if (data.status === LoadingStatus.Loaded)
        return render(data.value);
    if (data.status === LoadingStatus.Error)
        return onError(data.value);
    return _jsx(LinearProgress, {});
};
export const value_is_loaded = (data) => (data.status === LoadingStatus.Loaded);
export const LoadingData = ({ data, render, onError = renderDefaultError }) => {
    const values = Object.values(data);
    const error = values.find(v => v.status === LoadingStatus.Error);
    if (error) {
        return onError(error.value);
    }
    // if anything is still loading
    if (values.find(v => v.status !== LoadingStatus.Loaded)) {
        return _jsx(LinearProgress, {});
    }
    const loadedData = {};
    for (const k in data) {
        loadedData[k] = data[k].value;
    }
    return render(loadedData);
};
export const Resolver = (p) => {
    const { item, resolver, initialValue } = p;
    const [resolved, setResolved] = useState(initialValue !== null && initialValue !== void 0 ? initialValue : null);
    useEffect(() => {
        setResolved(resolver(item));
    }, [resolver]);
    return _jsx(_Fragment, { children: resolved });
};
//# sourceMappingURL=loading.js.map