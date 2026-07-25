import { useState } from 'react'
import { Reveal } from '../components/Reveal.jsx'

// Demo resources — replace href with real PDF paths under /public/docs/
const resources = [
  { title: 'Composting Basics for Home Gardens', type: 'PDF Guide', href: '#' },
  { title: 'Organic Pest Management, Season by Season', type: 'PDF Guide', href: '#' },
  { title: 'Understanding India Organic (NPOP) Certification', type: 'PDF Guide', href: '#' },
  { title: 'Shade-Grown Coffee: A Grower\'s Primer', type: 'PDF Guide', href: '#' },
  { title: 'Medicinal Herbs of the Nilgiris', type: 'PDF Guide', href: '#' },
  { title: 'Soil Health & Bio-Fertilizer Basics', type: 'PDF Guide', href: '#' },
]

function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-gold fill-none stroke-2">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeLinejoin="round" />
      <path d="M14 2v6h6" strokeLinejoin="round" />
    </svg>
  )
}

export default function KnowledgeHub() {
  const [query, setQuery] = useState('')

  const filtered = resources.filter((r) =>
    r.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div>
      <section className="section-pad !pb-8 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">Learn</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-2xl leading-tight">
            Knowledge Hub
          </h1>
          <p className="mt-5 text-sage max-w-lg">
            Guides and downloads on organic practice, drawn from what we've learned on our own
            farm.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 max-w-md">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full bg-forest/60 border border-white/10 rounded-full px-5 py-3.5 text-sm text-mist placeholder:text-sage/60 focus:outline-none focus:border-gold"
              aria-label="Search knowledge hub"
            />
          </div>
        </Reveal>
      </section>

      <section className="section-pad !pt-6 bg-ink">
        {filtered.length === 0 ? (
          <p className="text-sage">No guides match "{query}" yet — try a different search.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((res, i) => (
              <Reveal key={res.title} delay={(i % 6) * 60}>
                <a
                  href={res.href}
                  className="group glass rounded-2xl p-6 flex items-start gap-4 h-full hover:border-gold/40 transition-colors"
                >
                  <span className="w-12 h-12 shrink-0 rounded-xl bg-ink/50 flex items-center justify-center">
                    <DocIcon />
                  </span>
                  <div>
                    <h3 className="font-display text-base text-mist group-hover:text-gold transition-colors leading-snug">
                      {res.title}
                    </h3>
                    <p className="text-sage text-xs mt-2 uppercase tracking-wide">{res.type}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
