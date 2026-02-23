import Image from 'next/image'
import { cn } from '@/lib/utils'

export interface TestimonialCardProps {
  avatarUrl: string
  name: string
  role: string
  quote: string
  className?: string
}

export function TestimonialCard({
  avatarUrl,
  name,
  role,
  quote,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        'bg-cream-50 dark:bg-warm-900 p-8 rounded-xl border border-cream-300 dark:border-warm-800 shadow-sm',
        className
      )}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 rounded-lg bg-cream-200 dark:bg-warm-800 overflow-hidden relative flex-shrink-0">
          <Image
            src={avatarUrl}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <div className="font-bold text-gray-900 dark:text-gray-100">{name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{role}</div>
        </div>
      </div>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        &quot;{quote}&quot;
      </p>
    </div>
  )
}
