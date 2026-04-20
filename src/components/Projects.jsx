import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { fadeUp } from '../lib/motion'
import { asset } from '../lib/assets'

export default function Projects() {
  return (
    <section id="projects" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
          <div className="font-mono text-[0.7rem] text-accent tracking-[0.15em] uppercase mb-3">04 / Projects</div>
          <h2 className="font-display font-bold tracking-tight leading-tight mb-12" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
            Things I've built
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.link}
              target={project.link.startsWith('http') ? '_blank' : undefined}
              rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group block bg-surface border border-edge rounded-2xl overflow-hidden hover:bg-surface-hover hover:-translate-y-1 active:scale-[0.98] transition-all duration-300"
              variants={fadeUp}
              custom={i * 0.08}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
            >
              <div className="overflow-hidden">
                <img
                  src={asset(project.image)}
                  alt={project.title}
                  className="w-full aspect-[16/10] object-cover border-b border-edge group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="font-mono text-[0.65rem] text-accent tracking-wider uppercase mb-1.5">{project.tag}</div>
                <h3 className="font-display font-semibold mb-1.5">{project.title}</h3>
                <p className="text-sm text-secondary leading-relaxed">{project.description}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
