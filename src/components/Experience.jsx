import { motion } from 'framer-motion'
import { experience } from '../data/experience'
import { fadeUp, lineGrow } from '../lib/motion'

export default function Experience() {
  return (
    <section id="experience" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
          <div className="font-mono text-[0.7rem] text-accent tracking-[0.15em] uppercase mb-3">02 / Experience</div>
          <h2 className="font-display font-bold tracking-tight leading-tight mb-12" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
            Where I've worked
          </h2>
        </motion.div>

        <div className="relative pl-10">
          {/* Timeline line */}
          <motion.div
            className="absolute left-[0.5rem] top-2 bottom-2 w-px origin-top"
            style={{ background: 'linear-gradient(to bottom, var(--color-accent-dim), var(--color-edge) 40%, var(--color-edge))' }}
            variants={lineGrow}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          />

          {experience.map((item, i) => (
            <motion.div
              key={i}
              className="relative pb-12 last:pb-0"
              variants={fadeUp}
              custom={i * 0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              {/* Dot */}
              <div className={`absolute -left-[2.15rem] top-1.5 w-2.5 h-2.5 rounded-full bg-bg border-2 ${
                item.current
                  ? 'border-accent shadow-[0_0_12px_rgba(212,99,92,0.3)]'
                  : 'border-edge'
              }`} />

              <div className="font-display font-semibold text-lg">{item.role}</div>
              <div className="text-secondary text-sm">{item.org}</div>
              <div className="font-mono text-xs text-accent tracking-wider mt-1">{item.dates}</div>
              <div className="text-tertiary text-sm mt-2 max-w-[50ch]">{item.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
