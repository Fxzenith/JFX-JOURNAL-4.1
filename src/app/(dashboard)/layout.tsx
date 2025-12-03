
'use client';

import React, { useMemo, useEffect, useState, Suspense } from 'react';
import Header from '@/components/layout/header';
import { useRouter, usePathname } from 'next/navigation';
import { ThemeType } from '@/lib/types';
import { doc, updateDoc } from 'firebase/firestore';
import TutorialModal from '@/components/TutorialModal';
import { tutorials, Tutorial } from '@/lib/tutorials';
import Dock from '@/components/layout/Dock';
import { useIsMobile } from '@/hooks/use-mobile';
import { UserDataProvider, useUserDataStore } from '@/store/UserDataProvider';
import { useToast } from '@/hooks/use-toast';
import { useFirebase } from '@/firebase';
import { cn } from '@/lib/utils';
import ExpandableSidebar from '@/components/layout/expandable-sidebar';
import Spinner from '@/components/ui/spinner';
import { logout } from '@/lib/firebase/auth-service';
import ChartGrid from '@/components/ChartGrid'; // Re-import ChartGrid

// --- Import all page components ---
import DashboardPage from './page';
import AnalyticsPage from './analytics/page';
import TradesPage from './trade-history/page';
import AiInsightsPage from './ai-insights/page';
import AnnotatePage from './annotate/page';
import CalculatorsPage from './calculators/page';
import CalendarPage from './calendar/page';
import CTraderPage from './ctrader/page';
import DisciplinePage from './discipline/page';
import GoalsTargetsPage from './goals-targets/page';
import LogTradePage from './log-trade/page';
import NotesPage from './notes/page';
import TablesDiagramsPage from './tables-diagrams/page';
import ProfilePage from './profile/page'; // Import ProfilePage

// --- Define View type and valid views ---
type View = 
  | 'dashboard' | 'analytics' | 'trades' | 'charts' | 'ai-insights' 
  | 'annotate' | 'calculators' | 'calendar' | 'ctrader' | 'discipline' 
  | 'goals-targets' | 'log-trade' | 'notes' | 'tables-diagrams' | 'profile' | string; // Add 'profile'

const validViews: View[] = [
    'dashboard', 'analytics', 'trades', 'charts', 'ai-insights', 
    'annotate', 'calculators', 'calendar', 'ctrader', 'discipline', 
    'goals-targets', 'log-trade', 'notes', 'tables-diagrams', 'profile' // Add 'profile'
];

// --- Map URL segments to view names ---
const viewMap: Record<string, View> = {
    '/': 'dashboard',
    'trade-history': 'trades', // e.g. /trade-history -> trades
    'ai-insights': 'ai-insights',
    'analytics': 'analytics',
    'annotate': 'annotate',
    'calculators': 'calculators',
    'calendar': 'calendar',
    'charts': 'charts',
    'ctrader': 'ctrader',
    'discipline': 'discipline',
    'goals-targets': 'goals-targets',
    'log-trade': 'log-trade',
    'notes': 'notes',
    'tables-diagrams': 'tables-diagrams',
    'profile': 'profile', // Add mapping for profile
};

function getInitialView(pathname: string): View {
    if (pathname === '/') return 'dashboard';
    const segment = pathname.split('/')[1];
    return viewMap[segment] || 'dashboard';
}

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function FullScreenLoader() {
  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center">
      <Spinner />
    </div>
  );
}

