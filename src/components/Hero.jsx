import { motion } from 'framer-motion'
import HeroVisual from './HeroVisual'

const bodyFont = { fontFamily: 'system-ui, sans-serif' }

function BrandMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-7 w-7 overflow-visible">
      <path d="M24 4 29.2 18.8 44 24l-14.8 5.2L24 44l-5.2-14.8L4 24l14.8-5.2L24 4Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="5.2" fill="currentColor" />
    </svg>
  )
}

export default function Hero() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Video file is pre-encoded as forward+reversed (ping-pong), so a native
          loop plays seamlessly with no JS-driven scrubbing. */}
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        src="/hero-bg-pingpong.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <header className="relative z-20 mx-auto flex h-20 w-[min(1380px,calc(100%-32px))] items-center justify-between border-b border-white/[0.06] sm:w-[min(1380px,calc(100%-48px))]">
        <a href="#" className="flex items-center gap-2.5 text-white"><BrandMark /><span className="font-serif text-xl italic">Company Name</span></a>
        <nav className="hidden items-center gap-8 text-xs text-white/50 md:flex" style={bodyFont}>
          {['Services', 'Work', 'Process', 'About'].map(item => <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white">{item}</a>)}
        </nav>
        <div className="flex items-center gap-3" style={bodyFont}>
          <a href="#contact" className="hidden text-xs text-white/50 transition hover:text-white sm:block">Sign in</a>
          <a href="#contact" className="rounded-lg bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:-translate-y-0.5">Start a project</a>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-80px)] w-[min(1380px,calc(100%-32px))] items-center gap-12 py-16 sm:w-[min(1380px,calc(100%-48px))] lg:grid-cols-[.92fr_1.08fr] lg:gap-16 lg:py-20">
        <div className="max-w-[700px]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[11px] text-white/55" style={bodyFont}>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_14px_rgba(165,243,252,.9)]" />Intelligent systems for modern businesses
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .08 }} className="font-serif text-[clamp(4.2rem,7vw,8.2rem)] font-normal leading-[.86] tracking-[-.05em]">
            Transform your business with <em className="block font-normal text-white/55">intelligent automation.</em>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .18 }} className="mt-8 max-w-xl text-base leading-7 text-white/55 sm:text-lg" style={bodyFont}>
            We build premium AI systems that replace repetitive work, connect your operations, and help your business scale with less friction.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .28 }} className="mt-9 flex flex-wrap gap-3" style={bodyFont}>
            <a href="#contact" className="group inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-medium text-black transition hover:-translate-y-0.5">Book a consultation <span className="transition group-hover:translate-x-1">→</span></a>
            <a href="#work" className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3.5 text-sm text-white/75 backdrop-blur transition hover:bg-white/[0.07]">See our work</a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .9, delay: .42 }} className="mt-12 border-t border-white/[0.07] pt-6" style={bodyFont}>
            <span className="text-[10px] uppercase tracking-[0.18em] text-white/25">Trusted by teams at</span>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/35"><span>Google</span><span>Apple</span><span>Adobe</span><span>LinkedIn</span></div>
          </motion.div>
        </div>

        <HeroVisual />
      </section>
    </main>
  )
}
