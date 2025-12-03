(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hand$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hand$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/hand.js [app-client] (ecmascript) <export default as Hand>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointer2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mouse-pointer-2.js [app-client] (ecmascript) <export default as MousePointer2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square.js [app-client] (ecmascript) <export default as Square>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$diamond$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Diamond$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/diamond.js [app-client] (ecmascript) <export default as Diamond>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle.js [app-client] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pencil.js [app-client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/type.js [app-client] (ecmascript) <export default as Type>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/image.js [app-client] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eraser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eraser$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eraser.js [app-client] (ecmascript) <export default as Eraser>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/grid-3x3.js [app-client] (ecmascript) <export default as Grid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-client] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-arrow-up.js [app-client] (ecmascript) <export default as ArrowUpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-arrow-down.js [app-client] (ecmascript) <export default as ArrowDownCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$waypoints$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Waypoints$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/waypoints.js [app-client] (ecmascript) <export default as Waypoints>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$undo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Undo$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/undo.js [app-client] (ecmascript) <export default as Undo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$redo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Redo$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/redo.js [app-client] (ecmascript) <export default as Redo>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ruler$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ruler$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/ruler.js [app-client] (ecmascript) <export default as Ruler>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clipboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clipboard.js [app-client] (ecmascript) <export default as Clipboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2d$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wand2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wand-sparkles.js [app-client] (ecmascript) <export default as Wand2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-client] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Map$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map.js [app-client] (ecmascript) <export default as Map>");
;
var _s = __turbopack_context__.k.signature();
;
;
const HANDLE_SIZE = 8;
const cursorForPosition = (position)=>{
    switch(position){
        case 'tl':
            return 'nwse-resize';
        case 'tr':
            return 'nesw-resize';
        case 'bl':
            return 'nesw-resize';
        case 'br':
            return 'nwse-resize';
        case 'n':
            return 'ns-resize';
        case 's':
            return 'ns-resize';
        case 'entry':
            return 'ns-resize';
        case 'inside':
            return 'move';
        default:
            return 'default';
    }
};
const getElementBounds = (element)=>{
    if (element.type === 'path' || element.type === 'pencil') {
        if (!element.points || element.points.length === 0) return {
            minX: element.x,
            maxX: element.x,
            minY: element.y,
            maxY: element.y
        };
        const xs = element.points.map((p)=>p.x);
        const ys = element.points.map((p)=>p.y);
        return {
            minX: Math.min(...xs),
            maxX: Math.max(...xs),
            minY: Math.min(...ys),
            maxY: Math.max(...ys)
        };
    }
    const { x, y, width = 0, height = 0 } = element;
    const minX = Math.min(x, x + width);
    const maxX = Math.max(x, x + width);
    const minY = Math.min(y, y + height);
    const maxY = Math.max(y, y + height);
    return {
        minX,
        maxX,
        minY,
        maxY
    };
};
const AnnotationCanvas = /*#__PURE__*/ _s((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c = _s((param, ref)=>{
    let { onCanvasRef, isDarkMode, onToggleTheme } = param;
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const minimapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const laserPointsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Tools & State
    const [tool, setTool] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('selection');
    const [lockTool, setLockTool] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [elements, setElements] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentElement, setCurrentElement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Room State
    const [roomTitle, setRoomTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Annotate Room");
    const [clipboard, setClipboard] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // History State
    const [history, setHistory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        []
    ]);
    const [historyIndex, setHistoryIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // Style State
    const [strokeColor, setStrokeColor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('#000000');
    const [strokeWidth, setStrokeWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(2);
    const [strokeStyle, setStrokeStyle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('solid');
    const [opacity, setOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(100);
    const [startArrowhead, setStartArrowhead] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [endArrowhead, setEndArrowhead] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Eraser State
    const [eraserSize, setEraserSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(30);
    // Text State
    const [fontSize, setFontSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(24);
    const [fontFamily, setFontFamily] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('Kalam');
    const [fontWeight, setFontWeight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('normal');
    const [fontStyle, setFontStyle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('normal');
    const [textAlign, setTextAlign] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('left');
    // View Options
    const [showGrid, setShowGrid] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showRuler, setShowRuler] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showMinimap, setShowMinimap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    // Pan & Zoom State
    const [panOffset, setPanOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [scale, setScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [isSpacePressed, setIsSpacePressed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Selection & Transformation State
    const [selectedElementIds, setSelectedElementIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [hoveredElementId, setHoveredElementId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectionBox, setSelectionBox] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [interactionState, setInteractionState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        mode: 'none',
        startMousePos: {
            x: 0,
            y: 0
        }
    });
    // Load images for rendering
    const imageCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    // Expose methods to parent
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useImperativeHandle"])(ref, {
        "AnnotationCanvas.useImperativeHandle": ()=>({
                addExternalElement: ({
                    "AnnotationCanvas.useImperativeHandle": (element)=>{
                        setElements({
                            "AnnotationCanvas.useImperativeHandle": (prev)=>{
                                const next = [
                                    ...prev,
                                    element
                                ];
                                pushToHistory(next);
                                return next;
                            }
                        }["AnnotationCanvas.useImperativeHandle"]);
                    }
                })["AnnotationCanvas.useImperativeHandle"],
                getCanvas: ({
                    "AnnotationCanvas.useImperativeHandle": ()=>canvasRef.current
                })["AnnotationCanvas.useImperativeHandle"]
            })
    }["AnnotationCanvas.useImperativeHandle"]);
    // --- History Helpers ---
    const pushToHistory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnotationCanvas.useCallback[pushToHistory]": (newElements)=>{
            const newHistory = history.slice(0, historyIndex + 1);
            newHistory.push(newElements);
            setHistory(newHistory);
            setHistoryIndex(newHistory.length - 1);
        }
    }["AnnotationCanvas.useCallback[pushToHistory]"], [
        history,
        historyIndex
    ]);
    const undo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnotationCanvas.useCallback[undo]": ()=>{
            if (historyIndex > 0) {
                setHistoryIndex({
                    "AnnotationCanvas.useCallback[undo]": (prev)=>prev - 1
                }["AnnotationCanvas.useCallback[undo]"]);
                setElements(history[historyIndex - 1]);
                setSelectedElementIds([]);
            }
        }
    }["AnnotationCanvas.useCallback[undo]"], [
        history,
        historyIndex
    ]);
    const redo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnotationCanvas.useCallback[redo]": ()=>{
            if (historyIndex < history.length - 1) {
                setHistoryIndex({
                    "AnnotationCanvas.useCallback[redo]": (prev)=>prev + 1
                }["AnnotationCanvas.useCallback[redo]"]);
                setElements(history[historyIndex + 1]);
                setSelectedElementIds([]);
            }
        }
    }["AnnotationCanvas.useCallback[redo]"], [
        history,
        historyIndex
    ]);
    // --- Copy / Paste Logic ---
    const handleCopy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnotationCanvas.useCallback[handleCopy]": ()=>{
            if (selectedElementIds.length > 0) {
                const els = elements.filter({
                    "AnnotationCanvas.useCallback[handleCopy].els": (e)=>selectedElementIds.includes(e.id)
                }["AnnotationCanvas.useCallback[handleCopy].els"]);
                if (els.length > 0) {
                    setClipboard(JSON.parse(JSON.stringify(els)));
                }
            }
        }
    }["AnnotationCanvas.useCallback[handleCopy]"], [
        selectedElementIds,
        elements
    ]);
    const handlePaste = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnotationCanvas.useCallback[handlePaste]": ()=>{
            if (clipboard.length > 0) {
                const offset = 20 / scale;
                const newIds = [];
                const pastedElements = clipboard.map({
                    "AnnotationCanvas.useCallback[handlePaste].pastedElements": (item)=>{
                        const newId = Date.now().toString() + Math.random().toString(36).substr(2, 5);
                        newIds.push(newId);
                        const newEl = {
                            ...item,
                            id: newId,
                            x: item.x + offset,
                            y: item.y + offset
                        };
                        if ((newEl.type === 'path' || newEl.type === 'pencil') && newEl.points) {
                            newEl.points = newEl.points.map({
                                "AnnotationCanvas.useCallback[handlePaste].pastedElements": (p)=>({
                                        x: p.x + offset,
                                        y: p.y + offset
                                    })
                            }["AnnotationCanvas.useCallback[handlePaste].pastedElements"]);
                        }
                        return newEl;
                    }
                }["AnnotationCanvas.useCallback[handlePaste].pastedElements"]);
                const newElements = [
                    ...elements,
                    ...pastedElements
                ];
                setElements(newElements);
                pushToHistory(newElements);
                setSelectedElementIds(newIds);
            }
        }
    }["AnnotationCanvas.useCallback[handlePaste]"], [
        clipboard,
        scale,
        elements,
        pushToHistory
    ]);
    const handleDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnotationCanvas.useCallback[handleDelete]": ()=>{
            if (selectedElementIds.length > 0) {
                const newElements = elements.filter({
                    "AnnotationCanvas.useCallback[handleDelete].newElements": (el)=>!selectedElementIds.includes(el.id)
                }["AnnotationCanvas.useCallback[handleDelete].newElements"]);
                setElements(newElements);
                pushToHistory(newElements);
                setSelectedElementIds([]);
            } else {
                if (elements.length > 0 && window.confirm("Clear entire board?")) {
                    setElements([]);
                    pushToHistory([]);
                }
            }
        }
    }["AnnotationCanvas.useCallback[handleDelete]"], [
        selectedElementIds,
        elements,
        pushToHistory
    ]);
    const handleSnapshot = ()=>{
        const canvas = canvasRef.current;
        if (!canvas || elements.length === 0) return;
        // 1. Calculate Bounds
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        elements.forEach((el)=>{
            const b = getElementBounds(el);
            minX = Math.min(minX, b.minX);
            minY = Math.min(minY, b.minY);
            maxX = Math.max(maxX, b.maxX);
            maxY = Math.max(maxY, b.maxY);
        });
        const padding = 50;
        minX -= padding;
        minY -= padding;
        maxX += padding;
        maxY += padding;
        const width = maxX - minX;
        const height = maxY - minY;
        // 2. Create Temp Canvas
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = width;
        tempCanvas.height = height;
        const ctx = tempCanvas.getContext('2d');
        if (!ctx) return;
        // 3. Draw
        ctx.fillStyle = isDarkMode ? '#121212' : '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.translate(-minX, -minY);
        elements.forEach((el)=>drawElement(ctx, el, 1)); // Scale 1
        // 4. Download
        const link = document.createElement('a');
        link.download = "forex-analysis-".concat(Date.now(), ".png");
        link.href = tempCanvas.toDataURL('image/png');
        link.click();
    };
    // Global Event Listeners (Paste, Drop)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotationCanvas.useEffect": ()=>{
            const handlePasteEvent = {
                "AnnotationCanvas.useEffect.handlePasteEvent": (e)=>{
                    var _e_clipboardData;
                    const items = (_e_clipboardData = e.clipboardData) === null || _e_clipboardData === void 0 ? void 0 : _e_clipboardData.items;
                    if (items) {
                        for(let i = 0; i < items.length; i++){
                            if (items[i].type.indexOf('image') !== -1) {
                                const blob = items[i].getAsFile();
                                if (blob) processImageFile(blob);
                            }
                        }
                    }
                }
            }["AnnotationCanvas.useEffect.handlePasteEvent"];
            const handleDragOver = {
                "AnnotationCanvas.useEffect.handleDragOver": (e)=>{
                    e.preventDefault();
                    e.stopPropagation();
                }
            }["AnnotationCanvas.useEffect.handleDragOver"];
            const handleDrop = {
                "AnnotationCanvas.useEffect.handleDrop": (e)=>{
                    var _e_dataTransfer;
                    e.preventDefault();
                    e.stopPropagation();
                    const files = (_e_dataTransfer = e.dataTransfer) === null || _e_dataTransfer === void 0 ? void 0 : _e_dataTransfer.files;
                    if (files && files.length > 0 && files[0].type.startsWith('image/')) {
                        processImageFile(files[0]);
                    }
                }
            }["AnnotationCanvas.useEffect.handleDrop"];
            window.addEventListener('paste', handlePasteEvent);
            window.addEventListener('dragover', handleDragOver);
            window.addEventListener('drop', handleDrop);
            return ({
                "AnnotationCanvas.useEffect": ()=>{
                    window.removeEventListener('paste', handlePasteEvent);
                    window.removeEventListener('dragover', handleDragOver);
                    window.removeEventListener('drop', handleDrop);
                }
            })["AnnotationCanvas.useEffect"];
        }
    }["AnnotationCanvas.useEffect"], [
        panOffset,
        scale
    ]);
    const processImageFile = (file)=>{
        const reader = new FileReader();
        reader.onload = (event)=>{
            var _event_target;
            const result = (_event_target = event.target) === null || _event_target === void 0 ? void 0 : _event_target.result;
            const img = new Image();
            img.onload = ()=>{
                const id = Date.now().toString();
                const MAX_DIM = 600;
                let width = img.width;
                let height = img.height;
                if (width > MAX_DIM || height > MAX_DIM) {
                    const ratio = width / height;
                    if (width > height) {
                        width = MAX_DIM;
                        height = width / ratio;
                    } else {
                        height = MAX_DIM;
                        width = height * ratio;
                    }
                }
                const centerX = (window.innerWidth / 2 - panOffset.x) / scale;
                const centerY = (window.innerHeight / 2 - panOffset.y) / scale;
                const newEl = {
                    id,
                    type: 'image',
                    x: centerX - width / 2,
                    y: centerY - height / 2,
                    width,
                    height,
                    imageData: result,
                    strokeColor: 'transparent',
                    backgroundColor: 'transparent',
                    strokeWidth: 0
                };
                imageCache.current.set(id, img);
                setElements((prev)=>{
                    const next = [
                        ...prev,
                        newEl
                    ];
                    pushToHistory(next);
                    return next;
                });
                setTool('selection');
            };
            img.src = result;
        };
        reader.readAsDataURL(file);
    };
    // Handle Shortcuts
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotationCanvas.useEffect": ()=>{
            const handleKeyDown = {
                "AnnotationCanvas.useEffect.handleKeyDown": (e)=>{
                    var _document_activeElement, _document_activeElement1;
                    if (((_document_activeElement = document.activeElement) === null || _document_activeElement === void 0 ? void 0 : _document_activeElement.tagName) === 'INPUT' || ((_document_activeElement1 = document.activeElement) === null || _document_activeElement1 === void 0 ? void 0 : _document_activeElement1.tagName) === 'TEXTAREA') return;
                    const isCtrlOrMeta = e.ctrlKey || e.metaKey;
                    if (isCtrlOrMeta && e.key.toLowerCase() === 'c') {
                        e.preventDefault();
                        handleCopy();
                        return;
                    }
                    if (isCtrlOrMeta && e.key.toLowerCase() === 'v') {
                        e.preventDefault();
                        handlePaste();
                        return;
                    }
                    if (isCtrlOrMeta && e.key.toLowerCase() === 'z') {
                        e.preventDefault();
                        if (e.shiftKey) redo();
                        else undo();
                        return;
                    }
                    if (isCtrlOrMeta && e.key.toLowerCase() === 'y') {
                        e.preventDefault();
                        redo();
                        return;
                    }
                    if (e.code === 'Space' && !isSpacePressed) setIsSpacePressed(true);
                    if (e.key === 'Delete' || e.key === 'Backspace') handleDelete();
                }
            }["AnnotationCanvas.useEffect.handleKeyDown"];
            const handleKeyUp = {
                "AnnotationCanvas.useEffect.handleKeyUp": (e)=>{
                    if (e.code === 'Space') setIsSpacePressed(false);
                }
            }["AnnotationCanvas.useEffect.handleKeyUp"];
            window.addEventListener('keydown', handleKeyDown);
            window.addEventListener('keyup', handleKeyUp);
            return ({
                "AnnotationCanvas.useEffect": ()=>{
                    window.removeEventListener('keydown', handleKeyDown);
                    window.removeEventListener('keyup', handleKeyUp);
                }
            })["AnnotationCanvas.useEffect"];
        }
    }["AnnotationCanvas.useEffect"], [
        isSpacePressed,
        selectedElementIds,
        elements,
        undo,
        redo,
        pushToHistory,
        handleCopy,
        handlePaste,
        handleDelete
    ]);
    const effectiveTool = isSpacePressed ? 'hand' : tool;
    // Sync selection styles
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotationCanvas.useEffect": ()=>{
            if (selectedElementIds.length > 0) {
                const lastId = selectedElementIds[selectedElementIds.length - 1];
                const el = elements.find({
                    "AnnotationCanvas.useEffect.el": (e)=>e.id === lastId
                }["AnnotationCanvas.useEffect.el"]);
                if (el) {
                    setStrokeColor(el.strokeColor);
                    setStrokeWidth(el.strokeWidth);
                    setStrokeStyle(el.strokeStyle || 'solid');
                    var _el_opacity;
                    setOpacity((_el_opacity = el.opacity) !== null && _el_opacity !== void 0 ? _el_opacity : 100);
                    setStartArrowhead(el.startArrowhead || null);
                    setEndArrowhead(el.endArrowhead || null);
                    if (el.fontSize) setFontSize(el.fontSize);
                    if (el.textAlign) setTextAlign(el.textAlign);
                    if (el.fontFamily) setFontFamily(el.fontFamily);
                    if (el.fontWeight) setFontWeight(el.fontWeight);
                    if (el.fontStyle) setFontStyle(el.fontStyle);
                }
            }
        }
    }["AnnotationCanvas.useEffect"], [
        selectedElementIds,
        elements
    ]);
    const updateSelectedElements = (updates)=>{
        if (selectedElementIds.length === 0) return;
        const canvas = canvasRef.current;
        const ctx = canvas === null || canvas === void 0 ? void 0 : canvas.getContext('2d');
        const newElements = elements.map((el)=>{
            if (selectedElementIds.includes(el.id)) {
                const updatedEl = {
                    ...el,
                    ...updates
                };
                if (updatedEl.type === 'text' && ctx) {
                    ctx.save();
                    const fontStr = "".concat(updatedEl.fontStyle || 'normal', " ").concat(updatedEl.fontWeight || 'normal', " ").concat(updatedEl.fontSize || 24, "px '").concat(updatedEl.fontFamily || 'Kalam', "'");
                    ctx.font = fontStr;
                    const metrics = ctx.measureText(updatedEl.text || '');
                    updatedEl.width = metrics.width;
                    updatedEl.height = (updatedEl.fontSize || 24) * 1.2;
                    ctx.restore();
                }
                return updatedEl;
            }
            return el;
        });
        setElements(newElements);
        pushToHistory(newElements);
    };
    // --- Geometry Helpers ---
    const getMousePos = (e)=>{
        if (!canvasRef.current) return {
            x: 0,
            y: 0
        };
        const rect = canvasRef.current.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left - panOffset.x) / scale,
            y: (e.clientY - rect.top - panOffset.y) / scale
        };
    };
    const isPointInElement = (x, y, element)=>{
        const buffer = 10 / scale;
        const bounds = getElementBounds(element);
        return x >= bounds.minX - buffer && x <= bounds.maxX + buffer && y >= bounds.minY - buffer && y <= bounds.maxY + buffer;
    };
    const getResizeHandleAtPosition = (x, y, element)=>{
        if (![
            'rectangle',
            'diamond',
            'ellipse',
            'image',
            'long_position',
            'short_position'
        ].includes(element.type)) return null;
        const { x: ex, y: ey, width: w = 0, height: h = 0 } = element;
        const handleRadius = HANDLE_SIZE / 2 / scale;
        const x1 = Math.min(ex, ex + w);
        const x2 = Math.max(ex, ex + w);
        const y1 = Math.min(ey, ey + h);
        const y2 = Math.max(ey, ey + h);
        if (Math.abs(x - x1) < handleRadius && Math.abs(y - y1) < handleRadius) return 'tl';
        if (Math.abs(x - x2) < handleRadius && Math.abs(y - y1) < handleRadius) return 'tr';
        if (Math.abs(x - x1) < handleRadius && Math.abs(y - y2) < handleRadius) return 'bl';
        if (Math.abs(x - x2) < handleRadius && Math.abs(y - y2) < handleRadius) return 'br';
        if (element.type === 'long_position' || element.type === 'short_position') {
            var _element_customData;
            const midX = x1 + (x2 - x1) / 2;
            if (Math.abs(x - midX) < handleRadius && Math.abs(y - y1) < handleRadius) return 'n';
            if (Math.abs(x - midX) < handleRadius && Math.abs(y - y2) < handleRadius) return 's';
            var _element_customData_entryRatio;
            const entryRatio = (_element_customData_entryRatio = (_element_customData = element.customData) === null || _element_customData === void 0 ? void 0 : _element_customData.entryRatio) !== null && _element_customData_entryRatio !== void 0 ? _element_customData_entryRatio : 0.5;
            const entryY = y1 + Math.abs(h) * entryRatio;
            if (Math.abs(x - x2) < handleRadius && Math.abs(y - entryY) < handleRadius) return 'entry';
        }
        return null;
    };
    const normalizeElement = (element)=>{
        if ([
            'rectangle',
            'diamond',
            'ellipse',
            'image',
            'long_position',
            'short_position'
        ].includes(element.type)) {
            const { x, y, width = 0, height = 0 } = element;
            if (width < 0 || height < 0) {
                return {
                    ...element,
                    x: width < 0 ? x + width : x,
                    y: height < 0 ? y + height : y,
                    width: Math.abs(width),
                    height: Math.abs(height)
                };
            }
        }
        return element;
    };
    // --- Rendering ---
    const drawGrid = (ctx, width, height, currentScale)=>{
        ctx.save();
        ctx.strokeStyle = isDarkMode ? '#333' : '#e5e7eb';
        ctx.lineWidth = 1 / currentScale;
        const gridSize = 20;
        const left = -panOffset.x / currentScale;
        const top = -panOffset.y / currentScale;
        const right = (width - panOffset.x) / currentScale;
        const bottom = (height - panOffset.y) / currentScale;
        const startX = Math.floor(left / gridSize) * gridSize;
        const startY = Math.floor(top / gridSize) * gridSize;
        ctx.beginPath();
        for(let x = startX; x < right; x += gridSize){
            ctx.moveTo(x, top);
            ctx.lineTo(x, bottom);
        }
        for(let y = startY; y < bottom; y += gridSize){
            ctx.moveTo(left, y);
            ctx.lineTo(right, y);
        }
        ctx.stroke();
        ctx.restore();
    };
    const drawRulers = (ctx, w, h)=>{
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const rulerSize = 24;
        const bgColor = isDarkMode ? '#1f2937' : '#f3f4f6';
        const fgColor = isDarkMode ? '#9ca3af' : '#6b7280';
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, w, rulerSize);
        ctx.fillRect(0, rulerSize, rulerSize, h - rulerSize);
        ctx.fillStyle = isDarkMode ? '#374151' : '#e5e7eb';
        ctx.fillRect(0, 0, rulerSize, rulerSize);
        ctx.fillStyle = fgColor;
        ctx.strokeStyle = fgColor;
        ctx.lineWidth = 1;
        ctx.font = "10px Inter, sans-serif";
        let step = 100;
        while(step * scale < 60)step *= 2;
        while(step * scale > 140)step /= 2;
        const startX = -panOffset.x / scale;
        const endX = (w - panOffset.x) / scale;
        const firstTickX = Math.floor(startX / step) * step;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        for(let val = firstTickX; val < endX; val += step){
            const screenX = val * scale + panOffset.x;
            if (screenX < rulerSize) continue;
            ctx.beginPath();
            ctx.moveTo(screenX, 15);
            ctx.lineTo(screenX, rulerSize);
            ctx.stroke();
            ctx.fillText(Math.round(val).toString(), screenX + 2, 2);
        }
        const startY = -panOffset.y / scale;
        const endY = (h - panOffset.y) / scale;
        const firstTickY = Math.floor(startY / step) * step;
        for(let val = firstTickY; val < endY; val += step){
            const screenY = val * scale + panOffset.y;
            if (screenY < rulerSize) continue;
            ctx.beginPath();
            ctx.moveTo(15, screenY);
            ctx.lineTo(rulerSize, screenY);
            ctx.stroke();
            ctx.save();
            ctx.translate(2, screenY + 2);
            ctx.rotate(Math.PI / 2);
            ctx.fillText(Math.round(val).toString(), 0, 0);
            ctx.restore();
        }
        ctx.restore();
    };
    const drawArrowhead = (ctx, x, y, angle, type)=>{
        const headLength = 15;
        ctx.beginPath();
        if (type === 'arrow') {
            ctx.moveTo(x, y);
            ctx.lineTo(x - headLength * Math.cos(angle - Math.PI / 6), y - headLength * Math.sin(angle - Math.PI / 6));
            ctx.moveTo(x, y);
            ctx.lineTo(x - headLength * Math.cos(angle + Math.PI / 6), y - headLength * Math.sin(angle + Math.PI / 6));
            ctx.stroke();
        } else if (type === 'dot') {
            ctx.fillStyle = ctx.strokeStyle;
            ctx.arc(x, y, 4, 0, 2 * Math.PI);
            ctx.fill();
        }
    };
    const drawSelectionBorder = (ctx, element, showHandles)=>{
        const { minX, minY, maxX, maxY } = getElementBounds(element);
        const absW = maxX - minX;
        const absH = maxY - minY;
        ctx.save();
        ctx.strokeStyle = '#8b5cf6'; // Violet
        ctx.lineWidth = 2 / scale;
        ctx.shadowColor = '#8b5cf6';
        ctx.shadowBlur = 8;
        ctx.setLineDash([
            5 / scale,
            5 / scale
        ]);
        ctx.strokeRect(minX - 5 / scale, minY - 5 / scale, absW + 10 / scale, absH + 10 / scale);
        if (showHandles && [
            'rectangle',
            'diamond',
            'ellipse',
            'image',
            'long_position',
            'short_position'
        ].includes(element.type)) {
            ctx.setLineDash([]);
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#ffffff';
            const handleSize = HANDLE_SIZE / scale;
            const half = handleSize / 2;
            const drawHandle = (hx, hy, color)=>{
                ctx.save();
                if (color) ctx.fillStyle = color;
                ctx.beginPath();
                ctx.rect(hx - half, hy - half, handleSize, handleSize);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            };
            const { x, y, width = 0, height = 0 } = element;
            const ex = x;
            const ey = y;
            const ew = width;
            const eh = height;
            const hx1 = Math.min(ex, ex + ew);
            const hx2 = Math.max(ex, ex + ew);
            const hy1 = Math.min(ey, ey + eh);
            const hy2 = Math.max(ey, ey + eh);
            drawHandle(hx1, hy1);
            drawHandle(hx2, hy1);
            drawHandle(hx1, hy2);
            drawHandle(hx2, hy2);
            if (element.type === 'long_position' || element.type === 'short_position') {
                var _element_customData;
                const midX = hx1 + (hx2 - hx1) / 2;
                var _element_customData_entryRatio;
                const entryRatio = (_element_customData_entryRatio = (_element_customData = element.customData) === null || _element_customData === void 0 ? void 0 : _element_customData.entryRatio) !== null && _element_customData_entryRatio !== void 0 ? _element_customData_entryRatio : 0.5;
                const entryY = hy1 + (hy2 - hy1) * entryRatio;
                drawHandle(midX, hy1);
                drawHandle(midX, hy2);
                drawHandle(hx2, entryY, '#fbbf24');
            }
        }
        ctx.restore();
    };
    const drawElement = function(ctx, element) {
        let drawScale = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
        ctx.save();
        var _element_opacity;
        ctx.globalAlpha = ((_element_opacity = element.opacity) !== null && _element_opacity !== void 0 ? _element_opacity : 100) / 100;
        ctx.strokeStyle = element.strokeColor;
        ctx.fillStyle = element.strokeColor;
        ctx.lineWidth = element.strokeWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (element.strokeStyle === 'dashed') {
            ctx.setLineDash([
                10,
                10
            ]);
        } else if (element.strokeStyle === 'dotted') {
            ctx.setLineDash([
                5,
                10
            ]);
        }
        const { x, y, width = 0, height = 0 } = element;
        switch(element.type){
            case 'pencil':
                if (element.points && element.points.length > 0) {
                    ctx.beginPath();
                    ctx.moveTo(element.points[0].x, element.points[0].y);
                    for(let i = 1; i < element.points.length; i++){
                        ctx.lineTo(element.points[i].x, element.points[i].y);
                    }
                    ctx.stroke();
                }
                break;
            case 'path':
                if (element.points && element.points.length > 0) {
                    ctx.beginPath();
                    ctx.moveTo(element.points[0].x, element.points[0].y);
                    for(let i = 1; i < element.points.length; i++){
                        ctx.lineTo(element.points[i].x, element.points[i].y);
                    }
                    ctx.stroke();
                    if (element.startArrowhead || element.endArrowhead) {
                        if (element.startArrowhead && element.points.length > 1) {
                            const p0 = element.points[0];
                            const p1 = element.points[1];
                            const angle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
                            drawArrowhead(ctx, p0.x, p0.y, angle + Math.PI, element.startArrowhead);
                        }
                        if (element.endArrowhead && element.points.length > 1) {
                            const pLast = element.points[element.points.length - 1];
                            const pPrev = element.points[element.points.length - 2];
                            const angle = Math.atan2(pLast.y - pPrev.y, pLast.x - pPrev.x);
                            drawArrowhead(ctx, pLast.x, pLast.y, angle, element.endArrowhead);
                        }
                    }
                    ctx.setLineDash([]);
                    ctx.fillStyle = '#ffffff';
                    const radius = 3 / drawScale;
                    for(let i = 0; i < element.points.length; i++){
                        ctx.beginPath();
                        ctx.arc(element.points[i].x, element.points[i].y, radius, 0, 2 * Math.PI);
                        ctx.fill();
                        ctx.stroke();
                    }
                }
                break;
            case 'rectangle':
                ctx.strokeRect(x, y, width, height);
                break;
            case 'diamond':
                ctx.beginPath();
                ctx.moveTo(x + width / 2, y);
                ctx.lineTo(x + width, y + height / 2);
                ctx.lineTo(x + width / 2, y + height);
                ctx.lineTo(x, y + height / 2);
                ctx.closePath();
                ctx.stroke();
                break;
            case 'ellipse':
                ctx.beginPath();
                ctx.ellipse(x + width / 2, y + height / 2, Math.abs(width / 2), Math.abs(height / 2), 0, 0, 2 * Math.PI);
                ctx.stroke();
                break;
            case 'arrow':
            case 'line':
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + width, y + height);
                ctx.stroke();
                const angle = Math.atan2(height, width);
                const effectiveEndArrow = element.type === 'arrow' ? element.endArrowhead || 'arrow' : element.endArrowhead;
                if (element.startArrowhead) drawArrowhead(ctx, x, y, angle + Math.PI, element.startArrowhead);
                if (effectiveEndArrow) drawArrowhead(ctx, x + width, y + height, angle, effectiveEndArrow);
                break;
            case 'text':
                if (element.text) {
                    const fontStr = "".concat(element.fontStyle || 'normal', " ").concat(element.fontWeight || 'normal', " ").concat(element.fontSize || 24, "px '").concat(element.fontFamily || 'Kalam', "'");
                    ctx.font = fontStr;
                    ctx.textAlign = element.textAlign || 'left';
                    ctx.textBaseline = 'top';
                    ctx.fillText(element.text, x, y);
                }
                break;
            case 'image':
                if (element.imageData) {
                    let img = imageCache.current.get(element.id);
                    if (!img) {
                        img = new Image();
                        img.src = element.imageData;
                        imageCache.current.set(element.id, img);
                    }
                    if (img.complete) {
                        ctx.drawImage(img, x, y, width, height);
                    }
                }
                break;
            case 'long_position':
            case 'short_position':
                {
                    var _element_customData;
                    var _element_customData_entryRatio;
                    const entryRatio = (_element_customData_entryRatio = (_element_customData = element.customData) === null || _element_customData === void 0 ? void 0 : _element_customData.entryRatio) !== null && _element_customData_entryRatio !== void 0 ? _element_customData_entryRatio : 0.5;
                    const absW = Math.abs(width);
                    const absH = Math.abs(height);
                    const startX = width < 0 ? x + width : x;
                    const startY = height < 0 ? y + height : y;
                    const entryY = startY + absH * entryRatio;
                    const isLong = element.type === 'long_position';
                    const profitColor = 'rgba(34, 197, 94, 0.2)';
                    const profitBorder = '#15803d';
                    const lossColor = 'rgba(239, 68, 68, 0.2)';
                    const lossBorder = '#b91c1c';
                    const topRectColor = isLong ? profitColor : lossColor;
                    const topRectBorder = isLong ? profitBorder : lossBorder;
                    const botRectColor = isLong ? lossColor : profitColor;
                    const botRectBorder = isLong ? lossBorder : profitBorder;
                    ctx.setLineDash([]);
                    ctx.fillStyle = topRectColor;
                    ctx.strokeStyle = topRectBorder;
                    ctx.lineWidth = 1;
                    ctx.fillRect(startX, startY, absW, entryY - startY);
                    ctx.strokeRect(startX, startY, absW, entryY - startY);
                    ctx.fillStyle = botRectColor;
                    ctx.strokeStyle = botRectBorder;
                    ctx.fillRect(startX, entryY, absW, startY + absH - entryY);
                    ctx.strokeRect(startX, entryY, absW, startY + absH - entryY);
                    ctx.strokeStyle = '#6b7280';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(startX, entryY);
                    ctx.lineTo(startX + absW, entryY);
                    ctx.stroke();
                }
                break;
        }
        ctx.restore();
    };
    const renderCanvas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AnnotationCanvas.useCallback[renderCanvas]": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = isDarkMode ? '#121212' : '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.save();
            ctx.translate(panOffset.x, panOffset.y);
            ctx.scale(scale, scale);
            if (showGrid) drawGrid(ctx, canvas.width, canvas.height, scale);
            elements.forEach({
                "AnnotationCanvas.useCallback[renderCanvas]": (el)=>{
                    const isHovered = el.id === hoveredElementId;
                    const isSelected = selectedElementIds.includes(el.id);
                    ctx.save();
                    if (isSelected) {
                        ctx.shadowColor = "rgba(139, 92, 246, 0.6)";
                        ctx.shadowBlur = 12;
                    } else if (isHovered) {
                        ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
                        ctx.shadowBlur = 8;
                    }
                    drawElement(ctx, el, scale);
                    ctx.restore();
                }
            }["AnnotationCanvas.useCallback[renderCanvas]"]);
            if (currentElement) drawElement(ctx, currentElement, scale);
            // Draw Laser Points
            if (laserPointsRef.current.length > 0) {
                const now = Date.now();
                // Prune old points
                laserPointsRef.current = laserPointsRef.current.filter({
                    "AnnotationCanvas.useCallback[renderCanvas]": (p)=>now - p.timestamp < 1000
                }["AnnotationCanvas.useCallback[renderCanvas]"]);
                if (laserPointsRef.current.length > 1) {
                    ctx.save();
                    ctx.lineCap = 'round';
                    ctx.lineJoin = 'round';
                    for(let i = 1; i < laserPointsRef.current.length; i++){
                        const p1 = laserPointsRef.current[i - 1];
                        const p2 = laserPointsRef.current[i];
                        const age = now - p2.timestamp;
                        const opacity = Math.max(0, 1 - age / 1000);
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = "rgba(255, 0, 0, ".concat(opacity, ")");
                        ctx.lineWidth = 4 * opacity;
                        ctx.stroke();
                    }
                    ctx.restore();
                    // Force re-render while laser is active
                    requestAnimationFrame(renderCanvas);
                }
            }
            selectedElementIds.forEach({
                "AnnotationCanvas.useCallback[renderCanvas]": (id)=>{
                    const el = elements.find({
                        "AnnotationCanvas.useCallback[renderCanvas].el": (e)=>e.id === id
                    }["AnnotationCanvas.useCallback[renderCanvas].el"]);
                    if (el) {
                        drawSelectionBorder(ctx, el, selectedElementIds.length === 1);
                    }
                }
            }["AnnotationCanvas.useCallback[renderCanvas]"]);
            if (selectionBox) {
                const x = Math.min(selectionBox.start.x, selectionBox.current.x);
                const y = Math.min(selectionBox.start.y, selectionBox.current.y);
                const w = Math.abs(selectionBox.current.x - selectionBox.start.x);
                const h = Math.abs(selectionBox.current.y - selectionBox.start.y);
                ctx.save();
                ctx.strokeStyle = '#3b82f6';
                ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
                ctx.lineWidth = 1 / scale;
                ctx.setLineDash([
                    5 / scale,
                    5 / scale
                ]);
                ctx.fillRect(x, y, w, h);
                ctx.strokeRect(x, y, w, h);
                ctx.restore();
            }
            if (showRuler) {
                drawRulers(ctx, canvas.width, canvas.height);
            }
            ctx.restore();
        }
    }["AnnotationCanvas.useCallback[renderCanvas]"], [
        elements,
        currentElement,
        isDarkMode,
        panOffset,
        scale,
        showGrid,
        showRuler,
        selectedElementIds,
        hoveredElementId,
        selectionBox
    ]);
    // Minimap Rendering
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotationCanvas.useEffect": ()=>{
            if (!showMinimap || !minimapRef.current || elements.length === 0) return;
            const ctx = minimapRef.current.getContext('2d');
            if (!ctx) return;
            const mmW = minimapRef.current.width;
            const mmH = minimapRef.current.height;
            ctx.clearRect(0, 0, mmW, mmH);
            ctx.fillStyle = isDarkMode ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.8)';
            ctx.fillRect(0, 0, mmW, mmH);
            // Calculate total bounds
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            elements.forEach({
                "AnnotationCanvas.useEffect": (el)=>{
                    const b = getElementBounds(el);
                    minX = Math.min(minX, b.minX);
                    minY = Math.min(minY, b.minY);
                    maxX = Math.max(maxX, b.maxX);
                    maxY = Math.max(maxY, b.maxY);
                }
            }["AnnotationCanvas.useEffect"]);
            // Add view bounds
            if (canvasRef.current) {
                const viewX = -panOffset.x / scale;
                const viewY = -panOffset.y / scale;
                const viewW = canvasRef.current.width / scale;
                const viewH = canvasRef.current.height / scale;
                minX = Math.min(minX, viewX);
                minY = Math.min(minY, viewY);
                maxX = Math.max(maxX, viewX + viewW);
                maxY = Math.max(maxY, viewY + viewH);
            }
            // Add padding
            const padding = 100;
            minX -= padding;
            minY -= padding;
            maxX += padding;
            maxY += padding;
            const worldW = maxX - minX || 1;
            const worldH = maxY - minY || 1;
            const scaleX = mmW / worldW;
            const scaleY = mmH / worldH;
            const mmScale = Math.min(scaleX, scaleY);
            const offsetX = (mmW - worldW * mmScale) / 2;
            const offsetY = (mmH - worldH * mmScale) / 2;
            // Draw Elements
            ctx.fillStyle = isDarkMode ? '#888' : '#ccc';
            elements.forEach({
                "AnnotationCanvas.useEffect": (el)=>{
                    const b = getElementBounds(el);
                    const ex = (b.minX - minX) * mmScale + offsetX;
                    const ey = (b.minY - minY) * mmScale + offsetY;
                    const ew = (b.maxX - b.minX) * mmScale;
                    const eh = (b.maxY - b.minY) * mmScale;
                    ctx.fillRect(ex, ey, Math.max(2, ew), Math.max(2, eh));
                }
            }["AnnotationCanvas.useEffect"]);
            // Draw Viewport
            if (canvasRef.current) {
                const vx = (-panOffset.x / scale - minX) * mmScale + offsetX;
                const vy = (-panOffset.y / scale - minY) * mmScale + offsetY;
                const vw = canvasRef.current.width / scale * mmScale;
                const vh = canvasRef.current.height / scale * mmScale;
                ctx.strokeStyle = '#ef4444';
                ctx.lineWidth = 2;
                ctx.strokeRect(vx, vy, vw, vh);
            }
        }
    }["AnnotationCanvas.useEffect"], [
        elements,
        panOffset,
        scale,
        isDarkMode,
        showMinimap
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotationCanvas.useEffect": ()=>{
            const handleResize = {
                "AnnotationCanvas.useEffect.handleResize": ()=>{
                    if (canvasRef.current) {
                        canvasRef.current.width = window.innerWidth;
                        canvasRef.current.height = window.innerHeight;
                        renderCanvas();
                    }
                }
            }["AnnotationCanvas.useEffect.handleResize"];
            window.addEventListener('resize', handleResize);
            handleResize();
            if (canvasRef.current && onCanvasRef) onCanvasRef(canvasRef.current);
            return ({
                "AnnotationCanvas.useEffect": ()=>window.removeEventListener('resize', handleResize)
            })["AnnotationCanvas.useEffect"];
        }
    }["AnnotationCanvas.useEffect"], [
        renderCanvas,
        onCanvasRef
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotationCanvas.useEffect": ()=>{
            renderCanvas();
        }
    }["AnnotationCanvas.useEffect"], [
        renderCanvas
    ]);
    // --- Handlers ---
    const handleMouseDown = (e)=>{
        const { x, y } = getMousePos(e);
        if (effectiveTool === 'laser') {
            setInteractionState({
                mode: 'drawing',
                startMousePos: {
                    x,
                    y
                }
            });
            laserPointsRef.current.push({
                x,
                y,
                timestamp: Date.now()
            });
            renderCanvas();
            return;
        }
        if (effectiveTool === 'hand') {
            setInteractionState({
                mode: 'panning',
                startMousePos: {
                    x: e.clientX,
                    y: e.clientY
                }
            });
            return;
        }
        // SELECTION TOOL LOGIC
        if (effectiveTool === 'selection') {
            if (selectedElementIds.length === 1) {
                const selectedEl = elements.find((el)=>el.id === selectedElementIds[0]);
                if (selectedEl) {
                    const handle = getResizeHandleAtPosition(x, y, selectedEl);
                    if (handle) {
                        setInteractionState({
                            mode: 'resizing',
                            resizeHandle: handle,
                            startMousePos: {
                                x,
                                y
                            },
                            startElementSnapshot: {
                                ...selectedEl
                            }
                        });
                        return;
                    }
                }
            }
            let clickedId = null;
            for(let i = elements.length - 1; i >= 0; i--){
                if (isPointInElement(x, y, elements[i])) {
                    clickedId = elements[i].id;
                    break;
                }
            }
            if (clickedId) {
                const isShift = e.shiftKey;
                const isAlreadySelected = selectedElementIds.includes(clickedId);
                let newSelection = [
                    ...selectedElementIds
                ];
                if (isShift) {
                    if (isAlreadySelected) newSelection = newSelection.filter((id)=>id !== clickedId);
                    else newSelection.push(clickedId);
                    setSelectedElementIds(newSelection);
                    if (isAlreadySelected) return;
                } else {
                    if (!isAlreadySelected) {
                        newSelection = [
                            clickedId
                        ];
                        setSelectedElementIds(newSelection);
                    }
                }
                const snapshots = new Map();
                elements.forEach((el)=>{
                    if (newSelection.includes(el.id)) {
                        snapshots.set(el.id, {
                            ...el
                        });
                    }
                });
                setInteractionState({
                    mode: 'moving',
                    startMousePos: {
                        x,
                        y
                    },
                    startElementSnapshots: snapshots
                });
                return;
            }
            if (!e.shiftKey) setSelectedElementIds([]);
            setSelectionBox({
                start: {
                    x,
                    y
                },
                current: {
                    x,
                    y
                }
            });
            setInteractionState({
                mode: 'selection_box',
                startMousePos: {
                    x,
                    y
                }
            });
            return;
        }
        const id = Date.now().toString();
        if (effectiveTool === 'text') {
            requestAnimationFrame(()=>{
                const text = prompt("Enter text:");
                if (text) {
                    const canvas = canvasRef.current;
                    const ctx = canvas === null || canvas === void 0 ? void 0 : canvas.getContext('2d');
                    let textWidth = 100;
                    let textHeight = fontSize * 1.2;
                    if (ctx) {
                        ctx.save();
                        ctx.font = "".concat(fontStyle, " ").concat(fontWeight, " ").concat(fontSize, "px '").concat(fontFamily, "'");
                        const metrics = ctx.measureText(text);
                        textWidth = metrics.width;
                        ctx.restore();
                    }
                    const newEl = {
                        id,
                        type: 'text',
                        x,
                        y,
                        width: textWidth,
                        height: textHeight,
                        text,
                        strokeColor: strokeColor === '#000000' && !isDarkMode ? '#000000' : isDarkMode ? '#e0e0e0' : strokeColor,
                        backgroundColor: 'transparent',
                        strokeWidth,
                        fontSize,
                        fontFamily,
                        fontWeight,
                        fontStyle,
                        textAlign,
                        opacity
                    };
                    setElements((prev)=>{
                        const next = [
                            ...prev,
                            newEl
                        ];
                        pushToHistory(next);
                        return next;
                    });
                    setSelectedElementIds([
                        id
                    ]);
                }
                if (!lockTool) setTool('selection');
            });
            return;
        }
        if (effectiveTool === 'path') {
            if (e.detail === 2 && currentElement && currentElement.type === 'path') {
                const finalPath = {
                    ...currentElement
                };
                if (finalPath.points) {
                    const xs = finalPath.points.map((p)=>p.x);
                    const ys = finalPath.points.map((p)=>p.y);
                    finalPath.x = Math.min(...xs);
                    finalPath.y = Math.min(...ys);
                    finalPath.width = Math.max(...xs) - finalPath.x;
                    finalPath.height = Math.max(...ys) - finalPath.y;
                }
                const newElements = [
                    ...elements,
                    finalPath
                ];
                setElements(newElements);
                pushToHistory(newElements);
                setCurrentElement(null);
                setSelectedElementIds([
                    finalPath.id
                ]);
                setInteractionState({
                    mode: 'none',
                    startMousePos: {
                        x,
                        y
                    }
                });
                if (!lockTool) setTool('selection');
                return;
            }
            if (!currentElement) {
                setInteractionState({
                    mode: 'drawing',
                    startMousePos: {
                        x,
                        y
                    }
                });
                setCurrentElement({
                    id,
                    type: 'path',
                    x,
                    y,
                    points: [
                        {
                            x,
                            y
                        },
                        {
                            x,
                            y
                        }
                    ],
                    strokeColor: isDarkMode ? '#e0e0e0' : strokeColor,
                    backgroundColor: 'transparent',
                    strokeWidth,
                    strokeStyle,
                    opacity,
                    startArrowhead,
                    endArrowhead
                });
            } else {
                setCurrentElement((prev)=>{
                    if (!prev || !prev.points) return prev;
                    const pts = [
                        ...prev.points
                    ];
                    pts[pts.length - 1] = {
                        x,
                        y
                    };
                    return {
                        ...prev,
                        points: [
                            ...pts,
                            {
                                x,
                                y
                            }
                        ]
                    };
                });
            }
            return;
        }
        setInteractionState({
            mode: 'drawing',
            startMousePos: {
                x,
                y
            }
        });
        const baseElement = {
            id,
            type: effectiveTool,
            x,
            y,
            width: 0,
            height: 0,
            strokeColor: isDarkMode ? '#e0e0e0' : strokeColor,
            backgroundColor: 'transparent',
            strokeWidth,
            strokeStyle,
            opacity,
            startArrowhead,
            endArrowhead
        };
        if (effectiveTool === 'pencil') {
            setCurrentElement({
                ...baseElement,
                points: [
                    {
                        x,
                        y
                    }
                ]
            });
        } else if (effectiveTool === 'long_position' || effectiveTool === 'short_position') {
            setCurrentElement({
                ...baseElement,
                width: 100,
                height: 100,
                customData: {
                    entryRatio: 0.5
                }
            });
        } else {
            setCurrentElement(baseElement);
        }
    };
    const handleDoubleClick = (e)=>{
        const { x, y } = getMousePos(e);
        const clickedElement = elements.slice().reverse().find((el)=>isPointInElement(x, y, el));
        if (clickedElement && clickedElement.type === 'text') {
            requestAnimationFrame(()=>{
                const newText = prompt("Edit text:", clickedElement.text);
                if (newText !== null && newText !== clickedElement.text) {
                    const canvas = canvasRef.current;
                    const ctx = canvas === null || canvas === void 0 ? void 0 : canvas.getContext('2d');
                    let textWidth = clickedElement.width;
                    if (ctx) {
                        ctx.save();
                        const fontStr = "".concat(clickedElement.fontStyle || 'normal', " ").concat(clickedElement.fontWeight || 'normal', " ").concat(clickedElement.fontSize || 24, "px '").concat(clickedElement.fontFamily || 'Kalam', "'");
                        ctx.font = fontStr;
                        const metrics = ctx.measureText(newText);
                        textWidth = metrics.width;
                        ctx.restore();
                    }
                    const newElements = elements.map((el)=>el.id === clickedElement.id ? {
                            ...el,
                            text: newText,
                            width: textWidth
                        } : el);
                    setElements(newElements);
                    pushToHistory(newElements);
                }
            });
        }
    };
    const handleMouseMove = (e)=>{
        const { x, y } = getMousePos(e);
        if (effectiveTool === 'laser' && interactionState.mode === 'drawing') {
            laserPointsRef.current.push({
                x,
                y,
                timestamp: Date.now()
            });
            return;
        }
        if (effectiveTool === 'selection' && interactionState.mode === 'none') {
            if (selectedElementIds.length === 1) {
                const el = elements.find((e)=>e.id === selectedElementIds[0]);
                if (el) {
                    const handle = getResizeHandleAtPosition(x, y, el);
                    if (handle) {
                        e.currentTarget.style.cursor = cursorForPosition(handle);
                        if (hoveredElementId !== null) setHoveredElementId(null);
                        return;
                    }
                }
            }
            let foundId = null;
            for(let i = elements.length - 1; i >= 0; i--){
                if (isPointInElement(x, y, elements[i])) {
                    foundId = elements[i].id;
                    break;
                }
            }
            if (foundId !== hoveredElementId) setHoveredElementId(foundId);
            e.currentTarget.style.cursor = foundId ? 'move' : 'default';
        } else if (effectiveTool === 'hand' || interactionState.mode === 'panning') {
            e.currentTarget.style.cursor = interactionState.mode === 'panning' ? 'grabbing' : 'grab';
            if (hoveredElementId !== null) setHoveredElementId(null);
        } else {
            e.currentTarget.style.cursor = 'crosshair';
            if (hoveredElementId !== null) setHoveredElementId(null);
        }
        if (interactionState.mode === 'panning') {
            const dx = e.clientX - interactionState.startMousePos.x;
            const dy = e.clientY - interactionState.startMousePos.y;
            setPanOffset((prev)=>({
                    x: prev.x + dx,
                    y: prev.y + dy
                }));
            setInteractionState((prev)=>({
                    ...prev,
                    startMousePos: {
                        x: e.clientX,
                        y: e.clientY
                    }
                }));
            return;
        }
        if (interactionState.mode === 'selection_box') {
            setSelectionBox((prev)=>prev ? {
                    ...prev,
                    current: {
                        x,
                        y
                    }
                } : null);
            return;
        }
        if (interactionState.mode === 'moving' && interactionState.startElementSnapshots) {
            const dx = x - interactionState.startMousePos.x;
            const dy = y - interactionState.startMousePos.y;
            setElements((prev)=>prev.map((el)=>{
                    var _interactionState_startElementSnapshots;
                    if ((_interactionState_startElementSnapshots = interactionState.startElementSnapshots) === null || _interactionState_startElementSnapshots === void 0 ? void 0 : _interactionState_startElementSnapshots.has(el.id)) {
                        const snapshot = interactionState.startElementSnapshots.get(el.id);
                        const newEl = {
                            ...snapshot,
                            x: snapshot.x + dx,
                            y: snapshot.y + dy
                        };
                        if ((newEl.type === 'pencil' || newEl.type === 'path') && snapshot.points) {
                            newEl.points = snapshot.points.map((p)=>({
                                    x: p.x + dx,
                                    y: p.y + dy
                                }));
                        }
                        return newEl;
                    }
                    return el;
                }));
            return;
        }
        if (interactionState.mode === 'resizing' && selectedElementIds.length === 1 && interactionState.startElementSnapshot && interactionState.resizeHandle) {
            const dx = x - interactionState.startMousePos.x;
            const dy = y - interactionState.startMousePos.y;
            const snapshot = interactionState.startElementSnapshot;
            const handle = interactionState.resizeHandle;
            const selectedId = selectedElementIds[0];
            setElements((prev)=>prev.map((el)=>{
                    if (el.id === selectedId) {
                        let nx = snapshot.x;
                        let ny = snapshot.y;
                        let nw = snapshot.width || 0;
                        let nh = snapshot.height || 0;
                        let newCustomData = {
                            ...el.customData
                        };
                        if (handle === 'entry') {
                            const relY = y - ny;
                            const ratio = Math.min(Math.max(relY / Math.abs(nh), 0.05), 0.95);
                            newCustomData.entryRatio = ratio;
                            return {
                                ...el,
                                customData: newCustomData
                            };
                        } else if (handle === 'n') {
                            ny += dy;
                            nh -= dy;
                        } else if (handle === 's') {
                            nh += dy;
                        } else {
                            if (handle.includes('e')) nw += dx;
                            if (handle.includes('s')) nh += dy;
                            if (handle.includes('w')) {
                                nx += dx;
                                nw -= dx;
                            }
                            if (handle.includes('n')) {
                                ny += dy;
                                nh -= dy;
                            }
                        }
                        return {
                            ...el,
                            x: nx,
                            y: ny,
                            width: nw,
                            height: nh,
                            customData: newCustomData
                        };
                    }
                    return el;
                }));
            return;
        }
        if (interactionState.mode === 'drawing') {
            if (effectiveTool === 'path' && currentElement) {
                setCurrentElement((prev)=>{
                    if (!prev || !prev.points) return prev;
                    const pts = [
                        ...prev.points
                    ];
                    pts[pts.length - 1] = {
                        x,
                        y
                    };
                    return {
                        ...prev,
                        points: pts
                    };
                });
            } else if (currentElement) {
                if (effectiveTool === 'pencil') {
                    setCurrentElement((prev)=>({
                            ...prev,
                            points: [
                                ...prev.points || [],
                                {
                                    x,
                                    y
                                }
                            ],
                            width: Math.max(prev.width || 0, x - prev.x),
                            height: Math.max(prev.height || 0, y - prev.y)
                        }));
                } else if ([
                    'rectangle',
                    'diamond',
                    'ellipse',
                    'arrow',
                    'line',
                    'image',
                    'long_position',
                    'short_position'
                ].includes(effectiveTool)) {
                    setCurrentElement((prev)=>({
                            ...prev,
                            width: x - prev.x,
                            height: y - prev.y
                        }));
                } else if (effectiveTool === 'eraser') {
                    setElements((prev)=>prev.filter((el)=>{
                            const dist = Math.sqrt(Math.pow(el.x - x, 2) + Math.pow(el.y - y, 2));
                            return dist > eraserSize / scale;
                        }));
                }
            }
        }
    };
    const handleMouseUp = (e)=>{
        if (effectiveTool === 'path') return;
        if (effectiveTool === 'laser') {
            setInteractionState({
                mode: 'none',
                startMousePos: {
                    x: 0,
                    y: 0
                }
            });
            return;
        }
        if (interactionState.mode === 'selection_box' && selectionBox) {
            const x1 = Math.min(selectionBox.start.x, selectionBox.current.x);
            const x2 = Math.max(selectionBox.start.x, selectionBox.current.x);
            const y1 = Math.min(selectionBox.start.y, selectionBox.current.y);
            const y2 = Math.max(selectionBox.start.y, selectionBox.current.y);
            const idsInBox = elements.filter((el)=>{
                const b = getElementBounds(el);
                return b.minX >= x1 && b.maxX <= x2 && b.minY >= y1 && b.maxY <= y2;
            }).map((el)=>el.id);
            setSelectedElementIds((prev)=>e.shiftKey ? Array.from(new Set([
                    ...prev,
                    ...idsInBox
                ])) : idsInBox);
            setSelectionBox(null);
        }
        if (interactionState.mode === 'drawing' && currentElement) {
            let finalElement = {
                ...currentElement
            };
            if (finalElement.type === 'pencil' && finalElement.points) {
                const xs = finalElement.points.map((p)=>p.x);
                const ys = finalElement.points.map((p)=>p.y);
                finalElement.x = Math.min(...xs);
                finalElement.y = Math.min(...ys);
                finalElement.width = Math.max(...xs) - finalElement.x;
                finalElement.height = Math.max(...ys) - finalElement.y;
            }
            finalElement = normalizeElement(finalElement);
            if (effectiveTool !== 'eraser') {
                const newElements = [
                    ...elements,
                    finalElement
                ];
                setElements(newElements);
                setSelectedElementIds([
                    finalElement.id
                ]);
                pushToHistory(newElements);
            }
        }
        if (effectiveTool === 'eraser' && interactionState.mode === 'drawing') {
            if (elements !== history[historyIndex]) pushToHistory(elements);
        }
        if (interactionState.mode === 'resizing' && selectedElementIds.length === 1) {
            const id = selectedElementIds[0];
            const newElements = elements.map((el)=>el.id === id ? normalizeElement(el) : el);
            setElements(newElements);
            pushToHistory(newElements);
        }
        if (interactionState.mode === 'moving') {
            if (elements !== history[historyIndex]) pushToHistory(elements);
        }
        setInteractionState({
            mode: 'none',
            startMousePos: {
                x: 0,
                y: 0
            }
        });
        setCurrentElement(null);
        if (!lockTool && interactionState.mode === 'drawing') {
            if (effectiveTool !== 'pencil' && effectiveTool !== 'eraser') setTool('selection');
        }
    };
    const handleWheel = (e)=>{
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const delta = -e.deltaY;
            const factor = Math.pow(1.001, delta);
            const newScale = Math.min(Math.max(0.1, scale * factor), 5);
            const rect = canvasRef.current.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const worldX = (mouseX - panOffset.x) / scale;
            const worldY = (mouseY - panOffset.y) / scale;
            const newPanX = mouseX - worldX * newScale;
            const newPanY = mouseY - worldY * newScale;
            setScale(newScale);
            setPanOffset({
                x: newPanX,
                y: newPanY
            });
        } else {
            setPanOffset((prev)=>({
                    x: prev.x - e.deltaX,
                    y: prev.y - e.deltaY
                }));
        }
    };
    const handleImageUpload = (e)=>{
        var _e_target_files;
        const file = (_e_target_files = e.target.files) === null || _e_target_files === void 0 ? void 0 : _e_target_files[0];
        if (file) processImageFile(file);
        e.target.value = '';
    };
    const updateZoom = (delta)=>setScale((prev)=>Math.min(Math.max(0.1, prev + delta), 5));
    // --- Components ---
    const ToolButton = (param)=>{
        let { t, icon: Icon, label, isActiveOverride } = param;
        const active = isActiveOverride !== null && isActiveOverride !== void 0 ? isActiveOverride : tool === t;
        const handleClick = ()=>{
            var _fileInputRef_current;
            if (t === 'image') (_fileInputRef_current = fileInputRef.current) === null || _fileInputRef_current === void 0 ? void 0 : _fileInputRef_current.click();
            else if (t) {
                setTool(t);
                setSelectedElementIds([]);
                setCurrentElement(null);
            }
        };
        const handleDoubleClick = ()=>{
            if (t && t !== 'image') {
                setTool(t);
                setLockTool(true);
            }
        };
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: handleClick,
            onDoubleClick: handleDoubleClick,
            className: "relative group flex items-center justify-center w-9 h-9 rounded-lg transition-all ".concat(active ? 'bg-violet-100 text-violet-700' : 'text-gray-600 hover:bg-gray-100'),
            title: label || (t ? t.charAt(0).toUpperCase() + t.slice(1).replace(/_/g, ' ') : ''),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                    size: 18,
                    strokeWidth: 2.5
                }, void 0, false, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                    lineNumber: 1430,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                active && lockTool && t !== 'selection' && t !== 'hand' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute top-0 right-0 w-2 h-2 bg-violet-500 rounded-full ring-1 ring-white"
                }, void 0, false, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                    lineNumber: 1432,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
            lineNumber: 1424,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full h-full overflow-hidden ".concat(isDarkMode ? 'bg-[#121212]' : 'bg-[#FDFDFD]'),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "file",
                ref: fileInputRef,
                className: "hidden",
                accept: "image/*",
                onChange: handleImageUpload
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                lineNumber: 1440,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                onMouseDown: handleMouseDown,
                onMouseMove: handleMouseMove,
                onMouseUp: handleMouseUp,
                onMouseLeave: handleMouseUp,
                onDoubleClick: handleDoubleClick,
                onWheel: handleWheel,
                className: "block touch-none outline-none"
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                lineNumber: 1442,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-4 right-4 z-40 transition-opacity ".concat(showMinimap ? 'opacity-100' : 'opacity-0 pointer-events-none'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                    ref: minimapRef,
                    width: 200,
                    height: 150,
                    className: "rounded-lg shadow-lg border border-gray-500/20 bg-white/10 backdrop-blur-sm cursor-crosshair",
                    onClick: (e)=>{
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                    // Ideally calculate center based on click and panOffset, 
                    // simple implementation here: Center map click to screen center
                    }
                }, void 0, false, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                    lineNumber: 1455,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                lineNumber: 1454,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed top-24 left-1/2 transform -translate-x-1/2 z-40",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center p-1 gap-1 bg-white rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.1)] border border-gray-200",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setLockTool(!lockTool),
                            className: "p-2 rounded-lg transition-colors ".concat(lockTool ? 'bg-violet-100 text-violet-700' : 'text-gray-600 hover:bg-gray-100'),
                            title: "Lock Tool",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1473,
                                columnNumber: 207
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1473,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-px h-6 bg-gray-200 mx-1"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1474,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: undo,
                            disabled: historyIndex === 0,
                            className: "p-2 rounded-lg transition-colors ".concat(historyIndex === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'),
                            title: "Undo",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$undo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Undo$3e$__["Undo"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1475,
                                columnNumber: 221
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1475,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: redo,
                            disabled: historyIndex === history.length - 1,
                            className: "p-2 rounded-lg transition-colors ".concat(historyIndex === history.length - 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'),
                            title: "Redo",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$redo$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Redo$3e$__["Redo"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1476,
                                columnNumber: 255
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1476,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-px h-6 bg-gray-200 mx-1"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1477,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "hand",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hand$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hand$3e$__["Hand"],
                            isActiveOverride: effectiveTool === 'hand' && tool !== 'hand'
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1478,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "selection",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2d$pointer$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MousePointer2$3e$__["MousePointer2"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1479,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "laser",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wand$2d$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wand2$3e$__["Wand2"],
                            label: "Laser Pointer"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1480,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "long_position",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpCircle$3e$__["ArrowUpCircle"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1481,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "short_position",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$arrow$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownCircle$3e$__["ArrowDownCircle"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1482,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "path",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$waypoints$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Waypoints$3e$__["Waypoints"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1483,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-px h-6 bg-gray-200 mx-1"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1484,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "rectangle",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Square$3e$__["Square"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1485,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "diamond",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$diamond$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Diamond$3e$__["Diamond"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1486,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "ellipse",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1487,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "arrow",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1488,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "line",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1489,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "pencil",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1490,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "text",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$type$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Type$3e$__["Type"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1491,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "image",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1492,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToolButton, {
                            t: "eraser",
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eraser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eraser$3e$__["Eraser"]
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1493,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-px h-6 bg-gray-200 mx-1"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1494,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleSnapshot,
                            className: "p-2 rounded-lg text-gray-600 hover:bg-gray-100",
                            title: "Export Snapshot",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"], {
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1495,
                                columnNumber: 129
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1495,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                    lineNumber: 1472,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                lineNumber: 1471,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-6 left-6 flex flex-col gap-4 z-30",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "p-2 rounded-lg bg-white border hover:bg-gray-50 shadow-sm",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-[3px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-4 h-0.5 bg-gray-600"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                        lineNumber: 1503,
                                        columnNumber: 24
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-4 h-0.5 bg-gray-600"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                        lineNumber: 1504,
                                        columnNumber: 24
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-4 h-0.5 bg-gray-600"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                        lineNumber: 1505,
                                        columnNumber: 24
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1502,
                                columnNumber: 20
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1501,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            value: roomTitle,
                            onChange: (e)=>setRoomTitle(e.target.value),
                            className: "font-hand font-bold text-lg hidden sm:block bg-transparent outline-none border-b border-transparent focus:border-current transition-colors ".concat(isDarkMode ? 'text-gray-200' : 'text-gray-700')
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1508,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                    lineNumber: 1500,
                    columnNumber: 12
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                lineNumber: 1499,
                columnNumber: 8
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-24 left-4 flex flex-col gap-2 z-30",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-3 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col gap-4 w-52 max-h-[70vh] overflow-y-auto",
                    children: [
                        tool !== 'eraser' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-[10px] uppercase font-bold text-gray-400",
                                    children: "Color"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1523,
                                    columnNumber: 20
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-1 flex-wrap",
                                    children: [
                                        '#000000',
                                        '#ffc107',
                                        '#ff8a65',
                                        '#ff5252',
                                        '#e040fb',
                                        '#448aff',
                                        '#18ffff',
                                        '#69f0ae',
                                        '#b0bec5',
                                        '#8E24AA',
                                        '#FF6F00',
                                        '#546E7A',
                                        '#00897B',
                                        '#C0CA33',
                                        '#6D4C41'
                                    ].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                setStrokeColor(c);
                                                updateSelectedElements({
                                                    strokeColor: c
                                                });
                                            },
                                            className: "w-6 h-6 rounded-[4px] border ".concat(strokeColor === c ? 'border-gray-900 ring-1 ring-gray-900' : 'border-transparent hover:border-gray-300'),
                                            style: {
                                                backgroundColor: c
                                            }
                                        }, c, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1526,
                                            columnNumber: 26
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1524,
                                    columnNumber: 20
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1522,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0)),
                        tool === 'eraser' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-[10px] uppercase font-bold text-gray-400",
                                    children: "Eraser Size"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1540,
                                    columnNumber: 23
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "range",
                                            min: "5",
                                            max: "100",
                                            value: eraserSize,
                                            onChange: (e)=>setEraserSize(Number(e.target.value)),
                                            className: "w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1542,
                                            columnNumber: 27
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center bg-gray-100 shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-full bg-gray-400",
                                                style: {
                                                    width: Math.min(24, eraserSize / 2),
                                                    height: Math.min(24, eraserSize / 2)
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                lineNumber: 1553,
                                                columnNumber: 32
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1550,
                                            columnNumber: 27
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1541,
                                    columnNumber: 23
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1539,
                            columnNumber: 19
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-[10px] uppercase font-bold text-gray-400",
                                    children: "View"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1561,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-4 gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: onToggleTheme,
                                            className: "flex items-center justify-center p-1.5 rounded bg-gray-100 hover:bg-gray-200 text-xs text-gray-700",
                                            title: isDarkMode ? 'Light Mode' : 'Dark Mode',
                                            children: isDarkMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                lineNumber: 1564,
                                                columnNumber: 39
                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                lineNumber: 1564,
                                                columnNumber: 58
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1563,
                                            columnNumber: 22
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowGrid(!showGrid),
                                            className: "flex items-center justify-center p-1.5 rounded text-xs transition-colors ".concat(showGrid ? 'bg-violet-100 text-violet-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                                            title: "Grid",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grid$2d$3x3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Grid$3e$__["Grid"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                lineNumber: 1567,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1566,
                                            columnNumber: 22
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowRuler(!showRuler),
                                            className: "flex items-center justify-center p-1.5 rounded text-xs transition-colors ".concat(showRuler ? 'bg-violet-100 text-violet-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                                            title: "Ruler",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ruler$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Ruler$3e$__["Ruler"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                lineNumber: 1570,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1569,
                                            columnNumber: 22
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowMinimap(!showMinimap),
                                            className: "flex items-center justify-center p-1.5 rounded text-xs transition-colors ".concat(showMinimap ? 'bg-violet-100 text-violet-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'),
                                            title: "Minimap",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Map$3e$__["Map"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                lineNumber: 1573,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1572,
                                            columnNumber: 22
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1562,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1560,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-px bg-gray-200"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1578,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)),
                        tool !== 'eraser' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-[10px] uppercase font-bold text-gray-400",
                                            children: "Stroke Width"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1584,
                                            columnNumber: 23
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-1",
                                            children: [
                                                1,
                                                3,
                                                5
                                            ].map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>{
                                                        setStrokeWidth(w);
                                                        updateSelectedElements({
                                                            strokeWidth: w
                                                        });
                                                    },
                                                    className: "flex-1 h-8 rounded flex items-center justify-center ".concat(strokeWidth === w ? 'bg-violet-100 text-violet-700' : 'hover:bg-gray-100 text-gray-500'),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-current rounded-full",
                                                        style: {
                                                            width: '16px',
                                                            height: "".concat(Math.max(2, w), "px")
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                        lineNumber: 1592,
                                                        columnNumber: 34
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, w, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                                    lineNumber: 1587,
                                                    columnNumber: 31
                                                }, ("TURBOPACK compile-time value", void 0)))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                            lineNumber: 1585,
                                            columnNumber: 23
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1583,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-px bg-gray-200"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1598,
                                    columnNumber: 20
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleCopy,
                                    disabled: selectedElementIds.length === 0,
                                    className: "flex-1 p-2 text-gray-600 hover:bg-gray-100 rounded flex items-center justify-center disabled:opacity-50",
                                    title: "Copy",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                        lineNumber: 1603,
                                        columnNumber: 221
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1603,
                                    columnNumber: 20
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handlePaste,
                                    disabled: clipboard.length === 0,
                                    className: "flex-1 p-2 text-gray-600 hover:bg-gray-100 rounded flex items-center justify-center disabled:opacity-50",
                                    title: "Paste",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clipboard$3e$__["Clipboard"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                        lineNumber: 1604,
                                        columnNumber: 214
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1604,
                                    columnNumber: 20
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleDelete,
                                    className: "flex-1 p-2 rounded flex items-center justify-center ".concat(selectedElementIds.length > 0 ? 'text-red-500 hover:bg-red-50' : 'text-gray-400 hover:bg-gray-100'),
                                    title: "Delete",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                        size: 16
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                        lineNumber: 1605,
                                        columnNumber: 234
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                    lineNumber: 1605,
                                    columnNumber: 20
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1602,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                    lineNumber: 1518,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                lineNumber: 1517,
                columnNumber: 8
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-4 left-4 z-30 flex items-center gap-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white rounded-lg shadow-md border border-gray-200 flex items-center p-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>updateZoom(-0.1),
                            className: "p-2 hover:bg-gray-100 rounded text-gray-600",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1612,
                                columnNumber: 113
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1612,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-mono font-medium text-gray-700 w-12 text-center",
                            children: [
                                Math.round(scale * 100),
                                "%"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1613,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>updateZoom(0.1),
                            className: "p-2 hover:bg-gray-100 rounded text-gray-600",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                size: 16
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1614,
                                columnNumber: 112
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1614,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-px h-4 bg-gray-200 mx-1"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1615,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                setScale(1);
                                setPanOffset({
                                    x: 0,
                                    y: 0
                                });
                            },
                            className: "p-2 hover:bg-gray-100 rounded text-gray-600",
                            title: "Reset Zoom",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                size: 14
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                                lineNumber: 1616,
                                columnNumber: 157
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                            lineNumber: 1616,
                            columnNumber: 16
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                    lineNumber: 1611,
                    columnNumber: 12
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
                lineNumber: 1610,
                columnNumber: 8
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx",
        lineNumber: 1439,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
}, "FcOqv7d0UdgvrmsvjoSrpLRwKfE=")), "FcOqv7d0UdgvrmsvjoSrpLRwKfE=");
_c1 = AnnotationCanvas;
const __TURBOPACK__default__export__ = AnnotationCanvas;
var _c, _c1;
__turbopack_context__.k.register(_c, "AnnotationCanvas$forwardRef");
__turbopack_context__.k.register(_c1, "AnnotationCanvas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/annotate/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConnectionState",
    ()=>ConnectionState
]);
var ConnectionState = /*#__PURE__*/ function(ConnectionState) {
    ConnectionState["DISCONNECTED"] = "disconnected";
    ConnectionState["CONNECTING"] = "connecting";
    ConnectionState["CONNECTED"] = "connected";
    ConnectionState["ERROR"] = "error";
    return ConnectionState;
}({});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic.js [app-client] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mic-off.js [app-client] (ecmascript) <export default as MicOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PhoneOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone-off.js [app-client] (ecmascript) <export default as PhoneOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-plus.js [app-client] (ecmascript) <export default as UserPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings-2.js [app-client] (ecmascript) <export default as Settings2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/types.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const getStateConfig = (state)=>{
    switch(state){
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].CONNECTED:
            return {
                color: 'bg-green-500',
                text: 'Live'
            };
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].CONNECTING:
            return {
                color: 'bg-yellow-500',
                text: 'Connecting'
            };
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].ERROR:
            return {
                color: 'bg-red-500',
                text: 'Error'
            };
        case __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].DISCONNECTED:
        default:
            return {
                color: 'bg-gray-500',
                text: 'Start Session'
            };
    }
};
// Simple waveform component
const Waveform = (param)=>{
    let { volume, color } = param;
    // Generate 5 bars
    const bars = [
        0.4,
        0.7,
        1.0,
        0.7,
        0.4
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-[2px] h-4",
        children: bars.map((scale, i)=>{
            // Determine height based on volume
            const height = Math.max(3, volume * 20 * scale);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-1 rounded-full ".concat(color, " transition-all duration-75"),
                style: {
                    height: "".concat(height, "px")
                }
            }, i, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                lineNumber: 44,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0));
        })
    }, void 0, false, {
        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
        lineNumber: 39,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = Waveform;
const DynamicIsland = (param)=>{
    let { connectionState, peers, userVolume, aiVolume, aiTranscription, isDarkMode, onToggleMute, onDisconnect, onConnect, onAddUser, onConfigureAI } = param;
    var _peers_find, _peers_find1;
    _s();
    const [isExpanded, setIsExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isConnected = connectionState === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].CONNECTED;
    const isConnecting = connectionState === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].CONNECTING;
    const stateConfig = getStateConfig(connectionState);
    // Auto-collapse after delay if mouse leaves
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DynamicIsland.useEffect": ()=>{
            const handleClickOutside = {
                "DynamicIsland.useEffect.handleClickOutside": (event)=>{
                    if (containerRef.current && !containerRef.current.contains(event.target)) {
                        setIsExpanded(false);
                    }
                }
            }["DynamicIsland.useEffect.handleClickOutside"];
            document.addEventListener('mousedown', handleClickOutside);
            return ({
                "DynamicIsland.useEffect": ()=>document.removeEventListener('mousedown', handleClickOutside)
            })["DynamicIsland.useEffect"];
        }
    }["DynamicIsland.useEffect"], []);
    const handleDisconnect = ()=>{
        onDisconnect();
        setIsExpanded(false);
    };
    const getContainerClasses = ()=>{
        const baseClasses = isDarkMode ? "bg-black text-white shadow-2xl overflow-hidden" : "bg-white text-gray-900 shadow-xl border border-gray-200 overflow-hidden";
        if (isExpanded) {
            return "".concat(baseClasses, " w-[400px] rounded-[32px] p-6");
        }
        return "".concat(baseClasses, " w-[200px] h-[48px] rounded-full flex items-center justify-between px-2");
    };
    const aiPeer = peers.find((p)=>p.type === 'ai');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed top-6 left-1/2 transform -translate-x-1/2 z-50 flex justify-center",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: containerRef,
            className: getContainerClasses(),
            style: {
                height: isExpanded ? 'auto' : '48px'
            },
            children: !isExpanded ? // COLLAPSED STATE
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between w-full h-full cursor-pointer",
                onClick: ()=>setIsExpanded(true),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex items-center gap-3 pl-2 overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative shrink-0 w-8 flex justify-center",
                                children: isConnected ? (aiPeer === null || aiPeer === void 0 ? void 0 : aiPeer.isSpeaking) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Waveform, {
                                    volume: aiVolume,
                                    color: "bg-indigo-500"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                    lineNumber: 122,
                                    columnNumber: 23
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-1 h-1 rounded-full bg-green-500"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                    lineNumber: 123,
                                    columnNumber: 23
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-6 h-6 rounded-full flex items-center justify-center ".concat(isDarkMode ? 'bg-gray-800' : 'bg-gray-200'),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                        size: 12,
                                        className: "text-gray-400"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 126,
                                        columnNumber: 25
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                    lineNumber: 125,
                                    columnNumber: 21
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                lineNumber: 119,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-2 h-2 rounded-full ".concat(stateConfig.color, " ").concat(isConnecting ? 'animate-pulse' : '')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 133,
                                        columnNumber: 18
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-medium tracking-tight truncate ".concat(isDarkMode ? 'text-gray-200' : 'text-gray-800'),
                                        children: stateConfig.text
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 134,
                                        columnNumber: 18
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                lineNumber: 131,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                        lineNumber: 118,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pr-2 shrink-0",
                        children: isConnected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                size: 14,
                                className: "text-green-400 animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                lineNumber: 143,
                                columnNumber: 24
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                            lineNumber: 142,
                            columnNumber: 20
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold text-white",
                            children: "Go"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                            lineNumber: 146,
                            columnNumber: 20
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                        lineNumber: 140,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                lineNumber: 114,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0)) : // EXPANDED STATE
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                onClick: ()=>setIsExpanded(false),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                            className: "text-white",
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                            lineNumber: 158,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 157,
                                        columnNumber: 18
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-bold text-lg leading-tight",
                                                children: "Forex Analysis"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                lineNumber: 161,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-2 h-2 rounded-full ".concat(stateConfig.color, " ").concat(isConnecting ? 'animate-pulse' : '')
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                        lineNumber: 163,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-gray-400",
                                                        children: [
                                                            stateConfig.text,
                                                            " • ",
                                                            peers.length,
                                                            " Members"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                        lineNumber: 164,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                lineNumber: 162,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 160,
                                        columnNumber: 18
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                lineNumber: 156,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setIsExpanded(false),
                                className: "p-2 rounded-full ".concat(isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                    size: 20,
                                    className: "text-gray-400"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                    lineNumber: 172,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                lineNumber: 168,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                        lineNumber: 155,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-center gap-4 py-2 flex-wrap",
                        children: [
                            peers.map((peer)=>{
                                const isTalking = peer.type === 'human' ? userVolume > 0.1 : aiVolume > 0.1;
                                const ringColor = isTalking ? 'ring-green-500 ring-offset-black' : 'ring-transparent';
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center gap-2 relative group ".concat(peer.type === 'ai' && !isConnected ? 'cursor-pointer' : ''),
                                    onClick: ()=>{
                                        if (peer.type === 'ai' && !isConnected && onConfigureAI) {
                                            onConfigureAI();
                                        }
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative w-16 h-16 rounded-full ring-2 ring-offset-2 transition-all duration-200 ".concat(ringColor),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: peer.avatar,
                                                    alt: peer.name,
                                                    className: "w-full h-full rounded-full object-cover ".concat(isDarkMode ? 'bg-gray-800' : 'bg-gray-200', " ").concat(peer.type === 'ai' && !isConnected ? 'group-hover:opacity-80' : '')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                    lineNumber: 193,
                                                    columnNumber: 29
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                peer.isMuted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center border border-gray-700 ".concat(isDarkMode ? 'bg-gray-900' : 'bg-white'),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                                        size: 12,
                                                        className: "text-red-400"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                        lineNumber: 200,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                peer.type === 'ai' && isTalking && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute -bottom-1 left-1/2 transform -translate-x-1/2 flex gap-0.5 h-3 items-end",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-1 bg-indigo-500 rounded-full animate-[bounce_0.5s_infinite]",
                                                            style: {
                                                                height: '8px'
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                            lineNumber: 207,
                                                            columnNumber: 37
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-1 bg-indigo-500 rounded-full animate-[bounce_0.6s_infinite]",
                                                            style: {
                                                                height: '12px'
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                            lineNumber: 208,
                                                            columnNumber: 37
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-1 bg-indigo-500 rounded-full animate-[bounce_0.5s_infinite]",
                                                            style: {
                                                                height: '8px'
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                            lineNumber: 209,
                                                            columnNumber: 37
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                peer.type === 'ai' && !isConnected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings2$3e$__["Settings2"], {
                                                        size: 20,
                                                        className: "text-white"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                        lineNumber: 215,
                                                        columnNumber: 37
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                                    lineNumber: 214,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                            lineNumber: 192,
                                            columnNumber: 25
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-medium ".concat(isDarkMode ? 'text-gray-300' : 'text-gray-600'),
                                            children: peer.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                            lineNumber: 219,
                                            columnNumber: 25
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, peer.id, true, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                    lineNumber: 183,
                                    columnNumber: 21
                                }, ("TURBOPACK compile-time value", void 0));
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onAddUser,
                                className: "flex flex-col items-center gap-2 group",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center transition-colors ".concat(isDarkMode ? 'border-gray-700 hover:border-gray-500' : 'border-gray-300 hover:border-gray-400'),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__["UserPlus"], {
                                            size: 24,
                                            className: "text-gray-500 group-hover:text-gray-400"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                            lineNumber: 226,
                                            columnNumber: 24
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 225,
                                        columnNumber: 20
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-medium text-gray-500",
                                        children: "Invite"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 228,
                                        columnNumber: 20
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                lineNumber: 224,
                                columnNumber: 16
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                        lineNumber: 177,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    isConnected && aiTranscription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "".concat(isDarkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-gray-100 border-gray-200', " backdrop-blur rounded-2xl p-4 border"),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm leading-relaxed text-center ".concat(isDarkMode ? 'text-gray-300' : 'text-gray-700'),
                            children: [
                                '"',
                                aiTranscription,
                                '"'
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                            lineNumber: 235,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                        lineNumber: 234,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-center gap-4 mt-2",
                        children: !isConnected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onConnect,
                            disabled: isConnecting,
                            className: "flex-1 py-3 px-6 bg-green-600 hover:bg-green-500 text-white rounded-full font-semibold text-sm disabled:opacity-50 shadow-md",
                            children: isConnecting ? 'Connecting...' : 'Start Space'
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                            lineNumber: 244,
                            columnNumber: 19
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onToggleMute,
                                    className: "w-14 h-14 rounded-full flex items-center justify-center shadow-sm border ".concat(((_peers_find = peers.find((p)=>p.type === 'human')) === null || _peers_find === void 0 ? void 0 : _peers_find.isMuted) ? isDarkMode ? 'bg-white text-black' : 'bg-gray-900 text-white' : isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700 border-gray-700' : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border-gray-200'),
                                    children: ((_peers_find1 = peers.find((p)=>p.type === 'human')) === null || _peers_find1 === void 0 ? void 0 : _peers_find1.isMuted) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                        size: 24
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 261,
                                        columnNumber: 69
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                        size: 24
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 261,
                                        columnNumber: 92
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                    lineNumber: 253,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleDisconnect,
                                    className: "w-14 h-14 rounded-full bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center shadow-sm border border-transparent",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2d$off$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PhoneOff$3e$__["PhoneOff"], {
                                        size: 24
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                        lineNumber: 268,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                                    lineNumber: 264,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                        lineNumber: 242,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
                lineNumber: 154,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
            lineNumber: 107,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(DynamicIsland, "ps2lFpT/fJHz5FK+worTnW/dEuw=");
_c1 = DynamicIsland;
const __TURBOPACK__default__export__ = DynamicIsland;
var _c, _c1;
__turbopack_context__.k.register(_c, "Waveform");
__turbopack_context__.k.register(_c1, "DynamicIsland");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/bot.js [app-client] (ecmascript) <export default as Bot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/pen-tool.js [app-client] (ecmascript) <export default as PenTool>");
;
;
const VOICES = [
    {
        id: 'Kore',
        label: 'Calm & Balanced',
        color: 'from-indigo-500 to-indigo-600'
    },
    {
        id: 'Puck',
        label: 'Energetic & Clear',
        color: 'from-blue-500 to-blue-600'
    },
    {
        id: 'Charon',
        label: 'Deep & Authoritative',
        color: 'from-slate-600 to-slate-700'
    },
    {
        id: 'Fenrir',
        label: 'Fast & Intense',
        color: 'from-red-500 to-red-600'
    },
    {
        id: 'Aoede',
        label: 'Soft & Friendly',
        color: 'from-emerald-500 to-emerald-600'
    }
];
const GeminiConfigModal = (param)=>{
    let { isOpen, onClose, config, onConfigChange } = param;
    if (!isOpen) return null;
    const handleChange = (key, value)=>{
        onConfigChange({
            ...config,
            [key]: value
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#0f111a] w-full max-w-2xl rounded-2xl shadow-2xl border border-gray-800 overflow-hidden flex flex-col max-h-[90vh]",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between p-6 border-b border-gray-800 bg-[#161922]",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                        className: "text-white w-6 h-6"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                        lineNumber: 49,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-white font-bold text-lg leading-tight",
                                            children: "Enable Gemini Co-Host"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                            lineNumber: 52,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 mt-0.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-1.5 py-0.5 rounded text-[10px] font-bold bg-violet-500/20 text-violet-300 border border-violet-500/30",
                                                    children: "BETA"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-400 text-xs",
                                                    children: "AI analyst to support your session"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                    lineNumber: 55,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                            lineNumber: 53,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>handleChange('isEnabled', !config.isEnabled),
                                    className: "w-12 h-7 rounded-full transition-colors relative ".concat(config.isEnabled ? 'bg-indigo-500' : 'bg-gray-700'),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-1 w-5 h-5 rounded-full bg-white transition-transform shadow-sm ".concat(config.isEnabled ? 'left-6' : 'left-1')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                        lineNumber: 65,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onClose,
                                    className: "p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 67,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 overflow-y-auto custom-scrollbar flex flex-col gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-xs font-bold text-gray-400 uppercase tracking-wider",
                                    children: "AI Name"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 78,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bot$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bot$3e$__["Bot"], {
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                lineNumber: 81,
                                                columnNumber: 25
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                            lineNumber: 80,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            value: config.name,
                                            onChange: (e)=>handleChange('name', e.target.value),
                                            className: "w-full bg-[#1e2330] border border-gray-700 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all",
                                            placeholder: "e.g. Trading Copilot"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                            lineNumber: 83,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 79,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                            lineNumber: 77,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-xs font-bold text-gray-400 uppercase tracking-wider",
                                    children: "Select Voice Persona"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 95,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
                                    children: VOICES.map((voice)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleChange('voiceName', voice.id),
                                            className: "group relative flex items-center gap-3 p-3 rounded-xl border transition-all text-left ".concat(config.voiceName === voice.id ? 'bg-[#1e2330] border-indigo-500 ring-1 ring-indigo-500/50' : 'bg-[#1e2330]/50 border-gray-800 hover:border-gray-600 hover:bg-[#1e2330]'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 rounded-full bg-gradient-to-br ".concat(voice.color, " flex items-center justify-center shrink-0"),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-0.5 items-center h-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-0.5 bg-white/80 h-full animate-[pulse_1s_ease-in-out_infinite]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                                lineNumber: 110,
                                                                columnNumber: 37
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-0.5 bg-white/80 h-2/3 animate-[pulse_1.2s_ease-in-out_infinite]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                                lineNumber: 111,
                                                                columnNumber: 37
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-0.5 bg-white/80 h-full animate-[pulse_0.8s_ease-in-out_infinite]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                                lineNumber: 112,
                                                                columnNumber: 37
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                        lineNumber: 109,
                                                        columnNumber: 33
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                    lineNumber: 107,
                                                    columnNumber: 29
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-sm font-semibold ".concat(config.voiceName === voice.id ? 'text-white' : 'text-gray-300 group-hover:text-white'),
                                                            children: voice.id
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                            lineNumber: 116,
                                                            columnNumber: 33
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-gray-500",
                                                            children: voice.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                            lineNumber: 119,
                                                            columnNumber: 33
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 29
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                config.voiceName === voice.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                    lineNumber: 123,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, voice.id, true, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                            lineNumber: 98,
                                            columnNumber: 25
                                        }, ("TURBOPACK compile-time value", void 0)))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 96,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                            lineNumber: 94,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-2 flex-1 min-h-[150px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2",
                                            children: [
                                                "System Instructions",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pen$2d$tool$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PenTool$3e$__["PenTool"], {
                                                    size: 12,
                                                    className: "text-gray-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                    lineNumber: 135,
                                                    columnNumber: 25
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                            lineNumber: 133,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleChange('systemInstruction', 'You are a smart AI Co-Host for a JournalFX Mentor Session. You are an expert financial analyst.'),
                                            className: "text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 border border-indigo-500/30 px-2 py-1 rounded-md hover:bg-indigo-500/10 transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                    size: 10
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                                    lineNumber: 141,
                                                    columnNumber: 25
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                "Default Persona"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                            lineNumber: 137,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 132,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    value: config.systemInstruction,
                                    onChange: (e)=>handleChange('systemInstruction', e.target.value),
                                    className: "flex-1 w-full bg-[#1e2330] border border-gray-700 rounded-xl p-4 text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none font-mono text-sm leading-relaxed",
                                    placeholder: "Describe how the AI should behave..."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                                    lineNumber: 145,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                            lineNumber: 131,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = GeminiConfigModal;
const __TURBOPACK__default__export__ = GeminiConfigModal;
var _c;
__turbopack_context__.k.register(_c, "GeminiConfigModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/annotate/services/audioUtils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "arrayBufferToBase64",
    ()=>arrayBufferToBase64,
    "base64ToUint8Array",
    ()=>base64ToUint8Array,
    "createPcmBlob",
    ()=>createPcmBlob,
    "decodeAudioData",
    ()=>decodeAudioData,
    "downsampleTo16k",
    ()=>downsampleTo16k
]);
function base64ToUint8Array(base64) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for(let i = 0; i < len; i++){
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}
function arrayBufferToBase64(buffer) {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for(let i = 0; i < len; i++){
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}
async function decodeAudioData(data, ctx) {
    let sampleRate = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 24000, numChannels = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 1;
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for(let channel = 0; channel < numChannels; channel++){
        const channelData = buffer.getChannelData(channel);
        for(let i = 0; i < frameCount; i++){
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}
function createPcmBlob(data) {
    const l = data.length;
    const int16 = new Int16Array(l);
    for(let i = 0; i < l; i++){
        // Clamp values to [-1, 1] before converting to Int16
        const s = Math.max(-1, Math.min(1, data[i]));
        int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return {
        data: arrayBufferToBase64(int16.buffer),
        mimeType: 'audio/pcm;rate=16000'
    };
}
function downsampleTo16k(inputData, inputSampleRate) {
    if (inputSampleRate === 16000) return inputData;
    const ratio = inputSampleRate / 16000;
    const newLength = Math.round(inputData.length / ratio);
    const result = new Float32Array(newLength);
    for(let i = 0; i < newLength; i++){
        // Linear interpolation
        const offset = i * ratio;
        const index = Math.floor(offset);
        const decimal = offset - index;
        const a = inputData[index];
        const b = inputData[index + 1] !== undefined ? inputData[index + 1] : a;
        result[i] = a + (b - a) * decimal;
    }
    return result;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/annotate/services/geminiLiveService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GeminiLiveService",
    ()=>GeminiLiveService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/genai/dist/web/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$services$2f$audioUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/services/audioUtils.ts [app-client] (ecmascript)");
;
;
;
;
// Define the tools available to the AI
const tools = [
    {
        name: 'draw_level',
        description: 'Draws a horizontal support or resistance line at a specific price level (Y-coordinate).',
        parameters: {
            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].OBJECT,
            properties: {
                y: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].NUMBER,
                    description: 'The Y coordinate on the canvas to draw the line.'
                },
                color: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].STRING,
                    description: 'Color of the line (e.g., #FF0000 for resistance, #00FF00 for support).'
                },
                label: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].STRING,
                    description: 'Text label for the level (e.g., "Daily Resistance").'
                }
            },
            required: [
                'y',
                'color'
            ]
        }
    },
    {
        name: 'draw_zone',
        description: 'Draws a rectangular highlight zone to mark consolidation or supply/demand areas.',
        parameters: {
            type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].OBJECT,
            properties: {
                x: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].NUMBER,
                    description: 'Top-left X coordinate.'
                },
                y: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].NUMBER,
                    description: 'Top-left Y coordinate.'
                },
                width: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].NUMBER,
                    description: 'Width of the zone.'
                },
                height: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].NUMBER,
                    description: 'Height of the zone.'
                },
                color: {
                    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Type"].STRING,
                    description: 'Color of the zone.'
                }
            },
            required: [
                'x',
                'y',
                'width',
                'height'
            ]
        }
    }
];
class GeminiLiveService {
    setMuted(muted) {
        this.isMuted = muted;
    }
    async connect(connectConfig) {
        try {
            this.config.onConnectionStateChange(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].CONNECTING);
            // Initialize Audio Contexts
            this.inputAudioContext = new (window.AudioContext || window.webkitAudioContext)({
                sampleRate: 16000
            });
            this.outputAudioContext = new (window.AudioContext || window.webkitAudioContext)({
                sampleRate: 24000
            });
            // Critical: Resume contexts here to satisfy browser autoplay policies (initiated by user click)
            if (this.inputAudioContext.state === 'suspended') {
                await this.inputAudioContext.resume();
            }
            if (this.outputAudioContext.state === 'suspended') {
                await this.outputAudioContext.resume();
            }
            this.mediaStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                }
            });
            const voiceName = (connectConfig === null || connectConfig === void 0 ? void 0 : connectConfig.voiceName) || 'Kore';
            const baseInstruction = (connectConfig === null || connectConfig === void 0 ? void 0 : connectConfig.systemInstruction) || "You are an expert Forex trading analyst.";
            const systemInstruction = "".concat(baseInstruction, "\n      \n      IMPORTANT: You have the ability to draw on the user's whiteboard using the 'draw_level' and 'draw_zone' tools. \n      If you see a key level or pattern in the visual input, ASK permission to draw it, then use the tool.\n      The visual input coordinate system corresponds roughly to the tool coordinates. Use your best judgement based on the visual feed.");
            const sessionPromise = this.ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: ()=>{
                        console.log('Gemini Live Session Opened');
                        this.config.onConnectionStateChange(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].CONNECTED);
                        this.startAudioInputStream(sessionPromise);
                    },
                    onmessage: async (message)=>{
                        this.handleServerMessage(message);
                    },
                    onclose: ()=>{
                        console.log('Gemini Live Session Closed');
                        this.config.onConnectionStateChange(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].DISCONNECTED);
                        this.cleanup();
                    },
                    onerror: (err)=>{
                        console.error('Gemini Live Session Error', err);
                        this.config.onConnectionStateChange(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].ERROR);
                        this.cleanup();
                    }
                },
                config: {
                    responseModalities: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Modality"].AUDIO
                    ],
                    outputAudioTranscription: {},
                    speechConfig: {
                        voiceConfig: {
                            prebuiltVoiceConfig: {
                                voiceName
                            }
                        }
                    },
                    systemInstruction: systemInstruction,
                    tools: [
                        {
                            functionDeclarations: tools
                        }
                    ]
                }
            });
            this.sessionPromise = sessionPromise;
            await sessionPromise;
        } catch (error) {
            console.error('Failed to connect to Gemini Live:', error);
            this.config.onConnectionStateChange(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].ERROR);
            this.cleanup();
        }
    }
    startAudioInputStream(sessionPromise) {
        if (!this.inputAudioContext || !this.mediaStream) return;
        const source = this.inputAudioContext.createMediaStreamSource(this.mediaStream);
        this.inputScriptProcessor = this.inputAudioContext.createScriptProcessor(4096, 1, 1);
        this.inputScriptProcessor.onaudioprocess = (e)=>{
            if (!this.inputAudioContext) return;
            const inputBuffer = e.inputBuffer.getChannelData(0);
            // Calculate Volume
            let sum = 0;
            for(let i = 0; i < inputBuffer.length; i++){
                sum += inputBuffer[i] * inputBuffer[i];
            }
            const rms = Math.sqrt(sum / inputBuffer.length);
            this.config.onVolumeChange(this.isMuted ? 0 : rms * 50);
            if (this.isMuted) return;
            // Prepare data for Gemini
            const resampledData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$services$2f$audioUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["downsampleTo16k"])(inputBuffer, this.inputAudioContext.sampleRate);
            const pcmBlob = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$services$2f$audioUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPcmBlob"])(resampledData);
            sessionPromise.then((session)=>{
                session.sendRealtimeInput({
                    media: pcmBlob
                });
            });
        };
        source.connect(this.inputScriptProcessor);
        // Connect to destination to keep processor alive (muted)
        this.gainNode = this.inputAudioContext.createGain();
        this.gainNode.gain.value = 0;
        this.inputScriptProcessor.connect(this.gainNode);
        this.gainNode.connect(this.inputAudioContext.destination);
    }
    sendVisualFrame(canvas) {
        if (!this.sessionPromise) return;
        canvas.toBlob(async (blob)=>{
            if (blob) {
                const reader = new FileReader();
                reader.onloadend = ()=>{
                    var _this_sessionPromise;
                    const base64data = reader.result.split(',')[1];
                    (_this_sessionPromise = this.sessionPromise) === null || _this_sessionPromise === void 0 ? void 0 : _this_sessionPromise.then((session)=>{
                        session.sendRealtimeInput({
                            media: {
                                mimeType: 'image/jpeg',
                                data: base64data
                            }
                        });
                    });
                };
                reader.readAsDataURL(blob);
            }
        }, 'image/jpeg', 0.6);
    }
    async handleServerMessage(message) {
        var _message_serverContent_modelTurn_parts__inlineData, _message_serverContent_modelTurn_parts_, _message_serverContent_modelTurn_parts, _message_serverContent_modelTurn, _message_serverContent, _message_serverContent_outputTranscription, _message_serverContent1, _message_serverContent2;
        // Handle Audio
        const audioStr = (_message_serverContent = message.serverContent) === null || _message_serverContent === void 0 ? void 0 : (_message_serverContent_modelTurn = _message_serverContent.modelTurn) === null || _message_serverContent_modelTurn === void 0 ? void 0 : (_message_serverContent_modelTurn_parts = _message_serverContent_modelTurn.parts) === null || _message_serverContent_modelTurn_parts === void 0 ? void 0 : (_message_serverContent_modelTurn_parts_ = _message_serverContent_modelTurn_parts[0]) === null || _message_serverContent_modelTurn_parts_ === void 0 ? void 0 : (_message_serverContent_modelTurn_parts__inlineData = _message_serverContent_modelTurn_parts_.inlineData) === null || _message_serverContent_modelTurn_parts__inlineData === void 0 ? void 0 : _message_serverContent_modelTurn_parts__inlineData.data;
        if (audioStr && this.outputAudioContext) {
            this.nextStartTime = Math.max(this.nextStartTime, this.outputAudioContext.currentTime);
            const audioBytes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$services$2f$audioUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["base64ToUint8Array"])(audioStr);
            const audioBuffer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$services$2f$audioUtils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["decodeAudioData"])(audioBytes, this.outputAudioContext);
            this.config.onAudioData(audioBuffer);
            const source = this.outputAudioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(this.outputAudioContext.destination);
            source.onended = ()=>{
                this.audioSources.delete(source);
            };
            source.start(this.nextStartTime);
            this.audioSources.add(source);
            this.nextStartTime += audioBuffer.duration;
        }
        // Handle Function Calls
        if (message.toolCall) {
            console.log('Gemini Tool Call:', message.toolCall);
            const functionCalls = message.toolCall.functionCalls;
            for (const call of functionCalls){
                var // Send response back
                _this_sessionPromise;
                let result = {
                    status: 'ok'
                };
                if (this.config.onToolCall) {
                    try {
                        await this.config.onToolCall(call.name, call.args);
                    } catch (e) {
                        result = {
                            status: 'error',
                            message: e.toString()
                        };
                    }
                }
                (_this_sessionPromise = this.sessionPromise) === null || _this_sessionPromise === void 0 ? void 0 : _this_sessionPromise.then((session)=>{
                    session.sendToolResponse({
                        functionResponses: [
                            {
                                id: call.id,
                                name: call.name,
                                response: {
                                    result
                                }
                            }
                        ]
                    });
                });
            }
        }
        if ((_message_serverContent1 = message.serverContent) === null || _message_serverContent1 === void 0 ? void 0 : (_message_serverContent_outputTranscription = _message_serverContent1.outputTranscription) === null || _message_serverContent_outputTranscription === void 0 ? void 0 : _message_serverContent_outputTranscription.text) {
            this.config.onTranscription(message.serverContent.outputTranscription.text, true);
        }
        if ((_message_serverContent2 = message.serverContent) === null || _message_serverContent2 === void 0 ? void 0 : _message_serverContent2.interrupted) {
            console.log('Model interrupted');
            this.audioSources.forEach((source)=>{
                try {
                    source.stop();
                } catch (e) {
                // Ignore errors if source already stopped
                }
            });
            this.audioSources.clear();
            if (this.outputAudioContext) {
                this.nextStartTime = this.outputAudioContext.currentTime;
            }
            this.config.onTranscription(null, true);
        }
    }
    async disconnect() {
        if (this.sessionPromise) {
            try {
                const session = await this.sessionPromise;
                session.close();
            } catch (e) {
                console.log("Session already closed or failed", e);
            }
        }
        this.cleanup();
        this.config.onConnectionStateChange(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].DISCONNECTED);
    }
    cleanup() {
        if (this.inputScriptProcessor) {
            this.inputScriptProcessor.disconnect();
            this.inputScriptProcessor = null;
        }
        if (this.gainNode) {
            this.gainNode.disconnect();
            this.gainNode = null;
        }
        if (this.mediaStream) {
            this.mediaStream.getTracks().forEach((track)=>track.stop());
            this.mediaStream = null;
        }
        this.audioSources.forEach((source)=>{
            try {
                source.stop();
            } catch (e) {}
        });
        this.audioSources.clear();
        if (this.inputAudioContext) {
            this.inputAudioContext.close();
            this.inputAudioContext = null;
        }
        if (this.outputAudioContext) {
            this.outputAudioContext.close();
            this.outputAudioContext = null;
        }
        if (this.videoInterval) {
            window.clearInterval(this.videoInterval);
            this.videoInterval = null;
        }
        this.sessionPromise = null;
    }
    constructor(config){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "ai", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "sessionPromise", null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "inputAudioContext", null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "outputAudioContext", null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "inputScriptProcessor", null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "mediaStream", null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "nextStartTime", 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "config", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "videoInterval", null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "gainNode", null);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "isMuted", false);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, "audioSources", new Set());
        this.config = config;
        this.ai = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$web$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
            apiKey: config.apiKey
        });
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/annotate/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$components$2f$AnnotationCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/components/AnnotationCanvas.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$components$2f$DynamicIsland$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/components/DynamicIsland.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$components$2f$GeminiConfigModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/components/GeminiConfigModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$services$2f$geminiLiveService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/services/geminiLiveService.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/annotate/types.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const AnnotatePage = ()=>{
    _s();
    const [connectionState, setConnectionState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].DISCONNECTED);
    const [userVolume, setUserVolume] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [aiVolume, setAiVolume] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isMuted, setIsMuted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [aiTranscription, setAiTranscription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [isDarkMode, setIsDarkMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Configuration State
    const [isConfigModalOpen, setIsConfigModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [geminiConfig, setGeminiConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        name: 'Gemini Live',
        voiceName: 'Kore',
        systemInstruction: "You are a smart AI Co-Host for a 'JournalFX' Mentor Session. You are an expert financial analyst.\n\nYour goal is to provide concise, technical observations about the user's drawings on the chart. \n- Focus on price action structure (HH, HL).\n- Identify potential liquidity zones.\n- Keep responses brief and conversational.",
        isEnabled: true
    });
    const [peers, setPeers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            id: 'user-1',
            name: 'You',
            avatar: 'https://picsum.photos/100/100',
            isSpeaking: false,
            isMuted: false,
            type: 'human'
        },
        {
            id: 'gemini-ai',
            name: 'Gemini Live',
            avatar: 'https://picsum.photos/101/101',
            isSpeaking: false,
            isMuted: false,
            type: 'ai'
        }
    ]);
    const geminiServiceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasHtmlRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null); // For image streaming
    const isAiSpeakingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const aiSpeakingTimeoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Initialize Service
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotatePage.useEffect": ()=>{
            const apiKey = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GEMINI_API_KEY || '';
            if (!apiKey) {
                console.error("No API Key found");
                return;
            }
            geminiServiceRef.current = new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$services$2f$geminiLiveService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GeminiLiveService"]({
                apiKey,
                onConnectionStateChange: {
                    "AnnotatePage.useEffect": (state)=>setConnectionState(state)
                }["AnnotatePage.useEffect"],
                onAudioData: {
                    "AnnotatePage.useEffect": (buffer)=>{
                        const data = buffer.getChannelData(0);
                        let sum = 0;
                        for(let i = 0; i < data.length; i += 10){
                            sum += Math.abs(data[i]);
                        }
                        const avg = sum / (data.length / 10);
                        const volume = Math.min(1, avg * 5);
                        setAiVolume(volume);
                        isAiSpeakingRef.current = true;
                        if (aiSpeakingTimeoutRef.current) clearTimeout(aiSpeakingTimeoutRef.current);
                        aiSpeakingTimeoutRef.current = window.setTimeout({
                            "AnnotatePage.useEffect": ()=>{
                                setAiTranscription('');
                                setAiVolume(0);
                                isAiSpeakingRef.current = false;
                                setPeers({
                                    "AnnotatePage.useEffect": (prev)=>prev.map({
                                            "AnnotatePage.useEffect": (p)=>p.type === 'ai' ? {
                                                    ...p,
                                                    isSpeaking: false
                                                } : p
                                        }["AnnotatePage.useEffect"])
                                }["AnnotatePage.useEffect"]);
                            }
                        }["AnnotatePage.useEffect"], 3000);
                        setPeers({
                            "AnnotatePage.useEffect": (prev)=>prev.map({
                                    "AnnotatePage.useEffect": (p)=>p.type === 'ai' ? {
                                            ...p,
                                            isSpeaking: volume > 0.05
                                        } : p
                                }["AnnotatePage.useEffect"])
                        }["AnnotatePage.useEffect"]);
                    }
                }["AnnotatePage.useEffect"],
                onTranscription: {
                    "AnnotatePage.useEffect": (text, isModel)=>{
                        if (isModel) {
                            if (text === null) {
                                setAiTranscription('');
                                if (aiSpeakingTimeoutRef.current) clearTimeout(aiSpeakingTimeoutRef.current);
                                isAiSpeakingRef.current = false;
                            } else {
                                setAiTranscription({
                                    "AnnotatePage.useEffect": (prev)=>prev + text
                                }["AnnotatePage.useEffect"]);
                            }
                        }
                    }
                }["AnnotatePage.useEffect"],
                onVolumeChange: {
                    "AnnotatePage.useEffect": (vol)=>{
                        setUserVolume(vol);
                        setPeers({
                            "AnnotatePage.useEffect": (prev)=>prev.map({
                                    "AnnotatePage.useEffect": (p)=>p.type === 'human' ? {
                                            ...p,
                                            isSpeaking: vol > 0.05
                                        } : p
                                }["AnnotatePage.useEffect"])
                        }["AnnotatePage.useEffect"]);
                        const interruptionThreshold = isAiSpeakingRef.current ? 0.5 : 0.15;
                        if (vol > interruptionThreshold) {
                            setAiTranscription('');
                            if (aiSpeakingTimeoutRef.current) clearTimeout(aiSpeakingTimeoutRef.current);
                            isAiSpeakingRef.current = false;
                        }
                    }
                }["AnnotatePage.useEffect"],
                // Handle Tool Calls from Gemini
                onToolCall: {
                    "AnnotatePage.useEffect": async (name, args)=>{
                        console.log("Executing tool: ".concat(name), args);
                        if (!canvasRef.current) return;
                        if (name === 'draw_level') {
                            const element = {
                                id: Date.now().toString(),
                                type: 'line',
                                x: 0,
                                y: args.y,
                                width: window.innerWidth,
                                height: 0,
                                strokeColor: args.color || '#ff0000',
                                strokeWidth: 2,
                                strokeStyle: 'dashed',
                                backgroundColor: 'transparent',
                                text: args.label
                            };
                            canvasRef.current.addExternalElement(element);
                        } else if (name === 'draw_zone') {
                            const element = {
                                id: Date.now().toString(),
                                type: 'rectangle',
                                x: args.x,
                                y: args.y,
                                width: args.width,
                                height: args.height,
                                strokeColor: 'transparent',
                                backgroundColor: args.color || 'rgba(0, 255, 0, 0.2)',
                                strokeWidth: 0,
                                opacity: 50
                            };
                            canvasRef.current.addExternalElement(element);
                        }
                    }
                }["AnnotatePage.useEffect"]
            });
            return ({
                "AnnotatePage.useEffect": ()=>{
                    var _geminiServiceRef_current;
                    (_geminiServiceRef_current = geminiServiceRef.current) === null || _geminiServiceRef_current === void 0 ? void 0 : _geminiServiceRef_current.disconnect();
                    if (aiSpeakingTimeoutRef.current) clearTimeout(aiSpeakingTimeoutRef.current);
                }
            })["AnnotatePage.useEffect"];
        }
    }["AnnotatePage.useEffect"], []);
    // Sync mute state
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotatePage.useEffect": ()=>{
            if (geminiServiceRef.current) {
                geminiServiceRef.current.setMuted(isMuted);
            }
        }
    }["AnnotatePage.useEffect"], [
        isMuted
    ]);
    // Periodic visual updates
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotatePage.useEffect": ()=>{
            if (connectionState !== __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConnectionState"].CONNECTED) return;
            const interval = setInterval({
                "AnnotatePage.useEffect.interval": ()=>{
                    var _canvasRef_current;
                    // Use the helper to get the raw canvas DOM node
                    const canvas = (_canvasRef_current = canvasRef.current) === null || _canvasRef_current === void 0 ? void 0 : _canvasRef_current.getCanvas();
                    if (canvas && geminiServiceRef.current) {
                        geminiServiceRef.current.sendVisualFrame(canvas);
                    }
                }
            }["AnnotatePage.useEffect.interval"], 1000);
            return ({
                "AnnotatePage.useEffect": ()=>clearInterval(interval)
            })["AnnotatePage.useEffect"];
        }
    }["AnnotatePage.useEffect"], [
        connectionState
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnnotatePage.useEffect": ()=>{
            setPeers({
                "AnnotatePage.useEffect": (prev)=>prev.map({
                        "AnnotatePage.useEffect": (p)=>p.type === 'ai' ? {
                                ...p,
                                name: geminiConfig.name
                            } : p
                    }["AnnotatePage.useEffect"])
            }["AnnotatePage.useEffect"]);
        }
    }["AnnotatePage.useEffect"], [
        geminiConfig.name
    ]);
    const handleConnect = ()=>{
        if (geminiConfig.isEnabled) {
            var _geminiServiceRef_current;
            (_geminiServiceRef_current = geminiServiceRef.current) === null || _geminiServiceRef_current === void 0 ? void 0 : _geminiServiceRef_current.connect({
                voiceName: geminiConfig.voiceName,
                systemInstruction: geminiConfig.systemInstruction
            });
        } else {
            alert("Please enable Gemini Co-Host in settings to start.");
        }
    };
    const handleDisconnect = ()=>{
        var _geminiServiceRef_current;
        (_geminiServiceRef_current = geminiServiceRef.current) === null || _geminiServiceRef_current === void 0 ? void 0 : _geminiServiceRef_current.disconnect();
        setAiTranscription('');
        if (aiSpeakingTimeoutRef.current) clearTimeout(aiSpeakingTimeoutRef.current);
        isAiSpeakingRef.current = false;
    };
    const handleToggleMute = ()=>{
        setIsMuted((prev)=>!prev);
        setPeers((prev)=>prev.map((p)=>p.type === 'human' ? {
                    ...p,
                    isMuted: !p.isMuted
                } : p));
    };
    const handleAddUser = ()=>{
        const newId = "user-".concat(Date.now());
        setPeers((prev)=>[
                ...prev,
                {
                    id: newId,
                    name: "Trader ".concat(prev.length),
                    avatar: "https://picsum.photos/100/100?random=".concat(newId),
                    isSpeaking: false,
                    isMuted: true,
                    type: 'human'
                }
            ]);
    };
    const handleToggleTheme = ()=>{
        setIsDarkMode((prev)=>!prev);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-screen h-screen overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$components$2f$AnnotationCanvas$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                ref: canvasRef,
                onCanvasRef: (ref)=>canvasHtmlRef.current = ref,
                isDarkMode: isDarkMode,
                onToggleTheme: handleToggleTheme
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/page.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$components$2f$DynamicIsland$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                connectionState: connectionState,
                peers: peers,
                userVolume: userVolume,
                aiVolume: aiVolume,
                aiTranscription: aiTranscription,
                isDarkMode: isDarkMode,
                onToggleMute: handleToggleMute,
                onDisconnect: handleDisconnect,
                onConnect: handleConnect,
                onAddUser: handleAddUser,
                onConfigureAI: ()=>setIsConfigModalOpen(true)
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/page.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$annotate$2f$components$2f$GeminiConfigModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: isConfigModalOpen,
                onClose: ()=>setIsConfigModalOpen(false),
                config: geminiConfig,
                onConfigChange: setGeminiConfig
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/annotate/page.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(dashboard)/annotate/page.tsx",
        lineNumber: 231,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AnnotatePage, "/nlcCLWleTzcH6dSDFwBwooQLA0=");
_c = AnnotatePage;
const __TURBOPACK__default__export__ = AnnotatePage;
var _c;
__turbopack_context__.k.register(_c, "AnnotatePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_%28dashboard%29_annotate_b8f37c99._.js.map