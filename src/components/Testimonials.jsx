import { motion } from 'framer-motion'
import SectionHeading, { bodyFont, fadeUp } from './SectionHeading'

const testimonials = [
  {
    quote: 'They automated our entire dispatch operation in six weeks. What used to take a team of eight now runs itself — and runs better.',
    name: 'Sarah Chen',
    role: 'COO, Meridian Logistics',
    initials: 'SC',
  },
  {
    quote: 'The research copilot they built gives every analyst on my team back more than a full day each week. It paid for itself in the first month.',
    name: 'Marcus Webb',
    role: 'Managing Partner, Northwind Capital',
    initials: 'MW',
  },
  {
    quote: "I've worked with three AI vendors before this. They were the first ones who shipped something our staff actually uses every single day.",
    name: 'Dr. Alina Reyes',
    role: 'Founder, Halo Health',
    initials: 'AR',
  },
]

export default function Testimonials() {
  return (
    <section className="relative z-10 border-y border-white/[0.06] bg-white/[0.015] py-24 lg:py-32">
      <div className="mx-auto w-[min(1380px,calc(100%-32px))] sm:w-[min(1380px,calc(100%-48px))]">
        <SectionHeading
          eyebrow="What clients say"
          title={<>Trusted by teams who <em className="font-normal text-white/55">measure everything.</em></>}
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.figure
              key={testimonial.name}
              {...fadeUp}
              transition={{ duration: 0.7, delay: i * 0.09 }}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-black/40 p-8"
            >
              <div>
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-100/60" fill="currentColor" aria-hidden="true">
                  <path d="M9.5 5C6 6.5 4 9.3 4 13.2c0 3 1.8 5 4.2 5 2 0 3.6-1.5 3.6-3.5S10.3 11.3 8.4 11.3c-.3 0-.7 0-.9.1.4-2 1.8-3.7 3.6-4.6L9.5 5Zm10 0C16 6.5 14 9.3 14 13.2c0 3 1.8 5 4.2 5 2 0 3.6-1.5 3.6-3.5s-1.5-3.4-3.4-3.4c-.3 0-.7 0-.9.1.4-2 1.8-3.7 3.6-4.6L19.5 5Z" />
                </svg>
                <blockquote className="mt-5 font-serif text-xl leading-snug text-white/85">
                  {testimonial.quote}
                </blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-white/[0.07] pt-6" style={bodyFont}>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-cyan-100/20 bg-cyan-300/10 text-xs text-cyan-100">
                  {testimonial.initials}
                </span>
                <span>
                  <strong className="block text-sm font-medium text-white/85">{testimonial.name}</strong>
                  <span className="text-xs text-white/40">{testimonial.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
