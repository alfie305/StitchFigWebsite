import { ProcessStep } from '@/components/ui/ProcessStep'

export function HowItWorks() {
  const steps = [
    {
      stepNumber: '01',
      icon: 'radar',
      title: 'We Monitor 100+ Sources',
      description: 'MLS data, market reports, industry news, agent forums—we track it all',
    },
    {
      stepNumber: '02',
      icon: 'analytics',
      title: 'Our Analysts Filter the Noise',
      description: 'Remove fluff, bias, and sales pitches. Only actionable intelligence makes the cut',
    },
    {
      stepNumber: '03',
      icon: 'send',
      title: 'You Get Mission-Ready Intel',
      description: 'Every Monday: brief, payloads, and insights you can use immediately',
    },
  ]

  return (
    <section className="bg-cream-100 dark:bg-warm-800/50 rounded-2xl p-16 border border-cream-300 dark:border-warm-800">
      <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-gray-100 mb-20">
        Your Intelligence Pipeline
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {steps.map((step) => (
          <ProcessStep key={step.stepNumber} {...step} />
        ))}
      </div>
    </section>
  )
}
