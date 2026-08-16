import { motion, useReducedMotion } from 'framer-motion'

const ui = { fontFamily: 'system-ui, sans-serif' }

/* ---------- shared atoms ---------- */

function StatusChip({ children }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.05] px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.14em] text-white/[0.62]">
      <span className="h-1 w-1 rounded-full bg-white/70" />
      {children}
    </span>
  )
}

function MetricCard({ label, value, delta }) {
  return (
    <div className="flex-1 rounded-xl border border-white/[0.08] bg-[#111111] px-3 py-2.5">
      <span className="block text-[8px] uppercase tracking-[0.16em] text-white/[0.38]">{label}</span>
      <strong className="mt-1 block text-lg font-medium leading-none text-white">{value}</strong>
      {delta && <span className="mt-1 block text-[9px] text-white/[0.62]">{delta}</span>}
    </div>
  )
}

function Panel({ label, chip, children }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d] p-4 shadow-[0_18px_45px_rgba(0,0,0,.55)]">
      {(label || chip) && (
        <div className="mb-3 flex items-center justify-between">
          {label && <span className="text-[9px] uppercase tracking-[0.18em] text-white/[0.38]">{label}</span>}
          {chip && <StatusChip>{chip}</StatusChip>}
        </div>
      )}
      {children}
    </div>
  )
}

/* ---------- main lane panels (customer-facing) ---------- */

function WebsitePreviewPanel() {
  return (
    <Panel>
      <div className="mb-3 flex items-center gap-2">
        <span className="flex gap-1">
          {[0, 1, 2].map(dot => <i key={dot} className="h-1.5 w-1.5 rounded-full bg-white/15" />)}
        </span>
        <span className="flex-1 rounded-md border border-white/[0.08] bg-black/60 px-2 py-1 text-[8px] text-white/[0.38]">yourcompany.com</span>
      </div>
      <div className="rounded-xl border border-white/[0.08] bg-[#080808] px-4 py-6">
        <p className="font-serif text-xl leading-tight text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Your brand, <em className="text-white/[0.62]">elevated.</em>
        </p>
        <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-white/[0.08]" />
        <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-white/[0.08]" />
        <span className="mt-4 inline-block rounded-lg bg-white px-3 py-1.5 text-[9px] font-medium text-black">Get started</span>
      </div>
    </Panel>
  )
}

function LeadFormPanel() {
  return (
    <Panel label="Lead capture" chip="Live">
      <div className="space-y-2">
        {['Full name', 'Work email'].map(field => (
          <div key={field} className="rounded-lg border border-white/[0.08] bg-black/50 px-3 py-2 text-[10px] text-white/[0.38]">{field}</div>
        ))}
        <div className="rounded-lg bg-white px-3 py-2 text-center text-[10px] font-medium text-black">Request a proposal</div>
      </div>
    </Panel>
  )
}

function BookingPanel() {
  const slots = ['9:00', '10:30', '1:00', '2:30', '4:00', '5:30']
  return (
    <Panel label="Consultation" chip="Booked">
      <p className="mb-2.5 text-[11px] text-white/85">Thursday, March 14</p>
      <div className="grid grid-cols-3 gap-1.5">
        {slots.map((slot, i) => (
          <span
            key={slot}
            className={`rounded-md px-2 py-1.5 text-center text-[9px] ${
              i === 3 ? 'bg-white font-medium text-black' : 'border border-white/[0.08] bg-black/50 text-white/[0.38]'
            }`}
          >
            {slot}
          </span>
        ))}
      </div>
    </Panel>
  )
}

function PortalPanel() {
  const rows = [
    ['Website redesign', 'In review'],
    ['Automation setup', 'Active'],
    ['Monthly report', 'Ready'],
  ]
  return (
    <Panel label="Client portal" chip="Synced">
      <div className="space-y-1.5">
        {rows.map(([name, status]) => (
          <div key={name} className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-black/50 px-3 py-2">
            <span className="text-[10px] text-white/85">{name}</span>
            <span className="text-[8px] uppercase tracking-[0.12em] text-white/[0.38]">{status}</span>
          </div>
        ))}
      </div>
    </Panel>
  )
}

