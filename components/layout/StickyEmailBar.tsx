import { EmailForm } from '@/components/ui/EmailForm'

export function StickyEmailBar() {
  return (
    <div className="fixed top-0 left-0 right-0 bg-gray-900 text-white z-50 py-2.5 px-4 sm:px-6 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
        <span className="text-sm sm:text-base text-center font-medium">
          Get weekly real estate intelligence delivered to your inbox
        </span>
        <div className="w-full sm:w-auto">
          <EmailForm
            variant="compact"
            placeholder="Your email address"
            buttonText="Subscribe"
            className="max-w-sm mx-auto sm:mx-0"
          />
        </div>
      </div>
    </div>
  )
}
