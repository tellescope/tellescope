import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback, useState, useEffect, useMemo } from "react";
import { Button, Checkbox, Paper, Typography, NavigateBeforeIcon, NavigateNextIcon, SortDescendingIcon, SortAscendingIcon, SortInactiveIcon, FilterIcon, FilterActiveIcon, Modal, TextField, } from "./mui";
import { LabeledIconButton, } from "./controls";
import { DraggableList, Flex, ScrollingList, WithHover, } from "./layout";
import { read_local_storage, update_local_storage } from "@tellescope/utilities";
import Draggable from 'react-draggable'; // The default
import { PRIMARY_HEX } from "@tellescope/constants";
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { Autocomplete } from "@mui/material";
import { LoadingButton } from "./forms";
// import DragHandleIcon from '@mui/icons-material/DragHandle';
const LIGHT_GRAY = "#fafafa";
export const GRAY = "#EFEFEF";
const DARK_GRAY = "#E8E8E8";
const DARKER_GRAY = "#52575C";
const ROW_HEIGHT = 45;
export const TableTitle = ({ title, description, actionsComponent, style, textStyle = {}, horizontalPadding }) => (_jsxs(Flex, { flex: 1, alignItems: "center", justifyContent: "space-between", style: {
        paddingLeft: horizontalPadding, paddingRight: horizontalPadding,
        backgroundColor: LIGHT_GRAY,
        minHeight: 50,
        paddingTop: 0,
        ...style,
    }, children: [typeof title === 'string'
            ? (_jsx(Typography, { component: "h3", style: {
                    fontWeight: 600,
                    fontSize: 18,
                    marginRight: horizontalPadding,
                    ...textStyle
                }, children: title }))
            : _jsx(Flex, { children: title }), _jsx(Flex, { flex: 1, alignItems: "center", justifyContent: "flex-end", children: actionsComponent })] }));
