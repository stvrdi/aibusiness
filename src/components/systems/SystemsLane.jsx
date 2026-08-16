import { motion } from 'framer-motion'
import { bodyFont, SectionHeading, StatusChip, useLaneFadeUp } from '../ui/Shared'
import { useLaneScroll } from '../../context/LaneScrollContext'
import WebsiteInspector from './WebsiteInspector'

const workflowSteps = [
  { title: 'Lead received', time: '2s ago', chip: 'Live', progress: '100%' },
  { title: 'Contact enriched', time: '4s ago', chip: 'Synced', progress: '100%' },
  { title: 'CRM updated', time: '6s ago', chip: 'Updated', progress: '100%' },
  { title: 'AI follow-up sent', time: '11s ago', chip: 'Automated', progress: '80%' },
  { title: 'Appointment booked', time: '38s ago', chip: 'Booked', progress: '100%' },
  { title: 'Pipeline moved', time: '1m ago', chip: 'Synced', progress: '66%' },
  { title: 'Revenue tracked', time: '2m ago', chip: 'Tracked', progress: '90%' },
]

const integrations = [
  'HubSpot',
  'Salesforce',
  'Stripe',
  'Slack',
  'Notion',
  'Calendly',
  'Twilio',
  'Zapier',
]

const processSteps = [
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

const metrics = [
  { label: 'Response latency', value: '1.4s', chip: 'Live' },
  { label: 'Leads qualified', value: '84%', chip: 'Synced' },
  { label: 'Follow-ups sent', value: '12.4k', chip: 'Automated' },
  { label: 'Bookings closed', value: '312', chip: 'Booked' },
]

function SystemsIntro() {
  const { scrollLaneToSection } = useLaneScroll()
  return (
    <section id="sys-intro" className="min-h-[min(720px,calc(100dvh-9rem))] border-b border-white/[0.08] bg-transparent px-5 py-12 sm:px-8 lg:px-9 lg:py-16">
      <div className="mb-5 flex items-center gap-2" style={bodyFont}>
        <StatusChip>Live</StatusChip>
        <span className="text-[10px] uppercase tracking-[0.16em] text-white/35">Operations engine</span>
      </div>
      <h1 className="max-w-[14ch] font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] font-normal leading-[.92] tracking-[-.04em] text-white">
        Everything behind the experience, <em className="font-normal text-white/50">automated.</em>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-6 text-white/55" style={bodyFont}>
        Capture, enrich, assign, follow up, book, and measure — without manual glue work between tools.
      </p>
      <button
        type="button"
        onClick={() => scrollLaneToSection({ lane: 'systems', sectionId: 'sys-inspector' })}
        className="mt-8 inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs text-white/75 transition hover:bg-white/[0.07]"
        style={bodyFont}
      >
        Inspect a business
      </button>

      <div className="mt-12 grid grid-cols-2 gap-2" style={bodyFont}>
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[9px] uppercase tracking-[0.14em] text-white/35">{metric.label}</span>
              <StatusChip>{metric.chip}</StatusChip>
            </div>
            <strong className="mt-2 block text-2xl font-medium text-white">{metric.value}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

function WorkflowBlock() {
  const fadeUp = useLaneFadeUp('systems')
  return (
    <section id="sys-workflow" className="border-b border-white/[0.08] bg-transparent px-5 py-16 sm:px-8 lg:px-9">
      <SectionHeading
        lane="systems"
        dense
        eyebrow="Lead capture workflow"
        title={<>From form submit to <em className="font-normal text-white/50">pipeline.</em></>}
        description="Every lead is enriched, routed, and followed up automatically — so the experience on the left never drops a handoff."
      />
      <div className="mt-10 space-y-1">
        {workflowSteps.map((step, i) => (
          <motion.div key={step.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.04 }}>
            <div className="rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-3.5" style={bodyFont}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] text-white/85">{step.title}</span>
                <StatusChip>{step.chip}</StatusChip>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[9px] text-white/35">{step.time}</span>
                <span className="h-0.5 w-16 overflow-hidden rounded-full bg-white/10">
                  <i
                    className={`block h-full rounded-full ${
                      parseInt(step.progress, 10) >= 100
                        ? 'bg-emerald-400'
                        : parseInt(step.progress, 10) >= 70
                          ? 'bg-amber-400'
                          : 'bg-rose-400'
                    }`}
                    style={{ width: step.progress }}
                  />
                </span>
              </div>
            </div>
            {i < workflowSteps.length - 1 && (
              <div className="flex justify-center py-1 text-white/20" aria-hidden="true">
                ↓
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function AutomationBlock() {
  const fadeUp = useLaneFadeUp('systems')
  const agents = [
    { name: 'Enrichment agent', status: 'Synced', detail: 'Firmographics + intent signals' },
    { name: 'Follow-up agent', status: 'Automated', detail: 'Tone-matched sequences' },
    { name: 'Qualifier agent', status: 'Qualified', detail: 'ICP score + urgency' },
    { name: 'Scheduler agent', status: 'Booked', detail: 'Cal sync + reminders' },
  ]

  return (
    <section id="sys-automation" className="border-b border-white/[0.08] bg-transparent px-5 py-16 sm:px-8 lg:px-9">
      <SectionHeading
        lane="systems"
        dense
        eyebrow="AI automation"
        title={<>Agents that run <em className="font-normal text-white/50">the handoffs.</em></>}
        description="Purpose-built agents handle enrichment, outreach, qualification, and scheduling with your rules."
      />
      <div className="mt-10 grid gap-2">
        {agents.map((agent, i) => (
          <motion.div
            key={agent.name}
            {...fadeUp}
            transition={{ duration: 0.55, delay: i * 0.05 }}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0d0d0d] px-4 py-3.5"
            style={bodyFont}
          >
            <div>
              <strong className="block text-sm font-medium text-white/90">{agent.name}</strong>
              <span className="text-[11px] text-white/40">{agent.detail}</span>
            </div>
            <StatusChip>{agent.status}</StatusChip>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function CRMBlock() {
  const fadeUp = useLaneFadeUp('systems')
  const rows = [
    { company: 'Meridian Logistics', owner: 'A. Park', stage: 'Assigned', value: '$48k' },
    { company: 'Northwind Capital', owner: 'J. Ortiz', stage: 'Qualified', value: '$120k' },
    { company: 'Halo Health', owner: 'S. Kim', stage: 'Booked', value: '$76k' },
    { company: 'Atlas Commerce', owner: 'R. Vale', stage: 'Synced', value: '$210k' },
  ]

  return (
    <section id="sys-crm" className="border-b border-white/[0.08] bg-transparent px-5 py-16 sm:px-8 lg:px-9">
      <SectionHeading
        lane="systems"
        dense
        eyebrow="CRM infrastructure"
        title={<>Assignment, reminders, <em className="font-normal text-white/50">zero leakage.</em></>}
        description="Leads land in the right pipeline with owners, SLAs, and next actions already attached."
      />
      <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mt-10 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0d0d]">
        <div className="grid grid-cols-[1.3fr_.8fr_.7fr_.5fr] gap-2 border-b border-white/[0.08] px-3 py-2 text-[9px] uppercase tracking-[0.14em] text-white/35" style={bodyFont}>
          <span>Account</span>
          <span>Owner</span>
          <span>Stage</span>
          <span>Value</span>
        </div>
        {rows.map((row) => (
          <div
            key={row.company}
            className="grid grid-cols-[1.3fr_.8fr_.7fr_.5fr] items-center gap-2 border-b border-white/[0.05] px-3 py-3 text-[11px] last:border-b-0"
            style={bodyFont}
          >
            <span className="truncate text-white/85">{row.company}</span>
            <span className="text-white/45">{row.owner}</span>
            <StatusChip>{row.stage}</StatusChip>
            <span className="text-white/70">{row.value}</span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}

function IntegrationsBlock() {
  const fadeUp = useLaneFadeUp('systems')
  return (
    <section id="sys-integrations" className="border-b border-white/[0.08] bg-transparent px-5 py-16 sm:px-8 lg:px-9">
      <SectionHeading
        lane="systems"
        dense
        eyebrow="Integrations"
        title={<>Your stack, <em className="font-normal text-white/50">connected.</em></>}
        description="We wire CRM, billing, messaging, and calendars so information moves without human glue."
      />
      <div className="mt-10 grid grid-cols-2 gap-2">
        {integrations.map((name, i) => (
          <motion.div
            key={name}
            {...fadeUp}
            transition={{ duration: 0.5, delay: (i % 4) * 0.04 }}
            className="rounded-xl border border-white/[0.08] bg-[#0d0d0d] px-4 py-3 text-sm text-white/75"
            style={bodyFont}
          >
            {name}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function AnalyticsBlock() {
  const fadeUp = useLaneFadeUp('systems')
  return (
    <section id="sys-analytics" className="border-b border-white/[0.08] bg-transparent px-5 py-16 sm:px-8 lg:px-9">
      <SectionHeading
        lane="systems"
        dense
        eyebrow="Reporting & analytics"
        title={<>Attribution that <em className="font-normal text-white/50">matches the story.</em></>}
        description="The outcomes shown on the experience side are backed by measurable infrastructure here."
      />
      <motion.div {...fadeUp} transition={{ duration: 0.65 }} className="mt-10 rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-5" style={bodyFont}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-[9px] uppercase tracking-[0.14em] text-white/35">Qualified leads · 30d</span>
            <strong className="mt-2 block text-3xl font-medium">+38%</strong>
          </div>
          <StatusChip>Tracked</StatusChip>
        </div>
        <svg viewBox="0 0 280 72" className="mt-6 h-16 w-full" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 58 C24 55,36 46,56 48 S96 34,120 38 S168 18,200 22 S248 10,280 8" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.5" />
          <path d="M0 58 C24 55,36 46,56 48 S96 34,120 38 S168 18,200 22 S248 10,280 8 V72 H0 Z" fill="rgba(255,255,255,.05)" />
        </svg>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            ['Visit → Lead', '4.8%'],
            ['Lead → Booked', '62%'],
            ['Cycle time', '2.1d'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-white/[0.08] bg-black/40 px-3 py-2.5">
              <span className="block text-[8px] uppercase tracking-[0.12em] text-white/35">{label}</span>
              <strong className="mt-1 block text-sm text-white">{value}</strong>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function ProcessBlock() {
  const fadeUp = useLaneFadeUp('systems')
  return (
    <section id="sys-process" className="border-b border-white/[0.08] bg-transparent px-5 py-16 sm:px-8 lg:px-9">
      <SectionHeading
        lane="systems"
        dense
        eyebrow="Technical process"
        title={<>From audit to autopilot in <em className="font-normal text-white/50">weeks.</em></>}
        description="No year-long transformations. A tight, proven process that shows value inside the first month."
      />
      <div className="mt-10 grid gap-2">
        {processSteps.map((step, i) => (
          <motion.div
            key={step.number}
            {...fadeUp}
            transition={{ duration: 0.55, delay: i * 0.05 }}
            className="rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-5"
          >
            <span className="font-serif text-3xl italic text-white/15">{step.number}</span>
            <h3 className="mt-2 font-serif text-xl font-normal">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/50" style={bodyFont}>
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function SystemsCTA() {
  const fadeUp = useLaneFadeUp('systems')
  const { scrollLaneToSection } = useLaneScroll()
  return (
    <section id="sys-contact" className="bg-transparent px-5 py-16 sm:px-8 lg:px-9 lg:py-24">
      <motion.div {...fadeUp} transition={{ duration: 0.7 }} className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d] p-7">
        <StatusChip>Captured</StatusChip>
        <h2 className="mt-4 font-serif text-[clamp(1.8rem,3vw,2.4rem)] font-normal leading-[.95]">
          Ready to open the machine?
        </h2>
        <p className="mt-3 text-sm leading-6 text-white/50" style={bodyFont}>
          We'll map where automation pays off first — then wire it into the experience your customers already feel.
        </p>
        <button
          type="button"
          onClick={() => scrollLaneToSection({ lane: 'experience', sectionId: 'exp-contact' })}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:-translate-y-0.5"
          style={bodyFont}
        >
          Book a consultation →
        </button>
      </motion.div>
    </section>
  )
}

export default function SystemsLane() {
  return (
    <div className="pb-10">
      <SystemsIntro />
      <WebsiteInspector />
      <WorkflowBlock />
      <AutomationBlock />
      <CRMBlock />
      <IntegrationsBlock />
      <AnalyticsBlock />
      <ProcessBlock />
      <SystemsCTA />
    </div>
  )
}
