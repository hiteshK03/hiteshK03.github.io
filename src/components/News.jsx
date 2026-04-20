import { motion } from 'framer-motion'
import { news } from '../data/news'
import { fadeUp } from '../lib/motion'

const badgeColors = {
  paper: 'text-badge-paper border-badge-paper/40',
  workshop: 'text-badge-workshop border-badge-workshop/40',
  milestone: 'text-badge-milestone border-badge-milestone/40',
}

export default function News() {
  return (
    <section id="news" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
          <div className="font-mono text-[0.7rem] text-accent tracking-[0.15em] uppercase mb-3">06 / News</div>
          <h2 className="font-display font-bold tracking-tight leading-tight mb-12" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
            Latest updates
          </h2>
        </motion.div>

        <div className="max-w-2xl">
          {news.map((item, i) => (
            <motion.div
              key={i}
              className="grid grid-cols-[5.5rem_1fr] gap-4 py-4 border-b border-edge last:border-b-0"
              variants={fadeUp}
              custom={i * 0.08}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <div className="font-mono text-xs text-accent pt-0.5">{item.date}</div>
              <div>
                <div className="font-medium text-sm mb-0.5">{item.title}</div>
                <div className="text-sm text-tertiary">{item.description}</div>
                <span className={`inline-block font-mono text-[0.6rem] tracking-wider uppercase px-2 py-0.5 rounded mt-1.5 border ${badgeColors[item.badge]}`}>
                  {item.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
