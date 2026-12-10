"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DraggableList = exports.ScrollingList = exports.List = exports.ListItem = exports.ObjectRow = exports.ObjectHeader = exports.SUPPORTS_FORMS = exports.Form = exports.WithHTMLFormContext = exports.Flex = exports.WithHover = exports.compute_flex_direction_with_props = exports.resolve_direction_for_props = exports.Video = exports.Image = exports.ConditionalWrap = exports.IN_REACT_WEB = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const material_1 = require("@mui/material");
const errors_1 = require("./errors");
const mui_1 = require("./mui");
const react_beautiful_dnd_1 = require("react-beautiful-dnd");
const DragIndicator_1 = __importDefault(require("@mui/icons-material/DragIndicator"));
const react_window_1 = require("react-window");
const CMS_1 = require("./CMS");
const _1 = require(".");
exports.IN_REACT_WEB = true;
const ConditionalWrap = ({ condition, Wrapper, wrapperProps, children }) => {
    if (condition)
        return (0, jsx_runtime_1.jsx)(Wrapper, { ...wrapperProps, children: children });
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: children });
};
exports.ConditionalWrap = ConditionalWrap;
const Image = ({ src, alt, style, onClick, crossOrigin, ...props }) => ((0, jsx_runtime_1.jsx)("img", { crossOrigin: crossOrigin, src: src, alt: alt, onClick: onClick, style: { cursor: !!onClick ? 'pointer' : undefined, ...props, ...style } }));
exports.Image = Image;
const Video = ({ style, dimensions, ...props }) => ((0, jsx_runtime_1.jsx)("video", { ...props, controls: true, style: {
        ...style, ...dimensions
    } }));
exports.Video = Video;
const resolve_direction_for_props = (row, col) => (row ? 'row'
    : col ? 'column'
        : 'row' // default to row, like web
);
exports.resolve_direction_for_props = resolve_direction_for_props;
const compute_flex_direction_with_props = (direction, reverse) => (reverse === true
    ? direction + '-reverse'
    : direction);
