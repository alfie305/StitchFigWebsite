import { EmailForm } from '@/components/ui/EmailForm'

export function FinalConversion() {
  const benefits = [
    '100% free forever',
    'Unsubscribe anytime',
    'No spam, no sales pitches',
    'Just actionable intel',
  ]

  return (
    <section className="bg-gray-900 text-white rounded-2xl p-16 md:p-20 text-center">
      <h2 className="text-4xl lg:text-5xl font-bold mb-6">
        Join 1,200+ Agents Receiving The Assignment
      </h2>
      <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
        Get weekly real estate intelligence delivered every Monday. Plus instant access to our Payload Library.
      </p>
      <div className="max-w-lg mx-auto mb-8">
        <div className="bg-gray-800 p-2 pr-2 pl-4 rounded-xl shadow-sm">
          <EmailForm
            variant="large"
            placeholder="Your email address"
            buttonText="Get My First Assignment"
          />
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-gray-400">
        {benefits.map((benefit) => (
          <div key={benefit} className="flex items-center gap-2">
            <span className="text-green-400">✓</span>
            <span>{benefit}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
