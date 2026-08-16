import { motion } from 'framer-motion'
import { useLaneScroll } from '../../context/LaneScrollContext'

export const bodyFont = { fontFamily: 'system-ui, sans-serif' }

export function useLaneFadeUp(lane = 'experience') {
  const { experienceRef, systemsRef } = useLaneScroll()
  const root = lane === 'systems' ? systemsRef : experienceRef

  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px', root },
  }
}

/** Map status copy / scores to visual tones used across the site. */
export function resolveStatusTone(label, explicitTone) {
  if (explicitTone) return explicitTone

  const text = String(label ?? '').trim()
  const scoreMatch = text.match(/^(\d+)\s*\/\s*100$/)
  if (scoreMatch) {
    const score = Number(scoreMatch[1])
    if (score >= 80) return 'success'
    if (score >= 55) return 'warn'
    return 'danger'
  }

  const t = text.toLowerCase()

  if (
    /^(pass|live|synced|automated|booked|tracked|captured|updated|ready|scraped|qualified|assigned|success|found|low|report ready)$/i.test(t) ||
    /\b(pass|live|synced|active|complete|healthy)\b/.test(t)
  ) {
    return 'success'
  }

  if (
    /^(gap|fail|failed|missing|error|critical|high|not found|offline)$/i.test(t) ||
    /\b(fail|failed|missing|error|not found|critical)\b/.test(t)
  ) {
    return 'danger'
  }

  if (
    /^(medium|partial|warn|warning|pending|review|okay|ok)$/i.test(t) ||
    /\b(warn|pending|partial|medium|okay)\b/.test(t)
  ) {
    return 'warn'
  }

  return 'neutral'
}

const TONE_STYLES = {
  success: {
    chip: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.85)]',
  },
  warn: {
    chip: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,.8)]',
  },
  danger: {
    chip: 'border-rose-400/35 bg-rose-400/10 text-rose-300',
    dot: 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,.8)]',
  },
  neutral: {
    chip: 'border-white/[0.12] bg-white/[0.05] text-white/[0.62]',
    dot: 'bg-white/70',
  },
}

export function StatusChip({ children, tone }) {
  const resolved = resolveStatusTone(children, tone)
  const styles = TONE_STYLES[resolved] || TONE_STYLES.neutral

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.14em] ${styles.chip}`}
      style={bodyFont}
    >
      <span className={`h-1 w-1 rounded-full ${styles.dot}`} />
      {children}
    </span>
  )
}

export function BrandMark({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`${className} overflow-visible`}>
      <path d="M24 4 29.2 18.8 44 24l-14.8 5.2L24 44l-5.2-14.8L4 24l14.8-5.2L24 4Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="5.2" fill="currentColor" />
    </svg>
  )
}

export function SectionHeading({ eyebrow, title, description, align = 'left', dense = false, lane = 'experience' }) {
  const fadeUp = useLaneFadeUp(lane)
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <motion.div {...fadeUp} transition={{ duration: 0.7 }} className={`max-w-2xl ${alignment}`}>
      <span
        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[11px] text-white/55"
        style={bodyFont}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
        {eyebrow}
      </span>
      <h2
        className={`mt-5 font-serif font-normal leading-[.95] tracking-[-.04em] ${
          dense ? 'text-[clamp(1.8rem,3.2vw,2.6rem)]' : 'text-[clamp(2.2rem,3.8vw,3.6rem)]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 leading-7 text-white/55 ${dense ? 'text-sm' : 'text-base'} ${
            align === 'center' ? 'mx-auto' : ''
          } max-w-xl`}
          style={bodyFont}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
