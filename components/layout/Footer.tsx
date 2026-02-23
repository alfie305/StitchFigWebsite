import Image from 'next/image'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="pt-16 border-t border-gray-200 dark:border-gray-800">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="flex gap-6 max-w-xl">
          <div className="w-20 h-20 flex-shrink-0 bg-cream-200 dark:bg-warm-800 rounded-lg overflow-hidden relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX5kJ8WK6R4Zwik_15-cQjrewm7riPNDyZjaMb6ml7RE5Lrlbp8M9atKdN_JYJFCD-35UW09xlcI_t-b9g9LO0GL2aCl0XRiVWg4BaGKM_Li4UUvA0cTMagn0ZoAvoscEvrsvpzucfHHlHccr86RlH8ADBEVfFEOSa2_sjzSj4LJhUEd-q-Mz3xSkG5kfwQHkkQ3q6tuX5r6C1NR5Fbkw7kt4gvxdjvVfnw-6yCOcJcRt4iek_CaHMguPNS8A9EgFT4o_pPmlNndD3"
              alt="The Assignment Logo"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              About The Assignment
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              The Assignment is a weekly real estate intelligence newsletter for active agents. We curate market insights, analyze trends, and deliver ready-to-use resources—so you can focus on what matters: serving your clients and closing deals.
            </p>
          </div>
        </div>
        <div className="flex space-x-4">
          <Link
            href="#"
            className="w-11 h-11 flex items-center justify-center rounded-lg border border-cream-400 dark:border-warm-800 text-gray-600 dark:text-gray-400 hover:text-primary hover:border-primary transition-all bg-cream-50 dark:bg-warm-800"
          >
            <span className="material-symbols-outlined">flutter_dash</span>
          </Link>
          <Link
            href="#"
            className="w-11 h-11 flex items-center justify-center rounded-lg border border-cream-400 dark:border-warm-800 text-gray-600 dark:text-gray-400 hover:text-primary hover:border-primary transition-all bg-cream-50 dark:bg-warm-800"
          >
            <span className="material-symbols-outlined">mail</span>
          </Link>
          <Link
            href="#"
            className="w-11 h-11 flex items-center justify-center rounded-lg border border-cream-400 dark:border-warm-800 text-gray-600 dark:text-gray-400 hover:text-primary hover:border-primary transition-all bg-cream-50 dark:bg-warm-800"
          >
            <span className="material-symbols-outlined">rss_feed</span>
          </Link>
        </div>
      </div>
      <div className="mt-16 text-center text-sm text-gray-500 dark:text-gray-500">
        © 2026 The Assignment. Built for active agents.
      </div>
    </footer>
  )
}
