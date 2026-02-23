import { FeatureCard } from '@/components/ui/FeatureCard'

export function ProductCards() {
  const features = [
    {
      icon: 'article',
      title: 'Weekly Intelligence Brief',
      description: '5-min market summary curated from 100+ sources every Monday',
      linkHref: '#this-weeks-assignment',
    },
    {
      icon: 'download',
      title: 'Mission Payloads',
      description: 'Ready-to-use templates, scripts, and market reports',
      linkHref: '#payloads',
    },
    {
      icon: 'monitoring',
      title: 'Surveillance Reports',
      description: 'Deep-dive analysis on market trends and opportunities',
      linkHref: '#this-weeks-assignment',
    },
  ]

  return (
    <section>
      <h2 className="text-4xl lg:text-5xl font-bold text-center text-gray-900 dark:text-gray-100 mb-16">
        What's In Your Assignment?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  )
}
