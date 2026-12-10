import { jsx as _jsx } from "react/jsx-runtime";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { PRIMARY_HEX, SECONDARY_HEX, ERROR_HEX, WARNING_HEX, } from "@tellescope/constants";
const build_web_theme = (theme = {}) => {
    var _a, _b, _c, _d;
    return createTheme({
        palette: {
            primary: {
                main: (_a = theme.primary) !== null && _a !== void 0 ? _a : PRIMARY_HEX,
            },
            secondary: {
                main: (_b = theme.secondary) !== null && _b !== void 0 ? _b : SECONDARY_HEX,
            },
            error: {
                main: (_c = theme.error) !== null && _c !== void 0 ? _c : ERROR_HEX,
            },
            warning: {
                main: (_d = theme.warning) !== null && _d !== void 0 ? _d : WARNING_HEX,
            }
        },
    });
};
export const WithTheme = ({ children, theme }) => {
    return (_jsx(ThemeProvider, { theme: build_web_theme(theme), children: children }));
};
//# sourceMappingURL=theme.js.map