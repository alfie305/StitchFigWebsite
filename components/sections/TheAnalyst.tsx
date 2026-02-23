import Image from 'next/image'

export function TheAnalyst() {
  const credentials = [
    { icon: 'verified', text: 'Former broker with 15 years experience' },
    { icon: 'school', text: 'Data scientist background' },
    { icon: 'target', text: 'Mission: Help agents work smarter, not harder' },
  ]

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="aspect-square bg-cream-200 dark:bg-warm-800 rounded-xl overflow-hidden shadow-lg relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX5kJ8WK6R4Zwik_15-cQjrewm7riPNDyZjaMb6ml7RE5Lrlbp8M9atKdN_JYJFCD-35UW09xlcI_t-b9g9LO0GL2aCl0XRiVWg4BaGKM_Li4UUvA0cTMagn0ZoAvoscEvrsvpzucfHHlHccr86RlH8ADBEVfFEOSa2_sjzSj4LJhUEd-q-Mz3xSkG5kfwQHkkQ3q6tuX5r6C1NR5Fbkw7kt4gvxdjvVfnw-6yCOcJcRt4iek_CaHMguPNS8A9EgFT4o_pPmlNndD3"
            alt="The Analyst character"
            fill
            className="object-cover"
          />
        </div>
        <div className="space-y-8">
          <h3 className="text-4xl font-bold text-gray-900 dark:text-gray-100">Meet The Analyst</h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Your intel officer. Every week, The Analyst reviews thousands of data points to deliver the signals you need—without the noise.
          </p>
          <div className="space-y-4">
            {credentials.map((cred) => (
              <div key={cred.text} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-xl">{cred.icon}</span>
                <span className="text-gray-700 dark:text-gray-300">{cred.text}</span>
              </div>
            ))}
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-400 italic font-medium">
            &quot;I built this because I was tired of drowning in useless emails. Real estate agents deserve better intel.&quot;
          </p>
        </div>
      </div>
    </section>
  )
}
