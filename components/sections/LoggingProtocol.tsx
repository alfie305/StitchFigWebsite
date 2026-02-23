import Image from 'next/image'

export function LoggingProtocol() {
  const steps = [
    {
      number: '1',
      title: '100+ Sources Monitored Daily',
      description: 'MLS feeds, industry publications, market data providers, agent networks',
    },
    {
      number: '2',
      title: '3-Analyst Review Process',
      description: 'Every insight passes through multiple analysts before publication',
    },
    {
      number: '3',
      title: 'Fact-Checking Against Primary Data',
      description: 'Cross-reference with official MLS data and public records',
    },
    {
      number: '4',
      title: 'Bias Removal Protocol',
      description: 'Strip vendor pitches, emotional language, and unverified claims',
    },
  ]

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 order-2 md:order-1">
          <h3 className="text-4xl text-gray-900 dark:text-gray-100">
            The Logging Protocol: How We Gather Intel
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Transparency matters. See exactly how we source, verify, and curate every piece of intelligence that reaches your inbox.
          </p>
          <div className="space-y-4">
            {steps.map((step) => (
              <div key={step.number} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold text-primary text-sm">{step.number}</span>
                </div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-gray-100">{step.title}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{step.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="aspect-video bg-cream-200 dark:bg-warm-800 rounded-xl overflow-hidden shadow-lg order-1 md:order-2 relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdZ69tRNXXDuyPX9h1Vp-dXwIFtE2dY1xjIndM3TAJtNpsNoayFB6Ub6c_aaPP8JVEW4VxBEOHsIuXu0p_jWIWZYkgce32P47ioNuL4SzNEYxZHdziSZehPw440ViRB77NpyXkHRibqnieevAGs9cuLNz-eUC1NHdHglY_1ngnNGSLSOb5vaMykkc_YpngutOoMyFtNMcCRoDu8LMpI2hMap7fDDbv4cUCExV4Hs7RPTFx9s0oeJ-RQ-9ZKo6tvRvA8XyWPqy8eQAU"
            alt="Intelligence gathering process"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
