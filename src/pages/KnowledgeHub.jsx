import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal.jsx'

// Real guides. `to` = internal article route (in-site page).
// `href` = external link (e.g. to the original publisher's own copy of a
// report we don't have rights to re-host ourselves).
const resources = [
  {
    title: 'Organic Weed Management: A Practical Guide',
    type: 'Article',
    to: '/blog/organic-weed-management-guide',
  },
  {
    title: 'Jeevamrit: A Simple Soil Microbial Booster, Explained',
    type: 'Article',
    to: '/blog/jeevamrit-preparation-and-application',
  },
  {
    title: 'Zero Budget Natural Farming: Implications for Sustainability, Profitability & Food Security',
    type: 'External Report — NABARD/ICRIER',
    href: 'https://icrier.org/pdf/Zero-Budget-Natural-Farming.pdf',
  },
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
        {resources.length === 0 ? (
          <p className="text-sage">More guides are on their way — check back soon.</p>
        ) : filtered.length === 0 ? (
          <p className="text-sage">No guides match "{query}" yet — try a different search.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((res, i) => {
              const isExternal = Boolean(res.href)
              const CardTag = isExternal ? 'a' : Link
              const cardProps = isExternal
                ? { href: res.href, target: '_blank', rel: 'noopener noreferrer' }
                : { to: res.to }
              return (
                <Reveal key={res.title} delay={(i % 6) * 60}>
                  <CardTag
                    {...cardProps}
                    className="group glass rounded-2xl p-6 flex items-start gap-4 h-full hover:border-gold/40 transition-colors"
                  >
                    <span className="w-12 h-12 shrink-0 rounded-xl bg-ink/50 flex items-center justify-center">
                      <DocIcon />
                    </span>
                    <div>
                      <h3 className="font-display text-base text-mist group-hover:text-gold transition-colors leading-snug">
                        {res.title} {isExternal && <span className="text-gold text-sm">&#8599;</span>}
                      </h3>
                      <p className="text-sage text-xs mt-2 uppercase tracking-wide">{res.type}</p>
                    </div>
                  </CardTag>
                </Reveal>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
