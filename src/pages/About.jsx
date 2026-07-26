import { Reveal, ContourDivider } from '../components/Reveal.jsx'

export default function About() {
  return (
    <div>
      <section className="section-pad !pb-12 bg-ink">
        <Reveal>
          <p className="eyebrow mb-4">About Sarck Fusion</p>
          <h1 className="font-display text-5xl md:text-6xl text-mist max-w-3xl leading-tight">
            Growing a Sustainable Future
          </h1>
        </Reveal>
      </section>

      <section className="section-pad !pt-0 bg-ink grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
        <Reveal>
          <div className="space-y-6 text-sage leading-relaxed text-lg">
            <p>
              Sarck Fusion Private Limited is dedicated to promoting sustainable agriculture
              through responsible farming practices, innovation, and community engagement.
              Nestled in the beautiful Nilgiris, we aim to provide naturally grown produce while
              preserving the environment for future generations.
            </p>
            <p>
              <strong className="text-mist">Where it comes from:</strong> vegetables, fruits,
              spices, tea and coffee are grown on our own farms in the Nilgiris. Meat is sourced
              from trusted local partner farms and hygienically processed on order. Every batch
              can be traced back to where it was grown or reared.
            </p>
            <p>
              Our vision is to become a trusted name in organic agriculture by combining
              traditional farming wisdom with modern agricultural techniques.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-3xl overflow-hidden">
            <img
              src="https://picsum.photos/seed/sarck-about/900/1100"
              alt="Nilgiris hillside farmland"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>
      </section>

      <ContourDivider />

      {/* MISSION / VISION / VALUES */}
      <section className="section-pad bg-forest">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Mission',
              body: 'To grow naturally, trade fairly, and leave the land better than we found it.',
            },
            {
              title: 'Vision',
              body: 'To become a trusted name in organic agriculture across South India and beyond.',
            },
            {
              title: 'Values',
              body: 'Integrity in practice, respect for tradition, and openness to what works.',
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="glass rounded-2xl p-8 h-full">
                <h3 className="font-display text-2xl text-gold italic">{item.title}</h3>
                <p className="text-sage mt-4 leading-relaxed">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BRAND POSITIONING */}
      <section className="section-pad bg-ink text-center">
        <Reveal>
          <p className="eyebrow mb-4">More Than a Farm</p>
          <h2 className="font-display text-3xl md:text-4xl text-mist max-w-2xl mx-auto leading-tight">
            A premium agricultural brand, built to grow beyond the field —
            <span className="text-gold italic"> into training, consultancy, value-added products, and agri-tech.</span>
          </h2>
        </Reveal>
      </section>
    </div>
  )
}
