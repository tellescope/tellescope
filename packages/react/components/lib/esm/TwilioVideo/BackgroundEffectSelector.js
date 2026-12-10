import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { IconButton, Menu, MenuItem, CircularProgress, ListItemIcon, ListItemText } from '@mui/material';
import { BlurOn as BlurOnIcon, BlurOff as BlurOffIcon, Wallpaper as WallpaperIcon, } from '@mui/icons-material';
/**
 * Three-way background-effect selector shared by the in-call control bar and
 * the pre-join preview. Renders an IconButton whose glyph reflects the active
 * effect and opens a menu offering None / Blur (always) and Image (only when
 * available). When Image is unavailable it behaves like a None/Blur toggle,
 * visually equivalent to the previous blur-only control.
 */
export const BackgroundEffectSelector = ({ effect, setEffect, isImageAvailable, isLoading = false, disabled = false, size = 'medium', sx, }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleSelect = (next) => {
        setEffect(next);
        setAnchorEl(null);
    };
    const spinnerSize = size === 'small' ? 16 : 20;
    const buttonIcon = isLoading
        ? _jsx(CircularProgress, { size: spinnerSize, sx: { color: 'white' } })
        : effect === 'blur'
            ? _jsx(BlurOnIcon, { fontSize: size })
            : effect === 'image'
                ? _jsx(WallpaperIcon, { fontSize: size })
                : _jsx(BlurOffIcon, { fontSize: size });
    return (_jsxs(_Fragment, { children: [_jsx(IconButton, { onClick: e => setAnchorEl(e.currentTarget), disabled: disabled || isLoading, size: size, sx: {
                    color: effect !== 'none' ? '#4caf50' : 'white',
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                    '&.Mui-disabled': { color: 'rgba(255,255,255,0.5)' },
                    ...sx,
                }, children: buttonIcon }), _jsxs(Menu, { anchorEl: anchorEl, open: open, onClose: () => setAnchorEl(null), children: [_jsxs(MenuItem, { selected: effect === 'none', onClick: () => handleSelect('none'), children: [_jsx(ListItemIcon, { children: _jsx(BlurOffIcon, { fontSize: "small" }) }), _jsx(ListItemText, { children: "None" })] }), _jsxs(MenuItem, { selected: effect === 'blur', onClick: () => handleSelect('blur'), children: [_jsx(ListItemIcon, { children: _jsx(BlurOnIcon, { fontSize: "small" }) }), _jsx(ListItemText, { children: "Blur" })] }), isImageAvailable && (_jsxs(MenuItem, { selected: effect === 'image', onClick: () => handleSelect('image'), children: [_jsx(ListItemIcon, { children: _jsx(WallpaperIcon, { fontSize: "small" }) }), _jsx(ListItemText, { children: "Image" })] }))] })] }));
};
//# sourceMappingURL=BackgroundEffectSelector.js.map