import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { HoverPaper, useFileForSecureName, PdfViewer } from "..";
import { Grid, Typography } from "@mui/material";
import { FileOpen as OpenFileIcon, } from "@mui/icons-material";
export const PDFBlockUI = ({ info }) => {
    var _a;
    // support secure links
    const loadedImage = useFileForSecureName({ secureName: info.link, preferInBrowser: true });
    if (!loadedImage)
        return null;
    return _jsx(PdfViewer, { url: loadedImage, height: 750 });
    return (_jsx(HoverPaper, { style: { padding: 15, width: '100%' }, onClick: () => window.open(loadedImage, "_blank"), children: _jsxs(Grid, { container: true, alignItems: "center", justifyContent: "center", children: [_jsx(Typography, { children: (_a = info.name) !== null && _a !== void 0 ? _a : 'View PDF' }), _jsx(OpenFileIcon, { color: "primary", sx: { ml: 1 } })] }) }));
};
//# sourceMappingURL=components.js.map