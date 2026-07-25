import { Reveal } from '../components/Reveal.jsx'

// Demo images — swap in real farm photography. Heights vary to create
// the Pinterest-style masonry effect via CSS columns.
const images = [
  { src: 'https://picsum.photos/seed/gal-1/700/900', alt: 'Terraced vegetable beds' },
  { src: 'https://picsum.photos/seed/gal-2/700/500', alt: 'Morning mist over the hills' },
  { src: 'https://picsum.photos/seed/gal-3/700/800', alt: 'Hand-harvested tea leaves' },
  { src: 'https://picsum.photos/seed/gal-4/700/700', alt: 'Coffee cherries on the branch' },
  { src: 'https://picsum.photos/seed/gal-5/700/950', alt: 'Farm worker sorting produce' },
  { src: 'https://picsum.photos/seed/gal-6/700/600', alt: 'Dried spices in wooden trays' },
  { src: 'https://picsum.photos/seed/gal-7/700/850', alt: 'Mushroom growing house' },
  { src: 'https://picsum.photos/seed/gal-8/700/650', alt: 'Nursery saplings in rows' },
  { src: 'https://picsum.photos/seed/gal-9/700/750', alt: 'Compost turning at the farm' },
]

export default function Gallery() {
  return (
    <div>
      <section className="section-pad !pb-8 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">Gallery</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-2xl leading-tight">
            From the Farm
          </h1>
        </Reveal>
      </section>

      <section className="section-pad !pt-6 bg-ink">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {images.map((img, i) => (
            <Reveal key={img.src} delay={(i % 6) * 60} className="mb-5 break-inside-avoid">
              <div className="rounded-2xl overflow-hidden group">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
