import { motion } from 'framer-motion'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

/**
 * En-tête de section réutilisable : eyebrow + titre + sous-titre optionnel.
 * Utilisé par la quasi-totalité des sections pour garder une hiérarchie cohérente.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <motion.span
          custom={0}
          variants={fadeUp}
          {...revealProps}
          className="eyebrow"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        custom={0.08}
        variants={fadeUp}
        {...revealProps}
        className="text-h2 font-display font-semibold text-paper text-balance"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          custom={0.16}
          variants={fadeUp}
          {...revealProps}
          className="text-mist text-base md:text-lg leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
