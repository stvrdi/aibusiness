import { useState } from 'react'
import { motion } from 'framer-motion'
import { bodyFont, SectionHeading, StatusChip, useLaneFadeUp } from '../ui/Shared'

function scoreTone(score) {
  if (score >= 80) return 'success'
  if (score >= 55) return 'warn'
  return 'danger'
}

function ScoreRing({ score, label }) {
  const clamped = Math.max(0, Math.min(100, score ?? 0))
  const radius = 28
  const circ = 2 * Math.PI * radius
  const offset = circ - (clamped / 100) * circ
  const tone = scoreTone(clamped)
  const stroke = {
    success: 'rgba(52, 211, 153, 0.95)',
    warn: 'rgba(251, 191, 36, 0.95)',
    danger: 'rgba(251, 113, 133, 0.95)',
  }[tone]
  const text = {
    success: 'text-emerald-300',
    warn: 'text-amber-300',
    danger: 'text-rose-300',
  }[tone]

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative grid h-20 w-20 place-items-center">
        <svg viewBox="0 0 72 72" className="h-20 w-20 -rotate-90" aria-hidden="true">
          <circle cx="36" cy="36" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <strong className={`absolute text-lg font-medium ${text}`}>{clamped}</strong>
      </div>
      <span className="text-[9px] uppercase tracking-[0.14em] text-white/40" style={bodyFont}>
        {label}
      </span>
    </div>
  )
}

function CheckList({ checks }) {
  return (
    <ul className="space-y-2" style={bodyFont}>
      {checks.map((check) => (
        <li
          key={check.id}
          className={`flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5 ${
            check.pass
              ? 'border-emerald-400/20 bg-emerald-400/[0.06]'
              : 'border-rose-400/20 bg-rose-400/[0.06]'
          }`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 rounded-full ${check.pass ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.8)]' : 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,.8)]'}`} />
              <span className="text-[12px] text-white/85">{check.label}</span>
            </div>
            <p className="mt-1 truncate text-[10px] text-white/35">{check.detail}</p>
          </div>
          <StatusChip tone={check.pass ? 'success' : 'danger'}>{check.pass ? 'Pass' : 'Fail'}</StatusChip>
        </li>
      ))}
    </ul>
  )
}

function priorityChip(priority) {
  if (priority === 'high') return 'High'
  if (priority === 'medium') return 'Medium'
  return 'Low'
}

function priorityTone(priority) {
  if (priority === 'high') return 'danger'
  if (priority === 'medium') return 'warn'
  return 'success'
}

export default function WebsiteInspector() {
  const fadeUp = useLaneFadeUp('systems')
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [report, setReport] = useState(null)

  const runInspect = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    setReport(null)
    try {
      const response = await fetch('/api/inspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Inspection failed.')
      setReport(data)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const downloadJson = () => {
    if (!report) return
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const href = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = href
    a.download = `website-audit-${new URL(report.url).hostname}.json`
    a.click()
    URL.revokeObjectURL(href)
  }

  return (
    <section id="sys-inspector" className="border-b border-white/[0.08] bg-transparent px-5 py-16 sm:px-8 lg:px-9">
      <SectionHeading
        lane="systems"
        dense
        eyebrow="Website inspector"
        title={<>Audit any site. <em className="font-normal text-white/50">Automate what follows.</em></>}
        description="Paste a URL to score JSON/metadata health, technical optimizations, and get recommended automation for that business."
      />

      <motion.form
        onSubmit={runInspect}
        {...fadeUp}
        transition={{ duration: 0.55 }}
        className="mt-10 rounded-2xl border border-white/[0.08] bg-[#0d0d0d]/90 p-4"
        style={bodyFont}
      >
        <label className="block text-[10px] uppercase tracking-[0.16em] text-white/35" htmlFor="inspect-url">
          Website URL
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="inspect-url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="example.com"
            className="min-w-0 flex-1 rounded-xl border border-white/[0.1] bg-black/50 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-white/25"
            autoComplete="url"
            required
          />
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? 'Inspecting…' : 'Run audit'}
          </button>
        </div>
        <p className="mt-3 text-[11px] text-white/35">
          Fetches the live homepage HTML via our inspector API. No overlay is added to their site — this is a read-only scan.
        </p>
        {error && (
          <p className="mt-3 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs text-white/70" role="alert">
            {error}
          </p>
        )}
      </motion.form>

      {loading && (
        <div className="mt-6 space-y-2" style={bodyFont} aria-live="polite">
          {['Fetching HTML', 'Scoring metadata & JSON-LD', 'Checking optimizations', 'Mapping automation opportunities'].map((step, i) => (
            <div key={step} className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-black/40 px-3 py-2 text-[11px] text-white/55">
              <span>{step}</span>
              <span className="animate-pulse text-white/35">{i < 3 ? '…' : '…'}</span>
            </div>
          ))}
        </div>
      )}

      {report && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 space-y-5"
        >
          <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d]/90 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3" style={bodyFont}>
              <div>
                <StatusChip>Report ready</StatusChip>
                <p className="mt-3 break-all text-sm text-white/85">{report.url}</p>
                <p className="mt-1 text-[10px] text-white/35">
                  Scanned {new Date(report.fetchedAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={downloadJson}
                className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-[11px] text-white/75 transition hover:bg-white/[0.08]"
              >
                Download JSON
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-around gap-6 border-t border-white/[0.08] pt-6">
              <ScoreRing score={report.overall} label="Overall" />
              <ScoreRing score={report.metadata.score} label="Metadata" />
              <ScoreRing score={report.optimizations.score} label="Optimization" />
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d]/90 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-xl">JSON & metadata</h3>
                <StatusChip>{report.metadata.score}/100</StatusChip>
              </div>
              <CheckList checks={report.metadata.checks} />
              {report.metadata.extracted.jsonLdTypes?.length > 0 && (
                <p className="mt-3 text-[10px] text-white/35" style={bodyFont}>
                  JSON-LD types: {report.metadata.extracted.jsonLdTypes.flat().join(', ')}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d]/90 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-xl">Optimizations</h3>
                <StatusChip>{report.optimizations.score}/100</StatusChip>
              </div>
              <CheckList checks={report.optimizations.checks} />
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d]/90 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-xl">Automation recommendations</h3>
                <StatusChip>Scraped</StatusChip>
              </div>
              <div className="mb-4 flex flex-wrap gap-1.5" style={bodyFont}>
                {Object.entries({
                  Forms: report.businessSignals.hasForms,
                  Booking: report.businessSignals.hasBooking,
                  Ecommerce: report.businessSignals.hasEcommerce,
                  CRM: report.businessSignals.hasCrm,
                  Chat: report.businessSignals.hasChat,
                  Analytics: report.businessSignals.hasAnalytics,
                }).map(([label, on]) => (
                  <StatusChip key={label} tone={on ? 'success' : 'danger'}>
                    {on ? `${label} found` : `${label} missing`}
                  </StatusChip>
                ))}
              </div>
              <div className="space-y-3">
                {report.automationRecommendations.map((rec) => (
                  <article key={rec.title} className="rounded-xl border border-white/[0.08] bg-black/40 p-3.5" style={bodyFont}>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm text-white/90">{rec.title}</h4>
                      <StatusChip tone={priorityTone(rec.priority)}>{priorityChip(rec.priority)}</StatusChip>
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-white/45">{rec.reason}</p>
                    <p className="mt-2 text-[11px] leading-5 text-white/70">{rec.implementation}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}
