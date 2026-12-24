import {
  ClipboardCheck,
  Compass,
  Globe,
  Handshake,
  Lightbulb,
  MessageCircle,
  Mic,
  Network,
  Rocket,
  Sparkles,
  Trophy,
  UsersRound,
} from 'lucide-react'
import { officialEcosystems } from './officialContent.js'

export const initiativePrinciples = [
  {
    icon: Mic,
    title: 'Public speaking',
    description:
      'Speaking practice, fluency sessions, and impromptu expression are described across the official ecosystem.',
  },
  {
    icon: MessageCircle,
    title: 'Debate & exchange',
    description:
      'Debate and peer discussion are named as ways to practice communication and exchange perspectives.',
  },
  {
    icon: Trophy,
    title: 'Leadership',
    description:
      'Leadership development appears in the official site’s community and campus descriptions.',
  },
  {
    icon: ClipboardCheck,
    title: 'Live projects',
    description:
      'Field audits, research, campus activation, and corporate collaboration are listed as project themes.',
  },
  {
    icon: Globe,
    title: 'Global community',
    description:
      'InteractUp International is described around youth dialogue and cross-border exchange.',
  },
]

export const initiativeThemes = officialEcosystems

export const initiativeStages = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Notice an interest, question, or possibility worth exploring.',
    detail:
      'Begin with curiosity. Explore a topic, identify a question, or find an opportunity that feels relevant to your goals.',
  },
  {
    number: '02',
    title: 'Participate',
    description:
      'Take a first step into an experience that helps you learn by doing.',
    detail:
      'Participation can start small: learn about a challenge, share a perspective, or try a new way to contribute.',
  },
  {
    number: '03',
    title: 'Collaborate',
    description:
      'Exchange perspectives and build understanding with others.',
    detail:
      'Listen well, ask questions, and make room for different strengths as people work through an idea together.',
  },
  {
    number: '04',
    title: 'Build',
    description:
      'Shape what you have learned into a considered response.',
    detail:
      'Test an approach, learn from feedback, and refine the next step instead of expecting a perfect first draft.',
  },
  {
    number: '05',
    title: 'Create Impact',
    description:
      'Use what you have learned to contribute to something that matters.',
    detail:
      'Meaningful impact can start with a thoughtful contribution. Reflect on what changed and what could happen next.',
  },
]

export const initiativeAudiences = [
  {
    icon: UsersRound,
    eyebrow: 'FOR STUDENTS',
    title: 'Students across streams',
    description:
      'The official website describes community pathways for students across academic disciplines.',
  },
  {
    icon: Rocket,
    eyebrow: 'FOR PROFESSIONALS',
    title: 'Working professionals',
    description:
      'InteractUp Professionals and domain-based community circles are named on the official site.',
  },
  {
    icon: Lightbulb,
    eyebrow: 'FOR BUILDERS',
    title: 'Startups & builders',
    description:
      'Startup and builder ecosystems are described around pitching, exposure, and peer learning.',
  },
  {
    icon: Compass,
    eyebrow: 'FOR EDUCATION',
    title: 'Colleges & universities',
    description:
      'The official site lists campus partnership areas including projects, internships, and immersion.',
  },
  {
    icon: Handshake,
    eyebrow: 'FOR COLLABORATORS',
    title: 'Corporate & brand partners',
    description:
      'Corporate collaborations and student-facing project themes are described by InteractUp.',
  },
]

export const illustrativeInitiativeJourney = [
  {
    icon: Lightbulb,
    title: 'A question takes shape',
    description: 'A challenge or idea creates a reason to begin.',
  },
  {
    icon: UsersRound,
    title: 'People connect',
    description: 'Different interests and perspectives meet.',
  },
  {
    icon: Network,
    title: 'Knowledge is shared',
    description: 'People exchange what they know and what they are learning.',
  },
  {
    icon: Rocket,
    title: 'Solutions are explored',
    description: 'Collaboration helps an idea become more considered.',
  },
  {
    icon: Sparkles,
    title: 'Positive impact is possible',
    description: 'A thoughtful contribution can point toward what comes next.',
  },
]
