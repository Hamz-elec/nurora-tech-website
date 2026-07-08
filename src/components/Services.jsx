import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { Icon } from './Icons'
import { services } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

export default function Services() {
  return (
    <section id="services" className="section container-px">
      <SectionHeading
        eyebrow={services.eyebrow}
        title={services.title}
        subtitle={services.subtitle}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
        {services.items.map((service, i) => (
          <motion.div
            key={service.title}
            custom={i * 0.08}
            variants={fadeUp}
            {...revealProps}
            className="card p-7 group"
          >
            <div className="w-11 h-11 rounded-xl bg-accent/15 text-accent-light flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
              <Icon name={service.icon} className="w-5 h-5" />
            </div>
            <h3 className="text-h3 font-display font-semibold text-paper mb-2">{service.title}</h3>
            <p className="text-mist text-sm leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
