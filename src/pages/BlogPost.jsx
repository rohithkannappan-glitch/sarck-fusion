import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Reveal } from '../components/Reveal.jsx'
import { posts } from '../data/blog.js'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
}

// Minimal markdown: only handles **bold** segments, nothing else.
function renderWithBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="text-mist font-semibold">{part.slice(2, -2)}</strong>
    ) : (
      part
    )
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  useEffect(() => {
    if (post) document.title = `${post.title} | Sarck Fusion`
  }, [post])

  if (!post) return <Navigate to="/blog" replace />

  return (
    <div>
      <section className="section-pad !pb-8 bg-ink">
        <Reveal>
          <Link to="/blog" className="text-sage text-sm hover:text-gold transition-colors">
            &larr; Back to Blog
          </Link>
          <p className="eyebrow mt-6 mb-4">{post.category}</p>
          <h1 className="font-display text-4xl md:text-5xl text-mist max-w-2xl leading-tight">
            {post.title}
          </h1>
          <p className="text-sage/70 text-sm mt-4">{formatDate(post.date)}</p>
        </Reveal>
      </section>

      <section className="section-pad !pt-0 bg-ink">
        <Reveal>
          <div className="rounded-3xl overflow-hidden mb-10">
            <img src={post.image} alt={post.title} className="w-full h-auto object-cover" />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="max-w-2xl space-y-6 text-sage text-lg leading-relaxed">
            {post.content.map((para, i) => (
              <p key={i}>{renderWithBold(para)}</p>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  )
}
