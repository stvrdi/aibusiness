import { bodyFont } from '../ui/Shared'
import { useLaneScroll } from '../../context/LaneScrollContext'

export default function CenterRail() {
  const { activeRelationship } = useLaneScroll()
  const marker = activeRelationship || { id: '01', label: 'EXPERIENCE / SYSTEM' }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden -translate-x-1/2 min-[900px]:block"
    >
      <div className="relative h-full w-px bg-white/[0.08]">
        <div className="absolute left-1/2 top-1/2 w-max -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08] bg-black/80 px-2.5 py-3 text-center backdrop-blur-sm">
          <span className="block font-serif text-sm italic text-white/55">{marker.id}</span>
          <span
            className="mt-2 block max-w-[5.5rem] text-[8px] uppercase leading-3 tracking-[0.14em] text-white/35"
            style={bodyFont}
          >
            {marker.label}
          </span>
        </div>
      </div>
    </div>
  )
}
