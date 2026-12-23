import {
  BriefcaseBusiness,
  Compass,
  Lightbulb,
  Medal,
  Network,
  Rocket,
  Trophy,
  UsersRound,
} from 'lucide-react'

export const opportunityCategories = [
  {
    icon: Trophy,
    title: 'Competitions',
    description: 'Put a point of view, idea, or skill to the test.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Internships',
    description: 'Explore how learning connects with the world of work.',
  },
  {
    icon: Medal,
    title: 'Leadership',
    description: 'Grow the confidence to bring people and ideas together.',
  },
  {
    icon: Rocket,
    title: 'Entrepreneurship',
    description: 'Take an early idea and discover where it could lead.',
  },
  {
    icon: Network,
    title: 'Networking',
    description: 'Meet new perspectives and build meaningful connections.',
  },
]

export const initiativeThemes = [
  {
    index: 'A',
    icon: Lightbulb,
    title: 'Ideas into action',
    description:
      'Encouraging young people to explore their interests and take thoughtful first steps.',
  },
  {
    index: 'B',
    icon: Compass,
    title: 'Confidence to lead',
    description:
      'Making room for young voices, fresh perspectives, and shared leadership.',
  },
  {
    index: 'C',
    icon: UsersRound,
    title: 'Progress together',
    description:
      'Bringing people together to learn from one another and create positive momentum.',
  },
]

export const audiencePaths = [
  {
    icon: Compass,
    audience: 'For individuals',
    title: 'Students & young professionals',
    description:
      'Find a direction, explore opportunities, and take a next step that feels right for you.',
    to: '/journey',
    linkLabel: 'Find your path',
  },
  {
    icon: UsersRound,
    audience: 'For education',
    title: 'Colleges & institutions',
    description:
      'Explore ways to connect your campus community with youth-led possibilities.',
    to: '/colleges',
    linkLabel: 'Explore for colleges',
  },
  {
    icon: Lightbulb,
    audience: 'For collaborators',
    title: 'Brands & organizations',
    description:
      'Consider meaningful ways to engage with young people and their ideas.',
    to: '/brands',
    linkLabel: 'Explore collaboration',
  },
]
