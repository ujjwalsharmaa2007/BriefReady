import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex w-full rounded-xl border border-[#1f2a45] bg-[#0d1526] px-4 py-3',
          'text-sm text-slate-200 placeholder:text-slate-600',
          'transition-all duration-200 resize-none',
          'focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 focus:bg-[#0f1830]',
          'disabled:cursor-not-allowed disabled:opacity-40',
          'min-h-[120px]',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
