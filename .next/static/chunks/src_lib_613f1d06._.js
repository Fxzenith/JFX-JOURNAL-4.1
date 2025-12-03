(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/trading-utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateAvgRRRatio",
    ()=>calculateAvgRRRatio,
    "calculateDrawdownOverTime",
    ()=>calculateDrawdownOverTime,
    "calculateEquityCurve",
    ()=>calculateEquityCurve,
    "calculateGrossLoss",
    ()=>calculateGrossLoss,
    "calculateGrossProfit",
    ()=>calculateGrossProfit,
    "calculateMaxDrawdown",
    ()=>calculateMaxDrawdown,
    "calculatePerformanceMetrics",
    ()=>calculatePerformanceMetrics,
    "calculatePnL",
    ()=>calculatePnL,
    "calculateProfitFactor",
    ()=>calculateProfitFactor,
    "calculateRRRatio",
    ()=>calculateRRRatio,
    "calculateSharpeOverTime",
    ()=>calculateSharpeOverTime,
    "calculateSharpeRatio",
    ()=>calculateSharpeRatio,
    "calculateSortinoRatio",
    ()=>calculateSortinoRatio,
    "calculateWinRate",
    ()=>calculateWinRate,
    "commonCurrencyPairs",
    ()=>commonCurrencyPairs,
    "formatCurrency",
    ()=>formatCurrency,
    "formatPercentage",
    ()=>formatPercentage,
    "generateColorFromString",
    ()=>generateColorFromString,
    "getDefaultPerformanceMetrics",
    ()=>getDefaultPerformanceMetrics,
    "getWeeklyPerformance",
    ()=>getWeeklyPerformance,
    "getWeeklyPnlAndDrawdown",
    ()=>getWeeklyPnlAndDrawdown,
    "preprocessTrades",
    ()=>preprocessTrades
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$endOfWeek$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/endOfWeek.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$eachWeekOfInterval$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/eachWeekOfInterval.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/date-fns/format.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$subWeeks$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/date-fns/subWeeks.mjs [app-client] (ecmascript)");
;
;
const commonCurrencyPairs = [
    "EUR/USD",
    "GBP/USD",
    "USD/JPY",
    "USD/CHF",
    "AUD/USD",
    "USD/CAD",
    "NZD/USD",
    "EUR/GBP",
    "EUR/JPY",
    "EUR/CHF",
    "EUR/AUD",
    "EUR/CAD",
    "EUR/NZD",
    "GBP/JPY",
    "GBP/CHF",
    "GBP/AUD",
    "GBP/CAD",
    "GBP/NZD",
    "AUD/JPY",
    "AUD/CAD",
    "AUD/CHF",
    "AUD/NZD",
    "CAD/JPY",
    "CAD/CHF",
    "CHF/JPY",
    "NZD/JPY",
    "NZD/CAD",
    "NZD/CHF",
    "XAU/USD",
    "XAG/USD",
    "BTC/USD",
    "ETH/USD"
];
function generateColorFromString(str) {
    let hash = 0;
    for(let i = 0; i < str.length; i++){
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
    return "#" + "00000".substring(0, 6 - c.length) + c;
}
function calculatePnL(trade) {
    if (trade.pnl !== undefined && trade.pnl !== null) {
        return trade.pnl;
    }
    const { entryPrice, exitPrice, positionSize, direction } = trade;
    const priceDiff = exitPrice - entryPrice;
    const signedDiff = direction === 'long' ? priceDiff : -priceDiff;
    return signedDiff * positionSize;
}
function calculateRRRatio(trade) {
    const { entryPrice, stopLoss, takeProfit, direction } = trade;
    if (!stopLoss || !takeProfit) return null;
    const risk = Math.abs(entryPrice - stopLoss);
    const reward = Math.abs(takeProfit - entryPrice);
    if (direction === 'short') {
        const actualRisk = stopLoss - entryPrice;
        const actualReward = entryPrice - takeProfit;
        return actualRisk > 0 && actualReward > 0 ? actualReward / actualRisk : null;
    }
    return risk > 0 && reward > 0 ? reward / risk : null;
}
function calculateAvgRRRatio(trades) {
    if (!trades) return 0;
    const tradesWithRR = trades.filter((t)=>t.stopLoss && t.takeProfit);
    if (tradesWithRR.length === 0) return 0;
    const totalRR = tradesWithRR.reduce((acc, t)=>{
        const potentialRisk = Math.abs(t.entryPrice - t.stopLoss);
        const potentialReward = Math.abs(t.takeProfit - t.entryPrice);
        if (potentialRisk > 0) {
            return acc + potentialReward / potentialRisk;
        }
        return acc;
    }, 0);
    return totalRR / tradesWithRR.length;
}
function calculateWinRate(trades) {
    if (trades.length === 0) return 0;
    const winningTrades = trades.filter((trade)=>trade.pnl > 0).length;
    return winningTrades / trades.length * 100;
}
function calculateGrossProfit(trades) {
    return trades.filter((trade)=>trade.pnl > 0).reduce((sum, trade)=>sum + trade.pnl, 0);
}
function calculateGrossLoss(trades) {
    return trades.filter((trade)=>trade.pnl < 0).reduce((sum, trade)=>sum + trade.pnl, 0);
}
function calculateProfitFactor(trades) {
    const grossProfit = calculateGrossProfit(trades);
    const grossLoss = Math.abs(calculateGrossLoss(trades));
    if (grossLoss === 0) {
        return grossProfit > 0 ? Infinity : 0;
    }
    return grossProfit / grossLoss;
}
function calculateMaxDrawdown(trades, initialBalance) {
    let peakEquity = initialBalance;
    let maxDrawdown = 0;
    let currentEquity = initialBalance;
    for (const trade of trades){
        currentEquity += trade.pnl;
        if (currentEquity > peakEquity) {
            peakEquity = currentEquity;
        }
        const drawdown = peakEquity > 0 ? (peakEquity - currentEquity) / peakEquity : 0;
        if (drawdown > maxDrawdown) {
            maxDrawdown = drawdown;
        }
    }
    return maxDrawdown * 100; // Return as a percentage
}
function calculateSharpeRatio(pnl) {
    let initialBalance = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 10000;
    if (pnl.length < 2) return 0;
    const returns = pnl.map((p)=>p / initialBalance); // Assuming initial capital for return calc
    const avgReturn = returns.reduce((sum, r)=>sum + r, 0) / returns.length;
    const stdDev = Math.sqrt(returns.map((r)=>Math.pow(r - avgReturn, 2)).reduce((sum, sq)=>sum + sq, 0) / (returns.length - 1));
    return stdDev > 0 ? avgReturn / stdDev : 0;
}
function calculateSortinoRatio(pnl) {
    let initialBalance = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 10000;
    if (pnl.length < 2) return 0;
    const returns = pnl.map((p)=>p / initialBalance); // Assuming initial capital for return calc
    const avgReturn = returns.reduce((sum, r)=>sum + r, 0) / returns.length;
    const negReturns = returns.filter((r)=>r < 0);
    if (negReturns.length === 0) return Infinity;
    const downsideDev = Math.sqrt(negReturns.map((r)=>Math.pow(r, 2)).reduce((sum, sq)=>sum + sq, 0) / negReturns.length);
    return downsideDev > 0 ? avgReturn / downsideDev : 0;
}
function formatCurrency(amount, currency, precision) {
    const finalCurrency = currency || 'USD';
    const finalAmount = amount || 0;
    const symbols = {
        USD: '$',
        ZAR: 'R',
        EUR: '€',
        GBP: '£',
        JPY: '¥',
        AUD: 'A$',
        CAD: 'C$',
        CHF: 'CHF'
    };
    const symbol = symbols[finalCurrency] || finalCurrency;
    const options = precision !== undefined ? {
        minimumFractionDigits: precision,
        maximumFractionDigits: precision
    } : {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    };
    // For values like 1k, 1m etc.
    if (Math.abs(finalAmount) >= 1000000) {
        return "".concat(symbol).concat((finalAmount / 1000000).toFixed(1), "m");
    }
    if (Math.abs(finalAmount) >= 1000) {
        return "".concat(symbol).concat((finalAmount / 1000).toFixed(1), "k");
    }
    const formattedAmount = new Intl.NumberFormat('en-US', options).format(finalAmount);
    return "".concat(symbol).concat(formattedAmount);
}
function formatPercentage(value) {
    return "".concat(value.toFixed(2), "%");
}
function calculateEquityCurve(trades, profile) {
    if (trades.length === 0) return [];
    const sortedTrades = trades.slice().sort((a, b)=>{
        const aTime = a.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? a.dateTime.toMillis() : new Date(a.dateTime).getTime();
        const bTime = b.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? b.dateTime.toMillis() : new Date(b.dateTime).getTime();
        return aTime - bTime;
    });
    const initialBalance = (profile === null || profile === void 0 ? void 0 : profile.accountBalance) || 10000;
    let runningEquity = initialBalance;
    let peak = runningEquity;
    const result = [];
    for (const trade of sortedTrades){
        const pnl = trade.pnl;
        runningEquity += pnl;
        if (runningEquity > peak) peak = runningEquity;
        const drawdown = (peak - runningEquity) / peak * 100;
        const date = trade.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? trade.dateTime.toMillis() : new Date(trade.dateTime).getTime();
        result.push({
            date,
            equity: runningEquity,
            drawdown
        });
    }
    return result;
}
function calculateDrawdownOverTime(trades) {
    const equityData = calculateEquityCurve(trades);
    return equityData.map((d)=>({
            date: d.date,
            drawdownPercent: d.drawdown
        }));
}
function calculateSharpeOverTime(trades) {
    if (trades.length === 0) return [];
    const sortedTrades = trades.slice().sort((a, b)=>{
        const aTime = a.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? a.dateTime.toMillis() : new Date(a.dateTime).getTime();
        const bTime = b.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? b.dateTime.toMillis() : new Date(b.dateTime).getTime();
        return aTime - bTime;
    });
    const result = [];
    for(let i = 1; i <= sortedTrades.length; i++){
        const subset = sortedTrades.slice(0, i);
        const pnls = subset.map((t)=>t.pnl || 0);
        const avgReturn = pnls.reduce((sum, pnl)=>sum + pnl, 0) / pnls.length;
        const variance = pnls.length > 1 ? pnls.reduce((sum, pnl)=>sum + Math.pow(pnl - avgReturn, 2), 0) / (pnls.length - 1) : 0;
        const stdDev = Math.sqrt(variance);
        const sharpe = stdDev > 0 ? avgReturn / stdDev : 0;
        const date = sortedTrades[i - 1].dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? sortedTrades[i - 1].dateTime.toMillis() : new Date(sortedTrades[i - 1].dateTime).getTime();
        result.push({
            date,
            sharpe
        });
    }
    return result;
}
function getWeeklyPerformance(trades) {
    let currency = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 'USD';
    const days = [
        'Mon',
        'Tue',
        'Wed',
        'Thu',
        'Fri'
    ];
    const today = new Date();
    const currentDayOfWeek = today.getDay();
    const startOfWeek = new Date(today);
    const dayOffset = currentDayOfWeek === 0 ? 6 : currentDayOfWeek - 1;
    startOfWeek.setDate(today.getDate() - dayOffset);
    startOfWeek.setHours(0, 0, 0, 0);
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);
    const weeklyTrades = trades.filter((trade)=>{
        const tradeDate = trade.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? trade.dateTime.toDate() : new Date(trade.dateTime);
        return tradeDate >= startOfWeek && tradeDate <= endOfWeek;
    });
    return days.map((day, index)=>{
        const dayIndex = index + 1;
        const dayTrades = weeklyTrades.filter((trade)=>{
            const tradeDate = trade.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? trade.dateTime.toDate() : new Date(trade.dateTime);
            const tradeDayOfWeek = tradeDate.getDay() === 0 ? 7 : tradeDate.getDay();
            return tradeDayOfWeek === dayIndex;
        });
        const totalPnL = dayTrades.reduce((sum, trade)=>sum + (trade.pnl || 0), 0);
        const formattedPnl = formatCurrency(totalPnL, currency);
        return {
            day,
            pnl: formattedPnl,
            trades: dayTrades.length
        };
    });
}
function getWeeklyPnlAndDrawdown(trades, initialBalance) {
    if (!trades || trades.length === 0 || initialBalance === undefined) return [];
    const now = new Date();
    const last12Weeks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$eachWeekOfInterval$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["eachWeekOfInterval"])({
        start: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$subWeeks$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subWeeks"])(now, 11),
        end: now
    }, {
        weekStartsOn: 1
    } // Monday
    );
    return last12Weeks.map((weekStart)=>{
        const weekEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$endOfWeek$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["endOfWeek"])(weekStart, {
            weekStartsOn: 1
        });
        const weeklyTrades = trades.filter((trade)=>{
            const tradeDate = trade.dateTime instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"] ? trade.dateTime.toDate() : new Date(trade.dateTime);
            return tradeDate >= weekStart && tradeDate <= weekEnd;
        });
        const pnl = weeklyTrades.reduce((sum, t)=>sum + (t.pnl || 0), 0);
        const drawdown = calculateMaxDrawdown(weeklyTrades, initialBalance + pnl); // Pass running balance
        return {
            name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$date$2d$fns$2f$format$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["format"])(weekStart, 'MMM d'),
            pnl: pnl,
            drawdown: -drawdown,
            trades: weeklyTrades
        };
    });
}
function getDefaultPerformanceMetrics() {
    return {
        totalTrades: 0,
        totalPnL: 0,
        winRate: 0,
        profitFactor: 0,
        maxDrawdown: 0,
        consecutiveWins: 0,
        consecutiveLosses: 0,
        avgRRRatio: 0,
        grossProfit: 0,
        grossLoss: 0,
        sharpeRatio: 0,
        sortinoRatio: 0,
        tiltScore: 0,
        mindsetDistribution: {},
        adherenceDistribution: {},
        revengeTradingCount: 0,
        fomoCost: 0,
        planAdherenceBenefit: 0,
        adherenceRatio: 0,
        mindsetRatio: 0,
        largestWin: 0,
        largestLoss: 0,
        longShortRatio: {
            longRatio: 0,
            shortRatio: 0,
            longTrades: 0,
            shortTrades: 0
        },
        exitAnalysis: {
            hitSl: 0,
            hitTp: 0,
            manualClose: 0,
            breakeven: 0,
            total: 0
        },
        winLossBySetup: [],
        mistakeFrequency: [],
        performanceByPair: [],
        longAnalysis: {
            winRate: 0,
            pnl: 0,
            wins: 0,
            losses: 0,
            avgTrade: 0,
            avgWin: 0,
            avgLoss: 0
        },
        shortAnalysis: {
            winRate: 0,
            pnl: 0,
            wins: 0,
            losses: 0,
            avgTrade: 0,
            avgWin: 0,
            avgLoss: 0
        },
        netReturn: 0,
        breakevenTrades: 0,
        avgPnlPercentage: 0,
        avgWinPercentage: 0,
        avgLossPercentage: 0,
        jfxScore: 0,
        bestSymbolSum: [
            'N/A',
            {
                pnl: 0
            }
        ],
        worstSymbolSum: [
            'N/A',
            {
                pnl: 0
            }
        ],
        bestSymbolAvg: [
            'N/A',
            {
                avg: 0
            }
        ],
        worstSymbolAvg: [
            'N/A',
            {
                avg: 0
            }
        ],
        numberOfSymbols: 0
    };
}
function preprocessTrades(trades) {
    return trades.map((trade)=>({
            ...trade,
            pnl: calculatePnL(trade)
        }));
}
function calculatePerformanceMetrics(trades, initialBalance) {
    if (!trades || trades.length === 0) {
        return getDefaultPerformanceMetrics();
    }
    const processedTrades = preprocessTrades(trades);
    const startBalance = initialBalance !== null && initialBalance !== void 0 ? initialBalance : 10000;
    const totalTrades = processedTrades.length;
    const pnl = processedTrades.map((t)=>t.pnl || 0);
    const totalPnL = pnl.reduce((a, b)=>a + b, 0);
    const winningTrades = processedTrades.filter((t)=>(t.pnl || 0) > 0);
    const losingTrades = processedTrades.filter((t)=>(t.pnl || 0) < 0);
    const breakevenTrades = processedTrades.filter((t)=>(t.pnl || 0) === 0).length;
    const winRate = totalTrades > 0 ? winningTrades.length / totalTrades * 100 : 0;
    const profitFactor = calculateProfitFactor(processedTrades);
    const maxDrawdown = calculateMaxDrawdown(processedTrades, startBalance);
    const avgRRRatio = calculateAvgRRRatio(processedTrades);
    const sharpeRatio = calculateSharpeRatio(pnl, startBalance);
    const sortinoRatio = calculateSortinoRatio(pnl, startBalance);
    const grossProfit = winningTrades.reduce((acc, t)=>acc + (t.pnl || 0), 0);
    const grossLoss = Math.abs(losingTrades.reduce((acc, t)=>acc + (t.pnl || 0), 0));
    const netReturn = startBalance > 0 ? totalPnL / startBalance * 100 : 0;
    const avgPnl = totalTrades > 0 ? totalPnL / totalTrades : 0;
    const avgPnlPercentage = startBalance > 0 ? avgPnl / startBalance * 100 : 0;
    const avgWin = winningTrades.length > 0 ? grossProfit / winningTrades.length : 0;
    const avgLoss = losingTrades.length > 0 ? grossLoss / losingTrades.length : 0;
    const avgWinPercentage = startBalance > 0 ? avgWin / startBalance * 100 : 0;
    const avgLossPercentage = startBalance > 0 ? avgLoss / startBalance * 100 : 0;
    let consecutiveWins = 0;
    let consecutiveLosses = 0;
    let currentWins = 0;
    let currentLosses = 0;
    for (const trade of processedTrades){
        const pnl = trade.pnl || 0;
        if (pnl > 0) {
            currentWins++;
            currentLosses = 0;
            consecutiveWins = Math.max(consecutiveWins, currentWins);
        } else if (pnl < 0) {
            currentLosses++;
            currentWins = 0;
            consecutiveLosses = Math.max(consecutiveLosses, currentLosses);
        }
    }
    const mindsetDistribution = {};
    processedTrades.forEach((trade)=>{
        const mindset = trade.mindset || 'neutral';
        mindsetDistribution[mindset] = (mindsetDistribution[mindset] || 0) + 1;
    });
    const adherenceDistribution = {};
    processedTrades.forEach((trade)=>{
        const adherence = trade.adherence || 'none';
        adherenceDistribution[adherence] = (adherenceDistribution[adherence] || 0) + 1;
    });
    let revengeTradingCount = 0;
    for(let i = 1; i < processedTrades.length; i++){
        const prevTrade = processedTrades[i - 1];
        const currentTrade = processedTrades[i];
        if ((prevTrade.pnl || 0) < 0 && (currentTrade.pnl || 0) < 0 && Math.abs(currentTrade.positionSize || 0) > Math.abs(prevTrade.positionSize || 0)) {
            revengeTradingCount++;
        }
    }
    const confidentTrades = processedTrades.filter((t)=>t.mindset === 'confident');
    const fomoTrades = processedTrades.filter((t)=>t.mindset === 'fomo');
    const confidentAvg = confidentTrades.length > 0 ? confidentTrades.reduce((sum, t)=>sum + (t.pnl || 0), 0) / confidentTrades.length : 0;
    const fomoAvg = fomoTrades.length > 0 ? fomoTrades.reduce((sum, t)=>sum + (t.pnl || 0), 0) / fomoTrades.length : 0;
    const fomoCost = fomoAvg < confidentAvg ? (confidentAvg - fomoAvg) / confidentAvg * 100 : 0;
    const exactAdherenceTrades = processedTrades.filter((t)=>t.adherence === 'exact');
    const otherAdherenceTrades = processedTrades.filter((t)=>t.adherence !== 'exact');
    const exactAvg = exactAdherenceTrades.length > 0 ? exactAdherenceTrades.reduce((sum, t)=>sum + (t.pnl || 0), 0) / exactAdherenceTrades.length : 0;
    const otherAvg = otherAdherenceTrades.length > 0 ? otherAdherenceTrades.reduce((sum, t)=>sum + (t.pnl || 0), 0) / otherAdherenceTrades.length : 0;
    const planAdherenceBenefit = exactAvg > otherAvg ? (exactAvg - otherAvg) / otherAvg * 100 : 0;
    const adherenceRatio = totalTrades > 0 ? exactAdherenceTrades.length / totalTrades : 0;
    const mindsetRatio = totalTrades > 0 ? confidentTrades.length / totalTrades : 0;
    const largestWin = Math.max(...pnl.filter((p)=>p > 0), 0);
    const largestLoss = Math.min(...pnl.filter((p)=>p < 0), 0);
    const longTrades = processedTrades.filter((t)=>t.direction === 'long');
    const shortTrades = processedTrades.filter((t)=>t.direction === 'short');
    const getAnalysis = (dirTrades)=>{
        if (dirTrades.length === 0) return {
            winRate: 0,
            pnl: 0,
            wins: 0,
            losses: 0,
            avgTrade: 0,
            avgWin: 0,
            avgLoss: 0
        };
        const wins = dirTrades.filter((t)=>(t.pnl || 0) > 0);
        const losses = dirTrades.filter((t)=>(t.pnl || 0) < 0);
        const totalPnl = dirTrades.reduce((sum, t)=>sum + (t.pnl || 0), 0);
        return {
            winRate: wins.length / dirTrades.length * 100,
            pnl: totalPnl,
            wins: wins.length,
            losses: losses.length,
            avgTrade: totalPnl / dirTrades.length,
            avgWin: wins.length > 0 ? wins.reduce((sum, t)=>sum + (t.pnl || 0), 0) / wins.length : 0,
            avgLoss: losses.length > 0 ? losses.reduce((sum, t)=>sum + (t.pnl || 0), 0) / losses.length : 0
        };
    };
    const longAnalysis = getAnalysis(longTrades);
    const shortAnalysis = getAnalysis(shortTrades);
    const longShortRatio = {
        longRatio: totalTrades > 0 ? longTrades.length / totalTrades * 100 : 0,
        shortRatio: totalTrades > 0 ? shortTrades.length / totalTrades * 100 : 0,
        longTrades: longTrades.length,
        shortTrades: shortTrades.length
    };
    const pairPerformance = {};
    processedTrades.forEach((trade)=>{
        const pair = trade.currencyPair || 'Unknown';
        if (!pairPerformance[pair]) {
            pairPerformance[pair] = {
                profit: 0,
                loss: 0,
                net: 0,
                count: 0
            };
        }
        const pnl = trade.pnl || 0;
        if (pnl > 0) {
            pairPerformance[pair].profit += pnl;
        } else {
            pairPerformance[pair].loss += pnl;
        }
        pairPerformance[pair].net += pnl;
        pairPerformance[pair].count++;
    });
    const performanceByPair = Object.entries(pairPerformance).map((param)=>{
        let [symbol, data] = param;
        return {
            symbol,
            ...data
        };
    });
    const symbolStats = Object.entries(pairPerformance).map((param)=>{
        let [symbol, data] = param;
        return {
            symbol,
            pnl: data.net,
            avg: data.net / data.count
        };
    });
    const bestSymbolSum = symbolStats.reduce((best, current)=>current.pnl > best.pnl ? current : best, {
        symbol: 'N/A',
        pnl: -Infinity
    });
    const worstSymbolSum = symbolStats.reduce((worst, current)=>current.pnl < worst.pnl ? current : worst, {
        symbol: 'N/A',
        pnl: Infinity
    });
    const bestSymbolAvg = symbolStats.reduce((best, current)=>current.avg > best.avg ? current : best, {
        symbol: 'N/A',
        avg: -Infinity
    });
    const worstSymbolAvg = symbolStats.reduce((worst, current)=>current.avg < worst.avg ? current : worst, {
        symbol: 'N/A',
        avg: Infinity
    });
    const tiltScore = Math.min(100, Math.max(0, (winRate + adherenceRatio * 100 + mindsetRatio * 100) / 3));
    // JFX Score (EW Score)
    const jfxScore = winRate * 0.4 + profitFactor * 10 + avgRRRatio * 5 - maxDrawdown * 0.5;
    const exitAnalysis = processedTrades.reduce((acc, trade)=>{
        if (trade.outcome === 'breakeven') {
            acc.breakeven++;
        } else if (trade.exitPrice === trade.stopLoss) {
            acc.hitSl++;
        } else if (trade.exitPrice === trade.takeProfit) {
            acc.hitTp++;
        } else {
            acc.manualClose++;
        }
        acc.total++;
        return acc;
    }, {
        hitSl: 0,
        hitTp: 0,
        manualClose: 0,
        breakeven: 0,
        total: 0
    });
    const winLossBySetup = {};
    processedTrades.forEach((trade)=>{
        const setup = trade.tradingStrategy || 'Unspecified';
        if (!winLossBySetup[setup]) {
            winLossBySetup[setup] = {
                wins: 0,
                losses: 0,
                trades: []
            };
        }
        const pnl = trade.pnl || 0;
        if (pnl > 0) {
            winLossBySetup[setup].wins++;
        } else if (pnl < 0) {
            winLossBySetup[setup].losses++;
        }
        winLossBySetup[setup].trades.push(trade);
    });
    const mistakeFrequency = {};
    processedTrades.forEach((trade)=>{
        if (trade.tradingMistake) {
            mistakeFrequency[trade.tradingMistake] = (mistakeFrequency[trade.tradingMistake] || 0) + 1;
        }
    });
    return {
        totalTrades,
        totalPnL,
        winRate,
        profitFactor,
        maxDrawdown,
        consecutiveWins,
        consecutiveLosses,
        avgRRRatio,
        grossProfit,
        grossLoss,
        sharpeRatio,
        sortinoRatio,
        tiltScore,
        mindsetDistribution,
        adherenceDistribution,
        revengeTradingCount,
        fomoCost,
        planAdherenceBenefit,
        adherenceRatio,
        mindsetRatio,
        largestWin,
        largestLoss,
        longShortRatio,
        performanceByPair,
        longAnalysis,
        shortAnalysis,
        exitAnalysis,
        winLossBySetup: Object.entries(winLossBySetup).map((param)=>{
            let [name, data] = param;
            return {
                name,
                ...data
            };
        }),
        mistakeFrequency: Object.entries(mistakeFrequency).map((param)=>{
            let [name, occurrences] = param;
            return {
                name,
                occurrences
            };
        }),
        bestSymbolSum: [
            bestSymbolSum.symbol,
            {
                pnl: bestSymbolSum.pnl
            }
        ],
        worstSymbolSum: [
            worstSymbolSum.symbol,
            {
                pnl: worstSymbolSum.pnl
            }
        ],
        bestSymbolAvg: [
            bestSymbolAvg.symbol,
            {
                avg: bestSymbolAvg.avg
            }
        ],
        worstSymbolAvg: [
            worstSymbolAvg.symbol,
            {
                avg: worstSymbolAvg.avg
            }
        ],
        numberOfSymbols: Object.keys(pairPerformance).length,
        netReturn,
        breakevenTrades,
        avgPnlPercentage,
        avgWinPercentage,
        avgLossPercentage,
        jfxScore: Math.max(0, jfxScore)
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebase/notification-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createNotification",
    ()=>createNotification,
    "deleteNotification",
    ()=>deleteNotification,
    "getUserNotificationsQuery",
    ()=>getUserNotificationsQuery,
    "markAllNotificationsAsRead",
    ()=>markAllNotificationsAsRead,
    "updateNotificationAsRead",
    ()=>updateNotificationAsRead
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
'use client';
;
const notificationConverter = {
    toFirestore (notification) {
        const { id, ...data } = notification;
        return data;
    },
    fromFirestore (snapshot, options) {
        const data = snapshot.data(options);
        return {
            ...data,
            id: snapshot.id
        };
    }
};
const createNotification = async (firestore, userId, notification)=>{
    if (!userId) throw new Error('User ID is required to create a notification.');
    const notificationData = {
        ...notification,
        description: notification.message.substring(0, 100) + (notification.message.length > 100 ? '...' : ''),
        userId,
        createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
        read: false
    };
    const notificationsCollectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'notifications');
    return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])(notificationsCollectionRef, notificationData);
};
const updateNotificationAsRead = async (firestore, userId, notificationId)=>{
    const notificationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'notifications', notificationId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(notificationRef, {
        read: true
    });
};
const markAllNotificationsAsRead = async (firestore, userId)=>{
    const notificationsCollectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'notifications');
    const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])(notificationsCollectionRef, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('read', '==', false));
    const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
    const batch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeBatch"])(firestore);
    querySnapshot.forEach((document)=>{
        batch.update(document.ref, {
            read: true
        });
    });
    await batch.commit();
};
const getUserNotificationsQuery = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'notifications')).withConverter(notificationConverter);
};
const deleteNotification = async (firestore, userId, notificationId)=>{
    const notificationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'notifications', notificationId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])(notificationRef);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/page-titles.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "pageTitles",
    ()=>pageTitles
]);
const pageTitles = {
    '': {
        pageTitle: 'Dashboard',
        pageSubtitle: 'Welcome to your trading dashboard'
    },
    'analytics': {
        pageTitle: 'Analytics',
        pageSubtitle: 'Deep dive into your trading performance'
    },
    'trade-history': {
        pageTitle: 'Trade History',
        pageSubtitle: 'View and manage your trading records'
    },
    'log-trade': {
        pageTitle: 'Log a Trade',
        pageSubtitle: 'Add a new trade to your journal'
    },
    'goals-targets': {
        pageTitle: 'Goals & Targets',
        pageSubtitle: 'Set, track, and manage your trading goals'
    },
    'discipline': {
        pageTitle: 'Trading Discipline',
        pageSubtitle: 'Monitor your trading discipline'
    },
    'notes': {
        pageTitle: 'Notes',
        pageSubtitle: 'Your personal trading knowledge base'
    },
    'calendar': {
        pageTitle: 'Trade Calendar',
        pageSubtitle: 'Visualize your trading activity'
    },
    'charts': {
        pageTitle: 'Advanced Charts',
        pageSubtitle: 'Analyze market data with advanced charting tools'
    },
    'profile': {
        pageTitle: 'User Profile',
        pageSubtitle: 'Manage your profile and settings'
    },
    'annotate': {
        pageTitle: 'Annotate',
        pageSubtitle: 'Draw, highlight, and add notes to your trade screenshots.'
    },
    'admin': {
        pageTitle: 'Admin Portal',
        pageSubtitle: 'Manage users and application data.'
    },
    'tables-diagrams': {
        pageTitle: 'Tables & Diagrams',
        pageSubtitle: 'Create and manage custom tables and diagrams for your trading analysis.'
    },
    'calculators': {
        pageTitle: 'Trading Calculators',
        pageSubtitle: 'A collection of useful trading calculators.'
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/tutorials.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "tutorials",
    ()=>tutorials
]);
const tutorials = {
    'dashboard': {
        id: 'dashboard-overview',
        title: 'Dashboard Overview',
        description: 'Get acquainted with your main trading dashboard.',
        category: 'Getting Started',
        estimatedTime: 2,
        steps: [
            {
                id: 'step-1',
                title: 'Welcome to Your Dashboard',
                content: 'This is your central hub for everything related to your trading journal. Here you can see a high-level overview of your performance.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/dash1/800/600'
            },
            {
                id: 'step-2',
                title: 'Key Metrics',
                content: 'The cards at the top show your most important metrics like Win Rate, Total P/L, and more. Keep an eye on these to gauge your daily performance.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/dash2/800/600'
            },
            {
                id: 'step-3',
                title: 'Weekly Performance',
                content: 'The weekly performance chart gives you a day-by-day breakdown of your P/L for the current week.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/dash3/800/600'
            }
        ]
    },
    'analytics': {
        id: 'analytics-deep-dive',
        title: 'Analytics Deep Dive',
        description: 'Understand how to use the analytics page to find insights.',
        category: 'Analysis',
        estimatedTime: 5,
        steps: [
            {
                id: 'step-1',
                title: 'Filtering Your Data',
                content: 'Use the filters at the top to narrow down your trades by timeframe, currency pair, or strategy. This helps you analyze specific segments of your trading.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/analytics1/800/600'
            },
            {
                id: 'step-2',
                title: 'Performance Overview',
                content: 'This section shows high-level metrics like Net Return, Winrate, and your JFX Score, which is a proprietary score of your overall performance.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/analytics2/800/600'
            },
            {
                id: 'step-3',
                title: 'Equity Curve',
                content: 'The Equity Curve visualizes your account balance over time. An upward sloping curve indicates consistent profitability.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/analytics3/800/600'
            },
            {
                id: 'step-4',
                title: 'Symbol & Directional Analysis',
                content: 'This area breaks down your performance by currency pair and whether you went long or short. It helps you find which pairs and directions you trade best.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/analytics4/800/600'
            }
        ]
    },
    'log-trade': {
        id: 'logging-trades',
        title: 'How to Log a Trade',
        description: 'Learn the best practices for logging your trades effectively.',
        category: 'Core Skills',
        estimatedTime: 3,
        steps: [
            {
                id: 'step-1',
                title: 'Fill in the Details',
                content: 'The form is split into four steps. Start by filling in the basic info. The more detail you provide, the better the AI insights will be.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/logtrade1/800/600'
            },
            {
                id: 'step-2',
                title: 'Analysis and Review',
                content: 'The final step is crucial. Reflect on your mindset and how well you followed your plan. This is key for improving discipline.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/logtrade2/800/600'
            },
            {
                id: 'step-3',
                title: 'Use the AI Importer',
                content: "Have a screenshot of your trades from MT4/5? Use the 'AI Importer' button to automatically extract and log them.",
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/logtrade3/800/600'
            }
        ]
    },
    'trade-history': {
        id: 'trade-history-nav',
        title: 'Navigating Your Trade History',
        description: 'Learn how to efficiently review and manage your past trades.',
        category: 'Core Skills',
        estimatedTime: 2,
        steps: [
            {
                id: 'step1',
                title: 'Filtering and Searching',
                content: 'Use the search bar and filters to quickly find specific trades. You can filter by outcome (win/loss) or by the trading strategy you used.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/history1/800/600'
            },
            {
                id: 'step2',
                title: 'Viewing Trade Details',
                content: 'Click on any trade in the list to open a detailed view. This side panel shows all the information you logged, including your notes and psychological state.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/history2/800/600'
            },
            {
                id: 'step3',
                title: 'Bulk Actions',
                content: 'Use the checkboxes to select multiple trades. You can then delete them or mark them for review all at once.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/history3/800/600'
            }
        ]
    },
    'charts': {
        id: 'charts-tutorial',
        title: 'Using Advanced Charts',
        description: 'Leverage charting tools and your own rules to make better decisions.',
        category: 'Tools',
        estimatedTime: 3,
        steps: [
            {
                id: 'step1',
                title: 'Live Market Data',
                content: 'This page features a TradingView widget with live market data. You can use all of TradingView\'s drawing tools and indicators here.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/charts1/800/600'
            },
            {
                id: 'step2',
                title: 'Your Trading Rules',
                content: 'Toggle "Show My Rules" to see a list of the active trading rules you\'ve created in the "Notes & Rules" section. This keeps your plan front and center.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/charts2/800/600'
            },
            {
                id: 'step3',
                title: 'Pre-Trade Checklist',
                content: 'Before entering a trade, run your pre-trade checklist. This ensures you have confirmed all the conditions of your trading plan.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/charts3/800/600'
            }
        ]
    },
    'ai-insights': {
        id: 'ai-insights-tutorial',
        title: 'Unlocking AI Insights',
        description: 'Discover how to use AI to get a deeper understanding of your trading habits.',
        category: 'AI Features',
        estimatedTime: 2,
        steps: [
            {
                id: 'step1',
                title: 'Generate Analysis',
                content: 'Click the "Analyze My Journal" button. The AI will read through all your logged trades to find patterns.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/ai1/800/600'
            },
            {
                id: 'step2',
                title: 'Review Your Report',
                content: 'The AI provides a detailed report covering your strengths, weaknesses, and an overall assessment. It also gives you specific, actionable steps for improvement.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/ai2/800/600'
            },
            {
                id: 'step3',
                title: 'Simple vs. Deep',
                content: 'Use the toggle to switch between a quick, high-level summary (Simple) and a more comprehensive report (Deep).',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/ai3/800/600'
            }
        ]
    },
    'notes-rules': {
        id: 'notes-rules-tutorial',
        title: 'Building Your Knowledge Base',
        description: 'Organize your trading plan, rules, and observations.',
        category: 'Core Skills',
        estimatedTime: 4,
        steps: [
            {
                id: 'step1',
                title: 'Different Note Types',
                content: 'You can create Notes, Rules, Checklists, or Observations. Use the filter tabs to switch between them.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/notes1/800/600'
            },
            {
                id: 'step2',
                title: 'Making Rules Active',
                content: 'When you create a Rule or Checklist, you can mark it as "active". Active rules and checklists will appear on the Charts page to guide your trading.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/notes2/800/600'
            },
            {
                id: 'step3',
                title: 'Diagram Your Rules',
                content: 'Switch to the "Diagrams" tab to create visual flowcharts of your trading rules using Mermaid syntax. You can even use AI to generate them from a text prompt.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/notes3/800/600'
            },
            {
                id: 'step4',
                title: 'Create Data Tables',
                content: 'The "Tables" tab lets you create structured tables to organize any kind of data, like correlation matrices or backtesting results.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/notes4/800/600'
            }
        ]
    },
    'annotate': {
        id: 'annotate-tutorial',
        title: 'Annotating Your Charts',
        description: 'Mark up your trade screenshots to analyze your execution.',
        category: 'Tools',
        estimatedTime: 3,
        steps: [
            {
                id: 'step1',
                title: 'Load an Image',
                content: 'Click the image icon in the toolbar to upload a chart screenshot. You can also load previously saved annotations.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/anno1/800/600'
            },
            {
                id: 'step2',
                title: 'Use the Toolbar',
                content: 'The toolbar contains tools to draw shapes, lines, arrows, and text. Use the "select" tool to move, resize, or delete objects.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/anno2/800/600'
            },
            {
                id: 'step3',
                title: 'Save and Export',
                content: 'You can save your annotated chart to your account to review later, or export it as a PNG image to share.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/anno3/800/600'
            }
        ]
    },
    'discipline': {
        id: 'discipline-tutorial',
        title: 'Mastering Trading Discipline',
        description: 'Use these tools to monitor and improve your trading psychology and discipline.',
        category: 'Analysis',
        estimatedTime: 3,
        steps: [
            {
                id: 'step1',
                title: 'The Tilt Score',
                content: 'Your Tilt Score is a measure of your emotional discipline, based on your mindset and adherence ratings. A higher score is better!',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/disc1/800/600'
            },
            {
                id: 'step2',
                title: 'Key Insights & Warnings',
                content: 'The AI automatically detects patterns like revenge trading or FOMO and calculates their financial impact. Pay close attention to these warnings.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/disc2/800/600'
            },
            {
                id: 'step3',
                title: 'P/L by Mindset',
                content: 'These charts show you how much you profit or lose when you trade with a certain mindset (e.g., confident vs. anxious). This helps you understand which emotional states are costing you money.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/disc3/800/600'
            }
        ]
    },
    'goals-targets': {
        id: 'goals-targets-tutorial',
        title: 'Setting and Tracking Goals',
        description: 'Define what you want to achieve and track your progress.',
        category: 'Core Skills',
        estimatedTime: 2,
        steps: [
            {
                id: 'step1',
                title: 'Create a New Goal',
                content: 'Click "New Goal" and define your target. This can be a specific P/L amount you want to reach.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/goals1/800/600'
            },
            {
                id: 'step2',
                title: 'Activate Your Goal',
                content: 'You can have multiple goals, but only one can be "active" at a time. Your dashboard will track your progress towards your active goal automatically.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/goals2/800/600'
            },
            {
                id: 'step3',
                title: 'Link to a Strategy',
                content: 'You can optionally link a goal to a specific trading strategy to see how well that strategy is contributing to your target.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/goals3/800/600'
            }
        ]
    },
    'calendar': {
        id: 'calendar-tutorial',
        title: 'Using the Trade Calendar',
        description: 'Visualize your trading activity over time.',
        category: 'Analysis',
        estimatedTime: 1,
        steps: [
            {
                id: 'step1',
                title: 'At a Glance',
                content: 'The calendar colors each day based on your performance: green for profitable days, red for losing days. This gives you a quick visual summary of your month.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/cal1/800/600'
            },
            {
                id: 'step2',
                title: 'Daily Summary',
                content: 'Each day shows your total net P/L and the number of trades you took. This helps you identify patterns, like over-trading on losing days.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/cal2/800/600'
            }
        ]
    },
    'profile': {
        id: 'profile-tutorial',
        title: 'Managing Your Profile',
        description: 'Configure your account and preferences.',
        category: 'Getting Started',
        estimatedTime: 2,
        steps: [
            {
                id: 'step1',
                title: 'Personal and Trading Info',
                content: 'Set your name, avatar, and starting account balance here. You can lock your trading settings to prevent accidental changes.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/prof1/800/600'
            },
            {
                id: 'step2',
                title: 'AI Usage',
                content: 'This section shows how many AI credits you have for the day. Credits are used for features like the AI Importer and AI Insights.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/prof2/800/600'
            },
            {
                id: 'step3',
                title: 'Notification Preferences',
                content: 'Customize which notifications you want to receive, such as trade alerts or weekly performance summaries.',
                type: 'info',
                imageUrl: 'https://picsum.photos/seed/prof3/800/600'
            }
        ]
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebase/converters.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "noteConverter",
    ()=>noteConverter,
    "tableConverter",
    ()=>tableConverter,
    "tradeConverter",
    ()=>tradeConverter,
    "userProfileConverter",
    ()=>userProfileConverter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
;
const toDate = (timestamp)=>{
    if (timestamp instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"]) {
        return timestamp.toDate();
    }
    if (typeof timestamp === 'string') {
        return new Date(timestamp);
    }
    return undefined;
};
const userProfileConverter = {
    toFirestore (profile) {
        const { uid, ...data } = profile;
        return data;
    },
    fromFirestore (snapshot, options) {
        const data = snapshot.data(options);
        return {
            uid: snapshot.id,
            email: data.email,
            displayName: data.displayName,
            photoURL: data.photoURL,
            username: data.username,
            country: data.country,
            currency: data.currency,
            accountBalance: data.accountBalance,
            defaultSymbol: data.defaultSymbol,
            tradingPlan: data.tradingPlan,
            riskManagementStrategy: data.riskManagementStrategy,
            hasCompletedOnboarding: data.hasCompletedOnboarding,
            hasCompletedAnalyticsTour: data.hasCompletedAnalyticsTour,
            hasCompletedDashboardTour: data.hasCompletedDashboardTour,
            hasCompletedJournalTour: data.hasCompletedJournalTour,
            hasCompletedBacktestingTour: data.hasCompletedBacktestingTour,
            hasCompletedSettingsTour: data.hasCompletedSettingsTour,
            analyticsLayout: data.analyticsLayout,
            achievements: data.achievements,
            lastLogin: toDate(data.lastLogin),
            plan: data.plan,
            createdAt: toDate(data.createdAt),
            updatedAt: toDate(data.updatedAt),
            aiCreditsLastRefill: toDate(data.aiCreditsLastRefill)
        };
    }
};
const tradeConverter = {
    toFirestore (trade) {
        const { id, ...data } = trade;
        return data;
    },
    fromFirestore (snapshot, options) {
        const data = snapshot.data(options);
        return {
            ...data,
            id: snapshot.id,
            dateTime: toDate(data.dateTime),
            createdAt: toDate(data.createdAt),
            updatedAt: toDate(data.updatedAt)
        };
    }
};
const noteConverter = {
    toFirestore (note) {
        const { id, ...data } = note;
        return data;
    },
    fromFirestore (snapshot, options) {
        const data = snapshot.data(options);
        return {
            ...data,
            id: snapshot.id,
            createdAt: toDate(data.createdAt),
            updatedAt: toDate(data.updatedAt)
        };
    }
};
const tableConverter = {
    toFirestore (table) {
        const { id, ...data } = table;
        // We don't want to save Date objects directly, convert to Timestamps or strings
        return {
            ...data,
            createdAt: table.createdAt ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"].fromDate(new Date(table.createdAt)) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
        };
    },
    fromFirestore (snapshot, options) {
        const data = snapshot.data(options);
        return {
            ...data,
            id: snapshot.id,
            createdAt: data.createdAt ? data.createdAt.toDate() : new Date(),
            updatedAt: data.updatedAt ? data.updatedAt.toDate() : new Date()
        };
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/types.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "accountEventSchema",
    ()=>accountEventSchema,
    "announcementSchema",
    ()=>announcementSchema,
    "feedbackSchema",
    ()=>feedbackSchema,
    "noteSchema",
    ()=>noteSchema,
    "tradeSchema",
    ()=>tradeSchema,
    "userProfileSchema",
    ()=>userProfileSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v3/external.js [app-client] (ecmascript) <export * as z>");
;
const tradeSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    pair: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Currency pair is required'),
    date: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    time: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    session: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    direction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'Long',
        'Short'
    ]),
    entryPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().positive('Entry price must be positive'),
    exitPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().positive('Exit price must be positive').optional(),
    stopLoss: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    takeProfit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    result: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'Win',
        'Loss',
        'BE',
        'Pending'
    ]),
    pnl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    rr: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional(),
    rating: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0).max(5).optional(),
    emotions: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional(),
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    exitComment: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    planAdherence: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'Followed Exactly',
        'Minor Deviation',
        'Major Deviation',
        'No Plan'
    ]),
    tradingMistake: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    mindset: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    tags: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional(),
    voiceMemoUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().nullable().optional(),
    beforeScreenshot: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().nullable().optional(),
    afterScreenshot: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().nullable().optional(),
    createdAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].any().optional(),
    updatedAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].any().optional(),
    entryTimestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].any().optional(),
    exitTimestamp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].any().optional(),
    userId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
const noteSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Title is required'),
    content: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Content is required'),
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'rule',
        'checklist',
        'note',
        'observation'
    ]),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean(),
    tags: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional(),
    linkedRules: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string()).optional()
});
const userProfileSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    accountBalance: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().min(0),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Currency is required'),
    country: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Country is required'),
    lastLogin: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].any().optional()
});
const accountEventSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'DEPOSIT',
        'WITHDRAWAL',
        'BONUS',
        'DIVIDEND',
        'OTHER'
    ]),
    amount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number(),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Currency is required'),
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional()
});
const announcementSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Title is required."),
    content: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, "Content is required."),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'draft',
        'published'
    ]),
    publishDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].date()
});
const feedbackSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    userId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string(),
    userEmail: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().email(),
    type: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'bug',
        'suggestion',
        'other'
    ]),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(5, "Title must be at least 5 characters.").max(100, "Title must be at most 100 characters."),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(20, "Description must be at least 20 characters.").max(1000, "Description must be at most 1000 characters."),
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
        'pending',
        'resolved',
        'ignored'
    ])
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebase/firestore-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addInitialAccountEvent",
    ()=>addInitialAccountEvent,
    "createCollaborationSession",
    ()=>createCollaborationSession,
    "createNote",
    ()=>createNote,
    "deleteAnnotation",
    ()=>deleteAnnotation,
    "deleteNote",
    ()=>deleteNote,
    "getChecklists",
    ()=>getChecklists,
    "getCollaborationSession",
    ()=>getCollaborationSession,
    "getRules",
    ()=>getRules,
    "getUserAccountEvents",
    ()=>getUserAccountEvents,
    "getUserAnnotations",
    ()=>getUserAnnotations,
    "getUserAnnotationsQuery",
    ()=>getUserAnnotationsQuery,
    "getUserNotesQuery",
    ()=>getUserNotesQuery,
    "getUserProfile",
    ()=>getUserProfile,
    "getUserProfileDocRef",
    ()=>getUserProfileDocRef,
    "getUserTrades",
    ()=>getUserTrades,
    "getUserTradesQuery",
    ()=>getUserTradesQuery,
    "pinNote",
    ()=>pinNote,
    "saveAnnotation",
    ()=>saveAnnotation,
    "timeframes",
    ()=>timeframes,
    "unpinNote",
    ()=>unpinNote,
    "updateAnnotation",
    ()=>updateAnnotation,
    "updateCollaborationSession",
    ()=>updateCollaborationSession,
    "updateNote",
    ()=>updateNote,
    "updateUserProfile",
    ()=>updateUserProfile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm2017.js [app-client] (ecmascript)");
