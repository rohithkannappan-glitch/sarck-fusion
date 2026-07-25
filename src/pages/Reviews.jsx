import { useState } from 'react'
import { Reveal } from '../components/Reveal.jsx'
import StarRating from '../components/StarRating.jsx'
import { reviews, averageRating } from '../data/reviews.js'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function Reviews() {
  const [submitted, setSubmitted] = useState(false)
  const [rating, setRating] = useState(5)
  const [form, setForm] = useState({ name: '', product: '', quote: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo only — wire this to a real backend before launch so new reviews
    // actually get saved and displayed.
    setSubmitted(true)
  }

  const avg = averageRating()

  return (
    <div>
      <section className="section-pad !pb-8 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">Reviews</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-2xl leading-tight">
            What People Say
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex items-center gap-4">
            <span className="font-display text-5xl text-gold">{avg}</span>
            <div>
              <StarRating rating={Math.round(avg)} size="w-5 h-5" />
              <p className="text-sage text-sm mt-1">Based on {reviews.length} demo reviews</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section-pad !pt-6 bg-ink grid lg:grid-cols-[1.2fr_1fr] gap-12">
        {/* REVIEW LIST */}
        <div className="space-y-5">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={(i % 6) * 60}>
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <p className="text-mist font-semibold text-sm">{r.name}</p>
                    <p className="text-sage/70 text-xs mt-0.5">{r.product} &middot; {formatDate(r.date)}</p>
                  </div>
                  <StarRating rating={r.rating} />
                </div>
                <p className="text-sage mt-4 leading-relaxed">{r.quote}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* WRITE A REVIEW */}
        <Reveal delay={150}>
          <div className="glass rounded-3xl p-8 sticky top-24">
            <h2 className="font-display text-2xl text-mist mb-6">Write a Review</h2>
            {submitted ? (
              <div className="text-center py-10">
                <p className="text-gold font-display text-xl">Thank You</p>
                <p className="text-sage mt-2 text-sm">Your review has been submitted for approval.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm text-sage block mb-2">Your Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`Rate ${n} stars`}
                        className="p-1"
                      >
                        <svg viewBox="0 0 20 20" className={`w-7 h-7 ${n <= rating ? 'fill-gold' : 'fill-transparent stroke-sage/50 stroke-1'}`}>
                          <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="rname" className="text-sm text-sage block mb-2">Name</label>
                  <input
                    id="rname"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="rproduct" className="text-sm text-sage block mb-2">Product</label>
                  <input
                    id="rproduct"
                    name="product"
                    required
                    placeholder="e.g. Organic Tea"
                    value={form.product}
                    onChange={handleChange}
                    className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist placeholder:text-sage/50 focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="rquote" className="text-sm text-sage block mb-2">Your Review</label>
                  <textarea
                    id="rquote"
                    name="quote"
                    required
                    rows={4}
                    value={form.quote}
                    onChange={handleChange}
                    className="w-full bg-ink/40 border border-white/10 rounded-xl px-4 py-3 text-mist focus:outline-none focus:border-gold resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
