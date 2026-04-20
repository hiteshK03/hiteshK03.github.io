import { motion } from 'framer-motion'
import { skills } from '../data/skills'
import { fadeUp } from '../lib/motion'

export default function Skills() {
  return (
    <section id="skills" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
          <div className="font-mono text-[0.7rem] text-accent tracking-[0.15em] uppercase mb-3">05 / Skills</div>
          <h2 className="font-display font-bold tracking-tight leading-tight mb-12" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
            Tech I work with
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((group, i) => (
            <motion.div
              key={group.group}
              variants={fadeUp}
              custom={i * 0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <div className="font-mono text-[0.7rem] text-accent tracking-widest uppercase mb-4">{group.group}</div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-3.5 py-1.5 bg-surface border border-edge rounded-lg text-secondary hover:border-accent-dim hover:text-primary transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