;
;
;
const timeframes = {
    ALL: Infinity,
    '1D': 86400000,
    '7D': 604800000,
    '1M': 2592000000,
    '3M': 7776000000,
    '1Y': 31536000000
};
// Firestore data converter for the Note type
const noteConverter = {
    toFirestore: (note)=>{
        const { id, ...data } = note;
        return data;
    },
    fromFirestore: (snapshot)=>{
        var _data_createdAt, _data_updatedAt;
        const data = snapshot.data();
        return {
            id: snapshot.id,
            ...data,
            createdAt: (_data_createdAt = data.createdAt) === null || _data_createdAt === void 0 ? void 0 : _data_createdAt.toDate(),
            updatedAt: (_data_updatedAt = data.updatedAt) === null || _data_updatedAt === void 0 ? void 0 : _data_updatedAt.toDate()
        };
    }
};
const annotationConverter = {
    toFirestore: (annotation)=>{
        const { id, ...data } = annotation;
        return data;
    },
    fromFirestore: (snapshot)=>{
        var _data_createdAt, _data_updatedAt;
        const data = snapshot.data();
        // Convert Firestore Timestamps to JS Date objects
        return {
            id: snapshot.id,
            ...data,
            createdAt: (_data_createdAt = data.createdAt) === null || _data_createdAt === void 0 ? void 0 : _data_createdAt.toDate(),
            updatedAt: (_data_updatedAt = data.updatedAt) === null || _data_updatedAt === void 0 ? void 0 : _data_updatedAt.toDate()
        };
    }
};
const tradeConverter = {
    toFirestore (trade) {
        const { id, ...data } = trade;
        return data;
    },
    fromFirestore (snapshot) {
        const data = snapshot.data();
        return {
            ...data,
            id: snapshot.id
        };
    }
};
const userProfileConverter = {
    toFirestore (profile) {
        const { uid, ...data } = profile;
        return data;
    },
    fromFirestore (snapshot) {
        const data = snapshot.data();
        return {
            ...data,
            uid: snapshot.id,
            plan: 'premium'
        };
    }
};
const getUserTradesQuery = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'trades')).withConverter(tradeConverter);
};
const getUserProfileDocRef = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId).withConverter(userProfileConverter);
};
const getUserNotesQuery = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'notes')).withConverter(noteConverter);
};
const addInitialAccountEvent = async (firestore, userId, balance, currency, country, fullName)=>{
    try {
        const eventData = {
            type: 'DEPOSIT',
            amount: balance,
            currency: currency,
            timestamp: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
            notes: 'Initial account funding.'
        };
        const validatedEvent = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["accountEventSchema"].omit({
            timestamp: true
        }).parse(eventData);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'accountEvents'), validatedEvent);
        const userProfileUpdate = {
            fullName: fullName,
            currency: currency,
            accountBalance: balance,
            country: country
        };
        const validatedUpdate = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["userProfileSchema"].partial().parse(userProfileUpdate);
        const userProfileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId);
        const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(userProfileRef);
        if (docSnap.exists()) {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(userProfileRef, validatedUpdate);
        } else {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])(userProfileRef, validatedUpdate, {
                merge: true
            });
        }
    } catch (error) {
        console.error('Error setting up initial account balance:', error);
        throw error;
    }
};
const getUserProfile = async (firestore, userId)=>{
    try {
        const userProfileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId);
        const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(userProfileRef);
        if (docSnap.exists()) {
            return {
                uid: userId,
                ...docSnap.data()
            };
        }
        return null;
    } catch (error) {
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FirebaseError"] && error.code === 'permission-denied') {
            console.warn('Permission denied while fetching user profile. This can happen if the user is new.');
            return null;
        }
        console.error('Error getting user profile:', error);
        throw error;
    }
};
const getUserAccountEvents = async (firestore, userId)=>{
    try {
        const eventsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'accountEvents'));
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(eventsQuery);
        return snapshot.docs.map((doc)=>({
                id: doc.id,
                ...doc.data()
            }));
    } catch (error) {
        console.error('Error getting account events:', error);
        return [];
    }
};
const getUserTrades = async (firestore, userId)=>{
    try {
        const tradesQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'trades'));
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(tradesQuery);
        return snapshot.docs.map((doc)=>({
                id: doc.id,
                ...doc.data()
            }));
    } catch (error) {
        console.error('Error getting trades:', error);
        return [];
    }
};
const getRules = async (firestore, userId)=>{
    try {
        const notesQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'notes'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('type', '==', 'rule')).withConverter(noteConverter);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(notesQuery);
        return snapshot.docs.map((doc)=>doc.data());
    } catch (error) {
        console.error('Error getting rules:', error);
        return [];
    }
};
const getChecklists = async (firestore, userId)=>{
    try {
        const notesQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'notes'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('type', '==', 'checklist')).withConverter(noteConverter);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(notesQuery);
        return snapshot.docs.map((doc)=>doc.data());
    } catch (error) {
        console.error('Error getting checklists:', error);
        return [];
    }
};
const createNote = async (firestore, userId, noteData)=>{
    try {
        const data = {
            ...noteData
        };
        const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'notes'), data);
        return docRef.id;
    } catch (error) {
        console.error('Error creating note:', error);
        throw error;
    }
};
const updateNote = async (firestore, userId, noteId, noteData)=>{
    try {
        const data = {
            ...noteData
        };
        const noteRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'notes', noteId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(noteRef, data);
    } catch (error) {
        console.error('Error updating note:', error);
        throw error;
    }
};
const deleteNote = async (firestore, userId, noteId)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'notes', noteId));
    } catch (error) {
        console.error('Error deleting note:', error);
        throw error;
    }
};
const pinNote = async (firestore, userId, noteId)=>{
    try {
        const noteRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'notes', noteId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(noteRef, {
            isPinned: true
        });
    } catch (error) {
        console.error('Error pinning note:', error);
        throw error;
    }
};
const unpinNote = async (firestore, userId, noteId)=>{
    try {
        const noteRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'notes', noteId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(noteRef, {
            isPinned: false
        });
    } catch (error) {
        console.error('Error unpinning note:', error);
        throw error;
    }
};
const getUserAnnotationsQuery = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'annotations')).withConverter(annotationConverter);
};
const saveAnnotation = async (firestore, userId, annotationData)=>{
    try {
        const data = {
            ...annotationData,
            userId,
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
        };
        const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'annotations'), data);
        return docRef.id;
    } catch (error) {
        console.error('Error saving annotation:', error);
        throw error;
    }
};
const updateAnnotation = async (firestore, userId, annotationId, annotationData)=>{
    try {
        const data = {
            ...annotationData,
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
        };
        const annotationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'annotations', annotationId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(annotationRef, data);
    } catch (error) {
        console.error('Error updating annotation:', error);
        throw error;
    }
};
const deleteAnnotation = async (firestore, userId, annotationId)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'annotations', annotationId));
    } catch (error) {
        console.error('Error deleting annotation:', error);
        throw error;
    }
};
const getUserAnnotations = async (firestore, userId)=>{
    try {
        const annotationsQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'annotations')).withConverter(annotationConverter);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(annotationsQuery);
        return snapshot.docs.map((doc)=>doc.data());
    } catch (error) {
        console.error('Error getting annotations:', error);
        return [];
    }
};
const updateUserProfile = async (firestore, userId, data)=>{
    try {
        const userProfileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(userProfileRef, data);
    } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
    }
};
const createCollaborationSession = async (firestore, ownerId, initialCanvasData)=>{
    const sessionRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'collaborationSessions'), {
        ownerId,
        participants: [
            ownerId
        ],
        canvasData: initialCanvasData,
        createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
    return sessionRef.id;
};
const getCollaborationSession = async (firestore, sessionId, onUpdate)=>{
    const sessionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'collaborationSessions', sessionId);
    const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onSnapshot"])(sessionRef, (docSnap)=>{
        if (docSnap.exists()) {
            onUpdate(docSnap.data());
        } else {
            console.error('Collaboration session not found.');
        }
    });
    return unsubscribe;
};
const updateCollaborationSession = async (firestore, sessionId, data)=>{
    const sessionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'collaborationSessions', sessionId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(sessionRef, data);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebase/trading-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createFeedback",
    ()=>createFeedback,
    "createNote",
    ()=>createNote,
    "createTrade",
    ()=>createTrade,
    "deleteNote",
    ()=>deleteNote,
    "deleteTrade",
    ()=>deleteTrade,
    "getUserNotesQuery",
    ()=>getUserNotesQuery,
    "getUserProfileDocRef",
    ()=>getUserProfileDocRef,
    "getUserTradeDocRef",
    ()=>getUserTradeDocRef,
    "getUserTradesQuery",
    ()=>getUserTradesQuery,
    "updateNote",
    ()=>updateNote,
    "updateTrade",
    ()=>updateTrade,
    "updateUserProfile",
    ()=>updateUserProfile,
    "updateUserProfileAvatar",
    ()=>updateUserProfileAvatar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/types.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/converters.ts [app-client] (ecmascript)");
;
;
;
const getUserTradesQuery = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'trades'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('userId', '==', userId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])('dateTime', 'desc')).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tradeConverter"]);
};
const getUserTradeDocRef = (firestore, tradeId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'trades', tradeId).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tradeConverter"]);
};
const getUserProfileDocRef = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["userProfileConverter"]);
};
const getUserNotesQuery = (firestore, userId)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'notes'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('userId', '==', userId)).withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noteConverter"]);
};
const createTrade = async (firestore, userId, tradeData)=>{
    const validatedTrade = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tradeSchema"].parse({
        ...tradeData,
        userId
    });
    const tradesCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'trades');
    const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])(tradesCollection, {
        ...validatedTrade,
        createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
    return docRef.id;
};
const updateTrade = async (firestore, tradeId, tradeData)=>{
    const tradeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'trades', tradeId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(tradeRef, {
        ...tradeData,
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
};
const deleteTrade = async (firestore, tradeId)=>{
    const tradeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'trades', tradeId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])(tradeRef);
};
const createNote = async (firestore, userId, noteData)=>{
    const validatedNote = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["noteSchema"].parse({
        ...noteData,
        userId
    });
    const notesCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'notes');
    const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])(notesCollection, {
        ...validatedNote,
        createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
    return docRef.id;
};
const updateNote = async (firestore, noteId, noteData)=>{
    const noteRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'notes', noteId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(noteRef, {
        ...noteData,
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
};
const deleteNote = async (firestore, noteId)=>{
    const noteRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'notes', noteId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])(noteRef);
};
const updateUserProfile = async (firestore, userId, profileData)=>{
    const profileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId);
    const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(profileRef);
    if (docSnap.exists()) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(profileRef, {
            ...profileData,
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
        });
    } else {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])(profileRef, {
            ...profileData,
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
        }, {
            merge: true
        });
    }
};
const updateUserProfileAvatar = async (firestore, userId, photoURL)=>{
    await updateUserProfile(firestore, userId, {
        photoURL
    });
};
const createFeedback = async (firestore, feedbackData)=>{
    const validatedFeedback = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["feedbackSchema"].parse(feedbackData);
    const feedbackCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'feedback');
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])(feedbackCollection, {
        ...validatedFeedback,
        createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebase/auth-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "logout",
    ()=>logout,
    "signInWithEmail",
    ()=>signInWithEmail,
    "signInWithGoogle",
    ()=>signInWithGoogle,
    "signUpWithEmail",
    ()=>signUpWithEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/firebase/node_modules/@firebase/auth/dist/esm2017/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
;
;
const googleProvider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GoogleAuthProvider"]();
const isMobileDevice = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};
const signUpWithEmail = async (auth, db, email, password, displayName)=>{
    try {
        const userCredential = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createUserWithEmailAndPassword"])(auth, email, password);
        const user = userCredential.user;
        const isMobile = isMobileDevice();
        // Create a user profile in Firestore
        const userProfileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(db, 'users', user.uid);
        const newUserProfile = {
            email: user.email,
            displayName: displayName,
            photoURL: user.photoURL || "https://api.dicebear.com/7.x/bottts/svg?seed=".concat(user.uid),
            createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
            lastLogin: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
            accountBalance: 0,
            currency: 'USD',
            plan: 'premium',
            preferences: {
                darkMode: false,
                tradeAlerts: true,
                weeklySummary: true,
                aiInsights: false,
                fontSize: isMobile ? 12 : 16
            }
        };
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])(userProfileRef, newUserProfile);
        return {
            user,
            isNewUser: true
        };
    } catch (error) {
        console.error("Error signing up:", error);
        throw error;
    }
};
const signInWithEmail = async (auth, db, email, password)=>{
    try {
        const userCredential = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signInWithEmailAndPassword"])(auth, email, password);
        const user = userCredential.user;
        const userProfileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(db, 'users', user.uid);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(userProfileRef, {
            lastLogin: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
        });
        return userCredential.user;
    } catch (error) {
        console.error("Error signing in:", error);
        throw error;
    }
};
const signInWithGoogle = async (auth, db)=>{
    try {
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signInWithPopup"])(auth, googleProvider);
        const user = result.user;
        const isMobile = isMobileDevice();
        const userProfileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(db, 'users', user.uid);
        const docSnap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(userProfileRef);
        let isNewUser = false;
        if (!docSnap.exists()) {
            isNewUser = true;
            const newUserProfile = {
                email: user.email,
                displayName: user.displayName || 'Google User',
                photoURL: user.photoURL || "https://api.dicebear.com/7.x/bottts/svg?seed=".concat(user.uid),
                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                lastLogin: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                accountBalance: 0,
                currency: 'USD',
                plan: 'premium',
                preferences: {
                    darkMode: false,
                    tradeAlerts: true,
                    weeklySummary: true,
                    aiInsights: false,
                    fontSize: isMobile ? 12 : 16
                }
            };
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])(userProfileRef, newUserProfile);
        } else {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(userProfileRef, {
                lastLogin: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
            });
        }
        return {
            user,
            isNewUser
        };
    } catch (error) {
        console.error("Error with Google sign-in:", error);
        throw error;
    }
};
const logout = async (auth)=>{
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(auth);
    } catch (error) {
        console.error("Error signing out:", error);
        throw error;
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/tour-steps.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyticsTourSteps",
    ()=>analyticsTourSteps,
    "backtestingTourSteps",
    ()=>backtestingTourSteps,
    "dashboardTourSteps",
    ()=>dashboardTourSteps,
    "journalTourSteps",
    ()=>journalTourSteps,
    "settingsTourSteps",
    ()=>settingsTourSteps
]);
const analyticsTourSteps = [
    {
        target: '.add-widget-button',
        content: "Welcome to your new customizable dashboard! Click here to add your first widget and start building your layout.",
        disableBeacon: true
    },
    {
        target: '.edit-layout-button',
        content: 'You can always customize your dashboard layout by clicking here.',
        disableBeacon: true
    },
    {
        target: '.reset-layout-button',
        content: 'This button will reset your layout to the default configuration.'
    },
    {
        target: '.save-layout-button',
        content: 'Once you are happy with your layout, save it here.'
    },
    {
        target: '.drag-handle',
        content: 'You can move widgets around by dragging them from the header.'
    },
    {
        target: '.react-resizable-handle',
        content: 'You can resize widgets by dragging this handle.'
    }
];
const dashboardTourSteps = [
    {
        target: '.dashboard-welcome',
        content: 'Welcome to your dashboard! This is your command center for your trading journey.',
        disableBeacon: true
    },
    {
        target: '.key-metrics',
        content: 'Here you can see your key performance indicators at a glance.'
    },
    {
        target: '.recent-trades',
        content: 'Your most recent trades are displayed here for quick review.'
    },
    {
        target: '.add-trade-button',
        content: 'Click here to add a new trade to your journal.'
    }
];
const journalTourSteps = [
    {
        target: '.journal-welcome',
        content: 'This is your trading journal. Keep a detailed record of your trades to learn and improve.',
        disableBeacon: true
    },
    {
        target: '.journal-filters',
        content: 'Filter your trades by date, symbol, strategy, and more.'
    },
    {
        target: '.trade-list',
        content: 'Your trades are listed here. Click on a trade to view its details.'
    },
    {
        target: '.add-trade-button',
        content: 'Click here to add a new trade.'
    }
];
const backtestingTourSteps = [
    {
        target: '.backtesting-welcome',
        content: 'Welcome to the backtesting terminal. Test your trading strategies against historical data.',
        disableBeacon: true
    },
    {
        target: '.new-session-button',
        content: 'Click here to start a new backtesting session.'
    },
    {
        target: '.session-list',
        content: 'Your previous backtesting sessions are listed here.'
    }
];
const settingsTourSteps = [
    {
        target: '.settings-welcome',
        content: 'This is the settings page. Customize your profile and application settings here.',
        disableBeacon: true
    },
    {
        target: '.profile-settings',
        content: 'Update your personal information and account settings.'
    },
    {
        target: '.application-settings',
        content: 'Customize the application to your preferences.'
    },
    {
        target: '.save-settings-button',
        content: "Don't forget to save your changes."
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/analytics-widgets.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ANALYTICS_WIDGET_MAP",
    ()=>ANALYTICS_WIDGET_MAP
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$EquityChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/EquityChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$DrawdownChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/DrawdownChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$LargestWinLoss$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/LargestWinLoss.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$LongShortRatio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/LongShortRatio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinRateChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/WinRateChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$NetReturnCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/NetReturnCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinrateCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/WinrateCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$AvgPnlCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/AvgPnlCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$JfxScoreCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/JfxScoreCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$SymbolPerformance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/SymbolPerformance.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$ExitAnalysisChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/ExitAnalysisChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinLossBySetupChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/WinLossBySetupChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WeeklyPnlVsDrawdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/WeeklyPnlVsDrawdown.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$PerformanceByPair$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/PerformanceByPair.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$TradingMistakesChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/TradingMistakesChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinLossBySetupLineChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/analytics/WinLossBySetupLineChart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-no-axes-column.js [app-client] (ecmascript) <export default as BarChart2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chart-line.js [app-client] (ecmascript) <export default as LineChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/tooltip.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$DailyBiasWidget$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/DailyBiasWidget.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const WinLossBySetupComponent = (param)=>{
    let { winLossBySetupData, filteredTrades } = param;
    _s();
    const [chartType, setChartType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('bar');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
        className: "h-full p-4 flex flex-col",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-end mb-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipProvider"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tooltip"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                                asChild: true,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    size: "icon",
                                    className: "h-8 w-8",
                                    onClick: ()=>setChartType(chartType === 'bar' ? 'line' : 'bar'),
                                    children: chartType === 'bar' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/lib/analytics-widgets.tsx",
                                        lineNumber: 49,
                                        columnNumber: 42
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$no$2d$axes$2d$column$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart2$3e$__["BarChart2"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/lib/analytics-widgets.tsx",
                                        lineNumber: 49,
                                        columnNumber: 78
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                                    lineNumber: 43,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/lib/analytics-widgets.tsx",
                                lineNumber: 42,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$tooltip$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TooltipContent"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        "Switch to ",
                                        chartType === 'bar' ? 'Line Chart (Cumulative P/L)' : 'Bar Chart (Wins/Losses)'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                                    lineNumber: 53,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/lib/analytics-widgets.tsx",
                                lineNumber: 52,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/lib/analytics-widgets.tsx",
                        lineNumber: 41,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 40,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 39,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-grow",
                children: chartType === 'bar' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinLossBySetupChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    data: winLossBySetupData
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 60,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinLossBySetupLineChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    filteredTrades: filteredTrades
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 62,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 58,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/lib/analytics-widgets.tsx",
        lineNumber: 38,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
};
_s(WinLossBySetupComponent, "PDMP5OFEBfA4n+CURn6/eXlfDYY=");
_c = WinLossBySetupComponent;
const ANALYTICS_WIDGET_MAP = {
    'performance-overview': {
        id: 'performance-overview',
        title: 'Performance Overview',
        description: 'Your key performance indicators at a glance.',
        component: (param)=>{
            let { metrics, trades, currency } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "p-4 h-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 h-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$NetReturnCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            value: metrics === null || metrics === void 0 ? void 0 : metrics.netReturn,
                            trades: trades || []
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinrateCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            winrate: metrics === null || metrics === void 0 ? void 0 : metrics.winRate,
                            wins: metrics === null || metrics === void 0 ? void 0 : metrics.winningTrades,
                            breakevens: metrics === null || metrics === void 0 ? void 0 : metrics.breakevenTrades,
                            losses: metrics === null || metrics === void 0 ? void 0 : metrics.losingTrades
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$AvgPnlCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            avgPnlPercentage: metrics === null || metrics === void 0 ? void 0 : metrics.avgPnlPercentage,
                            avgWinPercentage: metrics === null || metrics === void 0 ? void 0 : metrics.avgWinPercentage,
                            avgLossPercentage: metrics === null || metrics === void 0 ? void 0 : metrics.avgLossPercentage
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$JfxScoreCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            value: metrics === null || metrics === void 0 ? void 0 : metrics.jfxScore
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 12,
            h: 4,
            x: 0,
            y: 0,
            minW: 6,
            minH: 4,
            maxH: 4
        }
    },
    'equity-curve': {
        id: 'equity-curve',
        title: 'Equity Curve',
        description: 'Visual representation of your account balance over time.',
        component: (param)=>{
            let { filteredTrades, profile, currency, NoDataMessage } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "h-full w-full",
                children: filteredTrades.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$EquityChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    trades: filteredTrades,
                    profile: profile,
                    currency: currency
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 94,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NoDataMessage, {}, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 96,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 8,
            h: 10,
            x: 0,
            y: 4,
            minW: 4,
            minH: 6
        }
    },
    'drawdown-chart': {
        id: 'drawdown-chart',
        title: 'Drawdown Over Time',
        description: 'The peak-to-trough decline of your account equity.',
        component: (param)=>{
            let { filteredTrades, NoDataMessage } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "p-4 h-full",
                children: filteredTrades.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$DrawdownChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    trades: filteredTrades
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 109,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NoDataMessage, {}, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 111,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 4,
            h: 10,
            x: 8,
            y: 4,
            minW: 3,
            minH: 6
        }
    },
    'weekly-pnl-drawdown': {
        id: 'weekly-pnl-drawdown',
        title: 'Weekly PnL vs Drawdown',
        description: 'Analyze your weekly profit and loss against drawdown.',
        component: (param)=>{
            let { weeklyPnlData } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WeeklyPnlVsDrawdown$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                data: weeklyPnlData
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 121,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 12,
            h: 10,
            x: 0,
            y: 14,
            minW: 6,
            minH: 8
        }
    },
    'win-loss-by-setup': {
        id: 'win-loss-by-setup',
        title: 'Win/Loss by Setup',
        description: 'Breakdown of wins and losses vs cumulative P/L by trading setup.',
        component: WinLossBySetupComponent,
        defaultLayout: {
            w: 12,
            h: 10,
            x: 0,
            y: 24,
            minW: 6,
            minH: 8
        }
    },
    'symbol-performance-cards': {
        id: 'symbol-performance-cards',
        title: 'Symbol Performance',
        description: 'Performance metrics for individual trading symbols.',
        component: (param)=>{
            let { metrics, currency } = param;
            var _metrics_bestSymbolSum, _metrics_bestSymbolSum1, _metrics_worstSymbolSum, _metrics_worstSymbolSum1, _metrics_bestSymbolAvg, _metrics_bestSymbolAvg1, _metrics_worstSymbolAvg, _metrics_worstSymbolAvg1;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$SymbolPerformance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            title: "Best Symbol Sum",
                            symbol: (metrics === null || metrics === void 0 ? void 0 : (_metrics_bestSymbolSum = metrics.bestSymbolSum) === null || _metrics_bestSymbolSum === void 0 ? void 0 : _metrics_bestSymbolSum[0]) || 'N/A',
                            value: (metrics === null || metrics === void 0 ? void 0 : (_metrics_bestSymbolSum1 = metrics.bestSymbolSum) === null || _metrics_bestSymbolSum1 === void 0 ? void 0 : _metrics_bestSymbolSum1[1].pnl) || 0,
                            currency: currency,
                            tooltipText: "The symbol with the highest total profit."
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$SymbolPerformance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            title: "Worst Symbol Sum",
                            symbol: (metrics === null || metrics === void 0 ? void 0 : (_metrics_worstSymbolSum = metrics.worstSymbolSum) === null || _metrics_worstSymbolSum === void 0 ? void 0 : _metrics_worstSymbolSum[0]) || 'N/A',
                            value: (metrics === null || metrics === void 0 ? void 0 : (_metrics_worstSymbolSum1 = metrics.worstSymbolSum) === null || _metrics_worstSymbolSum1 === void 0 ? void 0 : _metrics_worstSymbolSum1[1].pnl) || 0,
                            currency: currency,
                            tooltipText: "The symbol with the biggest total loss."
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 139,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$SymbolPerformance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            title: "Best Symbol Avg",
                            symbol: (metrics === null || metrics === void 0 ? void 0 : (_metrics_bestSymbolAvg = metrics.bestSymbolAvg) === null || _metrics_bestSymbolAvg === void 0 ? void 0 : _metrics_bestSymbolAvg[0]) || 'N/A',
                            value: (metrics === null || metrics === void 0 ? void 0 : (_metrics_bestSymbolAvg1 = metrics.bestSymbolAvg) === null || _metrics_bestSymbolAvg1 === void 0 ? void 0 : _metrics_bestSymbolAvg1[1].avg) || 0,
                            currency: currency,
                            tooltipText: "The symbol with the highest average profit per trade."
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 140,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$SymbolPerformance$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            title: "Worst Symbol Avg",
                            symbol: (metrics === null || metrics === void 0 ? void 0 : (_metrics_worstSymbolAvg = metrics.worstSymbolAvg) === null || _metrics_worstSymbolAvg === void 0 ? void 0 : _metrics_worstSymbolAvg[0]) || 'N/A',
                            value: (metrics === null || metrics === void 0 ? void 0 : (_metrics_worstSymbolAvg1 = metrics.worstSymbolAvg) === null || _metrics_worstSymbolAvg1 === void 0 ? void 0 : _metrics_worstSymbolAvg1[1].avg) || 0,
                            currency: currency,
                            tooltipText: "The symbol with the biggest average loss per trade."
                        }, void 0, false, {
                            fileName: "[project]/src/lib/analytics-widgets.tsx",
                            lineNumber: 141,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 137,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 12,
            h: 4,
            x: 0,
            y: 44,
            minW: 6,
            minH: 4,
            maxH: 4
        }
    },
    'performance-by-pair': {
        id: 'performance-by-pair',
        title: 'Performance by Pair',
        description: 'Detailed performance breakdown by currency pair.',
        component: (param)=>{
            let { performanceByPairData, currency } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$PerformanceByPair$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerformanceByPair"], {
                data: performanceByPairData,
                currency: currency
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 151,
                columnNumber: 57
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 12,
            h: 10,
            x: 0,
            y: 48,
            minW: 8,
            minH: 6
        }
    },
    'win-rate-chart': {
        id: 'win-rate-chart',
        title: 'Win Rate',
        description: 'Your overall win rate and breakdown of wins, losses, and breakevens.',
        component: (param)=>{
            let { metrics } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "h-full flex items-center justify-center p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$WinRateChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    winRate: (metrics === null || metrics === void 0 ? void 0 : metrics.winRate) || 0,
                    wins: metrics === null || metrics === void 0 ? void 0 : metrics.winningTrades,
                    losses: metrics === null || metrics === void 0 ? void 0 : metrics.losingTrades,
                    breakevens: (metrics === null || metrics === void 0 ? void 0 : metrics.breakevenTrades) || 0,
                    totalTrades: (metrics === null || metrics === void 0 ? void 0 : metrics.totalTrades) || 0
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 160,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 4,
            h: 10,
            x: 8,
            y: 0,
            minW: 3,
            minH: 8
        }
    },
    'largest-win-loss': {
        id: 'largest-win-loss',
        title: 'Largest Win vs Largest Loss',
        description: 'Comparison of your largest winning and losing trades.',
        component: (param)=>{
            let { metrics, currency } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$LargestWinLoss$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LargestWinLoss"], {
                    largestWin: (metrics === null || metrics === void 0 ? void 0 : metrics.largestWin) || 0,
                    largestLoss: (metrics === null || metrics === void 0 ? void 0 : metrics.largestLoss) || 0,
                    currency: currency
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 177,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 4,
            h: 5,
            x: 8,
            y: 10,
            minW: 3,
            minH: 5,
            maxH: 5
        }
    },
    'long-short-ratio': {
        id: 'long-short-ratio',
        title: 'Long / Short Ratio',
        description: 'Distribution of your long and short trades.',
        component: (param)=>{
            let { metrics } = param;
            var _metrics_longShortRatio, _metrics_longShortRatio1, _metrics_longShortRatio2, _metrics_longShortRatio3;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$LongShortRatio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LongShortRatio"], {
                    longRatio: (metrics === null || metrics === void 0 ? void 0 : (_metrics_longShortRatio = metrics.longShortRatio) === null || _metrics_longShortRatio === void 0 ? void 0 : _metrics_longShortRatio.longRatio) || 0,
                    shortRatio: (metrics === null || metrics === void 0 ? void 0 : (_metrics_longShortRatio1 = metrics.longShortRatio) === null || _metrics_longShortRatio1 === void 0 ? void 0 : _metrics_longShortRatio1.shortRatio) || 0,
                    longTrades: (metrics === null || metrics === void 0 ? void 0 : (_metrics_longShortRatio2 = metrics.longShortRatio) === null || _metrics_longShortRatio2 === void 0 ? void 0 : _metrics_longShortRatio2.longTrades) || 0,
                    shortTrades: (metrics === null || metrics === void 0 ? void 0 : (_metrics_longShortRatio3 = metrics.longShortRatio) === null || _metrics_longShortRatio3 === void 0 ? void 0 : _metrics_longShortRatio3.shortTrades) || 0
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 188,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 4,
            h: 10,
            x: 8,
            y: 15,
            minW: 3,
            minH: 8
        }
    },
    'exit-analysis': {
        id: 'exit-analysis',
        title: 'Exit Analysis',
        description: 'Breakdown of how your trades are exited (SL, TP, manual, breakeven).',
        component: (param)=>{
            let { metrics, NoDataMessage } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "h-full p-4",
                children: (metrics === null || metrics === void 0 ? void 0 : metrics.exitAnalysis) && metrics.exitAnalysis.total > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$ExitAnalysisChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    data: metrics.exitAnalysis
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 199,
                    columnNumber: 72
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NoDataMessage, {}, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 199,
                    columnNumber: 124
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 198,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 4,
            h: 10,
            x: 8,
            y: 25,
            minW: 3,
            minH: 8
        }
    },
    'trading-mistakes': {
        id: 'trading-mistakes',
        title: 'Trading Mistakes Frequency',
        description: 'Frequency of different trading mistakes made.',
        component: (param)=>{
            let { metrics } = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "h-full p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$analytics$2f$TradingMistakesChart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    data: (metrics === null || metrics === void 0 ? void 0 : metrics.mistakeFrequency) || []
                }, void 0, false, {
                    fileName: "[project]/src/lib/analytics-widgets.tsx",
                    lineNumber: 210,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/lib/analytics-widgets.tsx",
                lineNumber: 209,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        },
        defaultLayout: {
            w: 12,
            h: 10,
            x: 0,
            y: 58,
            minW: 6,
            minH: 8
        }
    },
    'daily-bias-heatmap': {
        id: 'daily-bias-heatmap',
        title: 'Daily Bias Heatmap',
        description: 'Track your daily directional bias for the last 7 days.',
        component: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$DailyBiasWidget$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DailyBiasWidget"],
        defaultLayout: {
            w: 6,
            h: 6,
            x: 0,
            y: 68,
            minW: 4,
            minH: 6
        }
    }
};
var _c;
__turbopack_context__.k.register(_c, "WinLossBySetupComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebase/table-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createTable",
    ()=>createTable,
    "deleteTable",
    ()=>deleteTable,
    "getTables",
    ()=>getTables,
    "updateTable",
    ()=>updateTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/converters.ts [app-client] (ecmascript)");
'use client';
;
;
const getTables = async (firestore, userId)=>{
    const tablesCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'tables').withConverter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$converters$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tableConverter"]);
    const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])(tablesCollection, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])('updatedAt', 'desc'));
    const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
    return snapshot.docs.map((doc)=>doc.data());
};
const createTable = async (firestore, userId, tableData)=>{
    const tablesCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users', userId, 'tables');
    const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])(tablesCollection, {
        ...tableData,
        userId,
        createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
    return docRef.id;
};
const updateTable = async (firestore, userId, tableId, tableData)=>{
    const tableRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'tables', tableId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(tableRef, {
        ...tableData,
        updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
    });
};
const deleteTable = async (firestore, userId, tableId)=>{
    const tableRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId, 'tables', tableId);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])(tableRef);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebase/storage-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "uploadAfterScreenshot",
    ()=>uploadAfterScreenshot,
    "uploadAnnotationImage",
    ()=>uploadAnnotationImage,
    "uploadAvatar",
    ()=>uploadAvatar,
    "uploadBeforeScreenshot",
    ()=>uploadBeforeScreenshot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$storage$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/storage/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/storage/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebase/config.ts [app-client] (ecmascript)");
