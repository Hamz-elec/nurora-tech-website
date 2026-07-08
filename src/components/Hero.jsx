import { motion } from 'framer-motion'
import { hero } from '../data/content'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      {/* Fond décoratif */}
      <div className="absolute inset-0 -z-10 bg-grid-glow" aria-hidden="true" />
      <div
        className="absolute -z-10 top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="container-px flex flex-col items-center text-center gap-7"
      >
        <motion.span variants={item} className="eyebrow">
          {hero.eyebrow}
        </motion.span>

        <motion.h1
          variants={item}
          className="font-display font-semibold text-hero text-paper max-w-4xl text-balance"
        >
          {hero.title}
        </motion.h1>

        <motion.p variants={item} className="text-mist text-base md:text-lg max-w-2xl leading-relaxed">
          {hero.subtitle}
        </motion.p>

        <motion.div variants={item} className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <a href={hero.ctaPrimary.href} target="_blank" rel="noreferrer" className="btn-primary">
            {hero.ctaPrimary.label}
          </a>
          <a href={hero.ctaSecondary.href} className="btn-secondary">
            {hero.ctaSecondary.label}
          </a>
        </motion.div>

        {/* Panneau "système de croissance" avec stats animées */}
        <motion.div
          variants={item}
          className="relative mt-16 w-full max-w-3xl rounded-3xl border border-line bg-ink-800/50 backdrop-blur-sm p-8 md:p-10 shadow-glow animate-float"
        >
          <p className="text-sm text-mist mb-6">{hero.panelLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {hero.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.15 }}
                className="rounded-2xl border border-line bg-ink-700/50 p-5 text-left"
              >
                <p className="text-xs text-mist uppercase tracking-wide mb-2">{stat.label}</p>
                <p className="font-display text-lg font-semibold text-paper">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
