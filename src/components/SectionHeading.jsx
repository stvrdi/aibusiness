import { motion } from 'framer-motion'

export const bodyFont = { fontFamily: 'system-ui, sans-serif' }

export const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
}

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <motion.div {...fadeUp} transition={{ duration: 0.8 }} className={`max-w-2xl ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[11px] text-white/55" style={bodyFont}>
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(165,243,252,.9)]" />
        {eyebrow}
      </span>
      <h2 className="mt-6 font-serif text-[clamp(2.6rem,4.5vw,4.4rem)] font-normal leading-[.95] tracking-[-.04em]">{title}</h2>
      {description && (
        <p className={`mt-5 text-base leading-7 text-white/55 sm:text-lg ${align === 'center' ? 'mx-auto' : ''} max-w-xl`} style={bodyFont}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
