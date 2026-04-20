import { motion } from 'framer-motion'
import { publications } from '../data/publications'
import { fadeUp } from '../lib/motion'
import { asset } from '../lib/assets'

function AuthorName({ name }) {
  const isMe = name.includes('Hitesh Kandala')
  return isMe
    ? <span className="text-primary font-medium">{name}</span>
    : <span>{name}</span>
}

function PubCard({ pub, index }) {
  if (pub.featured) {
    return (
      <motion.div
        className="col-span-full grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-6 items-center bg-surface border border-edge rounded-2xl p-6 hover:bg-surface-hover hover:-translate-y-1 active:scale-[0.98] transition-all duration-300"
        variants={fadeUp}
        custom={index * 0.08}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        <img src={asset(pub.image)} alt={pub.title} className="w-full rounded-lg border border-edge" />
        <div>
          <span className="inline-block font-mono text-[0.7rem] tracking-wider text-accent border border-accent-dim px-2.5 py-0.5 rounded-full mb-3">
            {pub.venue}
          </span>
          <h3 className="font-display font-semibold text-base leading-snug mb-2">{pub.title}</h3>
          <p className="text-sm text-secondary mb-3">
            {pub.authors.map((a, i) => (
              <span key={i}>
                <AuthorName name={a} />
                {i < pub.authors.length - 1 && ', '}
              </span>
            ))}
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(pub.links).map(([label, href]) => (
              <a key={label} href={href} className="font-mono text-[0.7rem] px-2.5 py-0.5 border border-edge rounded text-secondary hover:border-accent-dim hover:text-accent transition-all duration-150">
                {label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className="bg-surface border border-edge rounded-2xl p-6 hover:bg-surface-hover hover:-translate-y-1 active:scale-[0.98] transition-all duration-300"
      variants={fadeUp}
      custom={index * 0.08}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      <img src={asset(pub.image)} alt={pub.title} className="w-full rounded-lg border border-edge mb-3" />
      <span className="inline-block font-mono text-[0.7rem] tracking-wider text-accent border border-accent-dim px-2.5 py-0.5 rounded-full mb-3">
        {pub.venue}
      </span>
      <h3 className="font-display font-semibold text-base leading-snug mb-1.5">{pub.title}</h3>
      <p className="text-sm text-secondary mb-3">
        {pub.authors.map((a, i) => (
          <span key={i}>
            <AuthorName name={a} />
            {i < pub.authors.length - 1 && ', '}
          </span>
        ))}
      </p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(pub.links).map(([label, href]) => (
          <a key={label} href={href} className="font-mono text-[0.7rem] px-2.5 py-0.5 border border-edge rounded text-secondary hover:border-accent-dim hover:text-accent transition-all duration-150">
            {label}
          </a>
        ))}
      </div>
    </motion.div>
  )
}

export default function Publications() {
  return (
    <section id="publications" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
          <div className="font-mono text-[0.7rem] text-accent tracking-[0.15em] uppercase mb-3">03 / Publications</div>
          <h2 className="font-display font-bold tracking-tight leading-tight mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
            Research papers
          </h2>
          <p className="text-secondary max-w-[55ch] mb-12">
            Select publications across computer vision, multimodal learning, and generative models.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {publications.map((pub, i) => (
            <PubCard key={pub.id} pub={pub} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
