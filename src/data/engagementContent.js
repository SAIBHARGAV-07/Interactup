export const journeyInterests = [
  'Technology',
  'Business',
  'Leadership',
  'Creativity',
  'Social Impact',
  'Communication',
]

export const journeyGoals = [
  'Learn',
  'Compete',
  'Lead',
  'Build',
  'Connect',
  'Explore',
]

export const journeyExperienceLevels = [
  'Beginner',
  'Intermediate',
  'Advanced',
]

const goalGuidance = {
  Learn: 'Prioritize places to build knowledge and try new approaches.',
  Compete: 'Look for challenge-based experiences where you can test your skills.',
  Lead: 'Focus on opportunities to take initiative and bring people together.',
  Build: 'Explore practical ways to develop an idea with others.',
  Connect: 'Start with communities and spaces that bring perspectives together.',
  Explore: 'Stay open to several directions and discover what feels relevant.',
}

const levelGuidance = {
  Beginner: 'A welcoming first step can help you get started.',
  Intermediate: 'Build on what you already know and find a next challenge.',
  Advanced: 'Look for ways to deepen your practice and share your perspective.',
}

const interestDestinations = {
  Technology: [
    {
      title: 'Innovation themes',
      description: 'Explore creative problem-solving and innovation focus areas.',
      to: '/initiatives',
    },
    {
      title: 'Opportunity explorer',
      description: 'Browse illustrative technology and innovation categories.',
      to: '/opportunities',
    },
    {
      title: 'Your next step',
      description: 'Use the journey page to consider a direction that fits you.',
      to: '/journey',
    },
  ],
  Business: [
    {
      title: 'Entrepreneurship themes',
      description: 'Explore how early ideas can be shaped and tested.',
      to: '/initiatives',
    },
    {
      title: 'Connect with organizations',
      description: 'Learn about potential ways organizations can engage.',
      to: '/brands',
    },
    {
      title: 'Opportunity explorer',
      description: 'Browse illustrative business and entrepreneurship categories.',
      to: '/opportunities',
    },
  ],
  Leadership: [
    {
      title: 'Community',
      description: 'Find ways to connect, learn, and contribute with others.',
      to: '/community',
    },
    {
      title: 'Initiative themes',
      description: 'Explore leadership and collaboration areas.',
      to: '/initiatives',
    },
    {
      title: 'Opportunity explorer',
      description: 'Browse illustrative leadership-related categories.',
      to: '/opportunities',
    },
  ],
  Creativity: [
    {
      title: 'SpeakUp Studio',
      description: 'Try a short speaking prompt and reflect on your delivery.',
      to: '/speakup',
    },
    {
      title: 'Opportunity explorer',
      description: 'Browse illustrative creative and innovation categories.',
      to: '/opportunities',
    },
    {
      title: 'Initiative themes',
      description: 'Explore creativity and innovation focus areas.',
      to: '/initiatives',
    },
  ],
  'Social Impact': [
    {
      title: 'Community',
      description: 'Explore ways people can learn and collaborate together.',
      to: '/community',
    },
    {
      title: 'Initiative themes',
      description: 'See how collaboration and impact are approached as themes.',
      to: '/initiatives',
    },
    {
      title: 'Opportunity explorer',
      description: 'Browse illustrative social impact categories.',
      to: '/opportunities',
    },
  ],
  Communication: [
    {
      title: 'SpeakUp Studio',
      description: 'Practice expressing an idea with a short speaking prompt.',
      to: '/speakup',
    },
    {
      title: 'Leadership themes',
      description: 'Explore ways to develop initiative and shared responsibility.',
      to: '/initiatives',
    },
    {
      title: 'Community',
      description: 'Find ways to connect and exchange ideas with others.',
      to: '/community',
    },
  ],
}

export function getJourneyRecommendations(interest, goal, level) {
  const destinations = interestDestinations[interest]

  if (!destinations || !goalGuidance[goal] || !levelGuidance[level]) return []

  return destinations.map((destination) => ({
    ...destination,
    description: `${goalGuidance[goal]} ${levelGuidance[level]} ${destination.description}`,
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
