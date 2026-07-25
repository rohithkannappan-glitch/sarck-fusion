import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal.jsx'
import { posts } from '../data/blog.js'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function Blog() {
  const [featured, ...rest] = posts

  return (
    <div>
      <section className="section-pad !pb-8 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">Journal</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-2xl leading-tight">
            Blog
          </h1>
          <p className="mt-5 text-sage max-w-lg">
            Notes from the farm — growing methods, certification, and the occasional
            harvest story.
          </p>
        </Reveal>
      </section>

      {/* FEATURED POST */}
      <section className="section-pad !pt-6 !pb-10 bg-ink">
        <Reveal>
          <Link
            to={`/blog/${featured.slug}`}
            className="group grid lg:grid-cols-2 gap-8 items-center glass rounded-3xl overflow-hidden"
          >
            <div className="aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden">
              <img
                src={featured.image}
                alt={featured.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-8 lg:p-10">
              <p className="text-gold text-xs tracking-widest uppercase">{featured.category}</p>
              <h2 className="font-display text-3xl text-mist mt-3 leading-tight group-hover:text-gold transition-colors">
                {featured.title}
              </h2>
              <p className="text-sage mt-4 leading-relaxed">{featured.excerpt}</p>
              <p className="text-sage/60 text-xs mt-6">{formatDate(featured.date)}</p>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* POST GRID */}
      <section className="section-pad !pt-0 bg-ink">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 6) * 60}>
              <Link to={`/blog/${post.slug}`} className="group glass rounded-2xl overflow-hidden h-full flex flex-col hover:border-gold/40 transition-colors">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-gold text-xs tracking-widest uppercase">{post.category}</p>
                  <h3 className="font-display text-lg text-mist mt-2 group-hover:text-gold transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sage text-sm mt-2 flex-1">{post.excerpt}</p>
                  <p className="text-sage/60 text-xs mt-4">{formatDate(post.date)}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
