import { motion } from 'framer-motion'
import { bodyFont, BrandMark, SectionHeading, useLaneFadeUp } from '../ui/Shared'
import { useLaneScroll } from '../../context/LaneScrollContext'

const experienceServices = [
  {
    title: 'Premium websites',
    description: 'Conversion-first digital experiences with editorial design, clear messaging, and room for your brand to breathe.',
  },
  {
    title: 'Lead generation',
    description: 'Forms, booking flows, and CTAs designed to turn attention into qualified conversations — not just traffic.',
  },
  {
    title: 'Client portals',
    description: 'Polished spaces where clients track progress, review deliverables, and stay informed without chasing updates.',
  },
  {
    title: 'Brand systems',
    description: 'Visual direction and content frameworks that keep every touchpoint coherent across campaigns and platforms.',
  },
]

const projects = [
  {
    title: 'Meridian Logistics',
    category: 'Website & conversion',
    result: '-68% manual dispatch time',
    description: 'A premium operations site that made complex logistics feel simple — and converted visitors into booked demos.',
  },
  {
    title: 'Northwind Capital',
    category: 'Brand experience',
    result: '11h saved per analyst / week',
    description: 'An editorial research experience that matched the firm’s authority while guiding prospects into consultation.',
  },
  {
    title: 'Halo Health',
    category: 'Patient journey',
    result: '92% of intake fully automated',
    description: 'Calm, clinical-grade interfaces for intake and scheduling that patients actually complete.',
  },
  {
    title: 'Atlas Commerce',
    category: 'Commerce experience',
    result: '+41% checkout conversion',
    description: 'A unified storefront and post-purchase experience serving 1.2M customers with clarity and speed.',
  },
]

const testimonials = [
  {
    quote: 'They automated our entire dispatch operation in six weeks. What used to take a team of eight now runs itself — and runs better.',
    name: 'Sarah Chen',
    role: 'COO, Meridian Logistics',
    initials: 'SC',
  },
  {
    quote: 'The research copilot they built gives every analyst on my team back more than a full day each week. It paid for itself in the first month.',
    name: 'Marcus Webb',
    role: 'Managing Partner, Northwind Capital',
    initials: 'MW',
  },
  {
    quote: "I've worked with three AI vendors before this. They were the first ones who shipped something our staff actually uses every single day.",
    name: 'Dr. Alina Reyes',
    role: 'Founder, Halo Health',
    initials: 'AR',
  },
]

function ExperienceHero() {
  const { scrollLaneToSection } = useLaneScroll()
  return (
    <section id="exp-hero" className="relative min-h-full overflow-hidden bg-transparent px-6 pb-14 pt-10 sm:px-10 lg:px-12 lg:pb-16 lg:pt-12">
      <div className="relative z-10 flex min-h-[min(720px,calc(100dvh-9rem))] flex-col justify-end">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[11px] text-white/55"
          style={bodyFont}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          Intelligent systems for modern businesses
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08 }}
          className="max-w-[14ch] font-serif text-[clamp(2.8rem,5.2vw,4.8rem)] font-normal leading-[.88] tracking-[-.05em] text-white"
        >
          Transform your business with <em className="font-normal text-white/55">intelligent automation.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18 }}
          className="mt-6 max-w-lg text-base leading-7 text-white/55 sm:text-lg"
          style={bodyFont}
        >
          We build premium AI systems that replace repetitive work, connect your operations, and help your business scale with less friction.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mt-8 flex flex-wrap gap-3"
          style={bodyFont}
        >
          <button
            type="button"
            onClick={() => scrollLaneToSection({ lane: 'experience', sectionId: 'exp-contact' })}
            className="group inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-medium text-black transition hover:-translate-y-0.5"
          >
            Book a consultation <span className="transition group-hover:translate-x-1">→</span>
          </button>
          <button
            type="button"
            onClick={() => scrollLaneToSection({ lane: 'experience', sectionId: 'exp-work' })}
            className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3.5 text-sm text-white/75 transition hover:bg-white/[0.07]"
          >
            See our work
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.42 }}
          className="mt-12 border-t border-white/[0.07] pt-6"
          style={bodyFont}
        >
          <span className="text-[10px] uppercase tracking-[0.18em] text-white/25">Trusted by teams at</span>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/35">
            <span>Google</span>
            <span>Apple</span>
            <span>Adobe</span>
            <span>LinkedIn</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function BrandStatement() {
  const fadeUp = useLaneFadeUp()
  return (
    <section id="exp-brand" className="border-t border-white/[0.08] bg-transparent px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
      <motion.p
        {...fadeUp}
        transition={{ duration: 0.8 }}
        className="max-w-[18ch] font-serif text-[clamp(2rem,3.5vw,3.2rem)] leading-[1.05] tracking-[-.03em] text-white/90"
      >
        Beautiful experiences on the surface. <em className="text-white/50">Intelligent systems underneath.</em>
      </motion.p>
    </section>
  )
}

