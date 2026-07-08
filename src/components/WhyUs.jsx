import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { Icon } from './Icons'
import { whyUs } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

export default function WhyUs() {
  return (
    <section className="section container-px bg-ink-800/40 rounded-[2.5rem] mx-4 md:mx-8 lg:mx-16 border border-line">
      <div className="container-px !px-0">
        <SectionHeading eyebrow={whyUs.eyebrow} title={whyUs.title} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-14">
        {whyUs.items.map((reason, i) => (
          <motion.div
            key={reason.title}
            custom={i * 0.08}
            variants={fadeUp}
            {...revealProps}
            className="flex flex-col gap-4 p-6 rounded-2xl border border-line hover:border-accent-light/40 transition-colors duration-300"
          >
            <Icon name={reason.icon} className="w-6 h-6 text-accent-light" />
            <h3 className="font-display font-semibold text-paper">{reason.title}</h3>
            <p className="text-mist text-sm leading-relaxed">{reason.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
