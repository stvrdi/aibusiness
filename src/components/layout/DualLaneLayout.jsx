import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LaneScrollContext from '../../context/LaneScrollContext'
import { LANE_RELATIONSHIPS } from '../../data/navigation'
import SharedNavigation from './SharedNavigation'
import MobileLaneSwitcher from './MobileLaneSwitcher'
import CenterRail from './CenterRail'
import ExperienceLane from '../experience/ExperienceLane'
import SystemsLane from '../systems/SystemsLane'
import BlackHoleCursor from '../ui/BlackHoleCursor'

function nearestSectionId(container, sectionIds) {
  if (!container) return null
  const mid = container.scrollTop + container.clientHeight * 0.42
  let best = null
  let bestDist = Infinity
  for (const id of sectionIds) {
    const el = container.querySelector(`#${id}`)
    if (!el) continue
    const top = el.offsetTop
    const dist = Math.abs(top + el.offsetHeight * 0.35 - mid)
    if (dist < bestDist) {
      bestDist = dist
      best = id
    }
  }
  return best
}

export default function DualLaneLayout() {
  const experienceRef = useRef(null)
  const systemsRef = useRef(null)
  const [activeLane, setActiveLane] = useState('experience')
  const [hasScrolled, setHasScrolled] = useState(false)
  const [activeRelationship, setActiveRelationship] = useState(LANE_RELATIONSHIPS[0])

  const scrollLaneToSection = useCallback(({ lane, sectionId }) => {
    const container = lane === 'systems' ? systemsRef.current : experienceRef.current
    if (!container) return
    const target = container.querySelector(`#${sectionId}`)
    if (!target) return

    const isDesktop = window.matchMedia('(min-width: 900px)').matches
    if (isDesktop) {
      const top = target.offsetTop - 72
      container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    const experience = experienceRef.current
    const systems = systemsRef.current
    if (!experience || !systems) return

    let raf = 0
    const update = () => {
      raf = 0
      const expTop = experience.scrollTop
      const sysTop = systems.scrollTop
      setHasScrolled(expTop > 16 || sysTop > 16)

      const expId = nearestSectionId(
        experience,
        LANE_RELATIONSHIPS.map((r) => r.experienceSection),
      )
      const match =
        LANE_RELATIONSHIPS.find((r) => r.experienceSection === expId) ||
        LANE_RELATIONSHIPS.find(
          (r) => r.systemsSection === nearestSectionId(systems, LANE_RELATIONSHIPS.map((x) => x.systemsSection)),
        ) ||
        LANE_RELATIONSHIPS[0]
      setActiveRelationship(match)
    }

    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(update)
    }

    experience.addEventListener('scroll', onScroll, { passive: true })
    systems.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      experience.removeEventListener('scroll', onScroll)
      systems.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // On mobile, when switching tabs, keep independent scroll positions by
  // not resetting — lanes stay mounted; CSS hides the inactive one.
  const value = useMemo(
    () => ({
      experienceRef,
      systemsRef,
      activeLane,
      setActiveLane,
      scrollLaneToSection,
      hasScrolled,
      activeRelationship,
    }),
    [activeLane, hasScrolled, activeRelationship, scrollLaneToSection],
  )

  return (
    <LaneScrollContext.Provider value={value}>
      <div className="relative bg-transparent text-white">
        <BlackHoleCursor />
        <a
          href="#exp-hero"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-black"
          style={{ fontFamily: 'system-ui, sans-serif' }}
        >
          Skip to experience content
        </a>

        <SharedNavigation />
        <MobileLaneSwitcher />
        <CenterRail />

        {/* Full-bleed stage video — lanes float above it */}
        <video
          className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover"
          src="/hero-bg-pingpong.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        <div className="dual-lane-shell relative z-10">
          <main
            ref={experienceRef}
            tabIndex={0}
            aria-label="Customer experience"
            className={`lane-panel experience-lane focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white/30 ${
              activeLane === 'experience' ? '' : 'lane-hidden min-[900px]:block'
            }`}
          >
            <ExperienceLane />
          </main>

          <aside
            ref={systemsRef}
            tabIndex={0}
            aria-label="Automation and systems"
            className={`lane-panel systems-lane focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white/30 ${
              activeLane === 'systems' ? '' : 'lane-hidden min-[900px]:block'
            }`}
          >
            <SystemsLane />
          </aside>
        </div>
      </div>
    </LaneScrollContext.Provider>
  )
}
