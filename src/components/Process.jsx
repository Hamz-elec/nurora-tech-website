import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { process } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

export default function Process() {
  return (
    <section id="process" className="section container-px">
      <SectionHeading eyebrow={process.eyebrow} title={process.title} align="center" />

      <div className="relative mt-16">
        {/* Ligne de connexion (desktop uniquement) */}
        <div className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-line" aria-hidden="true" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {process.steps.map((step, i) => (
            <motion.div
              key={step.number}
              custom={i * 0.1}
              variants={fadeUp}
              {...revealProps}
              className="relative flex flex-col gap-4"
            >
              <div className="relative z-10 w-12 h-12 rounded-full bg-ink-900 border border-accent-light/40 flex items-center justify-center font-display font-semibold text-accent-light text-sm">
                {step.number}
              </div>
              <h3 className="font-display font-semibold text-paper">{step.title}</h3>
              <p className="text-mist text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
