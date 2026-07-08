import { motion } from 'framer-motion'
import { ctaBanner } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

export default function CtaBanner() {
  return (
    <section className="container-px">
      <motion.div
        custom={0}
        variants={fadeUp}
        {...revealProps}
        className="relative overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-br from-accent/20 via-ink-800 to-ink-800 px-8 py-16 md:py-20 text-center"
      >
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[100px]"
          aria-hidden="true"
        />
        <h2 className="relative text-h2 font-display font-semibold text-paper max-w-2xl mx-auto text-balance">
          {ctaBanner.title}
        </h2>
        <a
          href={ctaBanner.cta.href}
          target="_blank"
          rel="noreferrer"
          className="relative btn-primary mt-8 inline-flex"
        >
          {ctaBanner.cta.label}
        </a>
      </motion.div>
    </section>
  )
}
