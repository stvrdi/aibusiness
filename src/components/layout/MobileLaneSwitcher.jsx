import { bodyFont } from '../ui/Shared'
import { useLaneScroll } from '../../context/LaneScrollContext'

export default function MobileLaneSwitcher() {
  const { activeLane, setActiveLane } = useLaneScroll()

  return (
    <div
      className="fixed inset-x-0 top-16 z-40 border-b border-white/[0.08] bg-black/90 backdrop-blur-md min-[900px]:hidden"
      style={bodyFont}
      role="tablist"
      aria-label="Lane switcher"
    >
      <div className="mx-auto grid w-[min(1440px,calc(100%-24px))] grid-cols-2">
        {[
          { id: 'experience', label: 'Experience' },
          { id: 'systems', label: 'Systems' },
        ].map((tab) => {
          const active = activeLane === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveLane(tab.id)}
              className={`py-3 text-xs uppercase tracking-[0.16em] transition ${
                active ? 'border-b border-white text-white' : 'border-b border-transparent text-white/40'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
