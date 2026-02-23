import Image from 'next/image'
import { Button } from '@/components/ui/Button'

export function ThisWeeksAssignment() {
  return (
    <section>
      <div className="bg-cream-50 dark:bg-warm-800 p-8 md:p-12 rounded-2xl border border-cream-300 dark:border-warm-800 shadow-sm hover:shadow-lg transition-shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video bg-cream-200 dark:bg-warm-900 rounded-xl overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdZ69tRNXXDuyPX9h1Vp-dXwIFtE2dY1xjIndM3TAJtNpsNoayFB6Ub6c_aaPP8JVEW4VxBEOHsIuXu0p_jWIWZYkgce32P47ioNuL4SzNEYxZHdziSZehPw440ViRB77NpyXkHRibqnieevAGs9cuLNz-eUC1NHdHglY_1ngnNGSLSOb5vaMykkc_YpngutOoMyFtNMcCRoDu8LMpI2hMap7fDDbv4cUCExV4Hs7RPTFx9s0oeJ-RQ-9ZKo6tvRvA8XyWPqy8eQAU"
              alt="Market intelligence visualization"
              fill
              className="object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-mono">
              <span className="text-primary font-semibold">#023</span>
              <span>•</span>
              <span>February 17, 2026</span>
              <span>•</span>
              <span>5 min read</span>
            </div>
            <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 leading-tight">
              The Spring Market Surge: 3 Opportunities Hiding in Plain Sight
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              This week we analyze the early spring inventory trends and identify three overlooked opportunities in the current market. Plus: conversation scripts you can use this week.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs px-3 py-1.5 bg-cream-200 dark:bg-warm-800 rounded-md font-semibold text-gray-700 dark:text-gray-300">
                Market Trends
              </span>
              <span className="text-xs px-3 py-1.5 bg-cream-200 dark:bg-warm-800 rounded-md font-semibold text-gray-700 dark:text-gray-300">
                Listing Strategy
              </span>
            </div>
            <div>
              <Button>Read More</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
