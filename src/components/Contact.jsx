import { motion } from 'framer-motion'
import { fadeUp } from '../lib/motion'

export default function Contact() {
  return (
    <section id="contact" className="py-[clamp(5rem,12vw,10rem)] text-center">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
          <div className="font-mono text-[0.7rem] text-accent tracking-[0.15em] uppercase mb-3">07 / Contact</div>
          <h2 className="font-display font-bold tracking-tight leading-tight mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
            Get in touch
          </h2>
          <p className="text-secondary max-w-[55ch] mx-auto mb-8">
            Always open to interesting conversations about AI research, collaboration opportunities, or just a friendly hello.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-3"
          variants={fadeUp}
          custom={0.1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
        >
          <a href="mailto:khitesh2000@gmail.com" className="btn-accent">Email</a>
          <a href="https://github.com/hiteshK03" target="_blank" rel="noopener noreferrer" className="btn-base">GitHub</a>
          <a href="https://www.linkedin.com/in/hitesh-kandala/" target="_blank" rel="noopener noreferrer" className="btn-base">LinkedIn</a>
          <a href="https://scholar.google.com/citations?user=Z36s8YMAAAAJ" target="_blank" rel="noopener noreferrer" className="btn-base">Google Scholar</a>
        </motion.div>
      </div>
    </section>
  )
}
