import {
  BookOpen,
  Brain,
  BriefcaseBusiness,
  ClipboardCheck,
  Compass,
  Globe,
  Handshake,
  Lightbulb,
  Mic,
  Network,
  Rocket,
  Sparkles,
  Trophy,
  UsersRound,
} from 'lucide-react'

export const officialReferenceUrl = 'https://interactup.in/'

export const officialLinks = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappContact: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
}

export const communityFigures = [
  { value: '6,000+', label: 'community members' },
  { value: '45+', label: 'campuses' },
]

export const workPromise = [
  {
    icon: UsersRound,
    title: 'Students',
    subtitle: 'Leadership, careers & real execution',
    description:
      'The official site describes pathways across academic disciplines that include speaking competitions, career readiness, CV and interview preparation, live projects, internships, freelancing, volunteering, and learning resources.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Working professionals',
    subtitle: 'Domain circles, networking & meetups',
    description:
      'The official site describes professional circles, online and offline networking, domain-specific communities, and opportunities to exchange experience across fields.',
  },
  {
    icon: Rocket,
    title: 'Startups & builders',
    subtitle: 'Ideas, exposure & execution',
    description:
      'The official site describes founder meetups, pitching opportunities, startup exposure, and spaces where builders can discuss and test early ideas.',
  },
]

export const liveProjectTracks = [
  {
    id: 'mystery-audit',
    icon: Compass,
    title: 'Mystery Audit',
    description:
      'On-ground customer-experience observations, branch service-quality checks, and structured compliance reporting.',
    to: '/live-projects#mystery-audit',
    detail:
      'The official site describes trained student and campus observers carrying out customer-experience and service-quality evaluations. This reimagined project does not verify active assignments, locations, or participant recruitment.',
  },
  {
    id: 'fixed-asset-audit',
    icon: ClipboardCheck,
    title: 'Fixed Asset Audit',
    description:
      'Field assignments focused on recording and reviewing fixed assets for participating organizations.',
    to: '/live-projects#fixed-asset-audit',
    detail:
      'Fixed asset audits are listed on the official site as a project track. Specific organizations, assignment scopes, dates, and openings are not confirmed here.',
  },
  {
    id: 'stock-audit',
    icon: BookOpen,
    title: 'Stock Audit',
    description:
      'Structured stock and inventory checks described as part of the live-project ecosystem.',
    to: '/live-projects#stock-audit',
    detail:
      'Stock audits appear among the project areas described on the official site. This page does not represent a current assignment or promise access to one.',
  },
  {
    id: 'market-youth-research',
    icon: Network,
    title: 'Market & Youth Research',
    description:
      'Research and campus-facing insight work that can connect youth perspectives with industry questions.',
    to: '/live-projects#market-youth-research',
    detail:
      'The official site refers to market research and student-support research. No specific study, research brief, client, or data collection is active through this demonstration.',
  },
  {
    id: 'campus-activation',
    icon: UsersRound,
    title: 'Campus Activation',
    description:
      'Campus-based engagement, student participation, and community activation concepts.',
    to: '/live-projects#campus-activation',
    detail:
      'Campus live projects and campus activations are described as possible ways to bring activities to colleges. This page does not confirm a participating campus or scheduled activation.',
  },
  {
    id: 'corporate-collaborations',
    icon: Handshake,
    title: 'Corporate Collaborations',
    description:
      'Potential project collaboration between organizations and multidisciplinary student cohorts.',
    to: '/live-projects#corporate-collaborations',
    detail:
      'The official site describes direct corporate collaborations. No corporate partner, project brief, or current commitment is claimed by this reimagining.',
  },
]

