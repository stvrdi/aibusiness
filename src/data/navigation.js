export const NAV_ITEMS = [
  { label: 'Services', lane: 'experience', sectionId: 'exp-services' },
  { label: 'Work', lane: 'experience', sectionId: 'exp-work' },
  { label: 'Systems', lane: 'systems', sectionId: 'sys-intro' },
  { label: 'Audit', lane: 'systems', sectionId: 'sys-inspector' },
  { label: 'About', lane: 'experience', sectionId: 'exp-about' },
  { label: 'Contact', lane: 'experience', sectionId: 'exp-contact' },
]

export const LANE_RELATIONSHIPS = [
  {
    id: '01',
    experienceSection: 'exp-hero',
    systemsSection: 'sys-intro',
    label: 'EXPERIENCE / SYSTEM',
  },
  {
    id: '02',
    experienceSection: 'exp-services',
    systemsSection: 'sys-workflow',
    label: 'DESIGN / AUTOMATION',
  },
  {
    id: '03',
    experienceSection: 'exp-work',
    systemsSection: 'sys-crm',
    label: 'CONVERSION / OPERATIONS',
  },
  {
    id: '04',
    experienceSection: 'exp-testimonials',
    systemsSection: 'sys-analytics',
    label: 'RESULT / MEASUREMENT',
  },
]
