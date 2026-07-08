import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { faq } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'
import { PlusIcon } from './Icons'

function FaqItem({ item, isOpen, onToggle, index }) {
  return (
    <motion.div
      custom={index * 0.06}
      variants={fadeUp}
      {...revealProps}
      className="border-b border-line"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 py-6 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-display font-medium text-paper text-base md:text-lg">
          {item.question}
        </span>
        <span
          className={`shrink-0 w-8 h-8 rounded-full border border-line flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-accent border-accent rotate-45' : 'group-hover:border-accent-light/50'
          }`}
        >
          <PlusIcon className="w-4 h-4 text-paper" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-mist text-sm leading-relaxed pb-6 pr-14">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section container-px max-w-3xl mx-auto">
      <motion.h2
        custom={0}
        variants={fadeUp}
        {...revealProps}
        className="text-h2 font-display font-semibold text-paper text-center mb-12"
      >
        {faq.title}
      </motion.h2>

      <div>
        {faq.items.map((item, i) => (
          <FaqItem
            key={item.question}
            item={item}
            index={i}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  )
}