const defaultWidthForFields = (n) => n <= 0 ? '100%' : `${Math.floor(100 / n)}%`;
const checkboxStyle = {
    position: 'relative',
    right: '10px',
};
const COLUMN_RESIZE_HANDLE_WIDTH = 3;
export const TableHeader = ({ fields, sorting, setSorting, selectable, allSelected, setAllSelected, style, textStyle, horizontalPadding, fontSize = 15, memoryId, widthOffsets, setWidthOffsets, onExport, localFilters, setLocalFilters, filterSuggestions, minColumnWidth = 75, columnResizeZIndex = 1000, headerHeight = ROW_HEIGHT, }) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    var _k, _l;
    const [openFilter, setOpenFilter] = useState(-1);
    const [startX, setStartX] = useState(0);
    const [dragPosition, setDragPosition] = useState();
    return (_jsxs(_Fragment, { children: [_jsx(Modal, { open: openFilter !== -1, setOpen: o => !o && setOpenFilter(-1), children: ((_a = fields[openFilter]) === null || _a === void 0 ? void 0 : _a.filterComponent)
                    || (_jsx(Flex, { flex: 1, justifyContent: "center", children: ((_b = fields[openFilter]) === null || _b === void 0 ? void 0 : _b.filterType) === 'multi'
                            ? (_jsxs(_Fragment, { children: [_jsx(Autocomplete, { disableClearable: true, disablePortal: true, size: 'small', options: ['One Of', 'All Of'], sx: { width: 140, mr: 0.5 }, onChange: (e, value) => {
                                            setLocalFilters(fs => fs.map((f, i) => i === openFilter ? { ...f, valuesQualifier: value === 'All Of' ? 'All Of' : 'One Of' } : f));
                                        }, value: ((_c = localFilters[openFilter]) === null || _c === void 0 ? void 0 : _c.valuesQualifier) === 'All Of' ? 'All Of' : 'One Of', renderInput: (params) => {
                                            var _a;
                                            return _jsx(TextField, { ...params, fullWidth: true, autoFocus: true, label: "Qualifier", size: 'small', value: ((_a = localFilters[openFilter]) === null || _a === void 0 ? void 0 : _a.valuesQualifier) === 'All Of' ? 'All Of' : 'One Of' });
                                        } }), _jsx(Autocomplete, { size: 'small', disablePortal: true, multiple: true, options: ((filterSuggestions === null || filterSuggestions === void 0 ? void 0 : filterSuggestions[(_e = (_d = fields[openFilter]) === null || _d === void 0 ? void 0 : _d.key) === null || _e === void 0 ? void 0 : _e.toString()]) || []).sort(), freeSolo: true, autoSelect // allow any input and select it on change
                                        : true, onChange: (e, values = []) => {
                                            setLocalFilters(fs => fs.map((f, i) => i === openFilter ? { query: '', values } : f));
                                        }, value: (_k = (_f = localFilters[openFilter]) === null || _f === void 0 ? void 0 : _f.values) !== null && _k !== void 0 ? _k : [], renderInput: (params) => {
                                            var _a;
                                            var _b;
                                            return _jsx(TextField, { ...params, autoFocus: true, label: "Filter by", size: 'small', style: { width: 400 }, value: (_b = (_a = localFilters[openFilter]) === null || _a === void 0 ? void 0 : _a.query) !== null && _b !== void 0 ? _b : '' });
                                        } })] })) : (_jsx(Autocomplete, { size: 'small', disablePortal: true, options: ((filterSuggestions === null || filterSuggestions === void 0 ? void 0 : filterSuggestions[(_h = (_g = fields[openFilter]) === null || _g === void 0 ? void 0 : _g.key) === null || _h === void 0 ? void 0 : _h.toString()]) || []).sort(), freeSolo: true, autoSelect // allow any input and select it on change
                            : true, onChange: (e, _query) => {
                                const query = _query || '';
                                setLocalFilters(fs => fs.map((f, i) => i === openFilter ? { query } : f));
                            }, value: (_l = (_j = localFilters[openFilter]) === null || _j === void 0 ? void 0 : _j.query) !== null && _l !== void 0 ? _l : '', renderInput: (params) => {
                                var _a;
                                var _b;
                                return _jsx(TextField, { ...params, autoFocus: true, label: "Filter", size: 'small', style: { width: 400 }, value: (_b = (_a = localFilters[openFilter]) === null || _a === void 0 ? void 0 : _a.query) !== null && _b !== void 0 ? _b : '' });
                            } })) })) }), _jsxs(Flex, { alignItems: "center", style: {
                    paddingLeft: horizontalPadding, paddingRight: horizontalPadding,
                    minHeight: headerHeight,
                    backgroundColor: DARK_GRAY,
                    ...style
                }, children: [selectable &&
                        _jsx(Flex, { style: checkboxStyle, children: setAllSelected ? _jsx(Checkbox, { checked: allSelected, onChange: setAllSelected }) : _jsx(Flex, { style: { width: 42 } }) }), _jsx(Flex, { flex: 1, wrap: "nowrap", children: fields.map(({ key, label, textAlign, width, getSortValue, hidden, style, filterIsActive, filterComponent, allowWidthAdjustment, getFilterValue }, i) => {
                            var _a, _b, _c, _d, _e, _f;
                            if (hidden)
                                return null;
                            const sort = sorting.find(s => s.field === label);
                            return (_jsxs(Flex, { wrap: "nowrap", flex: width !== undefined ? 0 : 1, style: {
                                    alignItems: 'center',
                                    marginLeft: i === fields.length - 1 && textAlign === 'right' ? 'auto' : undefined,
                                    justifyContent: textAlign === 'right' ? 'flex-end' : 'flex-start',
                                    ...style,
                                }, children: [_jsxs(Flex, { wrap: "nowrap", style: {
                                            textAlign,
                                            justifyContent: textAlign === 'right' ? 'flex-end' : 'flex-start',
                                            width: (typeof width === 'number'
                                                ? Math.max(minColumnWidth, width + (widthOffsets[key] || 0))
                                                : (width !== null && width !== void 0 ? width : defaultWidthForFields(fields.length))),
                                            alignItems: 'center',
                                        }, children: [_jsx(Typography, { component: "h5", noWrap: true, style: {
                                                    fontWeight: 600,
                                                    fontSize,
                                                    // minWidth: titleWidth,
                                                    ...textStyle
                                                }, children: label }), _jsxs(Flex, { wrap: "nowrap", children: [getSortValue && ((sort === null || sort === void 0 ? void 0 : sort.direction) === 'ascending'
                                                        ? _jsx(LabeledIconButton, { size: 22, Icon: SortAscendingIcon, color: "primary", label: "Click to Sort Descending", onClick: () => setSorting(sorting => sorting.map(s => s.field !== label ? s : {
                                                                ...s,
                                                                direction: 'descending'
                                                            })) })
                                                        : (sort === null || sort === void 0 ? void 0 : sort.direction) === 'descending'
                                                            ? _jsx(LabeledIconButton, { size: 22, Icon: SortDescendingIcon, color: "primary", label: "Click to Disable Sort", onClick: () => setSorting(sorting => sorting.filter(s => s.field !== label)) })
                                                            : _jsx(LabeledIconButton, { size: 22, Icon: SortInactiveIcon, color: "inherit", label: "Click to Sort Ascending", onClick: () => setSorting(sorting => [...sorting, {
                                                                        field: label,
                                                                        direction: 'ascending'
                                                                    }]) })), filterComponent && (_jsx(LabeledIconButton, { size: 22, offsetX: getSortValue ? -7 : -4, label: "Filter", disabled: openFilter !== -1, color: filterIsActive ? "primary" : 'inherit', Icon: filterIsActive ? FilterActiveIcon : FilterIcon, onClick: () => setOpenFilter(i) })), !filterComponent && getFilterValue &&
                                                        _jsx(LabeledIconButton, { size: 22, offsetX: getSortValue ? -7 : -4, label: "Filter", disabled: openFilter !== -1, color: (((_a = localFilters[i]) === null || _a === void 0 ? void 0 : _a.query) || !!((_c = (_b = localFilters === null || localFilters === void 0 ? void 0 : localFilters[i]) === null || _b === void 0 ? void 0 : _b.values) === null || _c === void 0 ? void 0 : _c.length)) ? "primary" : 'inherit', Icon: (((_d = localFilters[i]) === null || _d === void 0 ? void 0 : _d.query) || !!((_f = (_e = localFilters === null || localFilters === void 0 ? void 0 : localFilters[i]) === null || _e === void 0 ? void 0 : _e.values) === null || _f === void 0 ? void 0 : _f.length)) ? FilterActiveIcon : FilterIcon, onClick: () => setOpenFilter(i) })] })] }), allowWidthAdjustment && memoryId &&
                                        _jsx(Flex, { flex: 1, justifyContent: "flex-end", children: _jsx(Draggable, { axis: "x", position: dragPosition, onStart: (e, data) => {
                                                    setDragPosition(undefined);
                                                    setStartX(data.lastX - (widthOffsets[key] || 0));
                                                }, onStop: (e, data) => {
                                                    setWidthOffsets(o => {
                                                        const increment = Math.max(
                                                        // 0,
                                                        (data.lastX - startX) / 1);
                                                        update_local_storage(`${memoryId}${key}width`, increment.toString());
                                                        return { ...o, [key]: increment };
                                                    });
                                                    setDragPosition({ x: 0, y: 0 }); // snaps back to appropriate spot
                                                }, children: _jsx("div", { style: {
                                                        width: COLUMN_RESIZE_HANDLE_WIDTH, marginLeft: -COLUMN_RESIZE_HANDLE_WIDTH,
                                                        height: '30px',
                                                        backgroundColor: '#22222266',
                                                        cursor: 'col-resize',
                                                        zIndex: columnResizeZIndex,
                                                        position: 'relative', right: '6px',
                                                    } }) }) })] }, key));
                        }) }), onExport &&
                        _jsx(Flex, { children: _jsx(LabeledIconButton, { Icon: CloudDownloadIcon, label: "Export Data", onClick: onExport }) })] })] }));
};
const ROW_DIVIDER_STYLE = `1px solid ${DARK_GRAY}`;
const get_display_value = (item, key, indices, render, options) => {
    if (render) {
        return render(item, indices, options !== null && options !== void 0 ? options : {});
    }
    const value = item[key];
    if (!(key in item))
        console.warn(`Value missing for key ${key} while rendering Table without a specified render function.`);
    if (value === null || value === undefined) {
        return null;
    }
    if (React.isValidElement(value)) {
        return value;
    }
    if (typeof value === 'number') {
        return value;
    }
    if (typeof value.toString === 'function') {
        return value.toString();
    }
    throw new Error(`Missing renderer in renderFields for key ${key}. The given value is not a valid React Element and does not have a toString() method.`);
};
export const TableRow = ({ item, indices, fields, onClick, onPress, hover, hoveredColor, notHoveredColor, horizontalPadding, style, textStyle, selectable, allSelected, selected, setSelected, fontSize = 14, widthOffsets, allowUnselectItemsAfterSelectAll, setAllSelected, minColumnWidth = 75, rowHeight = ROW_HEIGHT, }) => (_jsx(WithHover, { hoveredColor: hoveredColor !== null && hoveredColor !== void 0 ? hoveredColor : GRAY, notHoveredColor: notHoveredColor, disabled: !hover, flex: true, children: _jsxs(Flex, { flex: 1, alignItems: "center", onClick: () => { var _a; return (_a = (onClick !== null && onClick !== void 0 ? onClick : onPress)) === null || _a === void 0 ? void 0 : _a(item); }, style: {
            paddingLeft: horizontalPadding, paddingRight: horizontalPadding,
            minHeight: rowHeight,
            ...style,
            backgroundColor: undefined, // leave in parent component
        }, children: [selectable && setSelected &&
                _jsx(Flex, { style: checkboxStyle, children: _jsx(Checkbox, { disabled: allSelected && !allowUnselectItemsAfterSelectAll, checked: allSelected || (selected === null || selected === void 0 ? void 0 : selected.includes(item.id.toString())), onChange: () => {
                            // if allowUnselectItemsAfterSelectAll, checking box should disable all selected
                            if (allSelected) {
                                setAllSelected === null || setAllSelected === void 0 ? void 0 : setAllSelected(false);
                            }
                            setSelected((selected === null || selected === void 0 ? void 0 : selected.includes(item.id.toString()))
                                ? selected.filter(s => s !== item.id.toString())
                                : [...(selected !== null && selected !== void 0 ? selected : []), item.id.toString()]);
                        } }) }), _jsx(Flex, { flex: 1, wrap: "nowrap", style: { overflow: 'hidden' }, children: fields.map(({ key, width, textAlign = 'left', render, hidden, style }, i) => hidden ? null : (_jsx(Flex, { flex: width !== undefined ? 0 : 1, style: {
                        alignItems: 'center',
                        marginLeft: i === fields.length - 1 && textAlign === 'right' ? 'auto' : undefined,
                        justifyContent: textAlign === 'right' ? 'flex-end' : 'flex-start',
                        ...style,
                    }, children: _jsx(Typography, { component: "div", style: {
                            textAlign, fontSize,
                            width: (typeof width === 'number'
                                ? Math.max(minColumnWidth, width + (widthOffsets[key] || 0))
                                : (width !== null && width !== void 0 ? width : defaultWidthForFields(fields.length))),
                            // display: flex ? 'flex' : undefined,
                            // flex: flex ? 1 : undefined,
                            color: DARKER_GRAY,
                            ...textStyle
                        }, children: get_display_value(item, key, indices, render, {
                            adjustedWidth: (typeof width === 'number'
                                ? Math.max(minColumnWidth, width + (widthOffsets[key] || 0))
                                : undefined)
                        }) }) }, key))) })] }) }));
