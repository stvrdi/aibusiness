import { motion } from 'framer-motion'
import SectionHeading, { bodyFont, fadeUp } from './SectionHeading'

const stats = [
  { value: '40+', label: 'Systems in production' },
  { value: '12M+', label: 'Tasks automated yearly' },
  { value: '98%', label: 'Client retention' },
  { value: '6 yrs', label: 'Building applied AI' },
]

export default function About() {
  return (
    <section id="about" className="relative z-10 mx-auto w-[min(1380px,calc(100%-32px))] py-24 sm:w-[min(1380px,calc(100%-48px))] lg:py-32">
      <div className="grid items-start gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <SectionHeading
          align="left"
          eyebrow="About us"
          title={<>Engineers first, <em className="font-normal text-white/55">consultants second.</em></>}
          description="We're a small team of ML engineers and operators who got tired of watching businesses drown in busywork. So we started building the systems that make it disappear."
        />

        <motion.div {...fadeUp} transition={{ duration: 0.8, delay: 0.1 }} style={bodyFont}>
          <p className="text-base leading-7 text-white/55">
            Most AI consultancies sell decks. We ship working software. Every person on our team has
            deployed production systems at scale — at places like Google, Stripe, and early-stage
            startups that couldn't afford for things to break.
          </p>
          <p className="mt-5 text-base leading-7 text-white/55">
            We stay small on purpose: fewer clients, deeper work, and systems we're proud to
            maintain years after launch.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.07 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-6 py-5"
              >
                <strong className="font-serif text-4xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>{stat.value}</strong>
                <span className="mt-1 block text-xs text-white/40">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
