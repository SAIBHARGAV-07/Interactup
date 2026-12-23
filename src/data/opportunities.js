import {
  BriefcaseBusiness,
  Compass,
  Lightbulb,
  Network,
  Rocket,
  Trophy,
} from 'lucide-react'

export const opportunityCategories = [
  { icon: Trophy, label: 'Competitions' },
  { icon: BriefcaseBusiness, label: 'Internships' },
  { icon: Rocket, label: 'Entrepreneurship' },
  { icon: Compass, label: 'Leadership' },
  { icon: Network, label: 'Networking' },
  { icon: Lightbulb, label: 'Innovation' },
]

export const opportunityTypes = [
  'Challenge',
  'Internship',
  'Project',
  'Workshop',
  'Networking experience',
  'Design challenge',
]

export const illustrativeOpportunities = [
  {
    id: 'community-ideas-challenge',
    title: 'Community Ideas Challenge',
    description:
      'Practice turning an everyday observation into a clear, collaborative idea.',
    fullDescription:
      'This illustrative challenge concept invites participants to notice a community need, frame the question, and sketch a possible response. It is sample content for demonstrating discovery and does not represent a confirmed or currently open competition.',
    category: 'Competitions',
    type: 'Challenge',
    audienceFit:
      'May suit people who enjoy asking questions, sharing ideas, and working through a challenge with others.',
    guidance:
      'Use this example to think about the skills and topics you would like to explore. For a real listing, confirm its requirements and application route with the organizer.',
    eligibility: null,
    eligibilityVerified: false,
    applicationUrl: null,
    applicationUrlVerified: false,
    status: 'Illustrative demo — not live',
  },
  {
    id: 'career-taster-internship',
    title: 'Career Taster Internship',
    description:
      'A sample internship listing concept focused on learning through guided work experience.',
    fullDescription:
      'This illustrative entry shows how an internship opportunity might be presented: with a clear learning focus and a concise description. It is not connected to an employer, does not represent an available placement, and has no confirmed application process.',
    category: 'Internships',
    type: 'Internship',
    audienceFit:
      'May suit students and early-career learners who want to explore how their interests connect with workplace practice.',
    guidance:
      'Before pursuing any real internship, verify the employer, responsibilities, eligibility, dates, and application destination independently.',
    eligibility: null,
    eligibilityVerified: false,
    applicationUrl: null,
    applicationUrlVerified: false,
    status: 'Illustrative demo — not live',
  },
  {
    id: 'small-venture-sketch',
    title: 'Small Venture Sketch',
    description:
      'Explore the first steps of shaping a useful idea into a simple venture concept.',
    fullDescription:
      'This sample entrepreneurship project is a prompt to identify a need, describe who it affects, and outline a small first experiment. It is a learning concept only—not an active accelerator, funding offer, or organized program.',
    category: 'Entrepreneurship',
    type: 'Project',
    audienceFit:
      'May suit curious builders who like exploring problems, testing assumptions, and learning by making.',
    guidance:
      'A useful first step is to speak with people who experience the problem and clearly separate assumptions from what you learn.',
    eligibility: null,
    eligibilityVerified: false,
    applicationUrl: null,
    applicationUrlVerified: false,
    status: 'Illustrative demo — not live',
  },
  {
    id: 'lead-with-listening',
    title: 'Lead with Listening',
    description:
      'A workshop concept for practicing inclusive communication and shared leadership.',
    fullDescription:
      'This illustrative workshop concept centers on listening, clarifying a shared goal, and inviting different perspectives into a decision. It does not represent a scheduled or previously delivered event.',
    category: 'Leadership',
    type: 'Workshop',
    audienceFit:
      'May suit people who want to build confidence in facilitating conversations and taking responsibility in a group.',
    guidance:
      'Try reflecting on whose perspective is present, whose is missing, and how a group can make its next step clear.',
    eligibility: null,
    eligibilityVerified: false,
    applicationUrl: null,
    applicationUrlVerified: false,
    status: 'Illustrative demo — not live',
  },
  {
    id: 'cross-discipline-connect',
    title: 'Cross-Discipline Connect',
    description:
      'An example networking experience built around exchanging perspectives across fields.',
    fullDescription:
      'This sample networking format encourages participants to share what they are learning, ask thoughtful questions, and identify common interests across disciplines. It is not a real meetup or scheduled gathering.',
    category: 'Networking',
    type: 'Networking experience',
    audienceFit:
      'May suit students and young professionals who want to learn from people with different interests or experiences.',
    guidance:
      'Approach networking as a two-way exchange: be curious, share context, and follow up only when there is a clear mutual interest.',
    eligibility: null,
    eligibilityVerified: false,
    applicationUrl: null,
    applicationUrlVerified: false,
    status: 'Illustrative demo — not live',
  },
  {
    id: 'prototype-for-tomorrow',
    title: 'Prototype for Tomorrow',
    description:
      'A design challenge concept for exploring a question through a low-fidelity prototype.',
    fullDescription:
      'This illustrative innovation challenge is a simple prompt to define a question, make a rough prototype, and learn from feedback. It is demo content only and is not an active event or competition.',
    category: 'Innovation',
    type: 'Design challenge',
    audienceFit:
      'May suit people who like experimenting, sketching possibilities, and improving ideas through feedback.',
    guidance:
      'Keep early prototypes simple. The goal is to learn what needs revising, not to present an untested idea as a finished solution.',
    eligibility: null,
    eligibilityVerified: false,
    applicationUrl: null,
    applicationUrlVerified: false,
    status: 'Illustrative demo — not live',
  },
]
