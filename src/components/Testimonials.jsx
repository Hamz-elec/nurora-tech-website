import SectionHeading from './SectionHeading'
import { testimonialsSection } from '../data/content'

// Marques placeholder affichées en défilement continu.
const logos = ['Atelier Nord', 'Studio Verre', 'Kaïros', 'Flux Digital', 'Marée Haute', 'Sillage']

export default function Testimonials() {
  const track = [...logos, ...logos]

  return (
    <section id="realisations-preview" className="section container-px">
      <SectionHeading
        eyebrow={testimonialsSection.eyebrow}
        title={testimonialsSection.title}
        align="center"
      />

      <div className="relative mt-14 overflow-hidden">
        <div className="flex gap-16 w-max animate-marquee">
          {track.map((logo, i) => (
            <span
              key={`${logo}-${i}`}
              className="font-display text-xl md:text-2xl text-mist/50 whitespace-nowrap select-none"
            >
              {logo}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
      </div>
    </section>
  )
}
