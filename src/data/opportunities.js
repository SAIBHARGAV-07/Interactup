import {
  BriefcaseBusiness,
  ClipboardCheck,
  Mic,
  Network,
  Rocket,
  Trophy,
} from 'lucide-react'
import { liveProjectTracks } from './officialContent.js'

export const opportunityCategories = [
  { icon: ClipboardCheck, label: 'Live Projects' },
  { icon: Trophy, label: 'Competitions' },
  { icon: BriefcaseBusiness, label: 'Internships' },
  { icon: Network, label: 'Freelancing' },
  { icon: Mic, label: 'Speaking & Debate' },
  { icon: Rocket, label: 'Startup & Builder' },
]

export const opportunityTypes = [
  'Project track',
  'Competition pathway',
  'Internship pathway',
  'Freelancing pathway',
  'Speaking practice',
  'Builder ecosystem',
]

const pathwayStatus = 'Not a verified opening'

const liveProjectOpportunities = liveProjectTracks.map((track) => ({
  id: track.id,
  title: track.title,
  description: track.description,
  fullDescription: track.detail,
  category: 'Live Projects',
  type: 'Project track',
  audienceFit:
    'May be relevant to students, campus communities, and multidisciplinary builders interested in field work or research.',
  guidance:
    'Confirm the project brief, organization, location, eligibility, timing, expenses, and recruitment status through an official InteractUp channel before taking part.',
  eligibility: null,
  eligibilityVerified: false,
  applicationUrl: null,
  applicationUrlVerified: false,
  status: pathwayStatus,
}))

const additionalPathways = [
  {
    id: 'national-competitions',
    title: 'National Competitions & Case Leagues',
    description:
      'Speaking competitions, case formats, and challenge pathways described on the official website.',
    fullDescription:
      'The official site describes national speaking competitions and case leagues. This is a category overview only; it does not identify a live competition, schedule, application, or confirmed participant opening.',
    category: 'Competitions',
    type: 'Competition pathway',
    audienceFit:
      'Students and community participants interested in public speaking, debate, case analysis, or structured challenges.',
    guidance:
      'Check official channels for current rules, event dates, eligibility, costs, and registration details. None are connected to this demonstration.',
  },
  {
    id: 'internship-pathways',
    title: 'Internship Pathways',
    description:
      'Internships and curated campus pathways are described as part of the wider ecosystem.',
    fullDescription:
      'The official site refers to internships for students and campus communities. This entry does not represent a placement, employer, active role, or guaranteed opportunity.',
    category: 'Internships',
    type: 'Internship pathway',
    audienceFit:
      'Students seeking to learn how internships may connect academic interests with practical experience.',
    guidance:
      'Verify the employer, role, terms, eligibility, dates, and application destination independently before applying.',
  },
  {
    id: 'freelancing-pathways',
    title: 'Freelancing Pathways',
    description:
      'Freelancing opportunities are referenced on the official site as a possible pathway.',
    fullDescription:
      'This is a pathway description based on the official website. No client work, paid assignment, contract, or active freelance opening is being offered through this project.',
    category: 'Freelancing',
    type: 'Freelancing pathway',
    audienceFit:
      'Students and professionals who want to explore independent work and build relevant skills.',
    guidance:
      'Confirm scope, compensation, ownership, deadlines, and counterpart identity before agreeing to any work.',
  },
  {
    id: 'speaking-and-debate',
    title: 'Public Speaking & Debate Practice',
    description:
      'Fluency sessions, impromptu speaking, debates, and speaking practice are described across InteractUp’s site.',
    fullDescription:
      'The official site describes public-speaking practice, debates, extempore, and fluency sessions. Use the local SpeakUp Studio to practice with a prompt and timer; it does not connect to a live cohort.',
    category: 'Speaking & Debate',
    type: 'Speaking practice',
    audienceFit:
      'Anyone interested in building confidence, organizing thoughts, and practicing spoken communication.',
    guidance:
      'The SpeakUp Studio is a local practice tool. It does not record audio or provide automated diagnostic scores.',
  },
  {
    id: 'startup-builder-pathways',
    title: 'Startup & Builder Ecosystems',
    description:
      'Founder meetups, pitching opportunities, idea testing, and startup exposure are described by the official site.',
    fullDescription:
      'This entry summarizes startup and builder themes named by the official website. It is not a funding offer, accelerator, investor introduction, scheduled meetup, or open pitch call.',
    category: 'Startup & Builder',
    type: 'Builder ecosystem',
    audienceFit:
      'Founders and builders exploring early ideas, peer feedback, business models, and collaboration.',
    guidance:
      'Confirm current activity and any terms with InteractUp before sharing confidential business information or committing to a program.',
  },
]

export const pathwaySummaries = [
  ...liveProjectOpportunities,
  ...additionalPathways.map((pathway) => ({
    ...pathway,
    eligibility: null,
    eligibilityVerified: false,
    applicationUrl: null,
    applicationUrlVerified: false,
    status: pathwayStatus,
  })),
]
