import { motion } from 'framer-motion'
import SectionHeading, { bodyFont, fadeUp } from './SectionHeading'

const projects = [
  {
    title: 'Meridian Logistics',
    category: 'Workflow Automation',
    result: '-68% manual dispatch time',
    description: 'An AI dispatch layer that routes 4,000+ daily shipments and flags exceptions before customers notice.',
    gradient: 'radial-gradient(circle at 30% 20%, rgba(140,235,255,.28), rgba(30,60,80,.15) 45%, rgba(5,8,12,.98) 80%)',
    accent: 'rgba(140,235,255,.5)',
  },
  {
    title: 'Northwind Capital',
    category: 'Data Intelligence',
    result: '11h saved per analyst / week',
    description: 'A research copilot that digests filings, earnings calls, and market data into daily briefs.',
    gradient: 'radial-gradient(circle at 70% 25%, rgba(190,180,255,.26), rgba(50,45,90,.14) 45%, rgba(6,6,12,.98) 80%)',
    accent: 'rgba(190,180,255,.5)',
  },
  {
    title: 'Halo Health',
    category: 'Custom AI Agents',
    result: '92% of intake fully automated',
    description: 'Patient intake and scheduling agents that handle thousands of conversations with clinical-grade accuracy.',
    gradient: 'radial-gradient(circle at 35% 70%, rgba(150,255,215,.24), rgba(30,75,60,.13) 45%, rgba(5,10,8,.98) 80%)',
    accent: 'rgba(150,255,215,.5)',
  },
  {
    title: 'Atlas Commerce',
    category: 'System Integration',
    result: '+41% checkout conversion',
    description: 'Unified inventory, CRM, and support systems behind one AI layer serving 1.2M customers.',
    gradient: 'radial-gradient(circle at 65% 65%, rgba(255,205,150,.22), rgba(85,55,30,.13) 45%, rgba(10,7,5,.98) 80%)',
    accent: 'rgba(255,205,150,.5)',
  },
]

function ProjectVisual({ gradient, accent }) {
  return (
    <div className="relative h-56 overflow-hidden rounded-xl border border-white/[0.07]" style={{ background: gradient }}>
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:36px_36px]" />
      <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-black/40 backdrop-blur">
        <svg viewBox="0 0 48 48" className="h-full w-full p-6" fill="none" stroke={accent} strokeWidth="1.5">
          <path d="M24 8 28 20 40 24 28 28 24 40 20 28 8 24 20 20 24 8Z" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="absolute bottom-4 left-4 flex gap-1.5">
        {[0, 1, 2].map(dot => <span key={dot} className="h-1 w-6 rounded-full" style={{ background: dot === 0 ? accent : 'rgba(255,255,255,.12)' }} />)}
      </div>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="work" className="relative z-10 mx-auto w-[min(1380px,calc(100%-32px))] py-24 sm:w-[min(1380px,calc(100%-48px))] lg:py-32">
      <SectionHeading
        eyebrow="Selected work"
        title={<>Results, not <em className="font-normal text-white/55">demos.</em></>}
        description="A few of the systems we've shipped recently — each one live in production and paying for itself."
      />

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <motion.a
            key={project.title}
            href="#contact"
            {...fadeUp}
            transition={{ duration: 0.7, delay: (i % 2) * 0.1 }}
            className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 backdrop-blur transition hover:-translate-y-1 hover:border-white/15"
          >
            <ProjectVisual gradient={project.gradient} accent={project.accent} />
            <div className="p-4" style={bodyFont}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/35">{project.category}</span>
                <span className="text-xs text-cyan-100">{project.result}</span>
              </div>
              <h3 className="mt-3 font-serif text-3xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>{project.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/50">{project.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs text-white/55 transition group-hover:text-white">
                View case study <span className="transition group-hover:translate-x-1">→</span>
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
