'use client'

import React, { useState } from 'react'
import { cn } from '@/lib/utils'

export interface EmailFormProps {
  variant?: 'compact' | 'default' | 'large'
  className?: string
  placeholder?: string
  buttonText?: string
}

export function EmailForm({
  variant = 'default',
  className,
  placeholder = 'Your email address',
  buttonText = 'Subscribe',
}: EmailFormProps) {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Handle email submission
    console.log('Email submitted:', email)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex items-center gap-2 w-full',
        {
          'flex-col sm:flex-row': variant === 'default' || variant === 'large',
        },
        className
      )}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        required
        className={cn(
          'flex-1 border border-cream-400 dark:border-warm-800 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 bg-cream-50 dark:bg-warm-800 transition-colors w-full',
          {
            'px-3 py-1.5 text-sm': variant === 'compact',
            'px-4 py-3 text-base': variant === 'default',
            'px-4 py-3.5 text-base': variant === 'large',
          }
        )}
      />
      <button
        type="submit"
        className={cn(
          'bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg whitespace-nowrap transition-all shadow-sm hover:shadow-md',
          {
            'px-5 py-1.5 text-sm': variant === 'compact',
            'px-8 py-3 text-base': variant === 'default',
            'px-8 py-3.5 text-base w-full sm:w-auto': variant === 'large',
          }
        )}
      >
        {buttonText}
      </button>
    </form>
  )
}
