import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export function Navigation() {
  return (
    <nav className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-6 py-4">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-cream-200 dark:bg-warm-800 flex items-center justify-center overflow-hidden relative">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG0bNmuN6w54Bo0qdvxv_oceeqq3W2fBLW6dn2RpNtL2w5kHswMCqr1kVhe6SJWCweW9FJjewDHiAMdF1PeuYglmrHyAGMp4-6yQpfeEjgfOa3cpxpJjb5ZgaBdiiCazMBPqoEtmNqYIwX3DYgqhk2RLDrgWngFW-T8PI5c88xHpklhu93h8nmhBdYue2KSxVik72xjP0x3_b52V-EF7zYnuoGe_j9LvRNY-QeNNJYXWCkvZq5GYOqEEyfeBIt4pihses59MRfK6So"
            alt="The Analyst"
            fill
            className="object-cover"
          />
        </div>
        <span className="text-2xl font-bold tracking-tight">The Assignment</span>
      </div>
      <div className="flex items-center gap-8">
        <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
          Intel Brief
        </Link>
        <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
          Payloads
        </Link>
        <Link href="#" className="text-sm font-medium hover:text-primary transition-colors">
          Archive
        </Link>
        <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
          <Badge variant="info" className="font-mono font-semibold">
            Latest: 2/17
          </Badge>
          <span className="material-symbols-outlined text-xl cursor-pointer hover:text-primary transition-colors">
            search
          </span>
        </div>
        <Button>Subscribe Free</Button>
        <Link
          href="#"
          className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
        >
          PRO Access
        </Link>
      </div>
    </nav>
  )
}
