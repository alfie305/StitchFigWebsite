import { StickyEmailBar } from '@/components/layout/StickyEmailBar'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { DualTierPricing } from '@/components/sections/DualTierPricing'
import { ProductCards } from '@/components/sections/ProductCards'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { ThisWeeksAssignment } from '@/components/sections/ThisWeeksAssignment'
import { SocialProof } from '@/components/sections/SocialProof'
import { MissionPayloads } from '@/components/sections/MissionPayloads'
import { LoggingProtocol } from '@/components/sections/LoggingProtocol'
import { TheAnalyst } from '@/components/sections/TheAnalyst'
import { FinalConversion } from '@/components/sections/FinalConversion'
import { SectionDivider } from '@/components/ui/SectionDivider'

export default function Home() {
  return (
    <>
      <StickyEmailBar />
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-6 mt-14">
        <Navigation />
        <Hero />
      </div>
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-32">
        <DualTierPricing />
        <ProductCards />
        <HowItWorks />

        <SectionDivider title="This Week's Assignment" id="this-weeks-assignment" />
        <ThisWeeksAssignment />

        <SocialProof />

        <SectionDivider title="Featured Intel" id="payloads" />
        <MissionPayloads />
        <LoggingProtocol />
        <TheAnalyst />

        <FinalConversion />
        <Footer />
      </div>
    </>
  )
}
