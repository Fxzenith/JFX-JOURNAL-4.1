(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/TradingViewWidget.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
function TradingViewWidget(param) {
    let { symbol = "IG:NASDAQ", theme = "dark", interval = "240", autosize = true } = param;
    _s();
    const container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TradingViewWidget.useEffect": ()=>{
            if (!container.current) return;
            // Clear previous widget if it exists to allow updates
            if (container.current.childElementCount > 0) {
                container.current.innerHTML = '';
            }
            const script = document.createElement("script");
            script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
            script.type = "text/javascript";
            script.async = true;
            const widgetConfig = {
                "allow_symbol_change": true,
                "calendar": false,
                "details": false,
                "hide_side_toolbar": false,
                "hide_top_toolbar": false,
                "hide_legend": false,
                "hide_volume": true,
                "hotlist": false,
                "interval": interval,
                "locale": "en",
                "save_image": true,
                "enable_publishing": false,
                "style": "1",
                "symbol": symbol,
                "theme": theme,
                "timezone": "Etc/UTC",
                "backgroundColor": theme === 'dark' ? "#09090b" : "#ffffff",
                "gridColor": theme === 'dark' ? "rgba(242, 242, 242, 0.06)" : "rgba(0, 0, 0, 0.06)",
                "withdateranges": true,
                "show_popup_button": true,
                "popup_height": "650",
                "popup_width": "1000",
                "autosize": autosize
            };
            script.innerHTML = JSON.stringify(widgetConfig);
            const widgetContainer = document.createElement('div');
            widgetContainer.className = "tradingview-widget-container__widget";
            widgetContainer.style.height = "calc(100% - 32px)";
            widgetContainer.style.width = "100%";
            const copyright = document.createElement('div');
            copyright.className = "tradingview-widget-copyright";
            copyright.innerHTML = '<a href="https://www.tradingview.com/" rel="noopener nofollow" target="_blank"><span class="blue-text">Chart by TradingView</span></a>';
            container.current.appendChild(widgetContainer);
            container.current.appendChild(copyright);
            container.current.appendChild(script);
        }
    }["TradingViewWidget.useEffect"], [
        symbol,
        theme,
        interval,
        autosize
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "tradingview-widget-container",
        ref: container,
        style: {
            height: "100%",
            width: "100%"
        }
    }, void 0, false, {
        fileName: "[project]/src/components/TradingViewWidget.tsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
_s(TradingViewWidget, "gP936EAkbq44zYYGRnj90r2fLhg=");
_c = TradingViewWidget;
const __TURBOPACK__default__export__ = /*#__PURE__*/ _c1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(TradingViewWidget);
var _c, _c1;
__turbopack_context__.k.register(_c, "TradingViewWidget");
__turbopack_context__.k.register(_c1, "%default%");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useLocalStorage.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLocalStorage",
    ()=>useLocalStorage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
function useLocalStorage(key, initialValue) {
    _s();
    // Get from local storage then use useState
    const [storedValue, setStoredValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useLocalStorage.useState": ()=>{
            try {
                if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                ;
                const item = window.localStorage.getItem(key);
                return item ? JSON.parse(item) : initialValue;
            } catch (error) {
                console.warn('Error reading localStorage key "'.concat(key, '":'), error);
                return initialValue;
            }
        }
    }["useLocalStorage.useState"]);
    // Return a wrapped version of useState's setter function that ...
    // ... persists the new value to localStorage.
    const setValue = (value)=>{
        try {
            // Allow value to be a function so we have same API as useState
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            if ("TURBOPACK compile-time truthy", 1) {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.warn('Error setting localStorage key "'.concat(key, '":'), error);
        }
    };
    // Subscribe to storage events to sync across tabs
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLocalStorage.useEffect": ()=>{
            const handleStorageChange = {
                "useLocalStorage.useEffect.handleStorageChange": (e)=>{
                    if (e.key === key && e.newValue) {
                        setStoredValue(JSON.parse(e.newValue));
                    }
                }
            }["useLocalStorage.useEffect.handleStorageChange"];
            if ("TURBOPACK compile-time truthy", 1) {
                window.addEventListener('storage', handleStorageChange);
                return ({
                    "useLocalStorage.useEffect": ()=>window.removeEventListener('storage', handleStorageChange)
                })["useLocalStorage.useEffect"];
            }
        }
    }["useLocalStorage.useEffect"], [
        key
    ]);
    return [
        storedValue,
        setValue
    ];
}
_s(useLocalStorage, "H5F6wo8xDbglcaG09qYllubl2oo=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ChartGrid.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/grid-3x3.js [app-client] (ecmascript) <export default as Grid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panels$2d$top$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/panels-top-left.js [app-client] (ecmascript) <export default as Layout>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/maximize-2.js [app-client] (ecmascript) <export default as Maximize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minimize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minimize2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minimize-2.js [app-client] (ecmascript) <export default as Minimize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointer2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mouse-pointer-2.js [app-client] (ecmascript) <export default as MousePointer2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/save.js [app-client] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilePlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-plus.js [app-client] (ecmascript) <export default as FilePlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit3$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pen-line.js [app-client] (ecmascript) <export default as Edit3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/star.js [app-client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TradingViewWidget$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/TradingViewWidget.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useLocalStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useLocalStorage.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
;
;
;
;
// --- CONFIG & CONSTANTS ---
const GRID_COLS = 12; // 12-column grid system
const ROW_HEIGHT = 60; // Base height unit for the editor visualizer (pixels)
const EditorBox = (param)=>{
    let { item, containerWidth, isSelected, onSelect, onChange, onDelete, isDarkMode } = param;
    _s();
    const boxRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isResizing, setIsResizing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dragOffset, setDragOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [startDim, setStartDim] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        w: 0,
        h: 0,
        x: 0,
        y: 0
    });
    const colWidth = containerWidth / GRID_COLS;
    const style = {
        left: item.x * colWidth,
        top: item.y * ROW_HEIGHT,
        width: item.w * colWidth,
        height: item.h * ROW_HEIGHT,
        zIndex: isDragging || isResizing || isSelected ? 50 : 10
    };
    const handleMouseDown = (e)=>{
        e.stopPropagation();
        e.preventDefault();
        onSelect();
        setIsDragging(true);
        setDragOffset({
            x: e.clientX - style.left,
            y: e.clientY - style.top
        });
    };
    const handleResizeDown = (e)=>{
        e.stopPropagation();
        e.preventDefault();
        onSelect();
        setIsResizing(true);
        setStartDim({
            w: style.width,
            h: style.height,
            x: e.clientX,
            y: e.clientY
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EditorBox.useEffect": ()=>{
            const handleMouseMove = {
                "EditorBox.useEffect.handleMouseMove": (e)=>{
                    if (isDragging) {
                        const newLeft = e.clientX - dragOffset.x;
                        const newTop = e.clientY - dragOffset.y;
                        const gridX = Math.max(0, Math.min(GRID_COLS - item.w, Math.round(newLeft / colWidth)));
                        const gridY = Math.max(0, Math.round(newTop / ROW_HEIGHT));
                        if (gridX !== item.x || gridY !== item.y) {
                            onChange({
                                ...item,
                                x: gridX,
                                y: gridY
                            });
                        }
                    } else if (isResizing) {
                        const deltaX = e.clientX - startDim.x;
                        const deltaY = e.clientY - startDim.y;
                        const newPixelW = Math.max(colWidth, startDim.w + deltaX);
                        const newPixelH = Math.max(ROW_HEIGHT, startDim.h + deltaY);
                        const gridW = Math.max(1, Math.min(GRID_COLS - item.x, Math.round(newPixelW / colWidth)));
                        const gridH = Math.max(2, Math.round(newPixelH / ROW_HEIGHT));
                        if (gridW !== item.w || gridH !== item.h) {
                            onChange({
                                ...item,
                                w: gridW,
                                h: gridH
                            });
                        }
                    }
                }
            }["EditorBox.useEffect.handleMouseMove"];
            const handleMouseUp = {
                "EditorBox.useEffect.handleMouseUp": ()=>{
                    setIsDragging(false);
                    setIsResizing(false);
                }
            }["EditorBox.useEffect.handleMouseUp"];
            if (isDragging || isResizing) {
                window.addEventListener('mousemove', handleMouseMove);
                window.addEventListener('mouseup', handleMouseUp);
            }
            return ({
                "EditorBox.useEffect": ()=>{
                    window.removeEventListener('mousemove', handleMouseMove);
                    window.removeEventListener('mouseup', handleMouseUp);
                }
            })["EditorBox.useEffect"];
        }
    }["EditorBox.useEffect"], [
        isDragging,
        isResizing,
        dragOffset,
        startDim,
        colWidth,
        item,
        onChange
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: boxRef,
        style: style,
        onMouseDown: handleMouseDown,
        className: "absolute rounded-xl border-2 transition-all duration-75 cursor-move group flex flex-col overflow-hidden shadow-lg ".concat(isDragging || isResizing ? 'opacity-90 scale-[1.01] shadow-2xl' : '', " ").concat(isSelected ? 'border-indigo-500 bg-indigo-500/10' : isDarkMode ? 'border-zinc-700 bg-zinc-800/80 hover:border-zinc-500' : 'border-slate-300 bg-white/80 hover:border-slate-400'),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-3 flex items-center justify-between pointer-events-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[10px] font-bold font-mono px-2 py-0.5 rounded ".concat(isSelected ? 'bg-indigo-500 text-white' : 'bg-black/10 dark:bg-white/10'),
                        children: [
                            "ID: ",
                            item.i
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 159,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-1 pointer-events-auto",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: (e)=>{
                                e.stopPropagation();
                                onDelete();
                            },
                            className: "p-1.5 rounded-md hover:bg-rose-500 hover:text-white text-zinc-500 transition-colors",
                            title: "Remove Chart",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                size: 14
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 168,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ChartGrid.tsx",
                            lineNumber: 163,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 162,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 158,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex items-center justify-center opacity-20 pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panels$2d$top$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__["Layout"], {
                    size: 32
                }, void 0, false, {
                    fileName: "[project]/src/components/ChartGrid.tsx",
                    lineNumber: 174,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 173,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            (isDragging || isResizing || isSelected) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-black/70 text-white text-xs font-mono font-bold px-2 py-1 rounded backdrop-blur-sm",
                    children: [
                        item.w,
                        "x",
                        item.h
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ChartGrid.tsx",
                    lineNumber: 179,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 178,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onMouseDown: handleResizeDown,
                className: "absolute bottom-0 right-0 p-2 cursor-nwse-resize hover:text-indigo-500 transition-colors ".concat(isSelected ? 'text-indigo-500' : 'text-zinc-400'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-4 h-4 border-b-2 border-r-2 border-current rounded-br-sm"
                }, void 0, false, {
                    fileName: "[project]/src/components/ChartGrid.tsx",
                    lineNumber: 189,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 185,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ChartGrid.tsx",
        lineNumber: 146,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(EditorBox, "KfzwJxYyXavQJI6CPZWQcsF4rbA=");
_c = EditorBox;
// --- LAYOUT EDITOR OVERLAY ---
const LayoutEditor = (param)=>{
    let { isOpen, onClose, onSave, initialLayout, isDarkMode, layoutName } = param;
    _s1();
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialLayout);
    const [selectedId, setSelectedId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [containerWidth, setContainerWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1000);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LayoutEditor.useEffect": ()=>{
            if (isOpen && containerRef.current) {
                setContainerWidth(containerRef.current.clientWidth);
                if (initialLayout.length === 0) {
                    setItems([
                        {
                            i: '1',
                            x: 0,
                            y: 0,
                            w: 6,
                            h: 8
                        },
                        {
                            i: '2',
                            x: 6,
                            y: 0,
                            w: 6,
                            h: 8
                        }
                    ]);
                } else {
                    setItems(JSON.parse(JSON.stringify(initialLayout)));
                }
            }
        }
    }["LayoutEditor.useEffect"], [
        isOpen,
        initialLayout
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LayoutEditor.useEffect": ()=>{
            if (!containerRef.current) return;
            const resizeObserver = new ResizeObserver({
                "LayoutEditor.useEffect": (entries)=>{
                    for (let entry of entries){
                        setContainerWidth(entry.contentRect.width);
                    }
                }
            }["LayoutEditor.useEffect"]);
            resizeObserver.observe(containerRef.current);
            return ({
                "LayoutEditor.useEffect": ()=>resizeObserver.disconnect()
            })["LayoutEditor.useEffect"];
        }
    }["LayoutEditor.useEffect"], [
        isOpen
    ]);
    const updateItem = (newItem)=>{
        setItems((prev)=>prev.map((item)=>item.i === newItem.i ? newItem : item));
    };
    const deleteItem = (id)=>{
        setItems((prev)=>prev.filter((item)=>item.i !== id));
        if (selectedId === id) setSelectedId(null);
    };
    const addItem = ()=>{
        const nextId = (items.length > 0 ? Math.max(...items.map((i)=>parseInt(i.i))) + 1 : 1).toString();
        const maxY = items.length > 0 ? Math.max(...items.map((i)=>i.y + i.h)) : 0;
        const newItem = {
            i: nextId,
            x: 0,
            y: maxY,
            w: 6,
            h: 6
        };
        setItems([
            ...items,
            newItem
        ]);
        setSelectedId(nextId);
        setTimeout(()=>{
            var _containerRef_current_parentElement, _containerRef_current;
            (_containerRef_current = containerRef.current) === null || _containerRef_current === void 0 ? void 0 : (_containerRef_current_parentElement = _containerRef_current.parentElement) === null || _containerRef_current_parentElement === void 0 ? void 0 : _containerRef_current_parentElement.scrollTo({
                top: 9999,
                behavior: 'smooth'
            });
        }, 100);
    };
    if (!isOpen) return null;
    const maxRow = Math.max(12, ...items.map((i)=>i.y + i.h + 2));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[100] flex flex-col bg-black/80 backdrop-blur-md animate-in fade-in duration-200",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-18 shrink-0 flex items-center justify-between px-8 border-b ".concat(isDarkMode ? 'bg-[#18181b] border-[#27272a] text-white' : 'bg-white border-slate-200 text-slate-900'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-2.5 bg-indigo-500/20 text-indigo-500 rounded-xl",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panels$2d$top$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__["Layout"], {
                                size: 24
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 271,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ChartGrid.tsx",
                            lineNumber: 270,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 269,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: addItem,
                                className: "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border transition-all ".concat(isDarkMode ? 'border-zinc-700 hover:bg-zinc-800' : 'border-slate-300 hover:bg-slate-100'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 281,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " Add Chart"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 277,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-px h-8 bg-gray-500/20 mx-2"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 283,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onClose,
                                className: "px-5 py-2.5 rounded-xl text-sm font-bold transition-all ".concat(isDarkMode ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'),
                                children: "Discard"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 284,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onSave(items),
                                className: "px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all active:scale-95 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 294,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " Apply Layout"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 290,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 276,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 268,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-auto p-8 relative flex justify-center custom-scrollbar bg-[radial-gradient(#444_1px,transparent_1px)] [background-size:20px_20px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: containerRef,
                    className: "w-full max-w-[1800px] relative transition-all duration-300",
                    style: {
                        height: maxRow * ROW_HEIGHT
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 pointer-events-none z-0 grid grid-cols-12 h-full opacity-10",
                            children: [
                                Array.from({
                                    length: 12
                                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "border-r last:border-r-0 border-dashed ".concat(isDarkMode ? 'border-zinc-100' : 'border-zinc-900')
                                    }, i, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 307,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 flex flex-col",
                                    children: Array.from({
                                        length: maxRow
                                    }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border-b border-dashed w-full ".concat(isDarkMode ? 'border-zinc-100' : 'border-zinc-900'),
                                            style: {
                                                height: ROW_HEIGHT
                                            }
                                        }, i, false, {
                                            fileName: "[project]/src/components/ChartGrid.tsx",
                                            lineNumber: 311,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ChartGrid.tsx",
                                    lineNumber: 309,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ChartGrid.tsx",
                            lineNumber: 305,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EditorBox, {
                                item: item,
                                containerWidth: containerWidth,
                                isSelected: selectedId === item.i,
                                onSelect: ()=>setSelectedId(item.i),
                                onChange: updateItem,
                                onDelete: ()=>deleteItem(item.i),
                                isDarkMode: isDarkMode
                            }, item.i, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 317,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))),
                        items.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center p-8 rounded-3xl bg-zinc-900/50 backdrop-blur border border-zinc-700",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointer2$3e$__["MousePointer2"], {
                                        size: 48,
                                        className: "mx-auto mb-4 text-indigo-500"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 332,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-2xl font-bold mb-2",
                                        children: "Canvas Empty"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 333,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm",
                                        children: 'Click "Add Chart" to start building your layout.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 334,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 331,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/ChartGrid.tsx",
                            lineNumber: 330,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ChartGrid.tsx",
                    lineNumber: 300,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 299,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ChartGrid.tsx",
        lineNumber: 267,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(LayoutEditor, "ZJSouEqJCfp/w0FUaRUJlYo/sX0=");
_c1 = LayoutEditor;
// --- HELPER COMPONENT: LAYOUT PRESETS MANAGER ---
const LayoutPresetsManager = (param)=>{
    let { layouts, activeLayoutName, onSelect, onRename, onSaveAs, onDelete, onNew, isDarkMode } = param;
    _s2();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dropdownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LayoutPresetsManager.useEffect": ()=>{
            const handleClickOutside = {
                "LayoutPresetsManager.useEffect.handleClickOutside": (event)=>{
                    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                        setIsOpen(false);
                    }
                }
            }["LayoutPresetsManager.useEffect.handleClickOutside"];
            document.addEventListener("mousedown", handleClickOutside);
            return ({
                "LayoutPresetsManager.useEffect": ()=>document.removeEventListener("mousedown", handleClickOutside)
            })["LayoutPresetsManager.useEffect"];
        }
    }["LayoutPresetsManager.useEffect"], []);
    const handleSaveAs = ()=>{
        const name = prompt("Save layout as:", "".concat(activeLayoutName, " Copy"));
        if (name && !layouts[name]) {
            onSaveAs(name);
            setIsOpen(false);
        } else if (name) {
            alert('A layout named "'.concat(name, '" already exists.'));
        }
    };
    const handleRename = ()=>{
        const name = prompt("Rename layout to:", activeLayoutName);
        if (name && !layouts[name]) {
            onRename(activeLayoutName, name);
            setIsOpen(false);
        } else if (name) {
            alert('A layout named "'.concat(name, '" already exists.'));
        }
    };
    const handleNew = ()=>{
        const name = prompt("Enter name for new layout:", "New Layout");
        if (name && !layouts[name]) {
            onNew(name);
            setIsOpen(false);
        } else if (name) {
            alert('A layout named "'.concat(name, '" already exists.'));
        }
    };
    const handleDelete = ()=>{
        if (window.confirm('Are you sure you want to delete the "'.concat(activeLayoutName, '" layout?'))) {
            onDelete(activeLayoutName);
            setIsOpen(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        ref: dropdownRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setIsOpen(!isOpen),
                className: "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ".concat(isDarkMode ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-300' : 'border-slate-200 hover:bg-slate-100 text-slate-600'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid$3e$__["Grid"], {
                        size: 14
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 414,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: activeLayoutName
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 415,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                        size: 14,
                        className: "transition-transform ".concat(isOpen ? 'rotate-180' : '')
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 416,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 410,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-full mt-2 w-64 rounded-xl border shadow-2xl z-50 overflow-hidden animate-in fade-in duration-150 zoom-in-95 ".concat(isDarkMode ? 'bg-[#18181b] border-zinc-800 text-white' : 'bg-white border-slate-200'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-bold px-2 py-1",
                                children: "Manage Presets"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 422,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleRename,
                                className: "w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-indigo-500/20 ".concat(isDarkMode ? 'hover:text-white' : 'hover:text-indigo-700'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit3$3e$__["Edit3"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 423,
                                        columnNumber: 227
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " Rename Preset"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 423,
                                columnNumber: 26
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleSaveAs,
                                className: "w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-indigo-500/20 ".concat(isDarkMode ? 'hover:text-white' : 'hover:text-indigo-700'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 424,
                                        columnNumber: 226
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " Save as Copy"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 424,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleNew,
                                className: "w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-indigo-500/20 ".concat(isDarkMode ? 'hover:text-white' : 'hover:text-indigo-700'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FilePlus$3e$__["FilePlus"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 425,
                                        columnNumber: 223
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " New Blank Preset"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 425,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleDelete,
                                disabled: Object.keys(layouts).length <= 1,
                                className: "w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm hover:bg-rose-500/20 disabled:opacity-50 disabled:hover:bg-transparent ".concat(isDarkMode ? 'hover:text-white' : 'hover:text-rose-700'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 426,
                                        columnNumber: 316
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " Delete Preset"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 426,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 421,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-t border-zinc-800/50 my-1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 428,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-bold px-2 py-1",
                                children: "Switch Preset"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 430,
                                columnNumber: 26
                            }, ("TURBOPACK compile-time value", void 0)),
                            Object.keys(layouts).map((name)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        onSelect(name);
                                        setIsOpen(false);
                                    },
                                    className: "w-full text-left flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-sm ".concat(name === activeLayoutName ? "font-bold text-indigo-500 bg-indigo-500/10" : 'hover:bg-indigo-500/10'),
                                    children: [
                                        name,
                                        name === activeLayoutName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ChartGrid.tsx",
                                            lineNumber: 434,
                                            columnNumber: 63
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, name, true, {
                                    fileName: "[project]/src/components/ChartGrid.tsx",
                                    lineNumber: 432,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 429,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 420,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ChartGrid.tsx",
        lineNumber: 409,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s2(LayoutPresetsManager, "uhOyve9TWk+bvhPJTPlaMsUEQAY=");
_c2 = LayoutPresetsManager;
// --- MAIN CHART GRID COMPONENT ---
const WatchlistPanel = (param)=>{
    let { isDarkMode, onSymbolClick } = param;
    const watchlist = [
        {
            name: 'EUR/USD',
            symbol: 'FX:EURUSD'
        },
        {
            name: 'GBP/USD',
            symbol: 'FX:GBPUSD'
        },
        {
            name: 'USD/JPY',
            symbol: 'FX:USDJPY'
        },
        {
            name: 'Gold',
            symbol: 'OANDA:XAUUSD'
        },
        {
            name: 'US Oil',
            symbol: 'TVC:USOIL'
        },
        {
            name: 'Bitcoin',
            symbol: 'BITSTAMP:BTCUSD'
        },
        {
            name: 'Nasdaq 100',
            symbol: 'NASDAQ:NDX'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-64 h-full shrink-0 border-l ".concat(isDarkMode ? 'bg-[#09090b] border-zinc-800' : 'bg-slate-50 border-slate-200', " p-4"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "text-lg font-bold mb-4",
                children: "Watchlist"
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 459,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-2",
                children: watchlist.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onSymbolClick(item.symbol),
                        className: "p-2 rounded-md text-left text-sm font-medium transition-colors ".concat(isDarkMode ? 'hover:bg-zinc-800' : 'hover:bg-slate-200'),
                        children: item.name
                    }, item.symbol, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 462,
                        columnNumber: 21
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 460,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ChartGrid.tsx",
        lineNumber: 458,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c3 = WatchlistPanel;
const ChartGrid = (param)=>{
    let { isDarkMode, isFocusMode = false, onToggleFocus, isCustomizeLayoutOpen, onToggleCustomizeLayout } = param;
    _s3();
    // --- STATE & DEFAULTS ---
    const DEFAULT_LAYOUT = [
        {
            i: '1',
            x: 0,
            y: 0,
            w: 8,
            h: 10
        },
        {
            i: '2',
            x: 8,
            y: 0,
            w: 4,
            h: 5
        },
        {
            i: '3',
            x: 8,
            y: 5,
            w: 4,
            h: 5
        }
    ];
    const DEFAULT_CHART_CONFIGS = {
        '1': {
            id: '1',
            symbol: "FX:EURUSD",
            interval: "15"
        },
        '2': {
            id: '2',
            symbol: "FX:GBPUSD",
            interval: "60"
        },
        '3': {
            id: '3',
            symbol: "OANDA:XAUUSD",
            interval: "240"
        }
    };
    const [layouts, setLayouts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useLocalStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jfx_layouts_collection_v2', {
        'Default': DEFAULT_LAYOUT
    });
    const [allChartConfigs, setAllChartConfigs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useLocalStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jfx_charts_data_collection_v2', {
        'Default': DEFAULT_CHART_CONFIGS
    });
    const [activeLayoutName, setActiveLayoutName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useLocalStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"])('jfx_active_layout_name_v2', 'Default');
    const [isWatchlistVisible, setIsWatchlistVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ChartGrid.useMemo[layout]": ()=>layouts[activeLayoutName] || DEFAULT_LAYOUT
    }["ChartGrid.useMemo[layout]"], [
        layouts,
        activeLayoutName,
        DEFAULT_LAYOUT
    ]);
    const chartConfigs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ChartGrid.useMemo[chartConfigs]": ()=>allChartConfigs[activeLayoutName] || DEFAULT_CHART_CONFIGS
    }["ChartGrid.useMemo[chartConfigs]"], [
        allChartConfigs,
        activeLayoutName,
        DEFAULT_CHART_CONFIGS
    ]);
    const gridContainerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [gridWidth, setGridWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1200);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChartGrid.useEffect": ()=>{
            if (!gridContainerRef.current) return;
            const resizeObserver = new ResizeObserver({
                "ChartGrid.useEffect": (entries)=>{
                    for (let entry of entries){
                        setGridWidth(entry.contentRect.width);
                    }
                }
            }["ChartGrid.useEffect"]);
            resizeObserver.observe(gridContainerRef.current);
            return ({
                "ChartGrid.useEffect": ()=>resizeObserver.disconnect()
            })["ChartGrid.useEffect"];
        }
    }["ChartGrid.useEffect"], []);
    // --- HANDLERS ---
    const handleLayoutSave = (newLayout)=>{
        setLayouts((prev)=>({
                ...prev,
                [activeLayoutName]: newLayout
            }));
        const currentConfigs = allChartConfigs[activeLayoutName] || {};
        const newConfigs = {
            ...currentConfigs
        };
        newLayout.forEach((item)=>{
            if (!newConfigs[item.i]) {
                newConfigs[item.i] = {
                    id: item.i,
                    symbol: "FX:EURUSD",
                    interval: "60"
                };
            }
        });
        setAllChartConfigs((prev)=>({
                ...prev,
                [activeLayoutName]: newConfigs
            }));
        // Call the prop to close the editor
        onToggleCustomizeLayout(false);
    };
    const updateChartConfig = (id, key, value)=>{
        setAllChartConfigs((prev)=>{
            var _prev_activeLayoutName;
            return {
                ...prev,
                [activeLayoutName]: {
                    ...prev[activeLayoutName],
                    [id]: {
                        ...((_prev_activeLayoutName = prev[activeLayoutName]) === null || _prev_activeLayoutName === void 0 ? void 0 : _prev_activeLayoutName[id]) || {
                            id
                        },
                        [key]: value
                    }
                }
            };
        });
    };
    const handleWatchlistSymbolClick = (symbol)=>{
        // Find the first chart in the layout and update its symbol
        if (layout.length > 0) {
            const firstChartId = layout[0].i;
            updateChartConfig(firstChartId, 'symbol', symbol);
        }
    };
    const handleSelectPreset = (name)=>{
        if (layouts[name]) {
            setActiveLayoutName(name);
        }
    };
    const handleSavePresetAs = (newName)=>{
        setLayouts((prev)=>({
                ...prev,
                [newName]: layout
            }));
        setAllChartConfigs((prev)=>({
                ...prev,
                [newName]: chartConfigs
            }));
        setActiveLayoutName(newName);
    };
    const handleRenamePreset = (oldName, newName)=>{
        const newLayouts = {
            ...layouts
        };
        newLayouts[newName] = newLayouts[oldName];
        delete newLayouts[oldName];
        setLayouts(newLayouts);
        const newConfigs = {
            ...allChartConfigs
        };
        newConfigs[newName] = newConfigs[oldName];
        delete newConfigs[oldName];
        setAllChartConfigs(newConfigs);
        setActiveLayoutName(newName);
    };
    const handleNewPreset = (name)=>{
        const newBlankLayout = [
            {
                i: '1',
                x: 0,
                y: 0,
                w: 12,
                h: 10
            }
        ];
        const newBlankConfig = {
            '1': {
                id: '1',
                symbol: "FX:EURUSD",
                interval: "60"
            }
        };
        setLayouts((prev)=>({
                ...prev,
                [name]: newBlankLayout
            }));
        setAllChartConfigs((prev)=>({
                ...prev,
                [name]: newBlankConfig
            }));
        setActiveLayoutName(name);
    };
    const handleDeletePreset = (name)=>{
        if (Object.keys(layouts).length <= 1) return;
        const newLayouts = {
            ...layouts
        };
        delete newLayouts[name];
        setLayouts(newLayouts);
        const newConfigs = {
            ...allChartConfigs
        };
        delete newConfigs[name];
        setAllChartConfigs(newConfigs);
        if (activeLayoutName === name) {
            setActiveLayoutName(Object.keys(newLayouts)[0] || 'Default');
        }
    };
    const maxRow = Math.max(10, ...layout.map((i)=>i.y + i.h));
    const colWidth = gridWidth / GRID_COLS;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full h-full flex flex-col overflow-hidden ".concat(isDarkMode ? 'bg-[#09090b]' : 'bg-slate-50'),
        children: [
            !isFocusMode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-16 shrink-0 flex items-center justify-between px-6 border-b z-20 ".concat(isDarkMode ? 'bg-[#09090b] border-[#27272a]' : 'bg-white border-slate-200'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-bold text-lg ".concat(isDarkMode ? 'text-white' : 'text-slate-900'),
                                children: "Market Grid"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 604,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-6 w-px ".concat(isDarkMode ? 'bg-zinc-800' : 'bg-slate-200')
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 605,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LayoutPresetsManager, {
                                layouts: layouts,
                                activeLayoutName: activeLayoutName,
                                onSelect: handleSelectPreset,
                                onRename: handleRenamePreset,
                                onSaveAs: handleSavePresetAs,
                                onDelete: handleDeletePreset,
                                onNew: handleNewPreset,
                                isDarkMode: isDarkMode
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 606,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onToggleCustomizeLayout(true),
                                className: "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ".concat(isDarkMode ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-300' : 'border-slate-200 hover:bg-slate-100 text-slate-600'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$panels$2d$top$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layout$3e$__["Layout"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 620,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    " Customize"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 616,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 603,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setIsWatchlistVisible(!isWatchlistVisible),
                                className: "p-2 rounded-lg transition-colors ".concat(isWatchlistVisible ? isDarkMode ? 'bg-zinc-800 text-white' : 'bg-slate-200 text-slate-900' : isDarkMode ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-slate-100 text-slate-500'),
                                title: "Toggle Watchlist",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ChartGrid.tsx",
                                    lineNumber: 630,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 625,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onToggleFocus,
                                className: "p-2 rounded-lg transition-colors ".concat(isDarkMode ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-slate-100 text-slate-500'),
                                title: "Focus Mode",
                                children: isFocusMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minimize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minimize2$3e$__["Minimize2"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ChartGrid.tsx",
                                    lineNumber: 637,
                                    columnNumber: 40
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$maximize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Maximize2$3e$__["Maximize2"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ChartGrid.tsx",
                                    lineNumber: 637,
                                    columnNumber: 66
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/ChartGrid.tsx",
                                lineNumber: 632,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 624,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 602,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            isFocusMode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onToggleFocus,
                className: "fixed top-4 right-4 z-50 p-3 rounded-full bg-zinc-900/80 backdrop-blur text-white border border-zinc-700 hover:bg-zinc-800 transition-all shadow-xl group",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minimize$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minimize2$3e$__["Minimize2"], {
                    size: 20,
                    className: "group-hover:scale-90 transition-transform"
                }, void 0, false, {
                    fileName: "[project]/src/components/ChartGrid.tsx",
                    lineNumber: 648,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 644,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-1 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto custom-scrollbar relative p-2",
                        ref: gridContainerRef,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-full transition-all duration-300 ease-out",
                            style: {
                                height: maxRow * ROW_HEIGHT
                            },
                            children: layout.map((item)=>{
                                const config = (chartConfigs === null || chartConfigs === void 0 ? void 0 : chartConfigs[item.i]) || {
                                    id: item.i,
                                    symbol: "FX:EURUSD",
                                    interval: "60"
                                };
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute transition-all duration-300 ease-out p-1",
                                    style: {
                                        left: item.x * colWidth,
                                        top: item.y * ROW_HEIGHT,
                                        width: item.w * colWidth,
                                        height: item.h * ROW_HEIGHT
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-full h-full rounded-xl overflow-hidden border flex flex-col relative group ".concat(isDarkMode ? 'bg-[#121215] border-[#27272a]' : 'bg-white border-slate-200 shadow-sm'),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute top-0 left-0 right-0 p-2 flex justify-between items-start z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-b ".concat(isDarkMode ? 'from-black/80 via-black/40' : 'from-white/90 via-white/50', " to-transparent"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center px-2 py-1 rounded bg-black/50 backdrop-blur-md border border-white/10",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                                        size: 10,
                                                                        className: "text-white/50 mr-2"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                                                        lineNumber: 676,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        value: config.symbol,
                                                                        onChange: (e)=>updateChartConfig(item.i, 'symbol', e.target.value.toUpperCase()),
                                                                        className: "bg-transparent outline-none text-xs font-bold text-white w-20 uppercase"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                                                        lineNumber: 677,
                                                                        columnNumber: 49
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/ChartGrid.tsx",
                                                                lineNumber: 675,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                value: config.interval,
                                                                onChange: (e)=>updateChartConfig(item.i, 'interval', e.target.value),
                                                                className: "bg-black/50 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold py-1 px-2 rounded outline-none cursor-pointer",
                                                                children: [
                                                                    '1',
                                                                    '3',
                                                                    '5',
                                                                    '15',
                                                                    '30',
                                                                    '60',
                                                                    '240',
                                                                    'D',
                                                                    'W'
                                                                ].map((int)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: int,
                                                                        className: "bg-zinc-900",
                                                                        children: int
                                                                    }, int, false, {
                                                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                                                        lineNumber: 690,
                                                                        columnNumber: 53
                                                                    }, ("TURBOPACK compile-time value", void 0)))
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ChartGrid.tsx",
                                                                lineNumber: 684,
                                                                columnNumber: 45
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                                        lineNumber: 674,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-black/50 backdrop-blur-md px-2 py-1 rounded text-[9px] font-mono text-white/50 border border-white/10",
                                                        children: [
                                                            "ID: ",
                                                            item.i
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                                        lineNumber: 695,
                                                        columnNumber: 41
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ChartGrid.tsx",
                                                lineNumber: 673,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1 w-full h-full bg-zinc-950",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TradingViewWidget$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    symbol: config.symbol,
                                                    theme: isDarkMode ? 'dark' : 'light',
                                                    interval: config.interval,
                                                    autosize: true
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ChartGrid.tsx",
                                                    lineNumber: 701,
                                                    columnNumber: 41
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ChartGrid.tsx",
                                                lineNumber: 700,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ChartGrid.tsx",
                                        lineNumber: 671,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, item.i, false, {
                                    fileName: "[project]/src/components/ChartGrid.tsx",
                                    lineNumber: 661,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0));
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/ChartGrid.tsx",
                            lineNumber: 653,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 652,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    isWatchlistVisible && !isFocusMode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WatchlistPanel, {
                        isDarkMode: isDarkMode,
                        onSymbolClick: handleWatchlistSymbolClick
                    }, void 0, false, {
                        fileName: "[project]/src/components/ChartGrid.tsx",
                        lineNumber: 715,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 651,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LayoutEditor, {
                isOpen: isCustomizeLayoutOpen,
                onClose: ()=>onToggleCustomizeLayout(false),
                onSave: handleLayoutSave,
                initialLayout: layout,
                isDarkMode: isDarkMode,
                layoutName: activeLayoutName
            }, void 0, false, {
                fileName: "[project]/src/components/ChartGrid.tsx",
                lineNumber: 719,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ChartGrid.tsx",
        lineNumber: 599,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s3(ChartGrid, "OH/lmweMCqfgww0TdNGghj2OBUo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useLocalStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useLocalStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useLocalStorage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocalStorage"]
    ];
});
_c4 = ChartGrid;
const __TURBOPACK__default__export__ = ChartGrid;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "EditorBox");
__turbopack_context__.k.register(_c1, "LayoutEditor");
__turbopack_context__.k.register(_c2, "LayoutPresetsManager");
__turbopack_context__.k.register(_c3, "WatchlistPanel");
__turbopack_context__.k.register(_c4, "ChartGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/charts/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ChartsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ChartGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ChartGrid.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ChartsPage() {
    _s();
    const [isDarkMode, setIsDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isFocusMode, setIsFocusMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ChartsPage.useEffect": ()=>{
            // Function to get the theme from the root element
            const getCurrentTheme = {
                "ChartsPage.useEffect.getCurrentTheme": ()=>{
                    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
                }
            }["ChartsPage.useEffect.getCurrentTheme"];
            setIsDarkMode(getCurrentTheme() === 'dark');
            // Observe changes to the class of the root element
            const observer = new MutationObserver({
                "ChartsPage.useEffect": ()=>{
                    setIsDarkMode(getCurrentTheme() === 'dark');
                }
            }["ChartsPage.useEffect"]);
            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: [
                    'class'
                ]
            });
            return ({
                "ChartsPage.useEffect": ()=>observer.disconnect()
            })["ChartsPage.useEffect"];
        }
    }["ChartsPage.useEffect"], []);
    const handleToggleFocus = ()=>{
        setIsFocusMode((prev)=>!prev);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "h-full w-full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ChartGrid$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            isDarkMode: isDarkMode,
            isFocusMode: isFocusMode,
            onToggleFocus: handleToggleFocus
        }, void 0, false, {
            fileName: "[project]/src/app/(dashboard)/charts/page.tsx",
            lineNumber: 38,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/(dashboard)/charts/page.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(ChartsPage, "4npccuA18tPYCPS+ddZdnvPtJWk=");
_c = ChartsPage;
var _c;
__turbopack_context__.k.register(_c, "ChartsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_f9bf3b83._.js.map