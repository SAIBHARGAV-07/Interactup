export const journeyProfiles = [
  'Student',
  'Working professional',
  'Startup founder or builder',
  'College or university representative',
]

export const journeyPriorities = [
  'Public speaking & debate',
  'Leadership & communication',
  'Live projects & research',
  'Startup building',
  'Meeting people & community',
]

export const journeyWeeklyCommitments = [
  '1–2 hours',
  '3–5 hours',
  '6+ hours',
]

const profileGuidance = {
  Student:
    'For students across academic streams, start by exploring the pathways relevant to your interests.',
  'Working professional':
    'For working professionals, explore peer learning, communication, and collaboration pathways.',
  'Startup founder or builder':
    'For founders and builders, explore the startup, project, and collaboration ecosystems.',
  'College or university representative':
    'For colleges and universities, review the chapter and campus partnership information.',
}

const priorityDestinations = {
  'Public speaking & debate': [
    {
      title: 'SpeakUp Studio',
      description:
        'Use the local prompt and timer to practice a short talk; the tool does not record audio.',
      to: '/speakup',
    },
    {
      title: 'Speaking ecosystems',
      description:
        'Explore Fluency & Weekend Sessions, InspireTalk, and Theatre Group descriptions.',
      to: '/initiatives',
    },
  ],
  'Leadership & communication': [
    {
      title: 'Community pathways',
      description:
        'Explore the community page and the ecosystems centered on speaking and leadership.',
      to: '/community',
    },
    {
      title: 'Ecosystem directory',
      description:
        'Browse all 13 ecosystem names published on the official website.',
      to: '/initiatives',
    },
  ],
  'Live projects & research': [
    {
      title: 'Live project tracks',
      description:
        'Review the six project themes summarized from the official website.',
      to: '/live-projects',
    },
    {
      title: 'College partnerships',
      description:
        'Explore campus projects and other college partnership areas.',
      to: '/colleges',
    },
  ],
  'Startup building': [
    {
      title: 'Startup ecosystems',
      description:
        'Explore Start-Up Group, Blueprint Syndicate, and related ecosystem descriptions.',
      to: '/initiatives',
    },
    {
      title: 'Project and collaboration pathways',
      description:
        'Review project track themes; current openings and details are unverified.',
      to: '/live-projects',
    },
  ],
  'Meeting people & community': [
    {
      title: 'Community experience',
      description:
        'Explore the community overview and illustrative photography gallery.',
      to: '/community',
    },
    {
      title: 'Find the right ecosystem',
      description:
        'Compare the 13 ecosystem descriptions and choose what to explore next.',
      to: '/initiatives',
    },
  ],
}

export function getJourneyRecommendations(profile, priority, weeklyCommitment) {
  const destinations = priorityDestinations[priority]
  if (
    !profileGuidance[profile] ||
    !destinations ||
    !journeyWeeklyCommitments.includes(weeklyCommitment)
  ) {
    return []
  }

  return destinations.map((destination) => ({
    ...destination,
    description: `${profileGuidance[profile]} ${destination.description} You selected ${weeklyCommitment} per week; confirm any real program schedule directly with InteractUp.`,
  }))
}

export const speechTopicCategories = [
  'Technology',
  'Society',
  'Leadership',
  'Creativity',
  'General',
]

export const speechTopics = [
  { category: 'Technology', topic: 'What should responsible innovation look like?' },
  { category: 'Technology', topic: 'How can technology make learning more human?' },
  { category: 'Technology', topic: 'A digital habit I would like to change' },
  { category: 'Technology', topic: 'When should we choose a simpler solution?' },
  { category: 'Technology', topic: 'The future skill I am curious to learn' },
  { category: 'Society', topic: 'What makes a community feel welcoming?' },
  { category: 'Society', topic: 'One small change that could improve public spaces' },
  { category: 'Society', topic: 'Why listening across differences matters' },
  { category: 'Society', topic: 'How can young people shape the places they live?' },
  { category: 'Society', topic: 'A more inclusive way to share ideas' },
  { category: 'Leadership', topic: 'The difference between leading and being in charge' },
  { category: 'Leadership', topic: 'How to make room for quieter voices' },
  { category: 'Leadership', topic: 'A quality I value in a teammate' },
  { category: 'Leadership', topic: 'What does responsible leadership mean to me?' },
  { category: 'Leadership', topic: 'How can a team learn from a setback?' },
  { category: 'Creativity', topic: 'An everyday object I would redesign' },
  { category: 'Creativity', topic: 'Why a first draft is worth sharing' },
  { category: 'Creativity', topic: 'A question that could lead to a new idea' },
  { category: 'Creativity', topic: 'How constraints can inspire creative thinking' },
  { category: 'Creativity', topic: 'A story I would tell through a different medium' },
  { category: 'General', topic: 'A lesson I learned by trying something unfamiliar' },
  { category: 'General', topic: 'What does a meaningful opportunity look like?' },
  { category: 'General', topic: 'A book, place, or idea that changed my perspective' },
  { category: 'General', topic: 'How I define progress' },
  { category: 'General', topic: 'One question I wish more people would ask' },
]
