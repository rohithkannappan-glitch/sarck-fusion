import { Reveal, ContourDivider } from '../components/Reveal.jsx'
import { categories } from '../data/products.js'

const certifications = [
  { name: 'India Organic (NPOP)', desc: 'Demo certification — verify and replace with real certificate.' },
  { name: 'FSSAI Registered', desc: 'Demo certification — verify and replace with real certificate.' },
  { name: 'GI Tag — Nilgiris', desc: 'Demo certification — verify and replace with real certificate.' },
]

export default function Products() {
  return (
    <div>
      <section className="section-pad !pb-10 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">Our Range</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-2xl leading-tight">
            Products
          </h1>
          <p className="mt-5 text-sage max-w-lg">
            Ten categories, one standard: grown without shortcuts, in the soil of the Nilgiris.
          </p>
        </Reveal>
      </section>

      <section className="section-pad !pt-6 bg-ink">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 6) * 60}>
              <div className="group rounded-2xl overflow-hidden glass hover:border-gold/40 transition-colors h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl text-mist">{cat.name}</h3>
                  <p className="text-sage text-sm mt-2 flex-1">{cat.tagline}</p>
                  <span className="mt-4 text-gold text-sm tracking-wide">Demo listing &rarr;</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ContourDivider />

      {/* CERTIFICATIONS */}
      <section className="section-pad bg-forest">
        <Reveal>
          <p className="eyebrow mb-4">Certifications</p>
          <h2 className="font-display text-4xl text-mist mb-12">Held to a Standard</h2>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 100}>
              <div className="glass rounded-2xl p-8 text-center h-full">
                <div className="w-14 h-14 mx-auto rounded-full border border-gold/40 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-gold fill-none stroke-2">
                    <path d="M9 12l2 2 4-4M12 3l1.9 1.4 2.36-.1.73 2.25L19.3 8l-.73 2.25L19.3 12l-2.31 1.75-.73 2.25-2.36-.1L12 17.5l-1.9-1.6-2.36.1-.73-2.25L4.7 12l.73-2.25L4.7 8l2.31-1.45.73-2.25 2.36.1L12 3z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="font-display text-lg text-mist mt-5">{cert.name}</h3>
                <p className="text-sage text-xs mt-2">{cert.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