function ServicesBlock() {
  const fadeUp = useLaneFadeUp()
  return (
    <section id="exp-services" className="border-t border-white/[0.08] bg-transparent px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
      <SectionHeading
        eyebrow="What clients see"
        title={<>Experiences designed to <em className="font-normal text-white/55">convert.</em></>}
        description="Every engagement starts with the customer-facing layer — websites, journeys, and brand moments that earn trust before a system ever runs."
      />
      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {experienceServices.map((service, i) => (
          <motion.div
            key={service.title}
            {...fadeUp}
            transition={{ duration: 0.65, delay: (i % 2) * 0.08 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6"
          >
            <h3 className="font-serif text-2xl font-normal">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/50" style={bodyFont}>
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function WorkBlock() {
  const fadeUp = useLaneFadeUp()
  return (
    <section id="exp-work" className="border-t border-white/[0.08] bg-transparent px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
      <SectionHeading
        eyebrow="Selected work"
        title={<>Results, not <em className="font-normal text-white/55">demos.</em></>}
        description="A few of the experiences we've shipped recently — each one live, polished, and paying for itself."
      />
      <div className="mt-12 grid gap-4">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            {...fadeUp}
            transition={{ duration: 0.65, delay: (i % 2) * 0.06 }}
            className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-5"
          >
            <div className="mb-4 h-40 rounded-xl border border-white/[0.07] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.12),rgba(255,255,255,.02)_45%,rgba(0,0,0,.95)_80%)]" />
            <div className="flex items-center justify-between gap-3" style={bodyFont}>
              <span className="text-[10px] uppercase tracking-[0.16em] text-white/35">{project.category}</span>
              <span className="text-xs text-white/70">{project.result}</span>
            </div>
            <h3 className="mt-3 font-serif text-3xl font-normal">{project.title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/50" style={bodyFont}>
              {project.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function AboutBlock() {
  const fadeUp = useLaneFadeUp()
  const stats = [
    { value: '40+', label: 'Systems in production' },
    { value: '12M+', label: 'Tasks automated yearly' },
    { value: '98%', label: 'Client retention' },
    { value: '6 yrs', label: 'Building applied AI' },
  ]

  return (
    <section id="exp-about" className="border-t border-white/[0.08] bg-transparent px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
      <SectionHeading
        eyebrow="About us"
        title={<>Engineers first, <em className="font-normal text-white/55">consultants second.</em></>}
        description="We're a small team of ML engineers and operators who got tired of watching businesses drown in busywork. So we started building the systems that make it disappear."
      />
      <motion.div {...fadeUp} transition={{ duration: 0.7, delay: 0.1 }} className="mt-8" style={bodyFont}>
        <p className="text-base leading-7 text-white/55">
          Most AI consultancies sell decks. We ship working software. Every person on our team has deployed production systems at scale — at places like Google, Stripe, and early-stage startups that couldn't afford for things to break.
        </p>
        <p className="mt-5 text-base leading-7 text-white/55">
          We stay small on purpose: fewer clients, deeper work, and systems we're proud to maintain years after launch.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-5 py-4">
              <strong className="font-serif text-3xl font-normal">{stat.value}</strong>
              <span className="mt-1 block text-xs text-white/40">{stat.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function TestimonialsBlock() {
  const fadeUp = useLaneFadeUp()
  return (
    <section id="exp-testimonials" className="border-t border-white/[0.08] bg-transparent px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
      <SectionHeading
        eyebrow="What clients say"
        title={<>Trusted by teams who <em className="font-normal text-white/55">measure everything.</em></>}
      />
      <div className="mt-12 grid gap-4">
        {testimonials.map((testimonial, i) => (
          <motion.figure
            key={testimonial.name}
            {...fadeUp}
            transition={{ duration: 0.65, delay: i * 0.07 }}
            className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-7"
          >
            <blockquote className="font-serif text-xl leading-snug text-white/85">{testimonial.quote}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5" style={bodyFont}>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-xs text-white/80">
                {testimonial.initials}
              </span>
              <span>
                <strong className="block text-sm font-medium text-white/85">{testimonial.name}</strong>
                <span className="text-xs text-white/40">{testimonial.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}

function ContactBlock() {
  const fadeUp = useLaneFadeUp()
  return (
    <section id="exp-contact" className="border-t border-white/[0.08] bg-transparent px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
      <motion.div {...fadeUp} transition={{ duration: 0.75 }}>
        <h2 className="max-w-[12ch] font-serif text-[clamp(2.6rem,4.5vw,4.4rem)] font-normal leading-[.92] tracking-[-.04em]">
          Ready to work <em className="font-normal text-white/55">smarter?</em>
        </h2>
        <p className="mt-5 max-w-md text-base leading-7 text-white/55" style={bodyFont}>
          Book a free 30-minute consultation. We'll show you exactly where automation can save your team the most time — no pitch deck, no obligation.
        </p>
        <div className="mt-8 flex flex-wrap gap-3" style={bodyFont}>
          <a
            href="mailto:hello@company.com"
            className="group inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-medium text-black transition hover:-translate-y-0.5"
          >
            Book a consultation <span className="transition group-hover:translate-x-1">→</span>
          </a>
          <a
            href="mailto:hello@company.com"
            className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3.5 text-sm text-white/75 transition hover:bg-white/[0.07]"
          >
            hello@company.com
          </a>
        </div>
        <div className="mt-16 flex items-center justify-between border-t border-white/[0.07] pt-6" style={bodyFont}>
          <span className="flex items-center gap-2 text-white">
            <BrandMark className="h-5 w-5" />
            <span className="font-serif text-lg italic">Company Name</span>
          </span>
          <span className="text-xs text-white/25">© {new Date().getFullYear()}</span>
        </div>
      </motion.div>
    </section>
  )
}

export default function ExperienceLane() {
  return (
    <div className="pb-10">
      <ExperienceHero />
      <BrandStatement />
      <ServicesBlock />
      <WorkBlock />
      <AboutBlock />
      <TestimonialsBlock />
      <ContactBlock />
    </div>
  )
}
