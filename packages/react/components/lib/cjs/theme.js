"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WithTheme = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const styles_1 = require("@mui/material/styles");
const constants_1 = require("@tellescope/constants");
const build_web_theme = (theme = {}) => {
    var _a, _b, _c, _d;
    return (0, styles_1.createTheme)({
        palette: {
            primary: {
                main: (_a = theme.primary) !== null && _a !== void 0 ? _a : constants_1.PRIMARY_HEX,
            },
            secondary: {
                main: (_b = theme.secondary) !== null && _b !== void 0 ? _b : constants_1.SECONDARY_HEX,
            },
            error: {
                main: (_c = theme.error) !== null && _c !== void 0 ? _c : constants_1.ERROR_HEX,
            },
            warning: {
                main: (_d = theme.warning) !== null && _d !== void 0 ? _d : constants_1.WARNING_HEX,
            }
        },
    });
};
const WithTheme = ({ children, theme }) => {
    return ((0, jsx_runtime_1.jsx)(styles_1.ThemeProvider, { theme: build_web_theme(theme), children: children }));
};
exports.WithTheme = WithTheme;
//# sourceMappingURL=theme.js.map