function DashboardLayoutContent({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const { user, firestore, isLoading: userLoading } = useFirebase();

  const [currentView, setCurrentView] = useState<View>(() => getInitialView(pathname));
  const [hasVisitedCharts, setHasVisitedCharts] = useState(false);
  const [isChartsEditorOpen, setIsChartsEditorOpen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);

  const handleToggleFocusMode = () => setIsFocusMode(prev => !prev);

  useEffect(() => {
    const view = getInitialView(pathname);
    setCurrentView(view);
    if (view === 'charts') {
      setHasVisitedCharts(true);
    }
  }, [pathname]);

  const handleNavigate = (view: View, path: string) => {
    // Only push to router if the path is different to avoid unnecessary re-renders
    if (pathname !== path) {
        router.push(path);
    }
    setCurrentView(view);
  };

  const [theme, setTheme] = useState<ThemeType>('light');
  const isMobile = useIsMobile();
  const { profile, notifications, trades, isLoading } = useUserDataStore();
  
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return JSON.parse(localStorage.getItem('sidebar-expanded') || 'true');
    } catch { return true; }
  });

  const [activeTutorial, setActiveTutorial] = useState<Tutorial | null>(null);

  useEffect(() => {
    localStorage.setItem('sidebar-expanded', JSON.stringify(isSidebarExpanded));
  }, [isSidebarExpanded]);

  useEffect(() => {
    if (!userLoading && !user) router.push('/auth');
  }, [user, userLoading, router]);

  const unreadCount = notifications?.filter(n => !n.read).length || 0;

  const { balance, currency } = useMemo(() => {
    const totalPnl = trades?.reduce((sum, trade) => sum + (trade.pnl || 0), 0) || 0;
    return {
        balance: (profile?.accountBalance || 0) + totalPnl,
        currency: profile?.currency || 'USD',
    };
  }, [trades, profile]);

  const applyTheme = (newTheme: ThemeType) => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light', 'theme-solar-flare', 'theme-ocean-deep', 'theme-high-contrast');
    if (newTheme === 'dark') root.classList.add('dark');
    else if (newTheme === 'solar-flare') root.classList.add('theme-solar-flare');
    else if (newTheme === 'ocean-deep') root.classList.add('theme-ocean-deep');
    else if (newTheme === 'high-contrast') root.classList.add('theme-high-contrast');
    else root.classList.add('light');
  };

  useEffect(() => {
    const savedTheme = profile?.preferences?.theme as ThemeType || 'light';
    setTheme(savedTheme);
    applyTheme(savedTheme);
    const savedFontSize = profile?.preferences?.fontSize;
    if (savedFontSize) document.documentElement.style.fontSize = `${savedFontSize}px`;
    else document.documentElement.style.fontSize = isMobile ? '12px' : '16px';
  }, [profile, isMobile]);

  const handleThemeChange = async (newTheme: ThemeType) => {
    if (!user || !firestore || !profile) return;
    const profileDocRef = doc(firestore, 'users', user.uid);
    setTheme(newTheme);
    applyTheme(newTheme);
    try {
      await updateDoc(profileDocRef, { "preferences.theme": newTheme });
    } catch (error) {
      console.error('Error updating theme preference:', error);
      toast({ title: 'Error', description: 'Failed to save theme preference.', variant: 'destructive' });
    }
  };

  const handleShowTutorial = () => {
    const pageKey = pathname.substring(1).split('/')[0] || 'dashboard';
    const tutorial = tutorials[pageKey];
    if (tutorial) setActiveTutorial(tutorial);
    else toast({ title: "No tutorial available for this page.", variant: "default" });
  };
  
  const handleTutorialComplete = (tutorialId: string) => {
    const completedTutorials = JSON.parse(localStorage.getItem('completedTutorials') || '[]');
    if (!completedTutorials.includes(tutorialId)) {
        localStorage.setItem('completedTutorials', JSON.stringify([...completedTutorials, tutorialId]));
    }
  };

  if (isLoading || userLoading) return <FullScreenLoader />;
  if (!user) return null;
  
  // --- Create a map of views to components ---
  const viewComponents: Record<View, React.ReactNode> = {
    'dashboard': <DashboardPage />,
    'analytics': <AnalyticsPage />,
    'trades': <TradesPage />,
    'ai-insights': <AiInsightsPage />,
    'annotate': <AnnotatePage />,
    'calculators': <CalculatorsPage />,
    'calendar': <CalendarPage />,
    'ctrader': <CTraderPage />,
    'discipline': <DisciplinePage />,
    'goals-targets': <GoalsTargetsPage />,
    'log-trade': <LogTradePage />,
    'notes': <NotesPage />,
    'tables-diagrams': <TablesDiagramsPage />,
    'profile': <ProfilePage />,
    'charts': <div />, // ChartGrid is handled separately
  };

  return (
    <div className={cn('flex min-h-screen bg-background text-foreground')}>
      {!isMobile && !isFocusMode && (
        <ExpandableSidebar
          isExpanded={isSidebarExpanded}
          setIsExpanded={setIsSidebarExpanded}
          pathname={pathname}
          onNavigate={handleNavigate}
        />
      )}
      <div className={cn('flex-1 flex flex-col transition-all duration-300 ease-out', !isMobile && !isFocusMode && (isSidebarExpanded ? 'lg:ml-64' : 'lg:ml-20'))}>
        {!isFocusMode && (
          <Header
              user={user} profile={profile} pathname={pathname} theme={theme}
              onThemeChange={handleThemeChange} balance={balance} currency={currency}
              unreadNotifications={unreadCount} onShowTutorial={handleShowTutorial}
              notifications={notifications || []} 
              handleLogout={() => logout(useFirebase().auth)}
              hidePageTitle={isChartsEditorOpen}
          />
        )}
        <main className={cn('flex-1 p-4 sm:p-6 animate-fade-in relative', {
          'pb-24 sm:pb-6': !isFocusMode,
          'p-0 sm:p-0': isFocusMode
        })}>
          {/* --- Render all pages, but only display the active one --- */}
          {validViews.map(view => {
            // Special handling for charts to wrap ChartGrid with persistence styles
            if (view === 'charts') {
              return (
                <div key={view} 
                  className={cn("absolute inset-0 transition-opacity", {
                    'opacity-100 z-10': currentView === 'charts',
                    'opacity-0 -z-10': currentView !== 'charts'
                  })}
                  style={{
                    height: isFocusMode ? '100vh' : '100%',
                    width: isFocusMode ? '100vw' : '100%',
                    position: isFocusMode ? 'fixed' : 'absolute',
                    top: isFocusMode ? 0 : 'auto',
                    left: isFocusMode ? 0 : 'auto',
                  }}
                >
                  {(currentView === 'charts' || hasVisitedCharts) && <ChartGrid 
                    isDarkMode={theme === 'dark' || theme === 'ocean-deep' || theme === 'high-contrast'}
                    isFocusMode={isFocusMode}
                    onToggleFocus={handleToggleFocusMode}
                    isCustomizeLayoutOpen={isChartsEditorOpen} 
                    onToggleCustomizeLayout={setIsChartsEditorOpen} 
                  />}
                </div>
              );
            } else if (view === 'profile') { // Handle profile page rendering
                return (
                    <div key={view} style={{ display: currentView === view ? 'block' : 'none', height: '100%', width: '100%' }}>
                        <ProfilePage />
                    </div>
                )
            }
            return (
              <div key={view} style={{ display: currentView === view ? 'block' : 'none', height: '100%', width: '100%' }}>
                {viewComponents[view]}
              </div>
            );
          })}
        </main>
      </div>
      {isMobile && !isFocusMode && <Dock onNavigate={handleNavigate} />}
      {activeTutorial && (
        <TutorialModal
          isOpen={!!activeTutorial} onClose={() => setActiveTutorial(null)}
          tutorial={activeTutorial} onComplete={handleTutorialComplete}
        />
      )}
    </div>
  );
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <Suspense fallback={<FullScreenLoader />}>
      <UserDataProvider>
        <DashboardLayoutContent>{children}</DashboardLayoutContent>
      </UserDataProvider>
    </Suspense>
  );
}