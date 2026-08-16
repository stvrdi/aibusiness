import { createContext, useContext } from 'react'

const LaneScrollContext = createContext({
  experienceRef: { current: null },
  systemsRef: { current: null },
  activeLane: 'experience',
  setActiveLane: () => {},
  scrollLaneToSection: () => {},
  hasScrolled: false,
  activeRelationship: null,
})

export function useLaneScroll() {
  return useContext(LaneScrollContext)
}

export default LaneScrollContext
