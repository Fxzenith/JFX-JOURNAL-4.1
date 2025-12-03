import { z } from 'zod';


// Zod schemas
export const tradeSchema = z.object({
  pair: z.string().min(1, 'Currency pair is required'), // Changed from currencyPair to pair
  date: z.string().optional(), // Added for consistency with form
  time: z.string().optional(), // Added for consistency with form
  session: z.string().optional(), // Added for consistency with form
  direction: z.enum(['Long', 'Short']), // Changed to match form values
  entryPrice: z.number().positive('Entry price must be positive'),
  exitPrice: z.number().positive('Exit price must be positive').optional(), // Made optional
  stopLoss: z.number().optional(),
  takeProfit: z.number().optional(),
  result: z.enum(['Win', 'Loss', 'BE', 'Pending']), // Changed from outcome to result and values
  pnl: z.number().optional(), // Made optional
  rr: z.number().optional(), // Added
  rating: z.number().min(0).max(5).optional(), // Changed min to 0, made optional
  emotions: z.array(z.string()).optional(), // Added
  notes: z.string().optional(), // Changed from detailedNotes to notes
  exitComment: z.string().optional(),
  planAdherence: z.enum(['Followed Exactly', 'Minor Deviation', 'Major Deviation', 'No Plan']), // Changed from adherence and values
  tradingMistake: z.string().optional(), // Added
  mindset: z.string().optional(), // Changed to string, made optional
  tags: z.array(z.string()).optional(),
  voiceMemoUrl: z.string().nullable().optional(),
  beforeScreenshot: z.string().nullable().optional(), // Changed from beforeScreenshotUrl
  afterScreenshot: z.string().nullable().optional(), // Changed from afterScreenshotUrl
  createdAt: z.any().optional(), // Firestore Timestamp
  updatedAt: z.any().optional(), // Firestore Timestamp
  entryTimestamp: z.any().optional(), // Firestore Timestamp
  exitTimestamp: z.any().optional(), // Firestore Timestamp
  userId: z.string().optional(), // Added
});

export type Trade = z.infer<typeof tradeSchema> & { id: string };

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  username?: string;
  country?: string;
  currency?: string;
  accountBalance?: number;
  defaultSymbol?: string;
  tradingPlan?: string;
  riskManagementStrategy?: string;
  hasCompletedOnboarding?: boolean;
  hasCompletedAnalyticsTour?: boolean;
  hasCompletedDashboardTour?: boolean;
  hasCompletedJournalTour?: boolean;
  hasCompletedBacktestingTour?: boolean;
  hasCompletedSettingsTour?: boolean;
  analyticsLayout?: any;
  achievements?: UserAchievements;
  lastLogin?: any;
  plan?: 'free' | 'pro' | 'premium';
  preferences?: {
    theme?: ThemeType;
    fontSize?: number;
  };
  [key: string]: any;
}

export type ThemeType = 'light' | 'dark' | 'solar-flare' | 'ocean-deep' | 'high-contrast';



export interface Note {
  id: string;
  title: string;
  content: string;
  date: string; // ISO string
  tags: string[];
  color: 'yellow' | 'blue' | 'green' | 'purple' | 'rose' | 'gray';
  isPinned?: boolean;
}

export interface TableData {
  id: string;
  userId: string;
  name: string;
  columns: { id: string; label: string }[];
  rows: { id: number; cells: { [key: string]: string } }[];
  columnWidths: { [key: string]: number };
  cellColors: { [key: string]: string };
  nextRowId: number;
  nextColId: number;
  createdAt: any;
  updatedAt: any;
}

export interface UserAchievements {
    [badgeName: string]: boolean;
}

export interface AccountEvent {
  id: string;
  userId: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'BONUS' | 'DIVIDEND' | 'OTHER';
  amount: number;
  currency: string;
  timestamp: any;
  notes?: string;
}

export interface AnnotationData {
  id: string;
  userId: string;
  tradeId?: string;
  name?: string;
  type?: 'arrow' | 'line' | 'rectangle' | 'text' | 'fibonacci' | 'trendline';
  data?: any;
  shapes?: any[];
  images?: any[];
  freehandLines?: any[];
  arrows?: any[];
  lines?: any[];
  texts?: any[];
  positions?: any[];
  stagePos?: any;
  scale?: number;
  createdAt: any;
  updatedAt: any;
}

interface DirectionalAnalysis {
    winRate: number;
    pnl: number;
    wins: number;
    losses: number;
    avgTrade: number;
    avgWin: number;
    avgLoss: number;
}

export interface ExitAnalysis {
  hitSl: number;
  hitTp: number;
  manualClose: number;
  breakeven: number;
  total: number;
}

