import React from 'react';
import { ReloadIcon } from '@radix-ui/react-icons';
import { cn } from '@/lib/utils';

interface SpinnerProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
  xl: 'h-10 w-10',
};

const Spinner: React.FC<SpinnerProps> = ({ className, size = 'md' }) => {
  return (
    <ReloadIcon className={cn('animate-spin text-primary', sizeClasses[size], className)} />
  );
};

export default Spinner;
