import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { realisations } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

export default function Realisations() {
  return (
    <section id="realisations" className="section container-px">
      <SectionHeading eyebrow={realisations.eyebrow} title={realisations.title} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14">
        {realisations.items.map((item, i) => (
          <motion.div
            key={item.title}
            custom={i * 0.1}
            variants={fadeUp}
            {...revealProps}
            className="card p-8 flex flex-col justify-between min-h-[220px] group cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-accent-light border border-accent-light/30 rounded-full px-3 py-1">
                {item.tag}
              </span>
              <span className="w-9 h-9 rounded-full border border-line flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:border-accent group-hover:rotate-45">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
            <div>
              <h3 className="text-h3 font-display font-semibold text-paper mb-2">{item.title}</h3>
              <p className="text-mist text-sm leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
