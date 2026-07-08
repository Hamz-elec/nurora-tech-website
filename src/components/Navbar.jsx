import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, hero } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-ink-900/80 backdrop-blur-lg border-b border-line' : 'py-5 bg-transparent'
      }`}
    >
      <nav className="container-px flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent text-white font-display font-bold text-sm transition-transform duration-300 group-hover:rotate-6">
            N
          </span>
          <span className="font-display font-semibold text-paper tracking-tight">Nurora Tech</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-sm text-mist hover:text-paper transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-light transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a href={hero.ctaPrimary.href} target="_blank" rel="noreferrer" className="btn-primary">
            {hero.ctaPrimary.label}
          </a>
        </div>

        <button
          aria-label="Ouvrir le menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block w-6 h-px bg-paper transition-transform duration-300 ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
          <span className={`block w-6 h-px bg-paper transition-transform duration-300 ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-line mt-5 bg-ink-900/95 backdrop-blur-lg"
          >
            <ul className="container-px flex flex-col gap-5 py-6">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-base text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={hero.ctaPrimary.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary w-full"
                  onClick={() => setOpen(false)}
                >
                  {hero.ctaPrimary.label}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
