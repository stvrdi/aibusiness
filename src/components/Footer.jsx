import { motion } from 'framer-motion'
import { bodyFont, fadeUp } from './SectionHeading'

function BrandMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-6 w-6 overflow-visible">
      <path d="M24 4 29.2 18.8 44 24l-14.8 5.2L24 44l-5.2-14.8L4 24l14.8-5.2L24 4Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="5.2" fill="currentColor" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-cyan-400/[0.07] blur-[120px]" />

      <div className="relative mx-auto w-[min(1380px,calc(100%-32px))] py-24 text-center sm:w-[min(1380px,calc(100%-48px))] lg:py-32">
        <motion.div {...fadeUp} transition={{ duration: 0.8 }}>
          <h2 className="mx-auto max-w-3xl font-serif text-[clamp(3rem,6vw,6rem)] font-normal leading-[.92] tracking-[-.04em]">
            Ready to work <em className="font-normal text-white/55">smarter?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/55 sm:text-lg" style={bodyFont}>
            Book a free 30-minute consultation. We'll show you exactly where automation can save
            your team the most time — no pitch deck, no obligation.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3" style={bodyFont}>
            <a href="mailto:hello@company.com" className="group inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-medium text-black transition hover:-translate-y-0.5">
              Book a consultation <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a href="mailto:hello@company.com" className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-6 py-4 text-sm text-white/75 backdrop-blur transition hover:bg-white/[0.07]">
              hello@company.com
            </a>
          </div>
        </motion.div>

        <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/[0.07] pt-8 sm:flex-row" style={bodyFont}>
          <a href="#" className="flex items-center gap-2.5 text-white">
            <BrandMark />
            <span className="font-serif text-lg italic">Company Name</span>
          </a>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/40">
            {['Services', 'Work', 'Process', 'About'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white">{item}</a>
            ))}
          </nav>
          <span className="text-xs text-white/25">© {new Date().getFullYear()} Company Name. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
