import { motion } from 'framer-motion'
import SectionHeading, { bodyFont, fadeUp } from './SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Audit',
    description: 'We spend a week inside your operations mapping every repetitive task, bottleneck, and data silo.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'You get a prioritized automation roadmap with projected ROI for each system before anything is built.',
  },
  {
    number: '03',
    title: 'Build',
    description: 'We ship in two-week cycles. Every system runs alongside your team first, then takes over gradually.',
  },
  {
    number: '04',
    title: 'Scale',
    description: 'We monitor performance, retrain models, and expand automation as your business grows.',
  },
]

export default function Process() {
  return (
    <section id="process" className="relative z-10 border-y border-white/[0.06] bg-white/[0.015] py-24 lg:py-32">
      <div className="mx-auto w-[min(1380px,calc(100%-32px))] sm:w-[min(1380px,calc(100%-48px))]">
        <SectionHeading
          eyebrow="How we work"
          title={<>From audit to autopilot in <em className="font-normal text-white/55">weeks.</em></>}
          description="No year-long transformations. A tight, proven process that shows value inside the first month."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              {...fadeUp}
              transition={{ duration: 0.7, delay: i * 0.09 }}
              className="relative rounded-2xl border border-white/[0.07] bg-black/40 p-7"
            >
              <span className="font-serif text-5xl italic text-white/15">{step.number}</span>
              {i < steps.length - 1 && (
                <svg className="absolute -right-3 top-10 hidden h-5 w-6 text-white/20 lg:block" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 10h18m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <h3 className="mt-5 font-serif text-2xl font-normal">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/50" style={bodyFont}>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
