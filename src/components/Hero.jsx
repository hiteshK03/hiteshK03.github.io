import { motion } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background orbs */}
      <div className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.06] -top-[10%] -right-[5%] animate-[orbFloat_20s_ease-in-out_infinite_alternate]" style={{ background: 'oklch(55% 0.15 15)' }} />
      <div className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-[0.06] -bottom-[20%] -left-[10%] animate-[orbFloat_20s_ease-in-out_infinite_alternate_-10s]" style={{ background: 'oklch(50% 0.08 220)' }} />

      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)] relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="font-mono text-xs text-accent tracking-[0.15em] uppercase mb-5"
        >
          AI Research Engineer
        </motion.div>

        <h1 className="font-display font-extrabold leading-[0.95] tracking-[-0.03em] mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}>
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            Hitesh
          </motion.span>
          <br />
          <motion.span
            className="inline-block text-secondary"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            Kandala
          </motion.span>
        </h1>

        <motion.p
          className="text-secondary max-w-[40ch] leading-relaxed mb-10"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          Building at the intersection of vision, language, and action.
          Diffusion models, VLMs, and robotics at AMD.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
        >
          <a href={`${BASE}assets/Hitesh_Kandala_CV_PhD.pdf`} className="btn-accent">Resume</a>
          <a href="https://scholar.google.com/citations?user=Z36s8YMAAAAJ" target="_blank" rel="noopener noreferrer" className="btn-base">Google Scholar</a>
          <a href="https://github.com/hiteshK03" target="_blank" rel="noopener noreferrer" className="btn-base">GitHub</a>
          <a href="https://www.linkedin.com/in/hitesh-kandala/" target="_blank" rel="noopener noreferrer" className="btn-base">LinkedIn</a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-tertiary"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1 }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-tertiary to-transparent animate-pulse" />
        <span className="text-[0.7rem] tracking-[0.1em] uppercase">scroll</span>
      </motion.div>
    </section>
  )
}
