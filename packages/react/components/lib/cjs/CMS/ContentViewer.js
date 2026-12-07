"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.html_for_article = exports.ArticleViewer = exports.iframe_embed_src = exports.youtube_embed_src = exports.correct_youtube_link_for_embed = exports.usePageWidth = exports.usePageHeight = exports.usePageContentHeight = void 0;
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var utilities_1 = require("@tellescope/utilities");
var material_1 = require("@mui/material");
var components_1 = require("./components");
var css_1 = require("@emotion/css");
var state_1 = require("../state");
/**
 * A hook that tracks the height of page content and updates when content changes.
 * @param options - Configuration options
 * @returns Current content height in pixels
 */
var usePageContentHeight = function (options) {
    if (options === void 0) { options = {}; }
    var _a = options.debounceTime, debounceTime = _a === void 0 ? 100 : _a, _b = options.targetSelector, targetSelector = _b === void 0 ? 'body' : _b;
    var _c = (0, react_1.useState)(0), contentHeight = _c[0], setContentHeight = _c[1];
    var debounceTimerRef = (0, react_1.useRef)(null);
    var observerRef = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(function () {
        // Function to measure content height
        var updateContentHeight = function () {
            var targetElement = document.querySelector(targetSelector);
            if (targetElement) {
                // Use scrollHeight to get the total height including overflow content
                var height = targetElement.scrollHeight;
                setContentHeight(height);
            }
        };
        // Debounced update function
        var debouncedUpdate = function () {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
            debounceTimerRef.current = setTimeout(function () {
                updateContentHeight();
            }, debounceTime);
        };
        // Initial measurement
        updateContentHeight();
        // Set up mutation observer to detect content changes
        observerRef.current = new MutationObserver(debouncedUpdate);
        var targetElement = document.querySelector(targetSelector);
        if (targetElement) {
            observerRef.current.observe(targetElement, {
                childList: true,
                subtree: true,
                characterData: true,
                attributes: true // Watch for changes in attributes (may affect layout)
            });
        }
        // Cleanup
        return function () {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, [debounceTime, targetSelector]);
    return contentHeight;
};
exports.usePageContentHeight = usePageContentHeight;
var usePageHeight = function () {
    var _a = (0, react_1.useState)(window.innerHeight), height = _a[0], setHeight = _a[1];
    (0, react_1.useEffect)(function () {
        var handler = function () { return setHeight(window.innerHeight); };
        window.addEventListener('resize', handler);
        return function () { return window.removeEventListener('resize', handler); };
    }, []);
    return height;
};
exports.usePageHeight = usePageHeight;
var usePageWidth = function () {
    var _a = (0, react_1.useState)(window.innerWidth), width = _a[0], setWidth = _a[1];
    (0, react_1.useEffect)(function () {
        var handler = function () { return setWidth(window.innerWidth); };
        window.addEventListener('resize', handler);
        return function () { return window.removeEventListener('resize', handler); };
    }, []);
    return width;
};
exports.usePageWidth = usePageWidth;
var correct_youtube_link_for_embed = function (link) {
    return link.replace('/watch?v=', '/embed/').split('&')[0];
};
exports.correct_youtube_link_for_embed = correct_youtube_link_for_embed;
/** The frame address for a YouTube block, or undefined unless it is an absolute https:// URL */
var youtube_embed_src = function (link) {
    var src = (0, exports.correct_youtube_link_for_embed)(link !== null && link !== void 0 ? link : '');
    return (0, utilities_1.is_https_embed_url)(src) ? src : undefined;
};
exports.youtube_embed_src = youtube_embed_src;
/** The frame address for an iframe block, or undefined unless it is an absolute https:// URL */
var iframe_embed_src = function (link) { return (0, utilities_1.is_https_embed_url)(link) ? link : undefined; };
exports.iframe_embed_src = iframe_embed_src;
// Entity-escapes a value interpolated into the HTML string built by html_for_article
var escape_html = function (value) { return String(value !== null && value !== void 0 ? value : '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;'); };
var blockStyleToCSS = function (style) {
    if (!style)
        return {};
    var cssStyle = {};
    if (style.width)
        cssStyle.width = "".concat(style.width, "px");
    if (style.height)
        cssStyle.height = "".concat(style.height, "px");
    if (style.backgroundColor)
        cssStyle.backgroundColor = style.backgroundColor;
    if (style.textColor)
        cssStyle.color = style.textColor;
    if (style.borderColor || style.borderWidth) {
        cssStyle.border = "".concat(style.borderWidth || 1, "px solid ").concat(style.borderColor || '#cccccc');
    }
    // Add default styling when any box style is applied
    if (Object.keys(cssStyle).length > 0) {
        cssStyle.padding = cssStyle.padding || '10px';
        cssStyle.display = cssStyle.display || 'inline-block';
    }
    return cssStyle;
};
var ArticleViewer = function (_a) {
    var _b, _c, _d, _e;
    var article = _a.article, width = _a.width, maxWidth = _a.maxWidth, _f = _a.spacing, spacing = _f === void 0 ? 2 : _f, style = _a.style, _g = _a.iframeWidthAdjustment, iframeWidthAdjustment = _g === void 0 ? 0 : _g, onLinkClick = _a.onLinkClick;
    var _h = (0, state_1.useManagedContentRecords)({ dontFetch: true }), findById = _h[1].findById;
    var _style = __assign(__assign({}, style), { width: width, maxWidth: maxWidth });
    var pageWidth = (0, exports.usePageWidth)();
    var rootRef = (0, react_1.useRef)(null);
    var _j = (0, react_1.useState)(0), rootWidth = _j[0], setRootWidth = _j[1];
    var _k = (0, react_1.useState)([]), history = _k[0], setHistory = _k[1];
    (0, react_1.useLayoutEffect)(function () {
        var _a, _b;
        setRootWidth(((_b = (_a = rootRef.current) === null || _a === void 0 ? void 0 : _a.offsetWidth) !== null && _b !== void 0 ? _b : 0) + iframeWidthAdjustment);
    }, [(_b = rootRef.current) === null || _b === void 0 ? void 0 : _b.offsetWidth, pageWidth]); // refresh on page width change
    if (history.length > 0) {
        return ((0, jsx_runtime_1.jsxs)(material_1.Grid, __assign({ container: true }, { children: [history.length > 0 &&
                    (0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true, sx: { mb: 1 } }, { children: (0, jsx_runtime_1.jsx)(material_1.Button, __assign({ variant: "contained", onClick: function () { return setHistory(history.slice(0, history.length - 1)); } }, { children: "Back to Previous Article" })) })), (0, jsx_runtime_1.jsx)(exports.ArticleViewer, { article: history[history.length - 1] || article, onLinkClick: function (r) { return setHistory(function (h) { return __spreadArray(__spreadArray([], h, true), [r], false); }); } })] })));
    }
    if (!((_c = article.blocks) === null || _c === void 0 ? void 0 : _c.length)) {
        if (article.type === 'PDF' && ((_e = (_d = article.attachments) === null || _d === void 0 ? void 0 : _d[0]) === null || _e === void 0 ? void 0 : _e.secureName)) {
            return (0, jsx_runtime_1.jsx)(components_1.PDFBlockUI, { info: { link: article.attachments[0].secureName } });
        }
        else if (article.htmlContent) {
            return ((0, jsx_runtime_1.jsx)("div", { style: style, dangerouslySetInnerHTML: {
                    __html: (0, utilities_1.sanitize_user_html)(article.htmlContent)
                } }));
        }
        else {
            return ((0, jsx_runtime_1.jsx)("div", __assign({ style: style }, { children: article.textContent })));
        }
    }
    return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ container: true, direction: "column", justifyContent: "center", ref: rootRef, style: _style, spacing: spacing }, { children: article.blocks.map(function (block, i) {
            var _a, _b;
            return ((0, jsx_runtime_1.jsx)(material_1.Grid, __assign({ item: true }, { children: block.type === 'h1' ? ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ component: "h1", sx: { fontSize: 28, fontWeight: 'bold', m: 0, p: 0 }, style: blockStyleToCSS(block.style) }, { children: block.info.text })))
                    : block.type === 'h2' ? ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ component: "h2", sx: { fontSize: 23, m: 0, p: 0 }, style: blockStyleToCSS(block.style) }, { children: block.info.text })))
                        : block.type === 'html' ? ((0, jsx_runtime_1.jsx)("div", { style: __assign({ fontSize: 18, lineHeight: '25pt' }, blockStyleToCSS(block.style)), className: (0, css_1.css)(templateObject_1 || (templateObject_1 = __makeTemplateObject(["p {\n                margin-top: 0;\n                margin-bottom: 0;\n              }"], ["p {\n                margin-top: 0;\n                margin-bottom: 0;\n              }"]))), dangerouslySetInnerHTML: {
                                __html: (0, utilities_1.sanitize_user_html)(block.info.html.replaceAll(/style="*"/g, ''))
                            } }))
                            : block.type === 'raw-html' ? ((0, jsx_runtime_1.jsx)("div", { style: __assign({ fontSize: 18, lineHeight: '25pt' }, blockStyleToCSS(block.style)), dangerouslySetInnerHTML: {
                                    __html: (0, utilities_1.sanitize_html_for_cms)(block.info.html)
                                } }))
                                : block.type === 'image' ? ((0, jsx_runtime_1.jsx)("img", { src: block.info.link, alt: block.info.alt || '', style: __assign({ maxWidth: block.info.maxWidth || '100%', maxHeight: block.info.maxHeight || undefined, height: block.info.height || undefined, width: block.info.width || undefined }, blockStyleToCSS(block.style)) }))
                                    : block.type === 'youtube' ? ((0, exports.youtube_embed_src)(block.info.link) ? ((0, jsx_runtime_1.jsx)("iframe", { width: rootWidth, height: rootWidth * 315 / 560, title: "YouTube video player ".concat(i), allowFullScreen: true, referrerPolicy: "strict-origin-when-cross-origin", src: (0, exports.youtube_embed_src)(block.info.link) })) : null)
                                        : block.type === 'iframe' ? ((0, exports.iframe_embed_src)(block.info.link) ? ((0, jsx_runtime_1.jsx)("iframe", { width: rootWidth, height: rootWidth * (block.info.height || 315) / (block.info.width || 560), title: (_a = block.info.name) !== null && _a !== void 0 ? _a : "embedded link ".concat(i), allowFullScreen: true, src: (0, exports.iframe_embed_src)(block.info.link) })) : null)
                                            : block.type === 'pdf' ? ((0, jsx_runtime_1.jsx)(components_1.PDFBlockUI, { info: block.info }))
                                                : (block.type === 'content-link' && block.info.recordId && findById(block.info.recordId, { batch: true })) ? ((0, jsx_runtime_1.jsx)(material_1.Typography, __assign({ sx: { cursor: 'pointer', textDecoration: 'underline' }, onClick: function () {
                                                        var r = findById(block.info.recordId);
                                                        if (r) {
                                                            if (onLinkClick) {
                                                                onLinkClick(r);
                                                            }
                                                            else {
                                                                setHistory(function (h) { return __spreadArray(__spreadArray([], h, true), [r], false); });
                                                            }
                                                        }
                                                    } }, { children: ((_b = findById(block.info.recordId)) === null || _b === void 0 ? void 0 : _b.title) || 'Loading...' })))
                                                    : null }), i));
        }) })));
};
exports.ArticleViewer = ArticleViewer;
var html_for_article = function (article, options) {
    var _a;
    var rootWidth = (options === null || options === void 0 ? void 0 : options.rootWidth) || 400;
    var content = (((_a = article.blocks) !== null && _a !== void 0 ? _a : [])
        .map(function (block, i) {
        var _a, _b;
        return block.type === 'h1' ? ("<h1>".concat(escape_html(block.info.text), "</h1>"))
            : block.type === 'h2' ? ("<h2>".concat(escape_html(block.info.text), "</h2>"))
                : block.type === 'html' ? ("<div>".concat((0, utilities_1.sanitize_user_html)((0, utilities_1.sanitize_user_html)(block.info.html)), "</div>"))
                    : block.type === 'raw-html' ? ("<div>".concat((0, utilities_1.sanitize_html_for_cms)(block.info.html), "</div>"))
                        : block.type === 'image' ? (
                        // wrap with div to supporting centering later
                        "<div style=\"\">\n            <img src=\"".concat(escape_html(block.info.link), "\" alt=\"").concat(escape_html(block.info.alt || ''), "\" style=\"max-width: ").concat(escape_html(block.info.maxWidth || '100%'), "; max-height: ").concat(escape_html(block.info.maxHeight || undefined), "; height: ").concat(escape_html(block.info.height || undefined), "; width: ").concat(escape_html(block.info.width || undefined), ";\" />\n          </div>"))
                            : block.type === 'youtube' ? ((0, exports.youtube_embed_src)(block.info.link) ? ("<iframe width=\"".concat(rootWidth, "\"\n            height=\"").concat(rootWidth * 315 / 560, "\"\n            title=\"").concat("YouTube video player ".concat(i), "\"\n            allowFullScreen\n            referrerpolicy=\"strict-origin-when-cross-origin\"\n            src=\"").concat(escape_html((0, exports.youtube_embed_src)(block.info.link)), "\"\n            style=\"margin-top: 12; margin-bottom: 12\"\n          >\n          </iframe>")) : '')
                                : block.type === 'iframe' ? ((0, exports.iframe_embed_src)(block.info.link) ? ("<iframe width=\"".concat(rootWidth, "\" allowFullScreen\n            height=\"").concat(escape_html(rootWidth * (block.info.height || 315) / (block.info.width || 560)), "\"\n            title=\"").concat(escape_html((_a = block.info.name) !== null && _a !== void 0 ? _a : "embedded link ".concat(i)), "\"\n            src=\"").concat(escape_html((0, exports.iframe_embed_src)(block.info.link)), "\"\n            style=\"margin-top: 12; margin-bottom: 12\"\n          >\n          </iframe> ")) : '')
                                    : block.type === 'pdf' ? (
                                    // a legacy secureName or relative link cannot be resolved here (this export is synchronous), so
                                    // only an absolute https:// source is emitted
                                    (0, exports.iframe_embed_src)(block.info.link) ? ("<iframe width=\"".concat(rootWidth, "\" allowFullScreen\n            height=\"500\"\n            title=\"").concat(escape_html((_b = block.info.name) !== null && _b !== void 0 ? _b : "embedded pdf ".concat(i)), "\"\n            src=\"").concat(escape_html((0, exports.iframe_embed_src)(block.info.link)), "\"\n            style=\"margin-top: 12; margin-bottom: 12\"\n          >\n          </iframe>")) : '')
                                        : '';
    })
        .join('<br />'));
    return ("<div>".concat(content, "</div>"));
};
exports.html_for_article = html_for_article;
var templateObject_1;
//# sourceMappingURL=ContentViewer.js.map