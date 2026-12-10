import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Grid, Typography } from "@mui/material";
import { useHandleError } from "./errors";
import { LinearProgress, } from "./mui";
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { FixedSizeList } from 'react-window';
import { usePageWidth } from "./CMS";
import { LoadingButton } from ".";
export const IN_REACT_WEB = true;
export const ConditionalWrap = ({ condition, Wrapper, wrapperProps, children }) => {
    if (condition)
        return _jsx(Wrapper, { ...wrapperProps, children: children });
    return _jsx(_Fragment, { children: children });
};
export const Image = ({ src, alt, style, onClick, crossOrigin, ...props }) => (_jsx("img", { crossOrigin: crossOrigin, src: src, alt: alt, onClick: onClick, style: { cursor: !!onClick ? 'pointer' : undefined, ...props, ...style } }));
export const Video = ({ style, dimensions, ...props }) => (_jsx("video", { ...props, controls: true, style: {
        ...style, ...dimensions
    } }));
export const resolve_direction_for_props = (row, col) => (row ? 'row'
    : col ? 'column'
        : 'row' // default to row, like web
);
export const compute_flex_direction_with_props = (direction, reverse) => (reverse === true
    ? direction + '-reverse'
    : direction);
export const WithHover = ({ hoveredColor, notHoveredColor, flex, disabled, children, style = {} }) => {
    const [hovered, setHovered] = useState(false);
    if (disabled)
        return _jsx(_Fragment, { children: children });
    return (_jsx("span", { onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), style: {
            display: flex ? 'flex' : undefined,
            flex: flex ? 1 : undefined,
            cursor: disabled ? undefined : 'pointer',
            backgroundColor: hovered && !disabled ? hoveredColor : notHoveredColor,
            ...style,
        }, children: children }));
};
export const Flex = (props) => {
    var _a, _b, _c, _d, _e, _f, _g;
    const direction = resolve_direction_for_props(props.row, props.column);
    const flexDirection = compute_flex_direction_with_props(direction, props.reverse);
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
        return (_jsx("span", { style: style, id: props.id, onClick: (_f = props.onClick) !== null && _f !== void 0 ? _f : props.onPress, children: children }));
    return (_jsx("div", { style: style, id: props.id, onClick: (_g = props.onClick) !== null && _g !== void 0 ? _g : props.onPress, children: children }));
};
export const WithHTMLFormContext = React.createContext({ loading: false });
export const Form = ({ onSubmit, uniquenessError, onError, children, style }) => {
    const { errorDisplay, handleAPIError, loading } = useHandleError({ uniquenessError, onError });
    return (_jsx(WithHTMLFormContext.Provider, { value: { loading }, children: _jsxs("form", { style: style, onSubmit: e => handleAPIError(async () => {
                e.preventDefault();
                await onSubmit();
            }), children: [children, errorDisplay && errorDisplay] }) }));
};
export const SUPPORTS_FORMS = true;
export const ObjectHeader = ({ item }) => {
    return (_jsx(Flex, { row: true, children: Object.keys(item).map(k => {
            return (_jsx(Flex, { children: k }, k));
        }) }));
};
export const ObjectRow = ({ item, onClick, index, style }) => {
    return (_jsx(Flex, { row: true, style: style, children: Object.keys(item).map((_k, i) => {
            const key = _k;
            return (_jsx(Flex, { column: true, onClick: () => onClick === null || onClick === void 0 ? void 0 : onClick(item), children: typeof item[key] === 'object'
                    ? JSON.stringify(item[key])
                    : item[key] }, _k !== null && _k !== void 0 ? _k : i));
        }) }));
};
export const ListItem = ({ item, index, render, onClick, renderProps, style }) => {
    if (render)
        return render(item, { index, onClick, ...renderProps });
    return _jsx(ObjectRow, { item: item, index: index, onClick: onClick, style: style });
};
export const List = ({ scrollToBottom, items, hoveredColor, notHoveredColor, emptyComponent, render, renderProps, onClick, reverse, style, rowStyle, }) => {
    const scrollRef = useRef(null);
    if (items.length === 0 && emptyComponent)
        return emptyComponent;
    useEffect(() => {
        var _a, _b;
        if (!scrollToBottom)
            return;
        (_b = (_a = scrollRef.current) === null || _a === void 0 ? void 0 : _a.scroll) === null || _b === void 0 ? void 0 : _b.call(_a, { top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }, [scrollToBottom, items.length]);
    return (_jsx("div", { style: { overflowY: 'auto', ...style }, ref: scrollRef, children: _jsx(Flex, { flex: 1, column: true, reverse: reverse, children: items.map((item, i) => {
                var _a, _b;
                return hoveredColor
                    ? _jsx(WithHover, { flex: true, hoveredColor: hoveredColor, notHoveredColor: notHoveredColor, children: _jsx(ListItem, { index: i, item: item, render: render, renderProps: renderProps, onClick: onClick, style: rowStyle }) }, (_a = item.id) !== null && _a !== void 0 ? _a : i)
                    : _jsx(ListItem, { index: i, item: item, render: render, renderProps: renderProps, onClick: onClick, style: rowStyle }, (_b = item.id) !== null && _b !== void 0 ? _b : i);
            }) }) }));
};
export const ScrollingList = ({ title, maxHeight, maxWidth, minHeight, titleStyle, items, emptyText, doneLoading, loadMore, Item, renderItem, TitleComponent, titleActionsComponent, style, header, itemContainerStyle, virtualization, loadMoreOptions, initialScrollOffset, scrollRef, }) => {
    var _a, _b;
    const width = usePageWidth();
    const fetchRef = useRef(0);
    const titleStyleWithDefaults = { fontSize: 20, fontWeight: 'bold', marginBottom: 3, ...titleStyle };
    const rowHeight = (_a = virtualization === null || virtualization === void 0 ? void 0 : virtualization.rowHeight) !== null && _a !== void 0 ? _a : 40;
    const [loading, setLoading] = useState(false);
    return (_jsxs(Grid, { container: true, direction: "column", style: {
            maxWidth,
            overflowX: maxWidth ? 'auto' : undefined,
            ...style,
        }, children: [TitleComponent
                ? _jsx(TitleComponent, { title: title, titleStyle: titleStyleWithDefaults })
                : (_jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", children: [typeof title === 'string'
                            ? (_jsx(Typography, { style: titleStyleWithDefaults, children: title }))
                            : title, _jsx(Grid, { item: true, children: titleActionsComponent })] })), header, _jsxs("div", { style: {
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
                            ? _jsx(Typography, { children: emptyText })
                            : emptyText
                        : (virtualization === null || virtualization === void 0 ? void 0 : virtualization.virtualize) ? (_jsx(FixedSizeList, { initialScrollOffset: initialScrollOffset, ref: scrollRef, style: { overflowX: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.hideHorizontalScroll) ? 'hidden' : undefined }, height: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.height) || window.innerHeight - 225, width: typeof virtualization.width === 'string'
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
                            }, children: ({ data, index, style }) => (_jsxs("div", { style: style, children: [renderItem ? renderItem({ item: data[index], index }) : _jsx(Item, { item: data[index], index: index }, data[index].id), index === items.length - 1 && loadMore && !(doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading()) &&
                                        _jsx("div", { style: { textAlign: 'center' }, children: _jsx(LoadingButton, { submitText: "Load Older Data", submittingText: "Loading...", disabled: doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading(), onClick: loadMore, variant: "outlined", style: { width: 200, textAlign: 'center', marginTop: 10 } }) })] })) })) : (items.map((item, index) => (renderItem ? renderItem({ item, index }) : _jsx(Item, { item: item, index: index }, item.id)))), loading && _jsx(LinearProgress, { style: { position: 'relative', bottom: 3, minHeight: 7 } })] })] }));
};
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
export const DraggableList = ({ title, titleStyle, items: _items, emptyText, Item, TitleComponent, titleActionsComponent, style, noWrap, header, itemContainerStyle, onReorder, virtualization, doneLoading, loadMore, maxWidth, minHeight, maxHeight, loadMoreOptions, }) => {
    var _a;
    const width = usePageWidth();
    const titleStyleWithDefaults = { fontSize: 20, fontWeight: 'bold', marginBottom: 3, ...titleStyle };
    const rowHeight = (_a = virtualization === null || virtualization === void 0 ? void 0 : virtualization.rowHeight) !== null && _a !== void 0 ? _a : 40;
    const [items, setItems] = useState(_items);
    const [updating, setUpdating] = useState(false);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        setItems(_items);
    }, [_items]);
    const Row = useMemo(() => ({ data, index, style }) => (_jsx(Draggable, { index: index, draggableId: data[index].id.toString(), isDragDisabled: updating, children: (provided, snapshot) => (_jsxs(Grid, { container: true, alignItems: "center", wrap: "nowrap", ref: provided.innerRef, ...provided.draggableProps, ...provided.dragHandleProps, sx: {
                ...getItemStyle(snapshot.isDragging, provided.draggableProps.style),
                // ...itemStyle,
            }, style: { height: rowHeight, ...style }, children: [_jsx(Grid, { item: true, sx: { width: DRAG_ICON_WIDTH, height: DRAG_ICON_WIDTH, ml: '2px' }, children: _jsx(DragIndicatorIcon, { fontSize: 'small', color: updating ? 'inherit' : "primary" }) }), _jsx(Item, { item: data[index], index: index }, data[index].id)] })) }, data[index].id)), [updating, rowHeight, Item]);
    const handleDragEnd = useCallback(async (result) => {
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
    return (_jsxs(Grid, { container: true, direction: "column", wrap: noWrap ? 'nowrap' : undefined, style: {
            maxWidth,
            overflowX: maxWidth ? 'auto' : undefined,
            ...style,
        }, children: [TitleComponent
                ? _jsx(TitleComponent, { title: title, titleStyle: titleStyleWithDefaults })
                : (_jsxs(Grid, { container: true, alignItems: "center", justifyContent: "space-between", children: [typeof title === 'string'
                            ? (_jsx(Typography, { style: titleStyleWithDefaults, children: title }))
                            : title, _jsx(Grid, { item: true, children: titleActionsComponent })] })), header, _jsxs("div", { style: {
                    minHeight, maxHeight, // overflowY: 'auto',
                    ...itemContainerStyle
                }, children: [items.length === 0
                        ? typeof emptyText === 'string'
                            ? _jsx(Typography, { children: emptyText })
                            : emptyText
                        : null, _jsx(DragDropContext, { onDragEnd: handleDragEnd, children: _jsx(Droppable, { droppableId: "droppable", mode: "virtual", renderClone: (provided, snapshot, rubric) => (_jsxs(Grid, { container: true, alignItems: "center", wrap: "nowrap", ref: provided.innerRef, ...provided.draggableProps, ...provided.dragHandleProps, sx: {
                                    ...getItemStyle(snapshot.isDragging, provided.draggableProps.style),
                                    // ...itemStyle,
                                }, style: { height: rowHeight, margin: 0 }, children: [_jsx(Grid, { item: true, sx: { width: DRAG_ICON_WIDTH, height: DRAG_ICON_WIDTH, ml: '2px' }, children: _jsx(DragIndicatorIcon, { fontSize: 'small', color: updating ? 'inherit' : "primary" }) }), _jsx(Item, { item: items[rubric.source.index], index: rubric.source.index }, items[rubric.source.index].id)] })), children: (provided) => {
                                var _a;
                                return (_jsx(FixedSizeList, { style: { overflowX: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.hideHorizontalScroll) ? 'hidden' : undefined }, height: (virtualization === null || virtualization === void 0 ? void 0 : virtualization.height) || window.innerHeight - 225, width: typeof (virtualization === null || virtualization === void 0 ? void 0 : virtualization.width) === 'string'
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
                            } }) }), loading && _jsx(LinearProgress, { style: { position: 'relative', bottom: 3, minHeight: 7 } })] })] }));
};
//# sourceMappingURL=layout.js.map