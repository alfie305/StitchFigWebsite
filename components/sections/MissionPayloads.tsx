import Image from 'next/image'

export function MissionPayloads() {
  const payloads = [
    {
      icon: 'campaign',
      title: 'Social Media Templates',
      description: 'Ready-to-post content for Instagram, Facebook, and LinkedIn',
    },
    {
      icon: 'slideshow',
      title: 'Listing Presentation Decks',
      description: 'Professional slides customized for your market',
    },
    {
      icon: 'assessment',
      title: 'Market Analysis Reports',
      description: 'Data-driven reports you can share with clients',
    },
  ]

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="aspect-video bg-cream-200 dark:bg-warm-800 rounded-xl overflow-hidden shadow-lg relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsjfHxUWDnnRAywaNkiAuUvLbvqYWbTqiJGc_qihBMj7Z4-7XttY_YJncZ8uZaO6GKBpsv3oiakuN6bvVI75iFed-BXW0w-Ry9bNuVzVts6-S6GvWrhuYMDjtJserUBnufMKzCMZ-vZaHw2ql1uYsz0yobSryTdH-6KtRc8Oim5eYN4Hngm2RJ2C0cphU2_2BvmbsCnPDyoHii2bLZjvvNrzo4vQY3qTiyhjH29rSTXGNO8lQ0nX-MwMi2msYoAgeR5ztysCj-qUGb"
            alt="Payload library mockup"
            fill
            className="object-cover"
          />
        </div>
        <div className="space-y-8">
          <h3 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
            Mission Payloads: Ready-to-Deploy Resources
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Every assignment includes downloadable payloads—templates, scripts, market reports—designed to save you hours of prep work.
          </p>
          <div className="grid grid-cols-1 gap-4">
            {payloads.map((payload) => (
              <div key={payload.title} className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-2xl">{payload.icon}</span>
                <div>
                  <div className="font-bold text-gray-900 dark:text-gray-100">{payload.title}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{payload.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
