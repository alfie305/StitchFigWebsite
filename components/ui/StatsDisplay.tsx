import { cn } from '@/lib/utils'

export interface StatsDisplayProps {
  number: string // e.g., "1,200+" or "4.9★"
  description: string
  className?: string
}

export function StatsDisplay({ number, description, className }: StatsDisplayProps) {
  return (
    <div className={cn('text-center', className)}>
      <div className="text-5xl font-bold text-primary mb-3">{number}</div>
      <div className="text-gray-600 dark:text-gray-400">{description}</div>
    </div>
  )
}
