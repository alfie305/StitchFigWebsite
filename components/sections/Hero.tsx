import Image from 'next/image'
import { Badge } from '@/components/ui/Badge'
import { EmailForm } from '@/components/ui/EmailForm'

export function Hero() {
  return (
    <header className="py-16 mb-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 space-y-8">
          <div className="flex items-center gap-2">
            <Badge variant="primary">NEW: Week of Feb 17</Badge>
          </div>
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400 font-semibold">
              Real Estate Intelligence for Active Agents
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-gray-100 leading-tight tracking-tight">
              Stay Ahead of Your Market Without the Noise
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Weekly real estate intelligence curated from 100+ sources. Market trends, deal analysis, and ready-to-use payloads—delivered every Monday.
          </p>
          <EmailForm variant="default" buttonText="Get The Assignment" />
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="material-symbols-outlined text-primary text-lg">group</span>
              <span className="font-medium">Join 1,200+ agents receiving weekly intel</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              100% free. Unsubscribe anytime. No spam, just intel.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-4 py-1.5 bg-cream-200 dark:bg-warm-800 border border-cream-300 dark:border-warm-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-primary cursor-pointer transition-colors">
              Market Analysis
            </span>
            <span className="px-4 py-1.5 bg-cream-200 dark:bg-warm-800 border border-cream-300 dark:border-warm-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-primary cursor-pointer transition-colors">
              Deal Intel
            </span>
            <span className="px-4 py-1.5 bg-cream-200 dark:bg-warm-800 border border-cream-300 dark:border-warm-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-primary cursor-pointer transition-colors">
              Agent Resources
            </span>
          </div>
        </div>
        <div className="order-1 md:order-2 flex justify-center">
          <div className="w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-cream-200 dark:bg-warm-800 relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKit59FRLoqNnRduOu12jCGSPlSb95tc1EnE4EV_1dNagAjpMi0kkDIFLQvO4yjz2sztkcsrTaMCzB_1Fnxvhd3tIfANrk3ousvzvehriDD9z_6Un5c5GrBVVmdZcf6qSor6gmICX7ch2EJDT-8D-d3dZ_eRQv62J2Ze5VH86Gfgcr330Vhr-SO2VZ3-UHhmO3ZVTmejGDWfMn1sJnVkkER43ZAVnc63Cv9Gin9hApXyES0swklPVX2sPDkm4IDE_7jMPViFz8T9cN"
              alt="The Analyst reviewing market intelligence"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </header>
  )
}