function AnalyticsPanel() {
  return (
    <Panel label="Performance" chip="Updated">
      <div className="flex items-end justify-between">
        <div>
          <strong className="text-2xl font-medium leading-none text-white">+38%</strong>
          <span className="mt-1 block text-[9px] text-white/[0.38]">Qualified leads, 30 days</span>
        </div>
        <svg viewBox="0 0 120 40" className="h-10 w-28" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 34 C14 32,20 26,32 27 S52 18,64 21 S84 10,98 12 S112 5,120 4" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="1.4" />
          <path d="M0 34 C14 32,20 26,32 27 S52 18,64 21 S84 10,98 12 S112 5,120 4 V40 H0 Z" fill="rgba(255,255,255,.05)" />
        </svg>
      </div>
    </Panel>
  )
}

function ConversionPanel() {
  return (
    <Panel label="Conversion">
      <div className="flex gap-2">
        <MetricCard label="Visit → Lead" value="4.8%" delta="+1.2 pts" />
        <MetricCard label="Lead → Booked" value="62%" delta="+9 pts" />
      </div>
    </Panel>
  )
}

/* ---------- secondary lane (backend engine) ---------- */

function AutomationStep({ title, time, chip, progress }) {
  return (
    <div>
      <div className="rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] text-white/85">{title}</span>
          <StatusChip>{chip}</StatusChip>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[8px] text-white/[0.38]">{time}</span>
          <span className="h-0.5 w-12 overflow-hidden rounded-full bg-white/10">
            <i className="block h-full rounded-full bg-white/60" style={{ width: progress }} />
          </span>
        </div>
      </div>
      <div className="flex justify-center py-1">
        <svg viewBox="0 0 10 14" className="h-3 w-2.5 text-white/20" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <path d="M5 0v11m0 0L1.5 7.5M5 11l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

const automationSteps = [
  { title: 'Lead received', time: '2s ago', chip: 'Live', progress: '100%' },
  { title: 'Contact enriched', time: '4s ago', chip: 'Synced', progress: '100%' },
  { title: 'CRM updated', time: '6s ago', chip: 'Updated', progress: '100%' },
  { title: 'AI follow-up sent', time: '11s ago', chip: 'Automated', progress: '80%' },
  { title: 'Appointment booked', time: '38s ago', chip: 'Booked', progress: '100%' },
  { title: 'Pipeline moved', time: '1m ago', chip: 'Synced', progress: '66%' },
  { title: 'Revenue tracked', time: '2m ago', chip: 'Live', progress: '90%' },
]

/* ---------- lanes ---------- */

function LaneShell({ header, headerChip, className, children }) {
  return (
    <div className={`lane-viewport absolute flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#080808]/95 shadow-[0_40px_90px_rgba(0,0,0,.7)] ${className}`}>
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
        <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-white/[0.38]">
          <span className="h-1 w-1 animate-pulse rounded-full bg-white/70" />
          {header}
        </span>
        <StatusChip>{headerChip}</StatusChip>
      </div>
      <div className="lane-fade relative flex-1 overflow-hidden">{children}</div>
    </div>
  )
}

function ExperienceLaneContent() {
  return (
    <div className="flex flex-col gap-3 pb-3">
      <WebsitePreviewPanel />
      <LeadFormPanel />
      <BookingPanel />
      <PortalPanel />
      <AnalyticsPanel />
      <ConversionPanel />
    </div>
  )
}

function ExperienceLane() {
  return (
    <LaneShell header="Client experience" headerChip="Live" className="lane-main-3d bottom-[2%] left-0 top-[10%] z-10 w-[60%]">
      <div className="lane-track-up px-3 pt-3">
        <ExperienceLaneContent />
        <ExperienceLaneContent />
      </div>
    </LaneShell>
  )
}

function AutomationLaneContent() {
  return (
    <div className="flex flex-col pb-1">
      {automationSteps.map(step => <AutomationStep key={step.title} {...step} />)}
    </div>
  )
}

function AutomationLane() {
  return (
    <LaneShell header="Operations engine" headerChip="Automated" className="lane-side-3d bottom-[10%] right-0 top-0 w-[46%]">
      <div className="lane-track-down px-2.5 pt-2.5">
        <AutomationLaneContent />
        <AutomationLaneContent />
      </div>
    </LaneShell>
  )
}

/* ---------- root ---------- */

export default function HeroVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 34 }}
      animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.25 }}
      className="hero-visual-perspective relative mx-auto h-[520px] w-full max-w-[420px] sm:h-[600px] sm:max-w-[560px] lg:h-[700px] lg:max-w-[640px]"
      style={ui}
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[68%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.06] blur-[110px]" />
      <AutomationLane />
      <ExperienceLane />
    </motion.div>
  )
}