export interface PerformanceMetrics {
  totalTrades: number;
  totalPnL: number;
  winRate: number;
  profitFactor: number;
  maxDrawdown: number;
  consecutiveWins: number;
  consecutiveLosses: number;
  avgRRRatio: number;
  grossProfit: number;
  grossLoss: number;
  sharpeRatio: number;
  sortinoRatio: number;
  tiltScore: number;
  mindsetDistribution: Record<string, number>;
  adherenceDistribution: Record<string, number>;
  revengeTradingCount: number;
  fomoCost: number;
  planAdherenceBenefit: number;
  adherenceRatio: number;
  mindsetRatio: number;
  largestWin: number;
  largestLoss: number;
  longShortRatio: {
    longRatio: number;
    shortRatio: number;
    longTrades: number;
    shortTrades: number;
  };
  performanceByPair: Array<{
    symbol: string;
    profit: number;
    loss: number;
    net: number;
  }>;
  longAnalysis: DirectionalAnalysis;
  shortAnalysis: DirectionalAnalysis;
  exitAnalysis: ExitAnalysis;
  winLossBySetup: Array<{
    name: string;
    wins: number;
    losses: number;
    trades: Trade[];
  }>;
  mistakeFrequency: Array<{ name: string; occurrences: number }>;
  bestSymbolSum?: [string, { pnl: number }];
  worstSymbolSum?: [string, { pnl: number }];
  bestSymbolAvg?: [string, { avg: number }];
  worstSymbolAvg?: [string, { avg: number }];
  numberOfSymbols?: number;
  netReturn?: number;
  breakevenTrades?: number;
  avgPnlPercentage?: number;
  avgWinPercentage?: number;
  avgLossPercentage?: number;
  jfxScore?: number;
  [key: string]: any; 
}

export interface AppNotification {
  id: string;
  userId: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  category?: 'motivational' | 'coaching' | 'discipline' | 'system' | 'goal';
  icon?: string;
  read: boolean;
  createdAt: any;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  status: 'draft' | 'published';
  publishDate: any;
  createdAt: any;
  updatedAt: any;
}

export interface Feedback {
  id: string;
  userId: string;
  userEmail: string;
  title: string;
  description: string;
  type: 'bug' | 'suggestion' | 'other';
  status: 'pending' | 'resolved' | 'ignored';
  createdAt: any;
}

export interface FeatureUsage {
    id: string;
    userId: string;
    feature: string;
    timestamp: any;
}

export interface DailyBias {
  date: string; // YYYY-MM-DD
  bias: 'Bullish' | 'Bearish' | 'Neutral';
  notes?: string;
  actualOutcome?: 'Aligned' | 'Against' | 'Mixed';
}


export const noteSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  type: z.enum(['rule', 'checklist', 'note', 'observation']),
  isActive: z.boolean(),
  tags: z.array(z.string()).optional(),
  linkedRules: z.array(z.string()).optional(),
});

export const userProfileSchema = z.object({
  accountBalance: z.number().min(0),
  currency: z.string().min(1, 'Currency is required'),
  country: z.string().min(1, 'Country is required'),
  lastLogin: z.any().optional(),
});

export const accountEventSchema = z.object({
  type: z.enum(['DEPOSIT', 'WITHDRAWAL', 'BONUS', 'DIVIDEND', 'OTHER']),
  amount: z.number(),
  currency: z.string().min(1, 'Currency is required'),
  notes: z.string().optional(),
});

export const announcementSchema = z.object({
    title: z.string().min(1, "Title is required."),
    content: z.string().min(1, "Content is required."),
    status: z.enum(['draft', 'published']),
    publishDate: z.date(),
});

export const feedbackSchema = z.object({
    userId: z.string(),
    userEmail: z.string().email(),
    type: z.enum(['bug', 'suggestion', 'other']),
    title: z.string().min(5, "Title must be at least 5 characters.").max(100, "Title must be at most 100 characters."),
    description: z.string().min(20, "Description must be at least 20 characters.").max(1000, "Description must be at most 1000 characters."),
    status: z.enum(['pending', 'resolved', 'ignored']),
});

export type AnnouncementType = z.infer<typeof announcementSchema>;
export type FeedbackType = z.infer<typeof feedbackSchema>;

export type GoalType = 'Financial' | 'Process' | 'Skill' | 'Risk' | 'Milestone';
export type MetricType = 'currency' | 'percentage' | 'count' | 'boolean';

export interface GoalMilestone {
  id: string;
  title: string;
  targetValue: number;
  isAchieved: boolean;
  dateAchieved?: string;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  type: GoalType;
  metric: MetricType;
  targetValue: number;
  startValue: number;
  startDate: string;
  endDate: string;
  autoTrackRule?: {
    type: 'pnl' | 'win_rate' | 'trade_count' | 'drawdown';
    filterTag?: string; // e.g., "Strategy A"
  };
  manualProgress?: number; // For manual goals
  milestones: GoalMilestone[];
  status: 'active' | 'completed' | 'failed' | 'paused';
  createdAt: string;
}
