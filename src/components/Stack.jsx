import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { stack } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

export default function Stack() {
  return (
    <section className="section container-px">
      <SectionHeading eyebrow={stack.eyebrow} title={stack.title} align="center" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
        {stack.categories.map((cat, i) => (
          <motion.div
            key={cat.label}
            custom={i * 0.1}
            variants={fadeUp}
            {...revealProps}
            className="rounded-2xl border border-line p-6 hover:border-accent-light/40 transition-colors duration-300"
          >
            <p className="text-xs uppercase tracking-wide text-accent-light mb-4">{cat.label}</p>
            <ul className="flex flex-col gap-2.5">
              {cat.items.map((tech) => (
                <li key={tech} className="text-paper text-sm font-medium flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-mist" />
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
