import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wide transition-colors whitespace-nowrap',
  {
    variants: {
      variant: {
        default:    'bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/25',
        confirmed:  'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25',
        unclear:    'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25',
        missing:    'bg-red-500/15 text-red-300 ring-1 ring-red-500/25',
        high:       'bg-red-500/15 text-red-300 ring-1 ring-red-500/25',
        medium:     'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25',
        low:        'bg-blue-500/15 text-blue-300 ring-1 ring-blue-500/25',
        outline:    'ring-1 ring-[#1f2a45] text-slate-400',
        vague:      'bg-purple-500/15 text-purple-300 ring-1 ring-purple-500/25',
      },
    },
    defaultVariants: { variant: 'default' },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
