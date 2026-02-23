import Link from 'next/link'
import { cn } from '@/lib/utils'

export interface FeatureCardProps {
  icon: string // Material Symbols icon name
  title: string
  description: string
  linkText?: string
  linkHref?: string
  className?: string
}

export function FeatureCard({
  icon,
  title,
  description,
  linkText = 'Learn more',
  linkHref = '#',
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        'bg-cream-50 dark:bg-warm-800 border border-cream-300 dark:border-warm-800 rounded-xl p-8 hover:shadow-lg transition-all group',
        className
      )}
    >
      <span className="material-symbols-outlined text-5xl text-primary mb-4 block">
        {icon}
      </span>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
        {description}
      </p>
      <Link
        href={linkHref}
        className="inline-flex items-center text-sm font-semibold text-primary hover:underline group-hover:gap-2 transition-all"
      >
        {linkText}
        <span className="ml-1">→</span>
      </Link>
    </div>
  )
}
