import { useState } from 'react'
import { Reveal } from '../components/Reveal.jsx'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo only — connect to a real form backend (Formspree, a serverless
    // function, etc.) before launch. GitHub Pages can't run server code.
    setSent(true)
  }

  return (
    <div>
      <section className="section-pad !pb-8 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">Get in Touch</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-2xl leading-tight">
            Contact
          </h1>
          <p className="mt-5 text-sage max-w-lg">
            Wholesale enquiries, partnerships, or just a question about the farm — we read every
            message.
          </p>
        </Reveal>
      </section>

      <section className="section-pad !pt-6 bg-ink grid lg:grid-cols-[1fr_1.1fr] gap-14">
        {/* INFO COLUMN */}
        <Reveal>
          <div className="space-y-8">
            <div className="glass rounded-2xl p-7">
              <h3 className="eyebrow mb-3">Address</h3>
              <p className="text-mist">Sarck Fusion Private Limited</p>
              <p className="text-sage text-sm mt-1">The Nilgiris, Tamil Nadu, India</p>
            </div>
            <div className="glass rounded-2xl p-7">
              <h3 className="eyebrow mb-3">Business Hours</h3>
              <ul className="text-sage text-sm space-y-1.5">
                <li className="flex justify-between max-w-xs"><span>Mon &ndash; Sat</span><span>9:00 AM &ndash; 6:00 PM</span></li>
                <li className="flex justify-between max-w-xs"><span>Sunday</span><span>Closed</span></li>
              </ul>
            </div>
            <div className="glass rounded-2xl p-7">
              <h3 className="eyebrow mb-3">Reach Us Directly</h3>
              <p className="text-sage text-sm">hello@sarckfusion.com</p>
              <p className="text-sage text-sm mt-1">+91 00000 00000</p>
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-gold text-sm hover:underline"
              >
                Message on WhatsApp &rarr;
              </a>
            </div>

            {/* MAP PLACEHOLDER */}
            <div className="rounded-2xl overflow-hidden aspect-video glass flex items-center justify-center">
              <div className="text-center px-6">
                <p className="text-sage text-sm">Google Maps embed placeholder</p>
                <p className="text-sage/60 text-xs mt-1">Add your farm's map embed code here</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* FORM COLUMN */}
        <Reveal delay={100}>
          <div className="glass rounded-3xl p-8 md:p-10">
            {sent ? (
              <div className="text-center py-16">
                <h3 className="font-display text-2xl text-gold">Message Sent</h3>
                <p className="text-sage mt-3">Thank you for reaching out — we'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="text-sm text-sage block mb-2">Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm text-sage block mb-2">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm text-sage block mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
