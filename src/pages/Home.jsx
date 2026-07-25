import { Link } from 'react-router-dom'
import { Reveal, ContourDivider } from '../components/Reveal.jsx'
import { categories, testimonials } from '../data/products.js'

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-contour bg-repeat opacity-60" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('https://picsum.photos/seed/sarck-hero/1800/1200')" }}
          aria-hidden="true"
        />

        <div className="relative z-10 section-pad !py-0 w-full">
          <Reveal>
            <p className="eyebrow mb-6">Sarck Fusion Private Limited &middot; The Nilgiris</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] text-mist max-w-4xl">
              Together We Grow,
              <br />
              <span className="italic text-gold">Together We Prosper.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 text-sage text-lg max-w-xl leading-relaxed">
              A premium agricultural brand rooted in the hills of the Nilgiris — combining
              traditional farming wisdom with modern technique to grow food, and trust, that
              lasts.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/order" className="btn-primary">
                Place an Order
              </Link>
              <Link to="/products" className="btn-secondary">
                Explore Products
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-sage/60">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <span className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </section>

      <ContourDivider />

      {/* FEATURED PRODUCTS */}
      <section className="section-pad bg-forest">
        <Reveal>
          <p className="eyebrow mb-4">What We Grow</p>
          <h2 className="font-display text-4xl md:text-5xl text-mist max-w-2xl">
            Featured Categories
          </h2>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(0, 8).map((cat, i) => (
            <Reveal key={cat.slug} delay={i * 60}>
              <Link
                to="/products"
                className="group block rounded-2xl overflow-hidden glass hover:border-gold/40 transition-colors"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg text-mist">{cat.name}</h3>
                  <p className="text-sage text-sm mt-1">{cat.tagline}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 text-center">
            <Link to="/products" className="btn-secondary">
              View All Products
            </Link>
          </div>
        </Reveal>
      </section>

      <ContourDivider flip />

      {/* WHY CHOOSE US */}
      <section className="section-pad bg-ink">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="eyebrow mb-4">Why Sarck Fusion</p>
            <h2 className="font-display text-4xl md:text-5xl text-mist leading-tight">
              Farming as a craft, not a shortcut.
            </h2>
            <p className="mt-6 text-sage leading-relaxed max-w-lg">
              Every product carries the discipline of traditional agriculture and the precision
              of modern practice. We work with the land in the Nilgiris rather than against it —
              which is slower, and worth it.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: 'Chemical-Free', desc: 'No synthetic pesticides or fertilizers, ever.' },
              { title: 'Small-Batch', desc: 'Grown in limited quantity to protect quality.' },
              { title: 'Traceable', desc: 'Every batch traced back to its plot of origin.' },
              { title: 'Community-Rooted', desc: 'Partnered with local farming families.' },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="glass rounded-2xl p-6 h-full">
                  <span className="text-gold font-display text-2xl italic">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-lg text-mist mt-3">{item.title}</h3>
                  <p className="text-sage text-sm mt-2">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="section-pad bg-moss relative overflow-hidden">
        <div className="absolute inset-0 bg-contour bg-repeat opacity-40" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="eyebrow mb-4">Our Commitment</p>
            <h2 className="font-display text-4xl md:text-5xl text-mist leading-tight">
              Preserving the land for the generations that farm it next.
            </h2>
            <p className="mt-6 text-sage leading-relaxed">
              Sustainability isn't a claim we make — it's a constraint we design around. Water
              conservation, soil regeneration and biodiversity guide every decision on the farm,
              long before they reach a label.
            </p>
          </Reveal>
        </div>
      </section>

      <ContourDivider />

      {/* VIDEO */}
      <section className="section-pad bg-ink">
        <Reveal>
          <p className="eyebrow mb-4 text-center">See It For Yourself</p>
          <h2 className="font-display text-4xl md:text-5xl text-mist text-center mb-12 max-w-2xl mx-auto">
            A Walk Through the Farm
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden glass aspect-video relative group cursor-pointer">
            {/* Placeholder — replace this div with a real <video> tag or a
                YouTube/Vimeo <iframe> embed once footage is ready. */}
            <img
              src="https://picsum.photos/seed/sarck-video/1600/900"
              alt="Farm walkthrough video placeholder"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
              <span className="w-20 h-20 rounded-full bg-gold/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-ink ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
            <p className="absolute bottom-4 left-4 text-mist/80 text-xs">
              Video placeholder — add your farm walkthrough here
            </p>
          </div>
        </Reveal>
      </section>

      <ContourDivider flip />

      {/* TESTIMONIALS */}
      <section className="section-pad bg-forest">
        <Reveal>
          <p className="eyebrow mb-4 text-center">In Their Words</p>
          <h2 className="font-display text-4xl md:text-5xl text-mist text-center mb-14">
            What People Say
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="glass rounded-2xl p-8 h-full flex flex-col">
                <span className="text-gold font-display text-4xl italic leading-none">&ldquo;</span>
                <p className="text-mist/90 mt-2 flex-1">{t.quote}</p>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <p className="text-mist text-sm font-semibold">{t.name}</p>
                  <p className="text-sage text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <div className="mt-10 text-center">
            <Link to="/reviews" className="text-gold text-sm hover:underline">
              Read All Reviews &rarr;
            </Link>
          </div>
        </Reveal>
      </section>

      {/* CONTACT CTA */}
      <section className="section-pad bg-ink text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl text-mist max-w-2xl mx-auto leading-tight">
            Let's grow something worth trusting.
          </h2>
          <p className="mt-5 text-sage max-w-md mx-auto">
            Wholesale, retail, or just curious — we'd love to hear from you.
          </p>
          <div className="mt-8">
            <Link to="/contact" className="btn-primary">
              Get in Touch
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