export const officialEcosystems = [
  {
    id: 'core-student-community',
    icon: UsersRound,
    title: 'Core Student Community',
    description:
      'The official site describes peer learning, mock interviews, and speaking competitions for students across disciplines.',
    accent: 'student-community',
    to: '/community',
    linkLabel: 'Explore the community',
  },
  {
    id: 'interactup-professionals',
    icon: BriefcaseBusiness,
    title: 'InteractUp Professionals',
    description:
      'Professional and domain circles for exchanging experience, networking, career insights, and referrals.',
    accent: 'professionals',
    to: '/community',
    linkLabel: 'Explore the community',
  },
  {
    id: 'fluency-weekend-sessions',
    icon: Mic,
    title: 'Fluency & Weekend Sessions',
    description:
      'The official site describes fluency practice, impromptu speaking, debates, and interpersonal skill sessions.',
    accent: 'fluency',
    to: '/speakup',
    linkLabel: 'Try speaking practice',
  },
  {
    id: 'mind-nutrients',
    icon: Brain,
    title: 'Mind Nutrients',
    description:
      'Peer-learning sessions described around practical frameworks, AI topics, strategy, and business concepts.',
    accent: 'mind-nutrients',
    to: '/builder-lab#mind-nutrients',
    linkLabel: 'Explore the overview',
  },
  {
    id: 'ecosystem-live-projects',
    icon: ClipboardCheck,
    title: 'Live Projects',
    description:
      'Field audits, research, campus assignments, and corporate project tracks described by the official site.',
    accent: 'live-projects',
    to: '/live-projects',
    linkLabel: 'View project tracks',
  },
  {
    id: 'inspiretalk',
    icon: Sparkles,
    title: 'InspireTalk',
    description:
      'Speaker sessions described as opportunities to hear leaders, founders, and professionals share experience.',
    accent: 'inspiretalk',
    to: '/speakup',
    linkLabel: 'Explore speaking',
  },
  {
    id: 'theatre-group',
    icon: Mic,
    title: 'Theatre Group',
    description:
      'A creative space described around stage acting, storytelling, scriptwriting, and expression.',
    accent: 'theatre',
    to: '/speakup',
    linkLabel: 'Explore speaking',
  },
  {
    id: 'linkedin-personal-branding',
    icon: Network,
    title: 'LinkedIn Personal Branding',
    description:
      'Profile, CV, and professional-visibility support described by the official site.',
    accent: 'personal-branding',
    to: '/portfolio-builder',
    linkLabel: 'Open the draft builder',
  },
  {
    id: 'blueprint-syndicate',
    icon: Lightbulb,
    title: 'Blueprint Syndicate',
    description:
      'A collaborative innovation space described around business models, prototyping, and testing ideas.',
    accent: 'blueprint',
    to: '/builder-lab#blueprint-syndicate',
    linkLabel: 'Explore the builder overview',
  },
  {
    id: 'start-up-group',
    icon: Rocket,
    title: 'Start-Up Group',
    description:
      'A founder and builder ecosystem described around pitching, startup exposure, and venture pathways.',
    accent: 'startup',
    to: '/builder-lab#startup-launchpad',
    linkLabel: 'Explore the launchpad',
  },
  {
    id: 'connect-circle',
    icon: Handshake,
    title: 'Connect Circle',
    description:
      'Supportive peer circles described as a way to build friendships and reduce isolation.',
    accent: 'connect-circle',
    to: '/community',
    linkLabel: 'Explore the community',
  },
  {
    id: 'interactup-social',
    icon: UsersRound,
    title: 'InteractUp Social',
    description:
      'Community and school-focused social-welfare activity described by the official site.',
    accent: 'social',
    to: '/community',
    linkLabel: 'Explore the community',
  },
  {
    id: 'interactup-international',
    icon: Globe,
    title: 'InteractUp International',
    description:
      'The official site describes international youth dialogue, conferences, and cross-border exchange.',
    accent: 'international',
    to: '/community',
    linkLabel: 'Explore the community',
  },
]

export const collegeChapterBenefits = [
  {
    icon: Trophy,
    title: 'Campus competitions',
    description:
      'Structured competition formats described as a way to practice soft skills, leadership, and communication.',
  },
  {
    icon: Lightbulb,
    title: 'Research & development',
    description:
      'Possible collaboration on student-support research and skill-development approaches.',
  },
  {
    icon: ClipboardCheck,
    title: 'Campus live projects',
    description:
      'Industry project tracks that may be brought to campus and adapted to an agreed brief.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Internships',
    description:
      'Internship pathways described for different campus schedules and areas of study.',
  },
  {
    icon: Globe,
    title: 'International delegation exposure',
    description:
      'The official site describes international meets and possible student delegation pathways.',
  },
  {
    icon: UsersRound,
    title: 'Campus immersion programs',
    description:
      'Immersion formats described as a way to combine experiential learning and campus participation.',
  },
]

export const updateDemo = {
  label: 'DEMO CONTENT · NOT A CURRENT ANNOUNCEMENT',
  title: 'A place for verified community updates',
  description:
    'This sample card shows where an approved session, project, or community update could appear. No dates, open slots, registrations, or active announcements are connected to this reimagining.',
}
