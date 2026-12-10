"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackgroundEffectSelector = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const material_1 = require("@mui/material");
const icons_material_1 = require("@mui/icons-material");
/**
 * Three-way background-effect selector shared by the in-call control bar and
 * the pre-join preview. Renders an IconButton whose glyph reflects the active
 * effect and opens a menu offering None / Blur (always) and Image (only when
 * available). When Image is unavailable it behaves like a None/Blur toggle,
 * visually equivalent to the previous blur-only control.
 */
const BackgroundEffectSelector = ({ effect, setEffect, isImageAvailable, isLoading = false, disabled = false, size = 'medium', sx, }) => {
    const [anchorEl, setAnchorEl] = (0, react_1.useState)(null);
    const open = Boolean(anchorEl);
    const handleSelect = (next) => {
        setEffect(next);
        setAnchorEl(null);
    };
    const spinnerSize = size === 'small' ? 16 : 20;
    const buttonIcon = isLoading
        ? (0, jsx_runtime_1.jsx)(material_1.CircularProgress, { size: spinnerSize, sx: { color: 'white' } })
        : effect === 'blur'
            ? (0, jsx_runtime_1.jsx)(icons_material_1.BlurOn, { fontSize: size })
            : effect === 'image'
                ? (0, jsx_runtime_1.jsx)(icons_material_1.Wallpaper, { fontSize: size })
                : (0, jsx_runtime_1.jsx)(icons_material_1.BlurOff, { fontSize: size });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(material_1.IconButton, { onClick: e => setAnchorEl(e.currentTarget), disabled: disabled || isLoading, size: size, sx: {
                    color: effect !== 'none' ? '#4caf50' : 'white',
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                    '&.Mui-disabled': { color: 'rgba(255,255,255,0.5)' },
                    ...sx,
                }, children: buttonIcon }), (0, jsx_runtime_1.jsxs)(material_1.Menu, { anchorEl: anchorEl, open: open, onClose: () => setAnchorEl(null), children: [(0, jsx_runtime_1.jsxs)(material_1.MenuItem, { selected: effect === 'none', onClick: () => handleSelect('none'), children: [(0, jsx_runtime_1.jsx)(material_1.ListItemIcon, { children: (0, jsx_runtime_1.jsx)(icons_material_1.BlurOff, { fontSize: "small" }) }), (0, jsx_runtime_1.jsx)(material_1.ListItemText, { children: "None" })] }), (0, jsx_runtime_1.jsxs)(material_1.MenuItem, { selected: effect === 'blur', onClick: () => handleSelect('blur'), children: [(0, jsx_runtime_1.jsx)(material_1.ListItemIcon, { children: (0, jsx_runtime_1.jsx)(icons_material_1.BlurOn, { fontSize: "small" }) }), (0, jsx_runtime_1.jsx)(material_1.ListItemText, { children: "Blur" })] }), isImageAvailable && ((0, jsx_runtime_1.jsxs)(material_1.MenuItem, { selected: effect === 'image', onClick: () => handleSelect('image'), children: [(0, jsx_runtime_1.jsx)(material_1.ListItemIcon, { children: (0, jsx_runtime_1.jsx)(icons_material_1.Wallpaper, { fontSize: "small" }) }), (0, jsx_runtime_1.jsx)(material_1.ListItemText, { children: "Image" })] }))] })] }));
};
exports.BackgroundEffectSelector = BackgroundEffectSelector;
//# sourceMappingURL=BackgroundEffectSelector.js.map