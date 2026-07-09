import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { expertise } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

// Une image thématique par pilier d'expertise (photos libres de droits,
// Unsplash). Pour remplacer par vos propres visuels : déposez vos fichiers
// dans src/assets/ et remplacez ces URLs par vos imports locaux.
const images = {
  'workspace-1':
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80', // acquisition digitale : statistiques / dashboard sur laptop
  'workspace-2':
    'https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=800&q=80', // automatisation opérationnelle : bras robotisé industriel
  'workspace-3':
    'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?auto=format&fit=crop&w=800&q=80', // IA appliquée : puce IA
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
            className="card overflow-hidden"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={images[exp.image]}
                alt={exp.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent" />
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
