// Icônes SVG légères, dessinées à la main pour éviter une dépendance lourde.
// Chaque icône accepte className pour être stylée via Tailwind.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export const RocketIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 2c3 2 5 6 5 10 0 2-1 4-2 5l-3 3-3-3c-1-1-2-3-2-5 0-4 2-8 5-10Z" />
    <circle cx="12" cy="10" r="2" />
    <path d="M9 16l-3 3M15 16l3 3" />
  </svg>
)

export const GlobeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 4 5.7 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.7-4-9s1.5-6.5 4-9Z" />
  </svg>
)

export const CodeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M8 4 2 12l6 8M16 4l6 8-6 8" />
  </svg>
)

export const BotIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <rect x="4" y="8" width="16" height="12" rx="3" />
    <path d="M12 8V4M9 3h6" />
    <circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none" />
    <path d="M9 18h6" />
  </svg>
)

export const ShieldIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

export const TargetIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="0.6" fill="currentColor" />
  </svg>
)

export const SettingsIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14 3h-4l-.6 2.5a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.3-.9a7 7 0 0 0 2 1.2L10 21h4l.6-2.5a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z" />
  </svg>
)

export const SparklesIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
    <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
  </svg>
)

export const GemIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M6 3h12l3 5-9 13L3 8l3-5Z" />
    <path d="M3 8h18M9 3l3 5 3-5M12 8l-3 13M12 8l3 13" />
  </svg>
)

export const ZapIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
)

export const ArrowRightIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const PlusIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} {...base}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

const icons = {
  rocket: RocketIcon,
  globe: GlobeIcon,
  code: CodeIcon,
  bot: BotIcon,
  shield: ShieldIcon,
  target: TargetIcon,
  settings: SettingsIcon,
  sparkles: SparklesIcon,
  gem: GemIcon,
  zap: ZapIcon,
}

export const Icon = ({ name, className }) => {
  const Component = icons[name]
  if (!Component) return null
  return <Component className={className} />
}
