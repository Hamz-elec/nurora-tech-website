import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { expertise } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

// Dégradés distincts par carte pour remplacer les photos, en gardant
// une ambiance "workspace minimal" cohérente avec le reste du design.
const gradients = {
  'workspace-1': 'from-accent/30 via-ink-700 to-ink-800',
  'workspace-2': 'from-ink-700 via-accent-dim/25 to-ink-800',
  'workspace-3': 'from-ink-700 via-ink-800 to-accent/20',
}

export default function Expertise() {
  return (
    <section className="section container-px">
      <SectionHeading
        eyebrow={expertise.eyebrow}
        title={expertise.title}
        subtitle={expertise.subtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
        {expertise.items.map((exp, i) => (
          <motion.div
            key={exp.title}
            custom={i * 0.1}
            variants={fadeUp}
            {...revealProps}
            className="card overflow-hidden group"
          >
            <div className={`relative h-48 bg-gradient-to-br ${gradients[exp.image]} overflow-hidden`}>
              <div className="absolute inset-0 bg-noise opacity-40" aria-hidden="true" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3" />
              </div>
            </div>
            <div className="p-7">
              <h3 className="text-h3 font-display font-semibold text-paper mb-2">{exp.title}</h3>
              <p className="text-mist text-sm leading-relaxed">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
