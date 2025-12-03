
'use client';

import React, { useMemo } from 'react';
import { CheckIcon, CrossCircledIcon } from '@radix-ui/react-icons';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useFirebase, useDoc, useMemoFirebase } from '@/firebase';
import { getUserProfileDocRef, updateUserPlan } from '@/lib/firebase/trading-service';
import { UserProfile } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const ALL_FEATURES = [
  'Comprehensive Trade Logging',
  'Complete Trade History',
  'Professional Trading Calculators',
  'Unlimited Trades & Screenshots',
  'AI-Powered Trade Importing',
  'Full "Stunning" Analytics Dashboard',
  'Discipline & "Tilt Score" Analysis',
  'Dynamic Goal Setting & Tracking',
  'Integrated Economic Calendar',
  'Unlimited Daily AI Credits',
  'AI-Powered Insights ("Secret Weapon")',
  'Conversational AI Chat',
  'Risk vs. Reward Scatter Plot',
  'Advanced Simulations (VaR & Monte Carlo)',
  'Access to beta features',
  'Priority Support',
];

const PricingPage: React.FC = () => {
    const { user, firestore } = useFirebase();
    const isAdmin = useMemo(() => user?.uid === process.env.NEXT_PUBLIC_ADMIN_UID, [user]);

    if (!isAdmin) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-fade-in">
                <h1 className="text-4xl font-bold tracking-tight">All Features Unlocked!</h1>
                <p className="text-lg text-muted-foreground">
                    Congratulations! You have access to all premium features of the application.
                </p>
                <Sparkles className="h-16 w-16 text-primary" />
                <p className="text-sm text-muted-foreground">
                    No need to upgrade. Enjoy your enhanced trading experience.
                </p>
                <Button asChild>
                    <Link href="/">Go to Dashboard</Link>
                </Button>
            </div>
        );
    }

    // The original pricing page content will only be rendered for admins if needed.
    // For this change, we are assuming pricing is completely removed for non-admins.
    // If admin needs to see it, the original code for pricing page should be kept here.
    return (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-4 animate-fade-in">
            <h1 className="text-4xl font-bold tracking-tight">Admin: All Features Unlocked!</h1>
            <p className="text-lg text-muted-foreground">
                As an administrator, all features are unlocked by default for testing purposes.
            </p>
            <Sparkles className="h-16 w-16 text-primary" />
            <Button asChild>
                <Link href="/">Go to Dashboard</Link>
            </Button>
        </div>
    );
};

export default PricingPage;
