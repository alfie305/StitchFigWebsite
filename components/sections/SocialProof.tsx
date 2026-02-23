import { StatsDisplay } from '@/components/ui/StatsDisplay'
import { TestimonialCard } from '@/components/ui/TestimonialCard'

export function SocialProof() {
  const stats = [
    { number: '1,200+', description: 'Agents Receiving Weekly Intelligence' },
    { number: '47', description: 'Markets Covered Across North America' },
    { number: '4.9★', description: 'From Subscriber Feedback' },
  ]

  const testimonials = [
    {
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDX5kJ8WK6R4Zwik_15-cQjrewm7riPNDyZjaMb6ml7RE5Lrlbp8M9atKdN_JYJFCD-35UW09xlcI_t-b9g9LO0GL2aCl0XRiVWg4BaGKM_Li4UUvA0cTMagn0ZoAvoscEvrsvpzucfHHlHccr86RlH8ADBEVfFEOSa2_sjzSj4LJhUEd-q-Mz3xSkG5kfwQHkkQ3q6tuX5r6C1NR5Fbkw7kt4gvxdjvVfnw-6yCOcJcRt4iek_CaHMguPNS8A9EgFT4o_pPmlNndD3',
      name: 'Sarah K.',
      role: 'Realtor - Phoenix, AZ',
      quote: 'This is the only newsletter I actually read every week. The payloads alone are worth it.',
    },
    {
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG0bNmuN6w54Bo0qdvxv_oceeqq3W2fBLW6dn2RpNtL2w5kHswMCqr1kVhe6SJWCweW9FJjewDHiAMdF1PeuYglmrHyAGMp4-6yQpfeEjgfOa3cpxpJjb5ZgaBdiiCazMBPqoEtmNqYIwX3DYgqhk2RLDrgWngFW-T8PI5c88xHpklhu93h8nmhBdYue2KSxVik72xjP0x3_b52V-EF7zYnuoGe_j9LvRNY-QeNNJYXWCkvZq5GYOqEEyfeBIt4pihses59MRfK6So',
      name: 'Marcus T.',
      role: 'Broker - Austin, TX',
      quote: 'Finally, market intel that doesn\'t waste my time. Straight to the point and actually useful.',
    },
    {
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoP8NGHGhpUMhgwM1cUkEncUHKOssDsPIXS_M3eG-SnwBA3wAx5nzpe2lCGNFsQ-HMX7k9hdcUSOinZ9rDdMNm2QUqTdzQ91dBxCSUl8R7ZsgGZmZ77wkQJy3Ie7m1ev6Z-qJbrWUm_ssbHf8fnPtWGzttj5IFCf9s-ss0aWVuTQekDLZpyhovlcqO33rBSf70XP4URUqloRAI2uPynTsV7E0DOjALnmVze4DEzrSCEZK7TYnDIjhsZnzAqQN8tNFAGfEOgxu0lpqW',
      name: 'Jennifer L.',
      role: 'Team Lead - Seattle, WA',
      quote: 'I forward this to my entire team every Monday. It\'s become our weekly strategy session starter.',
    },
  ]

  return (
    <section className="bg-cream-100 dark:bg-warm-800/50 rounded-2xl p-16 border border-cream-300 dark:border-warm-800">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        {stats.map((stat) => (
          <StatsDisplay key={stat.description} {...stat} />
        ))}
      </div>
      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </div>
    </section>
  )
}
