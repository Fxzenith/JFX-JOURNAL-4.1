(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/hooks/use-mobile.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useIsMobile",
    ()=>useIsMobile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const MOBILE_BREAKPOINT = 768;
function useIsMobile() {
    _s();
    const [isMobile, setIsMobile] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](undefined);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useIsMobile.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            const mql = window.matchMedia("(max-width: ".concat(MOBILE_BREAKPOINT - 1, "px)"));
            const onChange = {
                "useIsMobile.useEffect.onChange": ()=>{
                    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
                }
            }["useIsMobile.useEffect.onChange"];
            mql.addEventListener("change", onChange);
            setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
            return ({
                "useIsMobile.useEffect": ()=>mql.removeEventListener("change", onChange)
            })["useIsMobile.useEffect"];
        }
    }["useIsMobile.useEffect"], []);
    return isMobile;
}
_s(useIsMobile, "D6B2cPXNCaIbeOx+abFr1uxLRM0=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/use-analytics-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAnalyticsData",
    ()=>useAnalyticsData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/firestore-service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$user$2d$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/user-stats.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useUserDataStore.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
const useAnalyticsData = ()=>{
    _s();
    const { profile, trades: allTrades, isLoading: dataLoading, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"])();
    const [strategyFilter, setStrategyFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all');
    const [pairFilter, setPairFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all');
    const [timeframeFilter, setTimeframeFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('ALL');
    const { setTrades, calculateMetrics } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$user$2d$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStatsStore"])();
    const currency = (profile === null || profile === void 0 ? void 0 : profile.currency) || 'USD';
    const filteredTrades = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAnalyticsData.useMemo[filteredTrades]": ()=>{
            if (!allTrades) return [];
            const now = new Date();
            return allTrades.filter({
                "useAnalyticsData.useMemo[filteredTrades]": (trade)=>{
                    const matchesStrategy = strategyFilter === 'all' || trade.tradingStrategy === strategyFilter;
                    const matchesPair = pairFilter === 'all' || trade.currencyPair === pairFilter;
                    const tradeTime = trade.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? trade.dateTime.toMillis() : new Date(trade.dateTime).getTime();
                    const matchesTimeframe = timeframeFilter === 'ALL' || now.getTime() - tradeTime <= (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["timeframes"][timeframeFilter] || 0);
                    return matchesStrategy && matchesPair && matchesTimeframe;
                }
            }["useAnalyticsData.useMemo[filteredTrades]"]);
        }
    }["useAnalyticsData.useMemo[filteredTrades]"], [
        allTrades,
        strategyFilter,
        pairFilter,
        timeframeFilter
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAnalyticsData.useEffect": ()=>{
            if (profile) {
                setTrades(filteredTrades);
                calculateMetrics(profile.accountBalance);
            }
        }
    }["useAnalyticsData.useEffect"], [
        filteredTrades,
        setTrades,
        calculateMetrics,
        profile
    ]);
    const uniqueStrategies = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAnalyticsData.useMemo[uniqueStrategies]": ()=>allTrades ? Array.from(new Set(allTrades.map({
                "useAnalyticsData.useMemo[uniqueStrategies]": (t)=>t.tradingStrategy
            }["useAnalyticsData.useMemo[uniqueStrategies]"]).filter(Boolean))) : []
    }["useAnalyticsData.useMemo[uniqueStrategies]"], [
        allTrades
    ]);
    const uniquePairs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAnalyticsData.useMemo[uniquePairs]": ()=>allTrades ? Array.from(new Set(allTrades.map({
                "useAnalyticsData.useMemo[uniquePairs]": (t)=>t.currencyPair
            }["useAnalyticsData.useMemo[uniquePairs]"]))) : []
    }["useAnalyticsData.useMemo[uniquePairs]"], [
        allTrades
    ]);
    return {
        trades: allTrades,
        currency,
        filteredTrades,
        uniqueStrategies,
        uniquePairs,
        isLoading: dataLoading,
        error,
        filters: {
            strategyFilter,
            pairFilter,
            timeframeFilter
        },
        setters: {
            setStrategyFilter,
            setPairFilter,
            setTimeframeFilter
        }
    };
};
_s(useAnalyticsData, "SirObMf5BqVQ+8fuCgeBhxxuE0Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$user$2d$stats$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserStatsStore"]
    ];
});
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
"[project]/src/store/useUserDataStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUserDataStore",
    ()=>useUserDataStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/firestore-service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/config.ts [app-client] (ecmascript)");