const DEFAULT_PAGE_SIZE = 10;
export const usePagination = ({ paginated = true, items, pageMemoryId, pageSize = DEFAULT_PAGE_SIZE, applySorting, initialPage }) => {
    var _a;
    if (pageSize < 1)
        throw new Error("pageSize must be greater than 0");
    if (initialPage && initialPage < 0)
        throw new Error("initialPage must be a positive number");
    const count = items.length;
    const numPages = Math.ceil(count / pageSize);
    const fromMemory = pageMemoryId ? parseInt((_a = read_local_storage(pageMemoryId)) !== null && _a !== void 0 ? _a : '') : undefined;
    const [selectedPage, setSelectedPage] = useState(initialPage !== null && initialPage !== void 0 ? initialPage : (typeof fromMemory === 'number' && !isNaN(fromMemory)
        ? fromMemory
        : 0));
    useEffect(() => {
        if (!pageMemoryId)
            return;
        update_local_storage(pageMemoryId, selectedPage.toString());
    }, [pageMemoryId, selectedPage]);
    const goToPage = useCallback((page) => {
        setSelectedPage(s => (s !== page && page <= numPages && page >= 0) ? page : s);
    }, [numPages]);
    const goToNext = useCallback(() => {
        setSelectedPage(s => s <= numPages ? s + 1 : s);
    }, [numPages]);
    const goToPrevious = useCallback(() => {
        setSelectedPage(s => s > 0 ? s - 1 : s);
    }, []);
    const mapSelectedItems = useCallback((apply) => {
        const sorted = applySorting ? applySorting([...items]) : items; // don't need to deep copy if not sorting in place
        if (!paginated)
            return sorted;
        const mapped = [];
        for (let i = selectedPage * pageSize; i < (selectedPage + 1) * pageSize && i < count; i++) {
            mapped.push(apply(sorted[i], { index: i, isLast: i === count - 1 || i === (selectedPage + 1) * pageSize - 1 }));
        }
        return mapped;
    }, [items, applySorting, count, selectedPage, numPages, pageSize]);
    useEffect(() => {
        if (selectedPage >= numPages) {
            goToPage(0);
        }
    }, [goToPage, selectedPage, numPages]);
    return {
        selectedPage,
        numPages,
        goToNext,
        goToPrevious,
        goToPage,
        mapSelectedItems,
        previousDisabled: selectedPage === 0,
        nextDisabled: selectedPage === numPages - 1
    };
};
export const TableFooter = ({ horizontalPadding, style, previousDisabled, nextDisabled, selectedPage, numPages, goToNext, goToPrevious }) => {
    return (_jsxs(Flex, { flex: 1, alignItems: "center", style: {
            paddingLeft: horizontalPadding, paddingRight: horizontalPadding,
            borderTop: BORDER_STYLE,
            ...style,
        }, children: [numPages > 1 &&
                _jsxs(_Fragment, { children: [_jsx(LabeledIconButton, { Icon: NavigateBeforeIcon, label: "Previous", placement: "bottom", color: "primary", onClick: goToPrevious, disabled: previousDisabled }), _jsx(LabeledIconButton, { Icon: NavigateNextIcon, label: "Next", placement: "bottom", color: "primary", onClick: goToNext, disabled: nextDisabled })] }), _jsxs(Typography, { style: { fontSize: 12, marginLeft: 'auto' }, children: ["Page ", selectedPage + 1, " of ", numPages] })] }));
};
// returns diaply numbers, not index
const resolve_middle_page_numbers = (selectedPage, numPages) => {
    if (numPages <= 2)
        return [undefined, undefined, undefined];
    if (numPages === 3)
        return [undefined, 2, undefined];
    if (numPages === 4)
        return [2, 3, undefined];
    if (selectedPage <= 2)
        return [2, 3, 4];
    if (selectedPage >= numPages - 2)
        return [numPages - 3, numPages - 2, numPages - 1];
    return [selectedPage, selectedPage + 1, selectedPage + 2];
};
const FOOTER_BUTTON_SIZE = 30;
export const TableFooterNumbered = ({ showLoadAll, horizontalPadding, loadMore, loadMoreOptions, doneLoading, style, previousDisabled, nextDisabled, selectedPage, numPages, goToNext, goToPrevious, goToPage }) => {
    const [middleLeft, middle, middleRight] = resolve_middle_page_numbers(selectedPage, numPages);
    const buttonProps = {
        color: "primary",
        variant: "contained",
        style: {
            minHeight: FOOTER_BUTTON_SIZE,
            height: FOOTER_BUTTON_SIZE,
            minWidth: FOOTER_BUTTON_SIZE,
            width: FOOTER_BUTTON_SIZE,
            marginTop: 3,
            marginBottom: 3,
            marginRight: 1,
        }
    };
    useEffect(() => {
        if (!(loadMore && doneLoading))
            return;
        if (doneLoading())
            return;
        if (previousDisabled)
            return; // return if on the first page
        if (!nextDisabled)
            return; // return if not on last page
        loadMore(loadMoreOptions);
    }, [loadMore, nextDisabled, doneLoading, loadMoreOptions]);
    return (_jsx(Flex, { flex: 1, alignItems: "center", style: {
            paddingLeft: horizontalPadding, paddingRight: horizontalPadding,
            borderTop: BORDER_STYLE,
            ...style,
        }, children: ((doneLoading && !(doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading())) || numPages > 1) &&
            _jsxs(_Fragment, { children: [_jsx(Button, { disabled: previousDisabled, ...buttonProps, onClick: goToPrevious, children: _jsx(NavigateBeforeIcon, {}) }), _jsx(Button, { disabled: previousDisabled, ...buttonProps, onClick: () => goToPage(0), children: "1" }), middleLeft !== undefined &&
                        _jsx(Button, { disabled: selectedPage === middleLeft - 1, ...buttonProps, onClick: () => goToPage(middleLeft - 1), children: middleLeft }), middle !== undefined &&
                        _jsx(Button, { disabled: selectedPage === middle - 1, ...buttonProps, onClick: () => goToPage(middle - 1), children: middle }), middleRight !== undefined &&
                        _jsx(Button, { disabled: selectedPage === middleRight - 1, ...buttonProps, onClick: () => goToPage(middleRight - 1), children: middleRight }), numPages !== 1 &&
                        _jsx(Button, { disabled: nextDisabled, ...buttonProps, onClick: () => goToPage(numPages - 1), children: numPages }), _jsx(Button, { disabled: nextDisabled, ...buttonProps, onClick: goToNext, children: _jsx(NavigateNextIcon, {}) }), showLoadAll &&
                        _jsx(LoadingButton, { variant: "outlined", submitText: "Load All", submittingText: "Loading...", style: { width: 175, height: 32, marginLeft: 5 }, disabled: doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading(), onClick: async () => {
                                while (!(doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading())) {
                                    await (loadMore === null || loadMore === void 0 ? void 0 : loadMore(loadMoreOptions));
                                }
                            } }), _jsxs(Typography, { style: { fontSize: 12, marginLeft: 'auto' }, children: ["Page ", selectedPage + 1, " of ", numPages] })] }) }));
};
const BORDER_STYLE = `1px solid ${GRAY}`;
export const Table = ({ items, emptyText, titleComponentHeight, emptyComponent, noPaper, pageOptions = { paginated: true }, style = {}, horizontalPadding = 20, elevation = 5, headerFontSize, rowFontSize, onClick, onPress, loadMore, doneLoading, loadMoreOptions, 
// onClearFilter,
filterCounts: _filterCounts, title, titleStyle, titleActionsComponent, 
// description,
TitleComponent = TableTitle, renderTitleComponent, fields, HeaderComponent = TableHeader, headerHeight, hover, hoveredColor, RowComponent = TableRow, footerStyle = 'numbered', FooterComponent = footerStyle === 'numbered' ? TableFooterNumbered : TableFooter, rowHeight, selectable, selected, setSelected, allSelected, setAllSelected, allowUnselectItemsAfterSelectAll, noWrap, maxWidth, maxRowsHeight, memoryId, paginated: _paginated, onReorder, virtualization, onExport, expandForExport, sort, refreshFilterSuggestionsKey, minColumnWidth, columnResizeZIndex, onChangeColumnSorting, }) => {
    const sortingStorageKey = (memoryId !== null && memoryId !== void 0 ? memoryId : '') + 'sorting';
    const cachedSortString = read_local_storage(sortingStorageKey);
    const localFilterStorageKey = (memoryId !== null && memoryId !== void 0 ? memoryId : '') + 'localfilter';
    const cachedLocalFilterString = read_local_storage(localFilterStorageKey);
    let loadedFilter = [];
    try {
        loadedFilter = JSON.parse(cachedLocalFilterString);
    }
    catch (err) { }
    const keyString = fields.map(f => f.key).join('');
    const [localFilters, setLocalFilters] = useState(fields.map((_, i) => {
        var _a, _b;
        return ({
            query: ((_a = loadedFilter[i]) === null || _a === void 0 ? void 0 : _a.query) || '',
            values: ((_b = loadedFilter[i]) === null || _b === void 0 ? void 0 : _b.values) || [],
        });
    }));
    // keep cached in local storage
    useEffect(() => update_local_storage(localFilterStorageKey, JSON.stringify(localFilters)), [localFilterStorageKey, localFilters]);
    // reset when changing view
    useEffect(() => {
        const updated = (fields.map((_, i) => {
            var _a, _b;
            return ({
                query: ((_a = loadedFilter[i]) === null || _a === void 0 ? void 0 : _a.query) || '',
                values: ((_b = loadedFilter[i]) === null || _b === void 0 ? void 0 : _b.values) || [],
            });
        }));
        setLocalFilters(updated);
    }, [keyString]);
    const [widthOffsets, setWidthOffsets] = useState({});
    if (memoryId) {
        for (const { key } of fields) {
            widthOffsets[key] = (parseInt(read_local_storage(`${memoryId !== null && memoryId !== void 0 ? memoryId : ''}${key}width`)) || 0);
        }
    }
    let loadedSorting;
    try {
        loadedSorting = JSON.parse(cachedSortString);
    }
    catch (err) { }
    const [sorting, setSorting] = useState(Array.isArray(loadedSorting)
        ? loadedSorting
        : []);
    useEffect(() => {
        onChangeColumnSorting === null || onChangeColumnSorting === void 0 ? void 0 : onChangeColumnSorting(sorting);
        if (!memoryId)
            return;
        update_local_storage(sortingStorageKey, JSON.stringify(sorting));
    }, [sorting, memoryId, onChangeColumnSorting]);
    // sorts in place
    const applySorting = useCallback((items) => {
        if (items.find(i => typeof i.index === 'number')) {
            items.sort((item1, item2) => {
                var _a, _b;
                return (
                // default to -1 so that new elements without index appear at the start
                ((_a = item1.index) !== null && _a !== void 0 ? _a : -1) - ((_b = item2.index) !== null && _b !== void 0 ? _b : -1));
            });
        }
        for (const s of (sort || [])) {
            items.sort((itemA, itemB) => {
                var _a, _b;
                try {
                    const field = fields.find(f => f.label === s.field);
                    const a = itemA[s.field] || ((_a = field === null || field === void 0 ? void 0 : field.getSortValue) === null || _a === void 0 ? void 0 : _a.call(field, itemA));
                    const b = itemB[s.field] || ((_b = field === null || field === void 0 ? void 0 : field.getSortValue) === null || _b === void 0 ? void 0 : _b.call(field, itemB));
                    const comparison = ((s.type === 'number' && typeof a === 'number' && typeof b === 'number')
                        ? a - b
                        : (s.type === 'string' && typeof a === 'string' && typeof b === 'string')
                            ? a.localeCompare(b)
                            : (s.type === 'date'
                                && (typeof a === 'string' || typeof a === 'number')
                                && (typeof b === 'string' || typeof b === 'number'))
                                ? new Date(a).getTime() - new Date(b).getTime()
                                : 0);
                    return comparison * (s.ascending ? 1 : -1);
                }
                catch (err) {
                    return 0;
                }
            });
        }
        for (const s of sorting) {
            items.sort((itemA, itemB) => {
                const field = fields.find(f => f.label === s.field);
                if (!(field === null || field === void 0 ? void 0 : field.getSortValue))
                    return 0;
                const a = field.getSortValue(itemA);
                const b = field.getSortValue(itemB);
                const comparison = ((typeof a === 'number' && typeof b === 'number')
                    ? a - b
                    : (typeof a === 'string' && typeof b === 'string')
                        ? a.localeCompare(b)
                        : 0);
                return comparison * (s.direction === 'descending' ? -1 : 1);
            });
        }
        return items;
    }, [sorting, fields, sort]);
    const paginated = _paginated !== null && _paginated !== void 0 ? _paginated : pageOptions.paginated !== false; // default to true
    const { ...paginationProps } = usePagination({
        items, ...pageOptions,
        applySorting: ((sort === null || sort === void 0 ? void 0 : sort.length) || sorting.length || onReorder) ? applySorting : undefined // don't sort when sorting is empty, way more efficient with time/memory
    });
    RowComponent = RowComponent !== null && RowComponent !== void 0 ? RowComponent : TableRow; // don't allow to be undefined 
    const sorted = useMemo(() => paginationProps.mapSelectedItems(i => i), [paginationProps.mapSelectedItems]);
    const filtered = useMemo(() => {
        if (!localFilters.find(f => { var _a; return (f === null || f === void 0 ? void 0 : f.query) || ((_a = f === null || f === void 0 ? void 0 : f.values) === null || _a === void 0 ? void 0 : _a.length); }))
            return sorted;
        if (!fields.find(f => f.getSortValue))
            return sorted;
        return sorted.filter(v => {
            var _a;
            for (let i = 0; i < fields.length; i++) {
                const { getFilterValue, filterType } = fields[i];
                if (!getFilterValue)
                    continue;
                const { query, values, valuesQualifier } = (_a = localFilters[i]) !== null && _a !== void 0 ? _a : {};
                if (filterType === 'multi') {
                    if (!(values === null || values === void 0 ? void 0 : values.length))
                        continue;
                    const filterValueOrValues = getFilterValue(v);
                    const filterValues = Array.isArray(filterValueOrValues) ? filterValueOrValues : [filterValueOrValues];
                    if (valuesQualifier === 'All Of') {
                        return values.every(v => filterValues.includes(v));
                    }
                    if (!filterValues.find(v => values.includes(v))) {
                        return false;
                    }
                }
                else {
                    if (!query)
                        continue;
                    const filterValueOrValues = getFilterValue(v);
                    const filterValues = Array.isArray(filterValueOrValues) ? filterValueOrValues : [filterValueOrValues];
                    if (!filterValues.find(v => v === query)) {
                        return false;
                    }
                }
            }
            return true;
        });
    }, [sorted, localFilters, fields]);
    // make sure filterCounts incorporates column filters whose state is in Table, not parent component
    const filterCounts = (_filterCounts && !paginated) ? { ..._filterCounts, filtered: filtered.length } : undefined;
    const headerFilterIsActive = (!!(fields.find(f => f.filterIsActive) || localFilters.find(f => f === null || f === void 0 ? void 0 : f.query)));
    const draggable = (onReorder && sorting.length === 0);
    const ListComponent = useMemo(() => (draggable
        ? DraggableList
        : ScrollingList), [draggable]);
    // don't use filtered values, otherwise reduces suggestions to only those remaining
    const filterSuggestions = useMemo(() => {
        const suggestions = {};
        for (const { key, getFilterValue, filterSuggestions = [] } of fields) {
            if (!getFilterValue) {
                suggestions[key.toString()] = [];
                continue;
            }
            suggestions[key.toString()] = Array.from(new Set([...filterSuggestions, ...sorted.flatMap(getFilterValue)]));
        }
        return suggestions;
    }, [sorted, keyString, refreshFilterSuggestionsKey]);
    const table = (_jsxs(Flex, { column: true, children: [title && TitleComponent && !renderTitleComponent && (_jsx(TitleComponent, { title: title, actionsComponent: titleActionsComponent, 
                // description={description} 
                horizontalPadding: noPaper ? 0 : horizontalPadding, style: { maxWidth, ...titleStyle } })), title && renderTitleComponent && (renderTitleComponent({
                title, actionsComponent: titleActionsComponent,
                horizontalPadding: noPaper ? 0 : horizontalPadding,
                style: { maxWidth, ...titleStyle }
            })), filterCounts && filterCounts.total !== filterCounts.filtered &&
                _jsxs(Typography, { style: {
                        fontSize: 14, color: PRIMARY_HEX,
                        textAlign: 'center', textDecoration: 'underline',
                    }, children: ["Showing ", filterCounts.filtered, " of ", filterCounts.total, " loaded records due to filters"] }), _jsx(ListComponent, { items: filtered, onReorder: onReorder, noWrap: noWrap, maxHeight: maxRowsHeight, maxWidth: maxWidth, virtualization: virtualization, header: fields && HeaderComponent && fields.length > 0 && (items.length > 0 || headerFilterIsActive) && (_jsx(HeaderComponent, { selectable: selectable, allSelected: allSelected, allowUnselectItemsAfterSelectAll: allowUnselectItemsAfterSelectAll, headerHeight: headerHeight, setAllSelected: v => {
                        setAllSelected === null || setAllSelected === void 0 ? void 0 : setAllSelected(v);
                        if (v) {
                            setSelected === null || setSelected === void 0 ? void 0 : setSelected(filtered.map(v => v.id.toString()));
                        }
                        else {
                            setSelected === null || setSelected === void 0 ? void 0 : setSelected([]);
                        }
                    }, fields: fields, horizontalPadding: horizontalPadding, fontSize: headerFontSize, widthOffsets: widthOffsets, setWidthOffsets: setWidthOffsets, sorting: sorting, setSorting: setSorting, localFilters: localFilters, setLocalFilters: setLocalFilters, memoryId: memoryId, filterSuggestions: filterSuggestions, style: {
                        flexWrap: noWrap ? 'nowrap' : undefined,
                        paddingLeft: draggable ? '42px' : horizontalPadding,
                    }, onExport: onExport ? () => {
                        onExport({
                            // use items, not sorted, as sorted only includes first page when paginated
                            data: (paginated ? items : filtered).flatMap(s => {
                                var _a;
                                return (((_a = expandForExport === null || expandForExport === void 0 ? void 0 : expandForExport(s)) !== null && _a !== void 0 ? _a : [s]).map(e => fields.map(f => { var _a; return ((_a = f.getExportData) === null || _a === void 0 ? void 0 : _a.call(f, e)) || ''; })));
                            }),
                            labels: fields.map(f => f.label)
                        });
                    }
                        : undefined, minColumnWidth: minColumnWidth, columnResizeZIndex: columnResizeZIndex })), 
                // handle load when scroll to bottom, when table not paginated
                doneLoading: !paginated ? doneLoading : undefined, loadMore: !paginated ? loadMore : undefined, loadMoreOptions: loadMoreOptions, 
                // renderProps={{ horizontalPadding }}
                emptyText: emptyComponent !== null && emptyComponent !== void 0 ? emptyComponent : ((emptyText || headerFilterIsActive)
                    ? (_jsxs(_Fragment, { children: [_jsx(Typography, { style: { padding: horizontalPadding }, children: emptyText || 'No results found the current filter' }), loadMore && !(doneLoading === null || doneLoading === void 0 ? void 0 : doneLoading()) &&
                                _jsx("div", { style: { paddingLeft: horizontalPadding, paddingBottom: horizontalPadding }, children: _jsx(LoadingButton, { submitText: "Load Older Data", submittingText: "Loading...", onClick: loadMore, variant: "outlined", style: { width: 200, textAlign: 'center', marginTop: 10 } }) })] }))
                    : undefined), Item: ({ item, index }) => {
                    var _a;
                    return ( // index within this list, e.g. a single page
                    _jsx(RowComponent, { widthOffsets: widthOffsets, rowHeight: rowHeight, selectable: selectable, selected: selected, setSelected: setSelected, allSelected: allSelected, setAllSelected: setAllSelected, allowUnselectItemsAfterSelectAll: allowUnselectItemsAfterSelectAll, item: item, indices: {
                            // selectedPage indexed by zero
                            index: index + paginationProps.selectedPage * ((_a = pageOptions.pageSize) !== null && _a !== void 0 ? _a : DEFAULT_PAGE_SIZE),
                            indexOfPage: index
                        }, fields: fields, hover: hover, hoveredColor: hoveredColor, fontSize: rowFontSize, horizontalPadding: horizontalPadding, style: {
                            flexWrap: noWrap ? 'nowrap' : undefined,
                            borderBottom: ((index < items.length - 1 || !paginated) &&
                                (pageOptions.pageSize === undefined || index < pageOptions.pageSize - 1))
                                ? BORDER_STYLE
                                : undefined,
                        }, onClick: onClick, onPress: onPress, minColumnWidth: minColumnWidth }, item.id));
                } }), paginated && FooterComponent && items.length > 0 && // avoid displaying footer / unnecessary border when no items
                _jsx(FooterComponent, { showLoadAll: pageOptions.showLoadAll, doneLoading: doneLoading, loadMore: loadMore, loadMoreOptions: loadMoreOptions, ...paginationProps, ...pageOptions, horizontalPadding: horizontalPadding })] }));
    if (noPaper)
        return table;
    return (_jsx(Paper, { style: style, elevation: elevation, children: table }));
};
//# sourceMappingURL=table.js.map