import React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'success' | 'info'
  children: React.ReactNode
}

export function Badge({ className, variant = 'primary', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1.5 rounded-md text-xs font-semibold font-mono uppercase tracking-wide',
        {
          'bg-primary text-white': variant === 'primary',
          'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300': variant === 'success',
          'bg-primary/10 text-primary': variant === 'info',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
