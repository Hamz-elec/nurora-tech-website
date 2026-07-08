import { footer } from '../data/content'

export default function Footer() {
  return (
    <footer className="container-px py-10 border-t border-line mt-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-accent text-white font-display font-bold text-xs">
            N
          </span>
          <span className="font-display font-medium text-paper text-sm">{footer.name}</span>
        </div>

        <a href={`mailto:${footer.email}`} className="text-sm text-mist hover:text-paper transition-colors">
          {footer.email}
        </a>

        <div className="flex items-center gap-5">
          {footer.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-mist hover:text-paper transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-mist/60 mt-8">{footer.copyright}</p>
    </footer>
  )
}
