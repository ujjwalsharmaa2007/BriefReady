import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-xl border border-[#1f2a45] bg-[#0d1526] px-3 py-2',
          'text-sm text-slate-200 placeholder:text-slate-600',
          'transition-all duration-200',
          'focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30',
          'disabled:cursor-not-allowed disabled:opacity-40',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
