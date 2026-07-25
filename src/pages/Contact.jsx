import { useState } from 'react'
import { Reveal } from '../components/Reveal.jsx'
import Accordion from '../components/Accordion.jsx'

const FAQS = [
  {
    q: 'Do you ship outside the Nilgiris / Tamil Nadu?',
    a: 'Yes, we ship across India for most product categories. Delivery time and cost depend on your location — reach out via WhatsApp or the form below for a quote to your pincode.',
  },
  {
    q: 'What proof do you have that products are organic / chemical-free?',
    a: 'We follow chemical-free growing practices across the farm. Formal certification details (India Organic / FSSAI) are listed on our Products page — ask us for the current certificate copy if you need it for records.',
  },
  {
    q: 'Is there a minimum order quantity?',
    a: 'For regular retail orders, no — order as little as you like. For wholesale enquiries, minimum quantities vary by product; use the Wholesale tab on our Order page and we\'ll confirm specifics.',
  },
  {
    q: 'Can I get a free sample before ordering in bulk?',
    a: 'Yes — use the "Free Sample" tab on our Order page. We\'ll arrange a small sample delivery so you can check quality before committing to a larger order.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Demo answer — replace with your real payment options (UPI, bank transfer, cash on delivery, etc.) once finalized.',
  },
  {
    q: 'Do you offer returns or replacements?',
    a: 'Demo answer — replace with your real returns policy once finalized, especially important for perishable produce.',
  },
]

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
              <p className="text-sage text-sm mt-1">79/967 Pudhu Nagar, Wood Cock Rd</p>
              <p className="text-sage text-sm">Ooty &ndash; 643001, Tamil Nadu, India</p>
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
              <p className="text-sage text-sm">sarckfusion@gmail.com</p>
              <p className="text-sage text-sm mt-1">+91 90470 08907</p>
              <a
                href="https://wa.me/919047008907"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-gold text-sm hover:underline"
              >
                Message on WhatsApp &rarr;
              </a>
            </div>

            {/* MAP — embedded via address text, no API key or coordinates needed */}
            <div className="rounded-2xl overflow-hidden aspect-video glass">
              <iframe
                title="Sarck Fusion location map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=79%2F967+Pudhu+Nagar%2C+Wood+Cock+Rd%2C+Ooty%2C+Tamil+Nadu+643001&output=embed"
              />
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

      {/* FAQ */}
      <section className="section-pad !pt-4 bg-forest">
        <Reveal>
          <p className="eyebrow mb-4 text-center">FAQ</p>
          <h2 className="font-display text-3xl md:text-4xl text-mist text-center mb-12">
            Common Questions
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="max-w-2xl mx-auto">
            <Accordion items={FAQS} />
          </div>
        </Reveal>
      </section>
    </div>
  )
}
