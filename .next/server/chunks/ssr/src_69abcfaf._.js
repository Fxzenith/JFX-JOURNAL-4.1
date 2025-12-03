module.exports = [
"[project]/src/hooks/use-mobile.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useIsMobile",
    ()=>useIsMobile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
const MOBILE_BREAKPOINT = 768;
function useIsMobile() {
    const [isMobile, setIsMobile] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"](undefined);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"](()=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
        const mql = undefined;
        const onChange = undefined;
    }, []);
    return isMobile;
}
}),
"[project]/src/hooks/useLocalStorage.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLocalStorage",
    ()=>useLocalStorage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
function useLocalStorage(key, initialValue) {
    // Get from local storage then use useState
    const [storedValue, setStoredValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        try {
            if ("TURBOPACK compile-time truthy", 1) {
                return initialValue;
            }
            //TURBOPACK unreachable
            ;
            const item = undefined;
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    });
    // Return a wrapped version of useState's setter function that ...
    // ... persists the new value to localStorage.
    const setValue = (value)=>{
        try {
            // Allow value to be a function so we have same API as useState
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
        } catch (error) {
            console.warn(`Error setting localStorage key "${key}":`, error);
        }
    };
    // Subscribe to storage events to sync across tabs
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleStorageChange = (e)=>{
            if (e.key === key && e.newValue) {
                setStoredValue(JSON.parse(e.newValue));
            }
        };
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
    }, [
        key
    ]);
    return [
        storedValue,
        setValue
    ];
}
}),
"[project]/src/hooks/use-analytics-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAnalyticsData",
    ()=>useAnalyticsData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/firestore-service.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$user$2d$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/user-stats.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useUserDataStore.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const useAnalyticsData = ()=>{
    const { profile, trades: allTrades, isLoading: dataLoading, error } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"])();
    const [strategyFilter, setStrategyFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [pairFilter, setPairFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [timeframeFilter, setTimeframeFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('ALL');
    const { setTrades, calculateMetrics } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$user$2d$stats$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserStatsStore"])();
    const currency = profile?.currency || 'USD';
    const filteredTrades = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!allTrades) return [];
        const now = new Date();
        return allTrades.filter((trade)=>{
            const matchesStrategy = strategyFilter === 'all' || trade.tradingStrategy === strategyFilter;
            const matchesPair = pairFilter === 'all' || trade.currencyPair === pairFilter;
            const tradeTime = trade.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Timestamp"] ? trade.dateTime.toMillis() : new Date(trade.dateTime).getTime();
            const matchesTimeframe = timeframeFilter === 'ALL' || now.getTime() - tradeTime <= (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["timeframes"][timeframeFilter] || 0);
            return matchesStrategy && matchesPair && matchesTimeframe;
        });
    }, [
        allTrades,
        strategyFilter,
        pairFilter,
        timeframeFilter
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (profile) {
            setTrades(filteredTrades);
            calculateMetrics(profile.accountBalance);
        }
    }, [
        filteredTrades,
        setTrades,
        calculateMetrics,
        profile
    ]);
    const uniqueStrategies = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>allTrades ? Array.from(new Set(allTrades.map((t)=>t.tradingStrategy).filter(Boolean))) : [], [
        allTrades
    ]);
    const uniquePairs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>allTrades ? Array.from(new Set(allTrades.map((t)=>t.currencyPair))) : [], [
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
}),
"[project]/src/store/useUserDataStore.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUserDataStore",
    ()=>useUserDataStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/firestore-service.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/config.ts [app-ssr] (ecmascript)");
;
;
;
;
const useUserDataStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set)=>({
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
                const firestore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFirestore"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["app"]);
                const userProfile = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$firestore$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserProfile"])(firestore, uid);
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
}),
"[project]/src/store/UserDataProvider.tsx [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserDataProvider",
    ()=>UserDataProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/provider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.node.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/converters.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/notification-service.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/useUserDataStore.ts [app-ssr] (ecmascript)");
'use client';
;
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
const UserDataProvider = ({ children })=>{
    const { firestore, user } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useFirebase"])();
    const [loadingStates, dispatchLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducer"])(loadingReducer, {
        profile: true,
        trades: true,
        notes: true,
        notifications: true
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const allLoaded = Object.values(loadingStates).every((status)=>status === false);
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
            isLoading: !allLoaded
        });
    }, [
        loadingStates
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!user || !firestore) {
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                isLoading: false,
                profile: null,
                trades: [],
                notes: [],
                notifications: []
            });
            Object.keys(loadingStates).forEach((key)=>dispatchLoading({
                    type: key,
                    payload: false
                }));
            return;
        }
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
            isLoading: true,
            error: null
        });
        Object.keys(loadingStates).forEach((key)=>dispatchLoading({
                type: key,
                payload: true
            }));
        const subscriptions = [];
        const setupListener = (name, ref, setData)=>{
            const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["onSnapshot"])(ref, (snapshot)=>{
                if ('docs' in snapshot) {
                    setData(snapshot.docs.map((doc)=>doc.data()));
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
            }, (error)=>{
                const errorMessage = `Error fetching ${name}: ${error.message}`;
                console.error(errorMessage, error);
                __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                    error: new Error(errorMessage),
                    isLoading: false
                });
                dispatchLoading({
                    type: name,
                    payload: false
                });
            });
            subscriptions.push(unsubscribe);
        };
        // Profile
        setupListener('profile', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', user.uid).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["userProfileConverter"]), (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                profile: data
            }));
        // Trades
        setupListener('trades', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', user.uid, 'trades'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderBy"])('dateTime', 'desc')).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["tradeConverter"]), (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                trades: data
            }));
        // Notes
        setupListener('notes', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', user.uid, 'notes'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$node$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["orderBy"])('updatedAt', 'desc')).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["noteConverter"]), (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                notes: data
            }));
        // Notifications
        const notificationsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$notification$2d$service$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getUserNotificationsQuery"])(firestore, user.uid);
        if (notificationsQuery) {
            setupListener('notifications', notificationsQuery, (data)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$useUserDataStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUserDataStore"].setState({
                    notifications: data
                }));
        } else {
            dispatchLoading({
                type: 'notifications',
                payload: false
            });
        }
        return ()=>{
            subscriptions.forEach((unsubscribe)=>unsubscribe());
        };
    }, [
        user,
        firestore
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false);
};
;
}),
"[project]/src/store/user-stats.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useUserStatsStore",
    ()=>useUserStatsStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/trading-utils.ts [app-ssr] (ecmascript)");
;
;
const useUserStatsStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        trades: [],
        metrics: null,
        setTrades: (trades)=>set({
                trades
            }),
        calculateMetrics: (initialBalance)=>{
            const trades = get().trades;
            if (!trades || trades.length === 0) {
                set({
                    metrics: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getDefaultPerformanceMetrics"])()
                });
                return;
            }
            const metrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$trading$2d$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculatePerformanceMetrics"])(trades, initialBalance);
            set({
                metrics
            });
        }
    }));
}),
];

//# sourceMappingURL=src_69abcfaf._.js.map