import { motion } from 'framer-motion'
import { fadeUp } from '../lib/motion'
import { asset } from '../lib/assets'

export default function About() {
  return (
    <section id="about" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="container mx-auto px-[clamp(1.25rem,4vw,3rem)]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
          <div className="font-mono text-[0.7rem] text-accent tracking-[0.15em] uppercase mb-3">01 / About</div>
          <h2 className="font-display font-bold tracking-tight leading-tight mb-4" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
            Hi, I'm Hitesh
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12 items-start">
          <motion.div variants={fadeUp} custom={0.1} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}>
            <img
              src={asset('images/profile.jpg')}
              alt="Hitesh Kandala"
              className="w-full aspect-square object-cover rounded-2xl border border-edge hover:border-accent-dim transition-colors duration-400"
            />
          </motion.div>

          <motion.div
            className="text-secondary leading-relaxed space-y-4"
            variants={fadeUp}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            <p>
              I'm currently working as an{' '}
              <span className="text-primary font-medium">AI Research Engineer at AMD</span>,
              tackling a breadth of problems across diffusion models, LLMs, VLMs, and VLAs with a focus on efficiency and performance.
            </p>
            <p>
              Previously, I was a{' '}
              <span className="text-primary font-medium">Research Fellow at Microsoft Research India</span>,
              advised by Jianwei Yang at Microsoft Research Redmond to investigate the capabilities of diffusion models in image editing and video/GIF generation.
            </p>
            <p>
              I'm fascinated by the synergy between different modalities — text, images, video, audio — mirroring human senses. As a stepping stone toward that grand intersection, I study the interaction between{' '}
              <span className="text-primary font-medium">vision, language, and robot actions</span>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
