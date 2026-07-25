import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo only — wire this up to an actual email provider (Mailchimp,
    // Buttondown, a serverless function, etc.) before going live.
    setSubmitted(true)
  }

  return (
    <footer className="bg-forest border-t border-white/[0.06]">
      <div className="section-pad !py-16 grid md:grid-cols-[1.3fr_1fr_1fr_1.2fr] gap-12">
        <div>
          <span className="font-display text-2xl text-mist">
            Sarck <span className="text-gold italic">Fusion</span>
          </span>
          <p className="mt-4 text-sage text-sm leading-relaxed max-w-xs">
            Growing Health. Cultivating Trust. Inspiring Sustainable Agriculture — from the
            hills of the Nilgiris.
          </p>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Explore</h4>
          <ul className="space-y-3 text-sm text-sage">
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link to="/products" className="hover:text-gold transition-colors">Products</Link></li>
            <li><Link to="/knowledge-hub" className="hover:text-gold transition-colors">Knowledge Hub</Link></li>
            <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-sage">
            <li>Nilgiris, Tamil Nadu, India</li>
            <li>hello@sarckfusion.com</li>
            <li>+91 00000 00000</li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-4">Stay Rooted</h4>
          <p className="text-sage text-sm mb-4">Seasonal harvest notes, straight to your inbox.</p>
          {submitted ? (
            <p className="text-gold text-sm">You're on the list — thank you.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="flex-1 min-w-0 bg-ink/40 border border-white/10 rounded-full px-4 py-2.5 text-sm text-mist placeholder:text-sage/60 focus:outline-none focus:border-gold"
              />
              <button type="submit" className="btn-primary !py-2.5 !px-5 text-sm whitespace-nowrap">
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/[0.06] px-6 md:px-12 lg:px-20 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-sage/70">
        <p>© {new Date().getFullYear()} Sarck Fusion Private Limited. All rights reserved.</p>
        <p>Built with care in the Nilgiris.</p>
      </div>
    </footer>
  )
}
