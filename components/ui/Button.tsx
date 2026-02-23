import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        className={cn(
          'font-semibold rounded-lg transition-all shadow-sm hover:shadow-md inline-flex items-center justify-center',
          {
            // Variants
            'bg-primary hover:bg-primary/90 text-white': variant === 'primary',
            'bg-cream-50 dark:bg-warm-800 hover:bg-cream-100 dark:hover:bg-warm-800/80 text-gray-900 dark:text-gray-100 border border-cream-400 dark:border-warm-800': variant === 'secondary',
            'hover:bg-cream-200 dark:hover:bg-warm-800 text-gray-700 dark:text-gray-300': variant === 'ghost',
            // Sizes
            'px-4 py-2 text-sm': size === 'sm',
            'px-6 py-2.5 text-sm': size === 'md',
            'px-8 py-3 text-base': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
