import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { is_https_embed_url, sanitize_user_html, sanitize_html_for_cms } from "@tellescope/utilities";
import { Button, Grid, Typography } from "@mui/material";
import { PDFBlockUI } from "./components";
import { css } from "@emotion/css";
import { useManagedContentRecords } from "../state";
/**
 * A hook that tracks the height of page content and updates when content changes.
 * @param options - Configuration options
 * @returns Current content height in pixels
 */
export const usePageContentHeight = (options = {}) => {
    const { debounceTime = 100, targetSelector = 'body' } = options;
    const [contentHeight, setContentHeight] = useState(0);
    const debounceTimerRef = useRef(null);
    const observerRef = useRef(null);
    useEffect(() => {
        // Function to measure content height
        const updateContentHeight = () => {
            const targetElement = document.querySelector(targetSelector);
            if (targetElement) {
                // Use scrollHeight to get the total height including overflow content
                const height = targetElement.scrollHeight;
                setContentHeight(height);
            }
        };
        // Debounced update function
        const debouncedUpdate = () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
            debounceTimerRef.current = setTimeout(() => {
                updateContentHeight();
            }, debounceTime);
        };
        // Initial measurement
        updateContentHeight();
        // Set up mutation observer to detect content changes
        observerRef.current = new MutationObserver(debouncedUpdate);
        const targetElement = document.querySelector(targetSelector);
        if (targetElement) {
            observerRef.current.observe(targetElement, {
                childList: true, // Watch for changes in direct children
                subtree: true, // Watch for changes in the entire subtree
                characterData: true, // Watch for changes in text content
                attributes: true // Watch for changes in attributes (may affect layout)
            });
        }
        // Cleanup
        return () => {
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
export const usePageHeight = () => {
    const [height, setHeight] = useState(window.innerHeight);
    useEffect(() => {
        const handler = () => setHeight(window.innerHeight);
        window.addEventListener('resize', handler);
        return () => window.removeEventListener('resize', handler);
    }, []);
    return height;
};
export const usePageWidth = () => {
    const [width, setWidth] = useState(window.innerWidth);
    useEffect(() => {
        const handler = () => setWidth(window.innerWidth);
        window.addEventListener('resize', handler);
        return () => window.removeEventListener('resize', handler);
    }, []);
    return width;
};
export const correct_youtube_link_for_embed = (link) => {
    return link.replace('/watch?v=', '/embed/').split('&')[0];
};
/** The frame address for a YouTube block, or undefined unless it is an absolute https:// URL */
export const youtube_embed_src = (link) => {
    const src = correct_youtube_link_for_embed(link !== null && link !== void 0 ? link : '');
    return is_https_embed_url(src) ? src : undefined;
};
/** The frame address for an iframe block, or undefined unless it is an absolute https:// URL */
export const iframe_embed_src = (link) => is_https_embed_url(link) ? link : undefined;
// Entity-escapes a value interpolated into the HTML string built by html_for_article
const escape_html = (value) => String(value !== null && value !== void 0 ? value : '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
const blockStyleToCSS = (style) => {
    if (!style)
        return {};
    const cssStyle = {};
    if (style.width)
        cssStyle.width = `${style.width}px`;
    if (style.height)
        cssStyle.height = `${style.height}px`;
    if (style.backgroundColor)
        cssStyle.backgroundColor = style.backgroundColor;
    if (style.textColor)
        cssStyle.color = style.textColor;
    if (style.borderColor || style.borderWidth) {
        cssStyle.border = `${style.borderWidth || 1}px solid ${style.borderColor || '#cccccc'}`;
    }
    // Add default styling when any box style is applied
    if (Object.keys(cssStyle).length > 0) {
        cssStyle.padding = cssStyle.padding || '10px';
        cssStyle.display = cssStyle.display || 'inline-block';
    }
    return cssStyle;
};
export const ArticleViewer = ({ article, width, maxWidth, spacing = 2, style, iframeWidthAdjustment = 0, onLinkClick, }) => {
    var _a, _b, _c, _d;
    const [, { findById }] = useManagedContentRecords({ dontFetch: true });
    const _style = { ...style, width, maxWidth };
    const pageWidth = usePageWidth();
    const rootRef = useRef(null);
    const [rootWidth, setRootWidth] = useState(0);
    const [history, setHistory] = useState([]);
    useLayoutEffect(() => {
        var _a;
        var _b;
        setRootWidth(((_b = (_a = rootRef.current) === null || _a === void 0 ? void 0 : _a.offsetWidth) !== null && _b !== void 0 ? _b : 0) + iframeWidthAdjustment);
    }, [(_a = rootRef.current) === null || _a === void 0 ? void 0 : _a.offsetWidth, pageWidth]); // refresh on page width change
    if (history.length > 0) {
        return (_jsxs(Grid, { container: true, children: [history.length > 0 &&
                    _jsx(Grid, { item: true, sx: { mb: 1 }, children: _jsx(Button, { variant: "contained", onClick: () => setHistory(history.slice(0, history.length - 1)), children: "Back to Previous Article" }) }), _jsx(ArticleViewer, { article: history[history.length - 1] || article, onLinkClick: r => setHistory(h => [...h, r]) })] }));
    }
    if (!((_b = article.blocks) === null || _b === void 0 ? void 0 : _b.length)) {
        if (article.type === 'PDF' && ((_d = (_c = article.attachments) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.secureName)) {
            return _jsx(PDFBlockUI, { info: { link: article.attachments[0].secureName } });
        }
        else if (article.htmlContent) {
            return (_jsx("div", { style: style, dangerouslySetInnerHTML: {
                    __html: sanitize_user_html(article.htmlContent)
                } }));
        }
        else {
            return (_jsx("div", { style: style, children: article.textContent }));
        }
    }
    return (_jsx(Grid, { container: true, direction: "column", justifyContent: "center", ref: rootRef, style: _style, spacing: spacing, children: article.blocks.map((block, i) => {
            var _a;
            var _b;
            return (_jsx(Grid, { item: true, children: block.type === 'h1' ? (_jsx(Typography, { component: "h1", sx: { fontSize: 28, fontWeight: 'bold', m: 0, p: 0 }, style: blockStyleToCSS(block.style), children: block.info.text }))
                    : block.type === 'h2' ? (_jsx(Typography, { component: "h2", sx: { fontSize: 23, m: 0, p: 0 }, style: blockStyleToCSS(block.style), children: block.info.text }))
                        : block.type === 'html' ? (_jsx("div", { style: {
                                fontSize: 18,
                                lineHeight: '25pt',
                                ...blockStyleToCSS(block.style)
                            }, className: css `p {
                margin-top: 0;
                margin-bottom: 0;
              }`, dangerouslySetInnerHTML: {
                                __html: sanitize_user_html(block.info.html.replaceAll(/style="*"/g, ''))
                            } }))
                            : block.type === 'raw-html' ? (_jsx("div", { style: {
                                    fontSize: 18,
                                    lineHeight: '25pt',
                                    ...blockStyleToCSS(block.style)
                                }, dangerouslySetInnerHTML: {
                                    __html: sanitize_html_for_cms(block.info.html)
                                } }))
                                : block.type === 'image' ? (_jsx("img", { src: block.info.link, alt: block.info.alt || '', style: {
                                        maxWidth: block.info.maxWidth || '100%',
                                        maxHeight: block.info.maxHeight || undefined, // '' => undefined
                                        height: block.info.height || undefined, // '' => undefined
                                        width: block.info.width || undefined, // '' => undefined
                                        ...blockStyleToCSS(block.style)
                                    } }))
                                    : block.type === 'youtube' ? (youtube_embed_src(block.info.link) ? (_jsx("iframe", { width: rootWidth, height: rootWidth * 315 / 560, title: `YouTube video player ${i}`, allowFullScreen: true, referrerPolicy: "strict-origin-when-cross-origin", src: youtube_embed_src(block.info.link) })) : null)
                                        : block.type === 'iframe' ? (iframe_embed_src(block.info.link) ? (_jsx("iframe", { width: rootWidth, height: rootWidth * (block.info.height || 315) / (block.info.width || 560), title: (_b = block.info.name) !== null && _b !== void 0 ? _b : `embedded link ${i}`, allowFullScreen: true, src: iframe_embed_src(block.info.link) })) : null)
                                            : block.type === 'pdf' ? (_jsx(PDFBlockUI, { info: block.info }))
                                                : (block.type === 'content-link' && block.info.recordId && findById(block.info.recordId, { batch: true })) ? (_jsx(Typography, { sx: { cursor: 'pointer', textDecoration: 'underline' }, onClick: () => {
                                                        const r = findById(block.info.recordId);
                                                        if (r) {
                                                            if (onLinkClick) {
                                                                onLinkClick(r);
                                                            }
                                                            else {
                                                                setHistory(h => [...h, r]);
                                                            }
                                                        }
                                                    }, children: ((_a = findById(block.info.recordId)) === null || _a === void 0 ? void 0 : _a.title) || 'Loading...' }))
                                                    : null }, i));
        }) }));
};
export const html_for_article = (article, options) => {
    var _a;
    const rootWidth = (options === null || options === void 0 ? void 0 : options.rootWidth) || 400;
    const content = (((_a = article.blocks) !== null && _a !== void 0 ? _a : [])
        .map((block, i) => {
        var _a, _b;
        return block.type === 'h1' ? (`<h1>${escape_html(block.info.text)}</h1>`)
            : block.type === 'h2' ? (`<h2>${escape_html(block.info.text)}</h2>`)
                : block.type === 'html' ? (`<div>${sanitize_user_html(sanitize_user_html(block.info.html))}</div>`)
                    : block.type === 'raw-html' ? (`<div>${sanitize_html_for_cms(block.info.html)}</div>`)
                        : block.type === 'image' ? (
                        // wrap with div to supporting centering later
                        `<div style="">
            <img src="${escape_html(block.info.link)}" alt="${escape_html(block.info.alt || '')}" style="max-width: ${escape_html(block.info.maxWidth || '100%')}; max-height: ${escape_html(block.info.maxHeight || undefined)}; height: ${escape_html(block.info.height || undefined)}; width: ${escape_html(block.info.width || undefined)};" />
          </div>`)
                            : block.type === 'youtube' ? (youtube_embed_src(block.info.link) ? (`<iframe width="${rootWidth}"
            height="${rootWidth * 315 / 560}"
            title="${`YouTube video player ${i}`}"
            allowFullScreen
            referrerpolicy="strict-origin-when-cross-origin"
            src="${escape_html(youtube_embed_src(block.info.link))}"
            style="margin-top: 12; margin-bottom: 12"
          >
          </iframe>`) : '')
                                : block.type === 'iframe' ? (iframe_embed_src(block.info.link) ? (`<iframe width="${rootWidth}" allowFullScreen
            height="${escape_html(rootWidth * (block.info.height || 315) / (block.info.width || 560))}"
            title="${escape_html((_a = block.info.name) !== null && _a !== void 0 ? _a : `embedded link ${i}`)}"
            src="${escape_html(iframe_embed_src(block.info.link))}"
            style="margin-top: 12; margin-bottom: 12"
          >
          </iframe> `) : '')
                                    : block.type === 'pdf' ? (
                                    // a legacy secureName or relative link cannot be resolved here (this export is synchronous), so
                                    // only an absolute https:// source is emitted
                                    iframe_embed_src(block.info.link) ? (`<iframe width="${rootWidth}" allowFullScreen
            height="500"
            title="${escape_html((_b = block.info.name) !== null && _b !== void 0 ? _b : `embedded pdf ${i}`)}"
            src="${escape_html(iframe_embed_src(block.info.link))}"
            style="margin-top: 12; margin-bottom: 12"
          >
          </iframe>`) : '')
                                        : '';
    })
        .join('<br />'));
    return (`<div>${content}</div>`);
};
//# sourceMappingURL=ContentViewer.js.map