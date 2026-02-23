import { cn } from '@/lib/utils'

export interface ProcessStepProps {
  stepNumber: string // "01", "02", "03"
  icon: string // Material Symbols icon name
  title: string
  description: string
  className?: string
}

export function ProcessStep({
  stepNumber,
  icon,
  title,
  description,
  className,
}: ProcessStepProps) {
  return (
    <div className={cn('text-center space-y-6', className)}>
      <div className="flex justify-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-2xl font-mono font-bold text-primary">{stepNumber}</span>
        </div>
      </div>
      <span className="material-symbols-outlined text-5xl text-primary block">
        {icon}
      </span>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
    </div>
  )
}
