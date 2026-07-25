import { useState } from 'react'
import { Reveal } from '../components/Reveal.jsx'
import { categories } from '../data/products.js'

const WHATSAPP_NUMBER = '919047008907'

const TABS = [
  { id: 'regular', label: 'Regular Order' },
  { id: 'sample', label: 'Free Sample' },
  { id: 'wholesale', label: 'Wholesale / Bulk' },
]

function whatsappOrderLink(productName) {
  const message = encodeURIComponent(
    `Hi Sarck Fusion, I'd like to place an order for: ${productName}. Please share pricing and availability.`
  )
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
}

function RegularOrderForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', product: categories[0].name, quantity: '', notes: '' })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true) // Demo only — wire to a real backend before launch.
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <h3 className="font-display text-2xl text-gold">Order Request Received</h3>
        <p className="text-sage mt-3">Thank you — we'll confirm availability and pricing shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="text-sm text-sage block mb-2">Name</label>
          <input id="name" name="name" required value={form.name} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm text-sage block mb-2">Phone</label>
          <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="product" className="text-sm text-sage block mb-2">Product</label>
          <select id="product" name="product" value={form.product} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold">
            {categories.map((cat) => <option key={cat.slug} value={cat.name}>{cat.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="quantity" className="text-sm text-sage block mb-2">Quantity</label>
          <input id="quantity" name="quantity" required placeholder="e.g. 5 kg" value={form.quantity} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist placeholder:text-sage/50 focus:outline-none focus:border-gold" />
        </div>
      </div>
      <div>
        <label htmlFor="notes" className="text-sm text-sage block mb-2">Notes (optional)</label>
        <textarea id="notes" name="notes" rows={4} value={form.notes} onChange={handleChange}
          className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full justify-center">Submit Order Request</button>
    </form>
  )
}

function SampleForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', product: categories[0].name })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true) // Demo only — wire to a real backend before launch.
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <h3 className="font-display text-2xl text-gold">Sample Request Received</h3>
        <p className="text-sage mt-3">We'll be in touch to arrange delivery of your free sample.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="text-sage text-sm">
        Try before you commit — request a small free sample of any product below.
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="sname" className="text-sm text-sage block mb-2">Name</label>
          <input id="sname" name="name" required value={form.name} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label htmlFor="sphone" className="text-sm text-sage block mb-2">Phone</label>
          <input id="sphone" name="phone" type="tel" required value={form.phone} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
      </div>
      <div>
        <label htmlFor="semail" className="text-sm text-sage block mb-2">Email</label>
        <input id="semail" name="email" type="email" required value={form.email} onChange={handleChange}
          className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
      </div>
      <div>
        <label htmlFor="saddress" className="text-sm text-sage block mb-2">Delivery Address</label>
        <textarea id="saddress" name="address" required rows={3} value={form.address} onChange={handleChange}
          className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold resize-none" />
      </div>
      <div>
        <label htmlFor="sproduct" className="text-sm text-sage block mb-2">Product Interested In</label>
        <select id="sproduct" name="product" value={form.product} onChange={handleChange}
          className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold">
          {categories.map((cat) => <option key={cat.slug} value={cat.name}>{cat.name}</option>)}
        </select>
      </div>
      <button type="submit" className="btn-primary w-full justify-center">Request Free Sample</button>
    </form>
  )
}

function WholesaleForm() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ company: '', contact: '', phone: '', email: '', products: '', quantity: '', message: '' })
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true) // Demo only — wire to a real backend before launch.
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <h3 className="font-display text-2xl text-gold">Enquiry Received</h3>
        <p className="text-sage mt-3">Our team will reach out with wholesale pricing and terms.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <p className="text-sage text-sm">
        For restaurants, retailers, and exporters — tell us your requirements and we'll follow up
        with pricing and minimum order quantities.
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="wcompany" className="text-sm text-sage block mb-2">Company Name</label>
          <input id="wcompany" name="company" required value={form.company} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label htmlFor="wcontact" className="text-sm text-sage block mb-2">Contact Person</label>
          <input id="wcontact" name="contact" required value={form.contact} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="wphone" className="text-sm text-sage block mb-2">Phone</label>
          <input id="wphone" name="phone" type="tel" required value={form.phone} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label htmlFor="wemail" className="text-sm text-sage block mb-2">Email</label>
          <input id="wemail" name="email" type="email" required value={form.email} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="wproducts" className="text-sm text-sage block mb-2">Products of Interest</label>
          <input id="wproducts" name="products" required placeholder="e.g. Coffee, Tea" value={form.products} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist placeholder:text-sage/50 focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label htmlFor="wquantity" className="text-sm text-sage block mb-2">Estimated Monthly Quantity</label>
          <input id="wquantity" name="quantity" required placeholder="e.g. 100 kg/month" value={form.quantity} onChange={handleChange}
            className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist placeholder:text-sage/50 focus:outline-none focus:border-gold" />
        </div>
      </div>
      <div>
        <label htmlFor="wmessage" className="text-sm text-sage block mb-2">Message (optional)</label>
        <textarea id="wmessage" name="message" rows={4} value={form.message} onChange={handleChange}
          className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold resize-none" />
      </div>
      <button type="submit" className="btn-primary w-full justify-center">Submit Wholesale Enquiry</button>
    </form>
  )
}

export default function Order() {
  const [tab, setTab] = useState('regular')

  return (
    <div>
      <section className="section-pad !pb-8 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">Order</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-2xl leading-tight">
            Place an Order
          </h1>
          <p className="mt-5 text-sage max-w-lg">
            Quick-order over WhatsApp, request a free sample, or send us a wholesale enquiry.
          </p>
        </Reveal>
      </section>

      {/* QUICK ORDER VIA WHATSAPP */}
      <section className="section-pad !pt-6 !pb-10 bg-ink">
        <Reveal>
          <h2 className="font-display text-2xl text-mist mb-6">Quick Order via WhatsApp</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 6) * 50}>
              <a href={whatsappOrderLink(cat.name)} target="_blank" rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 glass rounded-xl px-5 py-4 hover:border-gold/40 transition-colors">
                <span>
                  <span className="block text-mist text-sm font-semibold">{cat.name}</span>
                  <span className="block text-sage text-xs mt-0.5">{cat.price}</span>
                </span>
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#25D366] shrink-0">
                  <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.44 9.9-9.9s-4.44-9.94-9.9-9.94z" />
                </svg>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TABBED FORMS */}
      <section className="section-pad !pt-4 bg-forest">
        <Reveal>
          <div className="flex flex-wrap gap-2 mb-8">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  tab === t.id ? 'bg-gold text-ink' : 'glass text-sage hover:text-mist'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="glass rounded-3xl p-8 md:p-10 max-w-2xl">
            {tab === 'regular' && <RegularOrderForm />}
            {tab === 'sample' && <SampleForm />}
            {tab === 'wholesale' && <WholesaleForm />}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