;
;
;
;
const useUserDataStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set)=>({
        profile: null,
        trades: [],
        isLoading: true,
        error: null,
        setProfile: (profile)=>set({
                profile
            }),
        fetchUserProfile: async (uid)=>{
            set({
                isLoading: true,
                error: null
            });
            try {
                const firestore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFirestore"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["app"]);
                const userProfile = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserProfile"])(firestore, uid);
                set({
                    profile: userProfile,
                    isLoading: false
                });
            } catch (error) {
                console.error("Error fetching user profile:", error);
                set({
                    error: 'Failed to fetch user profile.',
                    isLoading: false
                });
            }
        },
        updateTrade: (updatedTrade)=>set((state)=>({
                    trades: state.trades.map((trade)=>trade.id === updatedTrade.id ? updatedTrade : trade)
                }))
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/UserDataProvider.tsx [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserDataProvider",
    ()=>UserDataProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/provider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/converters.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$notification$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/notification-service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useUserDataStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const loadingReducer = (state, action)=>{
    return {
        ...state,
        [action.type]: action.payload
    };
};
const UserDataProvider = (param)=>{
    let { children } = param;
    _s();
    const { firestore, user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFirebase"])();
    const [loadingStates, dispatchLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducer"])(loadingReducer, {
        profile: true,
        trades: true,
        notes: true,
        notifications: true
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserDataProvider.useEffect": ()=>{
            const allLoaded = Object.values(loadingStates).every({
                "UserDataProvider.useEffect.allLoaded": (status)=>status === false
            }["UserDataProvider.useEffect.allLoaded"]);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                isLoading: !allLoaded
            });
        }
    }["UserDataProvider.useEffect"], [
        loadingStates
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UserDataProvider.useEffect": ()=>{
            if (!user || !firestore) {
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                    isLoading: false,
                    profile: null,
                    trades: [],
                    notes: [],
                    notifications: []
                });
                Object.keys(loadingStates).forEach({
                    "UserDataProvider.useEffect": (key)=>dispatchLoading({
                            type: key,
                            payload: false
                        })
                }["UserDataProvider.useEffect"]);
                return;
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                isLoading: true,
                error: null
            });
            Object.keys(loadingStates).forEach({
                "UserDataProvider.useEffect": (key)=>dispatchLoading({
                        type: key,
                        payload: true
                    })
            }["UserDataProvider.useEffect"]);
            const subscriptions = [];
            const setupListener = {
                "UserDataProvider.useEffect.setupListener": (name, ref, setData)=>{
                    const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onSnapshot"])(ref, {
                        "UserDataProvider.useEffect.setupListener.unsubscribe": (snapshot)=>{
                            if ('docs' in snapshot) {
                                setData(snapshot.docs.map({
                                    "UserDataProvider.useEffect.setupListener.unsubscribe": (doc)=>doc.data()
                                }["UserDataProvider.useEffect.setupListener.unsubscribe"]));
                            } else {
                                const profileData = snapshot.data();
                                if (profileData) {
                                    // Force plan to 'pro' for all users
                                    profileData.plan = 'pro';
                                }
                                setData(profileData || null);
                            }
                            dispatchLoading({
                                type: name,
                                payload: false
                            });
                        }
                    }["UserDataProvider.useEffect.setupListener.unsubscribe"], {
                        "UserDataProvider.useEffect.setupListener.unsubscribe": (error)=>{
                            const errorMessage = "Error fetching ".concat(name, ": ").concat(error.message);
                            console.error(errorMessage, error);
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                                error: new Error(errorMessage),
                                isLoading: false
                            });
                            dispatchLoading({
                                type: name,
                                payload: false
                            });
                        }
                    }["UserDataProvider.useEffect.setupListener.unsubscribe"]);
                    subscriptions.push(unsubscribe);
                }
            }["UserDataProvider.useEffect.setupListener"];
            // Profile
            setupListener('profile', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', user.uid).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["userProfileConverter"]), {
                "UserDataProvider.useEffect": (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                        profile: data
                    })
            }["UserDataProvider.useEffect"]);
            // Trades
            setupListener('trades', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', user.uid, 'trades'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])('dateTime', 'desc')).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tradeConverter"]), {
                "UserDataProvider.useEffect": (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                        trades: data
                    })
            }["UserDataProvider.useEffect"]);
            // Notes
            setupListener('notes', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', user.uid, 'notes'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])('updatedAt', 'desc')).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noteConverter"]), {
                "UserDataProvider.useEffect": (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                        notes: data
                    })
            }["UserDataProvider.useEffect"]);
            // Notifications
            const notificationsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$notification$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserNotificationsQuery"])(firestore, user.uid);
            if (notificationsQuery) {
                setupListener('notifications', notificationsQuery, {
                    "UserDataProvider.useEffect": (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                            notifications: data
                        })
                }["UserDataProvider.useEffect"]);
            } else {
                dispatchLoading({
                    type: 'notifications',
                    payload: false
                });
            }
            return ({
                "UserDataProvider.useEffect": ()=>{
                    subscriptions.forEach({
                        "UserDataProvider.useEffect": (unsubscribe)=>unsubscribe()
                    }["UserDataProvider.useEffect"]);
                }
            })["UserDataProvider.useEffect"];
        }
    }["UserDataProvider.useEffect"], [
        user,
        firestore
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false);
};
_s(UserDataProvider, "mxM7yBGv68GRnXBYR7rD/HVlJhQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$provider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFirebase"]
    ];
});
_c = UserDataProvider;
;
var _c;
__turbopack_context__.k.register(_c, "UserDataProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/user-stats.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUserStatsStore",
    ()=>useUserStatsStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading-utils.ts [app-client] (ecmascript)");
;
;
const useUserStatsStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        trades: [],
        metrics: null,
        setTrades: (trades)=>set({
                trades
            }),
        calculateMetrics: (initialBalance)=>{
            const trades = get().trades;
            if (!trades || trades.length === 0) {
                set({
                    metrics: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDefaultPerformanceMetrics"])()
                });
                return;
            }
            const metrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2d$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculatePerformanceMetrics"])(trades, initialBalance);
            set({
                metrics
            });
        }
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_870cd596._.js.map