"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PDFBlockUI = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const __1 = require("..");
const material_1 = require("@mui/material");
const icons_material_1 = require("@mui/icons-material");
const PDFBlockUI = ({ info }) => {
    var _a;
    // support secure links
    const loadedImage = (0, __1.useFileForSecureName)({ secureName: info.link, preferInBrowser: true });
    if (!loadedImage)
        return null;
    return (0, jsx_runtime_1.jsx)(__1.PdfViewer, { url: loadedImage, height: 750 });
    return ((0, jsx_runtime_1.jsx)(__1.HoverPaper, { style: { padding: 15, width: '100%' }, onClick: () => window.open(loadedImage, "_blank"), children: (0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "center", children: [(0, jsx_runtime_1.jsx)(material_1.Typography, { children: (_a = info.name) !== null && _a !== void 0 ? _a : 'View PDF' }), (0, jsx_runtime_1.jsx)(icons_material_1.FileOpen, { color: "primary", sx: { ml: 1 } })] }) }));
};
exports.PDFBlockUI = PDFBlockUI;
//# sourceMappingURL=components.js.map