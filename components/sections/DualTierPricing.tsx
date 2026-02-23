import Link from 'next/link'
import { Badge } from '@/components/ui/Badge'

export function DualTierPricing() {
  return (
    <section className="bg-cream-100 dark:bg-warm-800/50 rounded-2xl p-12 border border-cream-300 dark:border-warm-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Free Tier */}
        <div className="space-y-6">
          <Badge variant="success">100% FREE</Badge>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            What's Included
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
              <span className="text-gray-700 dark:text-gray-300">Weekly intelligence brief</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
              <span className="text-gray-700 dark:text-gray-300">Market trend analysis</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
              <span className="text-gray-700 dark:text-gray-300">Limited payload access</span>
            </li>
          </ul>
        </div>
        {/* PRO Tier */}
        <div className="space-y-6 border-l-0 md:border-l border-gray-300 dark:border-gray-700 pl-0 md:pl-12">
          <Badge variant="info">PRO ACCESS</Badge>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Coming Soon</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
              <span className="text-gray-700 dark:text-gray-300">Everything in Free</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
              <span className="text-gray-700 dark:text-gray-300">Full Payload Library</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
              <span className="text-gray-700 dark:text-gray-300">Exclusive market reports</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">check_circle</span>
              <span className="text-gray-700 dark:text-gray-300">Priority intel alerts</span>
            </li>
          </ul>
          <Link href="#" className="inline-block text-sm font-semibold text-primary hover:underline">
            Learn about PRO →
          </Link>
        </div>
      </div>
    </section>
  )
}
