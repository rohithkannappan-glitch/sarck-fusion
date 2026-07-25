import { useEffect, useState } from 'react'

const STORAGE_KEY = 'sarck-newsletter-dismissed'
const SHOW_AFTER_MS = 12000
const SNOOZE_DAYS = 7

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    let dismissedAt = null
    try {
      dismissedAt = localStorage.getItem(STORAGE_KEY)
    } catch {
      // localStorage unavailable (e.g. private browsing) — just show it once per session
    }

    if (dismissedAt) {
      const daysSince = (Date.now() - Number(dismissedAt)) / (1000 * 60 * 60 * 24)
      if (daysSince < SNOOZE_DAYS) return
    }

    const timer = setTimeout(() => setVisible(true), SHOW_AFTER_MS)
    return () => clearTimeout(timer)
  }, [])

  const dismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()))
    } catch {
      // ignore if storage isn't available
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo only — connect to a real email provider before launch.
    setSubmitted(true)
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()))
    } catch {
      // ignore
    }
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 bg-ink/70 backdrop-blur-sm">
      <div className="relative glass rounded-3xl p-8 max-w-md w-full">
        <button
          onClick={dismiss}
          aria-label="Close"
          className="absolute top-4 right-4 text-sage hover:text-mist transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>

        {submitted ? (
          <div className="text-center py-4">
            <p className="font-display text-2xl text-gold">You're on the list</p>
            <p className="text-sage mt-2 text-sm">Thank you for joining us.</p>
          </div>
        ) : (
          <>
            <p className="eyebrow mb-3">Stay Rooted</p>
            <h3 className="font-display text-2xl text-mist leading-snug">
              Seasonal harvest notes, straight to your inbox.
            </h3>
            <p className="text-sage text-sm mt-3">
              No spam — just what's fresh, what's new, and the occasional discount.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mt-6">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="flex-1 min-w-0 bg-ink/40 border border-white/10 rounded-full px-4 py-3 text-sm text-mist placeholder:text-sage/60 focus:outline-none focus:border-gold"
              />
              <button type="submit" className="btn-primary !py-3 text-sm whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <button onClick={dismiss} className="text-sage/70 text-xs mt-4 hover:text-sage transition-colors">
              No thanks, maybe later
            </button>
          </>
        )}
      </div>
    </div>
  )
}
