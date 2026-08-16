import { motion } from 'framer-motion'
import SectionHeading, { bodyFont, fadeUp } from './SectionHeading'

const services = [
  {
    title: 'Workflow Automation',
    description: 'We map your repetitive operations and replace them with reliable AI pipelines that run around the clock.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-6 w-6">
        <path d="M4 7h10M4 12h16M4 17h7" strokeLinecap="round" />
        <circle cx="18" cy="7" r="2.2" />
        <circle cx="15" cy="17" r="2.2" />
      </svg>
    ),
  },
  {
    title: 'Custom AI Agents',
    description: 'Purpose-built agents that handle support, research, and outreach with your tone and your rules.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-6 w-6">
        <path d="M12 3 14 9.5 20.5 12 14 14.5 12 21 10 14.5 3.5 12 10 9.5 12 3Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Data Intelligence',
    description: 'Unify scattered data into live dashboards and forecasts your team can actually act on.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-6 w-6">
        <path d="M4 20V10M10 20V4M16 20v-8M21 20H3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'System Integration',
    description: 'We connect your CRM, billing, and internal tools so information moves without human glue work.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-6 w-6">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <path d="M10 6.5h5.5A2.5 2.5 0 0 1 18 9v5M14 17.5H8.5A2.5 2.5 0 0 1 6 15v-5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'AI Strategy & Audits',
    description: 'A clear roadmap of where automation pays off first, with ROI estimates before we write a line of code.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-6 w-6">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Managed Operations',
    description: 'We monitor, retrain, and improve every system we ship, so performance compounds instead of decaying.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-6 w-6">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3.2" />
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="relative z-10 mx-auto w-[min(1380px,calc(100%-32px))] py-24 sm:w-[min(1380px,calc(100%-48px))] lg:py-32">
      <SectionHeading
        eyebrow="What we do"
        title={<>Systems that work <em className="font-normal text-white/55">while you don't.</em></>}
        description="Every engagement is built around one goal: removing manual work from your business without breaking what already works."
      />

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            {...fadeUp}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
            className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] p-7 backdrop-blur transition hover:border-cyan-100/20 hover:bg-white/[0.05]"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-black/40 text-cyan-100 transition group-hover:shadow-[0_0_30px_rgba(165,243,252,.15)]">
              {service.icon}
            </div>
            <h3 className="mt-6 font-serif text-2xl font-normal">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/50" style={bodyFont}>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
