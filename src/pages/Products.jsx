import { Reveal, ContourDivider } from '../components/Reveal.jsx'
import { categories, products } from '../data/products.js'

const WHATSAPP_NUMBER = '919047008907'

const certifications = [
  { name: 'India Organic (NPOP)', desc: 'Demo certification — verify and replace with real certificate.' },
  { name: 'FSSAI Registered', desc: 'Demo certification — verify and replace with real certificate.' },
  { name: 'GI Tag — Nilgiris', desc: 'Demo certification — verify and replace with real certificate.' },
]

function availabilityStyle(availability) {
  if (availability === 'In stock') return 'text-[#8BAE96] border-[#8BAE96]/40'
  if (availability === 'Out of stock') return 'text-red-400 border-red-400/40'
  return 'text-gold border-gold/40' // Limited stock, Seasonal, Order ahead, etc.
}

function ProductCard({ product }) {
  return (
    <div className="group rounded-2xl overflow-hidden glass hover:border-gold/40 transition-colors h-full flex flex-col">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg text-mist">{product.name}</h3>
          <span className={`text-[11px] px-2.5 py-1 rounded-full border whitespace-nowrap ${availabilityStyle(product.availability)}`}>
            {product.availability}
          </span>
        </div>
        <p className="text-gold text-sm font-semibold mt-2">{product.price}</p>
        <dl className="mt-4 space-y-1.5 text-sm text-sage flex-1">
          <div className="flex gap-2"><dt className="text-sage/60 w-20 shrink-0">Quantity</dt><dd>{product.quantity}</dd></div>
          <div className="flex gap-2"><dt className="text-sage/60 w-20 shrink-0">Freshness</dt><dd>{product.freshness}</dd></div>
          <div className="flex gap-2"><dt className="text-sage/60 w-20 shrink-0">Source</dt><dd>{product.source}</dd></div>
        </dl>
        {product.handlingNote && (
          <p className="mt-3 text-xs text-sage/80 bg-ink/40 border border-white/10 rounded-lg px-3 py-2">
            {product.handlingNote}
          </p>
        )}
        {product.certified && (
          <span className="inline-flex items-center gap-1.5 mt-3 text-xs text-gold">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-gold fill-none stroke-2">
              <path d="M9 12l2 2 4-4M12 3l1.9 1.4 2.36-.1.73 2.25L19.3 8l-.73 2.25L19.3 12l-2.31 1.75-.73 2.25-2.36-.1L12 17.5l-1.9-1.6-2.36.1-.73-2.25L4.7 12l.73-2.25L4.7 8l2.31-1.45.73-2.25 2.36.1L12 3z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Certified Organic
          </span>
        )}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi Sarck Fusion, I'd like to order: ${product.name} (${product.quantity}). Please confirm price and availability.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 btn-secondary w-full justify-center !py-2.5 text-sm"
        >
          Order on WhatsApp
        </a>
      </div>
    </div>
  )
}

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
            Vegetables, fruits, spices, tea, coffee, meat and more — grown or sourced in the
            Nilgiris, with the details you need before you order.
          </p>
          <a
            href="https://wa.me/919047008907?text=Hi%20Sarck%20Fusion%2C%20could%20you%20share%20your%20full%20product%20catalog%20and%20pricing%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 btn-secondary !border-[#25D366]/40 hover:!text-[#25D366] hover:!border-[#25D366]"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#25D366]">
              <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.44 9.9-9.9s-4.44-9.94-9.9-9.94z" />
            </svg>
            Get Full Catalog on WhatsApp
          </a>
        </Reveal>
      </section>

      {/* CERTIFICATIONS — moved up front, since trust matters most here */}
      <section className="section-pad !py-10 bg-forest">
        <Reveal>
          <p className="eyebrow mb-4">Certifications</p>
          <h2 className="font-display text-2xl md:text-3xl text-mist mb-8">Held to a Standard</h2>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 60}>
              <div className="glass rounded-2xl p-6 flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-full border border-gold/40 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-gold fill-none stroke-2">
                    <path d="M9 12l2 2 4-4M12 3l1.9 1.4 2.36-.1.73 2.25L19.3 8l-.73 2.25L19.3 12l-2.31 1.75-.73 2.25-2.36-.1L12 17.5l-1.9-1.6-2.36.1-.73-2.25L4.7 12l.73-2.25L4.7 8l2.31-1.45.73-2.25 2.36.1L12 3z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-base text-mist">{cert.name}</h3>
                  <p className="text-sage text-xs mt-1">{cert.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ContourDivider />

      {/* PRODUCTS BY CATEGORY */}
      {categories.map((cat, ci) => {
        const items = products.filter((p) => p.category === cat.slug)
        if (items.length === 0) return null
        return (
          <section key={cat.slug} className={`section-pad !py-12 ${ci % 2 === 0 ? 'bg-ink' : 'bg-forest'}`}>
            <Reveal>
              <div className="mb-8">
                <h2 className="font-display text-2xl md:text-3xl text-mist">{cat.name}</h2>
                <p className="text-sage text-sm mt-1">{cat.tagline}</p>
              </div>
            </Reveal>
            {cat.handlingNote && (
              <Reveal delay={40}>
                <p className="mb-6 text-sm text-sage/90 bg-ink/40 border border-white/10 rounded-xl px-4 py-3 max-w-2xl">
                  {cat.handlingNote}
                </p>
              </Reveal>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((product, i) => (
                <Reveal key={product.slug} delay={(i % 6) * 60}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
