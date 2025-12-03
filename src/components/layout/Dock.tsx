'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Home, History, BarChart3, Plus, SlidersHorizontal as MixerHorizontalIcon, MoreHorizontal, Table, Shield, Star, Link as LinkIcon, Calculator } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { CalendarIcon, ClipboardIcon, ChatBubbleIcon, Pencil1Icon } from '@radix-ui/react-icons';

// Updated View type to include all pages
type View = 'dashboard' | 'analytics' | 'trades' | 'charts' | 'ai-insights' 
  | 'annotate' | 'calculators' | 'calendar' | 'ctrader' | 'discipline' 
  | 'goals-targets' | 'log-trade' | 'notes' | 'tables-diagrams' | string;

interface DockProps {
    onNavigate: (view: View, path: string) => void;
}

interface DockMenuItem {
  href: string;
  icon: React.ElementType;
  label: string;
  view?: View;
  id?: string;
}

const mainNavItems: DockMenuItem[] = [
  { href: '/', icon: Home, label: 'Overview', view: 'dashboard' },
  { href: '/trade-history', icon: History, label: 'History', view: 'trades' },
  { href: '/log-trade', icon: Plus, label: 'Log Trade', view: 'log-trade' },
  { href: '/analytics', icon: BarChart3, label: 'Analytics', view: 'analytics' },
  { id: 'more', icon: MoreHorizontal, label: 'More' }, // Special item to open sheet
];

const secondaryNavItems: DockMenuItem[] = [
    { href: '/charts', icon: MixerHorizontalIcon, label: 'Charts', view: 'charts' },
    { href: '/ai-insights', icon: ChatBubbleIcon, label: 'AI Insights', view: 'ai-insights' },
    { href: '/notes', icon: ClipboardIcon, label: 'My Notes', view: 'notes' },
    { href: '/tables-diagrams', icon: Table, label: 'Tables', view: 'tables-diagrams' },
    { href: '/annotate', icon: Pencil1Icon, label: 'Annotate', view: 'annotate' },
    { href: '/discipline', icon: Shield, label: 'Discipline', view: 'discipline' },
    { href: '/goals-targets', icon: Star, label: 'Goals & Targets', view: 'goals-targets' },
    { href: '/calculators', icon: Calculator, label: 'Calculators', view: 'calculators' },
    { href: '/ctrader', icon: LinkIcon, label: 'Connect to cTrader', view: 'ctrader' },
    { href: '/calendar', icon: CalendarIcon, label: 'Calendar', view: 'calendar' },
];


export default function Dock({ onNavigate }: DockProps) {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const renderMainNavItem = (item: DockMenuItem) => {
    const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

    if (item.href === '/log-trade') {
        return (
          <div key={item.href} className="relative flex justify-center">
            <div className="absolute -top-10" onClick={() => onNavigate(item.view!, item.href)}>
              <Button size="icon" className="w-20 h-20 rounded-full shadow-lg bg-primary hover:bg-primary/90">
                <Plus className="h-10 w-10" />
              </Button>
            </div>
          </div>
        );
    }
    
    // For other main nav items, if they have a view, use onNavigate
    if (item.view) {
        return (
            <div
                key={item.href}
                onClick={() => onNavigate(item.view!, item.href)}
                className={cn(
                'flex flex-col items-center justify-center gap-1 p-2 rounded-lg transition-colors w-full h-full cursor-pointer',
                isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted',
            )}>
                <item.icon className="h-6 w-6" />
                <span className="text-xs font-medium">{item.label}</span>
            </div>
        );
    }
    // Handle the 'More' button to open the sheet
    if (item.id === 'more') {
        return (
            <SheetTrigger asChild key={item.id}>
                <div className={cn(
                'flex flex-col items-center justify-center gap-1 p-2 rounded-lg transition-colors w-full h-full cursor-pointer',
                'text-muted-foreground hover:text-foreground hover:bg-muted',
                )}>
                    <MoreHorizontal className="h-6 w-6" />
                    <span className="text-xs font-medium">More</span>
                </div>
            </SheetTrigger>
        );
    }

    // Fallback for items without a view (shouldn't happen with updated menuItems)
    return (
        <Link key={item.href} href={item.href} passHref>
          <div className={cn(
            'flex flex-col items-center justify-center gap-1 p-2 rounded-lg transition-colors w-full h-full',
            isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted',
          )}>
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </div>
        </Link>
      );
  }

  const renderSecondaryNavItem = (item: DockMenuItem) => {
    return (
        <div
            key={item.href}
            onClick={() => { onNavigate(item.view!, item.href); setIsSheetOpen(false); }}
            className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg bg-muted hover:bg-muted/80"
        >
            <item.icon className="h-6 w-6 text-muted-foreground" />
            <span className="text-sm font-medium">{item.label}</span>
        </div>
    );
  }

  return (
    <>
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <div className="fixed bottom-0 left-0 right-0 z-50 h-20 bg-background/95 backdrop-blur-sm border-t md:hidden">
            <nav className="grid h-full grid-cols-5 items-center">
                {mainNavItems.map(renderMainNavItem)}
            </nav>
        </div>
        <SheetContent side="bottom">
            <SheetHeader>
                <SheetTitle>More</SheetTitle>
            </SheetHeader>
            <div className="grid grid-cols-3 gap-4 p-4">
                {secondaryNavItems.map(renderSecondaryNavItem)}
            </div>
        </SheetContent>
      </Sheet>
    </>
  );
}