exports.compute_flex_direction_with_props = compute_flex_direction_with_props;
const WithHover = ({ hoveredColor, notHoveredColor, flex, disabled, children, style = {} }) => {
    const [hovered, setHovered] = (0, react_1.useState)(false);
    if (disabled)
        return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: children });
    return ((0, jsx_runtime_1.jsx)("span", { onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), style: {
            display: flex ? 'flex' : undefined,
            flex: flex ? 1 : undefined,
            cursor: disabled ? undefined : 'pointer',
            backgroundColor: hovered && !disabled ? hoveredColor : notHoveredColor,
            ...style,
        }, children: children }));
};
exports.WithHover = WithHover;
const Flex = (props) => {
    var _a, _b, _c, _d, _e, _f, _g;
    const direction = (0, exports.resolve_direction_for_props)(props.row, props.column);
    const flexDirection = (0, exports.compute_flex_direction_with_props)(direction, props.reverse);
    const flex = (_a = props.flex) !== null && _a !== void 0 ? _a : 0;
    const flexShrink = (_b = props.shrink) !== null && _b !== void 0 ? _b : 1; // same default as web
    const children = (_c = props.children) !== null && _c !== void 0 ? _c : null;
    const wrap = (_d = props.wrap) !== null && _d !== void 0 ? _d : 'wrap';
    const style = {
        alignItems: props.alignItems,
        alignContent: (_e = props.alignContent) !== null && _e !== void 0 ? _e : 'stretch', // web default 
        justifyContent: props.justifyContent,
        alignSelf: props.alignSelf,
        flex,
        flexDirection,
        flexWrap: wrap,
        display: 'flex',
        flexShrink,
        ...props.style,
    };
    if (props.component === 'span')
        return ((0, jsx_runtime_1.jsx)("span", { style: style, id: props.id, onClick: (_f = props.onClick) !== null && _f !== void 0 ? _f : props.onPress, children: children }));
    return ((0, jsx_runtime_1.jsx)("div", { style: style, id: props.id, onClick: (_g = props.onClick) !== null && _g !== void 0 ? _g : props.onPress, children: children }));
};
exports.Flex = Flex;
exports.WithHTMLFormContext = react_1.default.createContext({ loading: false });
const Form = ({ onSubmit, uniquenessError, onError, children, style }) => {
    const { errorDisplay, handleAPIError, loading } = (0, errors_1.useHandleError)({ uniquenessError, onError });
    return ((0, jsx_runtime_1.jsx)(exports.WithHTMLFormContext.Provider, { value: { loading }, children: (0, jsx_runtime_1.jsxs)("form", { style: style, onSubmit: e => handleAPIError(async () => {
                e.preventDefault();
                await onSubmit();
            }), children: [children, errorDisplay && errorDisplay] }) }));
};
exports.Form = Form;
exports.SUPPORTS_FORMS = true;
const ObjectHeader = ({ item }) => {
    return ((0, jsx_runtime_1.jsx)(exports.Flex, { row: true, children: Object.keys(item).map(k => {
            return ((0, jsx_runtime_1.jsx)(exports.Flex, { children: k }, k));
        }) }));
};
exports.ObjectHeader = ObjectHeader;
const ObjectRow = ({ item, onClick, index, style }) => {
    return ((0, jsx_runtime_1.jsx)(exports.Flex, { row: true, style: style, children: Object.keys(item).map((_k, i) => {
            const key = _k;
            return ((0, jsx_runtime_1.jsx)(exports.Flex, { column: true, onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(item), children: typeof item[key] === 'object'
                    ? JSON.stringify(item[key])
                    : item[key] }, _k !== null && _k !== void 0 ? _k : i));
        }) }));
};
exports.ObjectRow = ObjectRow;
const ListItem = ({ item, index, render, onClick, renderProps, style }) => {
    if (render)
        return render(item, { index, onClick, ...renderProps });
    return (0, jsx_runtime_1.jsx)(exports.ObjectRow, { item: item, index: index, onClick: onClick, style: style });
};
exports.ListItem = ListItem;
const List = ({ scrollToBottom, items, hoveredColor, notHoveredColor, emptyComponent, render, renderProps, onClick, reverse, style, rowStyle, }) => {
    const scrollRef = (0, react_1.useRef)(null);
    if (items.length === 0 && emptyComponent)
        return emptyComponent;
    (0, react_1.useEffect)(() => {
        var _a, _b;
        if (!scrollToBottom)
            return;
        (_b = (_a = scrollRef.current) === null || _a === void 0 ? void 0 : _a.scroll) === null || _b === void 0 ? void 0 : _b.call(_a, { top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, [scrollToBottom, items.length]);
    return ((0, jsx_runtime_1.jsx)("div", { style: { overflowY: 'auto', ...style }, ref: scrollRef, children: (0, jsx_runtime_1.jsx)(exports.Flex, { flex: 1, column: true, reverse: reverse, children: items.map((item, i) => {
                var _a, _b;
                return hoveredColor
                    ? (0, jsx_runtime_1.jsx)(exports.WithHover, { flex: true, hoveredColor: hoveredColor, notHoveredColor: notHoveredColor, children: (0, jsx_runtime_1.jsx)(exports.ListItem, { index: i, item: item, render: render, renderProps: renderProps, onClick: onClick, style: rowStyle }) }, (_a = item.id) !== null && _a !== void 0 ? _a : i)
                    : (0, jsx_runtime_1.jsx)(exports.ListItem, { index: i, item: item, render: render, renderProps: renderProps, onClick: onClick, style: rowStyle }, (_b = item.id) !== null && _b !== void 0 ? _b : i);
            }) }) }));
};
exports.List = List;
const ScrollingList = ({ title, maxHeight, maxWidth, minHeight, titleStyle, items, emptyText, doneLoading, loadMore, Item, renderItem, TitleComponent, titleActionsComponent, style, header, itemContainerStyle, virtualization, loadMoreOptions, initialScrollOffset, scrollRef, }) => {
    var _a, _b;
    const width = (0, CMS_1.usePageWidth)();
    const fetchRef = (0, react_1.useRef)(0);
    const titleStyleWithDefaults = { fontSize: 20, fontWeight: 'bold', marginBottom: 3, ...titleStyle };
    const rowHeight = (_a = virtualization === null || virtualization === void 0 ? void 0 : virtualization.rowHeight) !== null && _a !== void 0 ? _a : 40;
    const [loading, setLoading] = (0, react_1.useState)(false);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", style: {
            maxWidth,
            overflowX: maxWidth ? 'auto' : undefined,
            ...style,
        }, children: [TitleComponent
                ? (0, jsx_runtime_1.jsx)(TitleComponent, { title: title, titleStyle: titleStyleWithDefaults })
                : ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", children: [typeof title === 'string'
                            ? ((0, jsx_runtime_1.jsx)(material_1.Typography, { style: titleStyleWithDefaults, children: title }))
                            : title, (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: titleActionsComponent })] })), header, (0, jsx_runtime_1.jsxs)("div", { style: {
                    minHeight, maxHeight, overflowY: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.virtualize) ? undefined : 'auto',
                    ...itemContainerStyle,
                }, onScroll: e => {
                    if ((doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading()) || !loadMore)
                        return;
                    const atBottom = e.currentTarget.scrollHeight - e.currentTarget.scrollTop <= e.currentTarget.clientHeight + 5;
                    if (!atBottom)
                        return;
                    if (fetchRef.current === e.currentTarget.scrollHeight)
                        return;
                    fetchRef.current = e.currentTarget.scrollHeight;
                    loadMore().catch(console.error);
                }, children: [items.length === 0
                        ? typeof emptyText === 'string'
                            ? (0, jsx_runtime_1.jsx)(material_1.Typography, { children: emptyText })
                            : emptyText
                        : (virtualization === null || virtualization === void 0 ? void 0 : virtualization.virtualize) ? ((0, jsx_runtime_1.jsx)(react_window_1.FixedSizeList, { initialScrollOffset: initialScrollOffset, ref: scrollRef, style: { overflowX: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.hideHorizontalScroll) ? 'hidden' : undefined }, height: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.height) || window.innerHeight - 225, width: typeof virtualization.width === 'string'
                                ? virtualization.width
                                : ((_b = virtualization === null || virtualization === void 0 ? void 0 : virtualization.width) !== null && _b !== void 0 ? _b : width) - 200 - ((virtualization === null || virtualization === void 0 ? void 0 : virtualization.widthOffset) || 0), itemCount: items.length, itemSize: rowHeight, itemData: items, itemKey: (index, data) => data[index].id, onScroll: p => {
                                const tableHeight = (virtualization === null || virtualization === void 0 ? void 0 : virtualization.height) || window.innerHeight - 225;
                                if (p.scrollOffset, (tableHeight + p.scrollOffset) / (items.length * rowHeight) < .75) {
                                    return;
                                }
                                if ((doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading()) || !loadMore)
                                    return;
                                setLoading(true);
                                loadMore(loadMoreOptions).catch(console.error).finally(() => setLoading(false));
                            }, children: ({ data, index, style }) => ((0, jsx_runtime_1.jsxs)("div", { style: style, children: [renderItem ? renderItem({ item: data[index], index }) : (0, jsx_runtime_1.jsx)(Item, { item: data[index], index: index }, data[index].id), index === items.length - 1 && loadMore && !(doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading()) &&
                                        (0, jsx_runtime_1.jsx)("div", { style: { textAlign: 'center' }, children: (0, jsx_runtime_1.jsx)(_1.LoadingButton, { submitText: "Load Older Data", submittingText: "Loading...", disabled: doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading(), onClick: loadMore, variant: "outlined", style: { width: 200, textAlign: 'center', marginTop: 10 } }) })] })) })) : (items.map((item, index) => (renderItem ? renderItem({ item, index }) : (0, jsx_runtime_1.jsx)(Item, { item: item, index: index }, item.id)))), loading && (0, jsx_runtime_1.jsx)(mui_1.LinearProgress, { style: { position: 'relative', bottom: 3, minHeight: 7 } })] })] }));
};
exports.ScrollingList = ScrollingList;
const getListStyle = (isDraggingOver) => ({
// background: isDraggingOver ? "#ffffff44" : undefined,
// padding: `${grid}px`,
// width: '250px'
});
const grid = 2;
const defaultStyles = {
// border: '1px solid',
// borderColor: "primary.main",
// borderRadius: grid / 2,
};
const getItemStyle = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: "none",
    padding: `${grid}px`,
    margin: `0 0 ${grid}px 0`,
    // change background colour if dragging
    backgroundColor: isDragging ? "#ffffff88" : undefined,
    ...defaultStyles,
    // styles we need to apply on draggables
    ...draggableStyle
});
const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
};
const DRAG_ICON_WIDTH = 20;
const DraggableList = ({ title, titleStyle, items: _items, emptyText, Item, TitleComponent, titleActionsComponent, style, noWrap, header, itemContainerStyle, onReorder, virtualization, doneLoading, loadMore, maxWidth, minHeight, maxHeight, loadMoreOptions, }) => {
    var _a;
    const width = (0, CMS_1.usePageWidth)();
    const titleStyleWithDefaults = { fontSize: 20, fontWeight: 'bold', marginBottom: 3, ...titleStyle };
    const rowHeight = (_a = virtualization === null || virtualization === void 0 ? void 0 : virtualization.rowHeight) !== null && _a !== void 0 ? _a : 40;
    const [items, setItems] = (0, react_1.useState)(_items);
    const [updating, setUpdating] = (0, react_1.useState)(false);
    const [loading, setLoading] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        setItems(_items);
    }, [_items]);
    const Row = (0, react_1.useMemo)(() => ({ data, index, style }) => ((0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.Draggable, { index: index, draggableId: data[index].id.toString(), isDragDisabled: updating, children: (provided, snapshot) => ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", ref: provided.innerRef, ...provided.draggableProps, ...provided.dragHandleProps, sx: {
                ...getItemStyle(snapshot.isDragging, provided.draggableProps.style),
                // ...itemStyle,
            }, style: { height: rowHeight, ...style }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: DRAG_ICON_WIDTH, height: DRAG_ICON_WIDTH, ml: '2px' }, children: (0, jsx_runtime_1.jsx)(DragIndicator_1.default, { fontSize: 'small', color: updating ? 'inherit' : "primary" }) }), (0, jsx_runtime_1.jsx)(Item, { item: data[index], index: index }, data[index].id)] })) }, data[index].id)), [updating, rowHeight, Item]);
    const handleDragEnd = (0, react_1.useCallback)(async (result) => {
        if (!result.destination) {
            return;
        }
        if (result.destination === result.source)
            return;
        try {
            const updated = reorder(items, result.source.index, result.destination.index);
            setItems(updated);
            setUpdating(true);
            await (onReorder === null || onReorder === void 0 ? void 0 : onReorder(updated.map(({ id }, index) => ({ id: id.toString(), index }))));
        }
        catch (err) {
            setItems(items); // in case of error, reset with original data
        }
        finally {
            setUpdating(false);
        }
    }, [items, onReorder]);
    return ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, direction: "column", wrap: noWrap ? 'nowrap' : undefined, style: {
            maxWidth,
            overflowX: maxWidth ? 'auto' : undefined,
            ...style,
        }, children: [TitleComponent
                ? (0, jsx_runtime_1.jsx)(TitleComponent, { title: title, titleStyle: titleStyleWithDefaults })
                : ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", justifyContent: "space-between", children: [typeof title === 'string'
                            ? ((0, jsx_runtime_1.jsx)(material_1.Typography, { style: titleStyleWithDefaults, children: title }))
                            : title, (0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, children: titleActionsComponent })] })), header, (0, jsx_runtime_1.jsxs)("div", { style: {
                    minHeight, maxHeight, // overflowY: 'auto',
                    ...itemContainerStyle
                }, children: [items.length === 0
                        ? typeof emptyText === 'string'
                            ? (0, jsx_runtime_1.jsx)(material_1.Typography, { children: emptyText })
                            : emptyText
                        : null, (0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.DragDropContext, { onDragEnd: handleDragEnd, children: (0, jsx_runtime_1.jsx)(react_beautiful_dnd_1.Droppable, { droppableId: "droppable", mode: "virtual", renderClone: (provided, snapshot, rubric) => ((0, jsx_runtime_1.jsxs)(material_1.Grid, { container: true, alignItems: "center", wrap: "nowrap", ref: provided.innerRef, ...provided.draggableProps, ...provided.dragHandleProps, sx: {
                                    ...getItemStyle(snapshot.isDragging, provided.draggableProps.style),
                                    // ...itemStyle,
                                }, style: { height: rowHeight, margin: 0 }, children: [(0, jsx_runtime_1.jsx)(material_1.Grid, { item: true, sx: { width: DRAG_ICON_WIDTH, height: DRAG_ICON_WIDTH, ml: '2px' }, children: (0, jsx_runtime_1.jsx)(DragIndicator_1.default, { fontSize: 'small', color: updating ? 'inherit' : "primary" }) }), (0, jsx_runtime_1.jsx)(Item, { item: items[rubric.source.index], index: rubric.source.index }, items[rubric.source.index].id)] })), children: (provided) => {
                                var _a;
                                return ((0, jsx_runtime_1.jsx)(react_window_1.FixedSizeList, { style: { overflowX: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.hideHorizontalScroll) ? 'hidden' : undefined }, height: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.height) || window.innerHeight - 225, width: typeof (virtualization === null || virtualization === void 0 ? void 0 : virtualization.width) === 'string'
                                        ? virtualization === null || virtualization === void 0 ? void 0 : virtualization.width
                                        : ((_a = virtualization === null || virtualization === void 0 ? void 0 : virtualization.width) !== null && _a !== void 0 ? _a : width) - 200 - ((virtualization === null || virtualization === void 0 ? void 0 : virtualization.widthOffset) || 0), itemCount: items.length, itemSize: rowHeight, outerRef: provided.innerRef, itemData: items, itemKey: (index, data) => data[index].id, onScroll: p => {
                                        const tableHeight = (virtualization === null || virtualization === void 0 ? void 0 : virtualization.height) || window.innerHeight - 225;
                                        if (p.scrollOffset, (tableHeight + p.scrollOffset) / (items.length * rowHeight) < .75) {
                                            return;
                                        }
                                        if ((doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading()) || !loadMore)
                                            return;
                                        setLoading(true);
                                        loadMore(loadMoreOptions).finally(() => setLoading(false));
                                    }, children: Row }));
                            } }) }), loading && (0, jsx_runtime_1.jsx)(mui_1.LinearProgress, { style: { position: 'relative', bottom: 3, minHeight: 7 } })] })] }));
};
exports.DraggableList = DraggableList;
//# sourceMappingURL=layout.js.map