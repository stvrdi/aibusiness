import { bodyFont, BrandMark } from '../ui/Shared'
import { useLaneScroll } from '../../context/LaneScrollContext'
import { NAV_ITEMS } from '../../data/navigation'

const LEFT_ITEMS = NAV_ITEMS.slice(0, 3)
const RIGHT_ITEMS = NAV_ITEMS.slice(3)

export default function SharedNavigation() {
  const { scrollLaneToSection, hasScrolled, setActiveLane } = useLaneScroll()

  const onNav = (item) => (event) => {
    event.preventDefault()
    setActiveLane(item.lane)
    requestAnimationFrame(() => {
      scrollLaneToSection({ lane: item.lane, sectionId: item.sectionId })
    })
  }

  const linkClass =
    'text-xs text-white/50 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] transition-[background,backdrop-filter] duration-300 ${
        hasScrolled ? 'bg-black/70 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="relative mx-auto flex h-16 w-full items-center px-5 sm:px-8">
        <button
          type="button"
          onClick={onNav({ lane: 'experience', sectionId: 'exp-hero' })}
          className="relative z-20 flex items-center gap-2.5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
          aria-label="Go to experience hero"
        >
          <BrandMark />
          <span className="font-serif text-xl italic">Company Name</span>
        </button>

        {/* Split at exact viewport center so the rail sits between Systems and Process */}
        <nav
          className="pointer-events-none absolute inset-0 hidden items-center lg:flex"
          aria-label="Primary"
          style={bodyFont}
        >
          <div className="flex h-full w-1/2 items-center justify-end gap-10 pr-10">
            {LEFT_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={onNav(item)}
                className={`pointer-events-auto ${linkClass}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex h-full w-1/2 items-center justify-start gap-10 pl-10">
            {RIGHT_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={onNav(item)}
                className={`pointer-events-auto ${linkClass}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        <div className="relative z-20 ml-auto flex items-center gap-3" style={bodyFont}>
          <button
            type="button"
            onClick={onNav({ lane: 'experience', sectionId: 'exp-contact' })}
            className="rounded-lg bg-white px-4 py-2.5 text-xs font-medium text-black transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50"
          >
            Start a project
          </button>
        </div>
      </div>
    </header>
  )
}