;
;
const uploadAvatar = async (userId, file)=>{
    if (!userId) {
        throw new Error('User ID is required to upload an avatar.');
    }
    if (!file) {
        throw new Error('File is required to upload an avatar.');
    }
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"]) {
        throw new Error('Firebase Storage is not initialized.');
    }
    const filePath = "avatars/".concat(userId, "/").concat(file.name);
    const storageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"], filePath);
    try {
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uploadBytes"])(storageRef, file);
        const downloadURL = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDownloadURL"])(snapshot.ref);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading avatar:', error);
        throw new Error('Failed to upload avatar.');
    }
};
const uploadBeforeScreenshot = async (userId, tradeId, file)=>{
    if (!userId) {
        throw new Error('User ID is required to upload a screenshot.');
    }
    if (!tradeId) {
        throw new Error('Trade ID is required to upload a screenshot.');
    }
    if (!file) {
        throw new Error('File is required to upload a screenshot.');
    }
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"]) {
        throw new Error('Firebase Storage is not initialized.');
    }
    const filePath = "trades/".concat(userId, "/").concat(tradeId, "/before/").concat(file.name);
    const storageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"], filePath);
    try {
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uploadBytes"])(storageRef, file);
        const downloadURL = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDownloadURL"])(snapshot.ref);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading before screenshot:', error);
        throw new Error('Failed to upload before screenshot.');
    }
};
const uploadAfterScreenshot = async (userId, tradeId, file)=>{
    if (!userId) {
        throw new Error('User ID is required to upload a screenshot.');
    }
    if (!tradeId) {
        throw new Error('Trade ID is required to upload a screenshot.');
    }
    if (!file) {
        throw new Error('File is required to upload a screenshot.');
    }
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"]) {
        throw new Error('Firebase Storage is not initialized.');
    }
    const filePath = "trades/".concat(userId, "/").concat(tradeId, "/after/").concat(file.name);
    const storageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"], filePath);
    try {
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uploadBytes"])(storageRef, file);
        const downloadURL = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDownloadURL"])(snapshot.ref);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading after screenshot:', error);
        throw new Error('Failed to upload after screenshot.');
    }
};
const uploadAnnotationImage = async (userId, file)=>{
    if (!userId) {
        throw new Error('User ID is required to upload an image.');
    }
    if (!file) {
        throw new Error('File is required to upload an image.');
    }
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"]) {
        throw new Error('Firebase Storage is not initialized.');
    }
    const filePath = "annotations/".concat(userId, "/").concat(file.name);
    const storageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ref"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storage"], filePath);
    try {
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uploadBytes"])(storageRef, file);
        const downloadURL = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDownloadURL"])(snapshot.ref);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading annotation image:', error);
        throw new Error('Failed to upload annotation image.');
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_lib_613f1d06._.js.map