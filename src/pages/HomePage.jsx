import usePageMetadata from '../hooks/usePageMetadata.js'
import HomeHero from '../components/sections/HomeHero.jsx'
import MissionSection from '../components/sections/MissionSection.jsx'
import AudienceSection from '../components/sections/AudienceSection.jsx'
import OpportunityShowcase from '../components/sections/OpportunityShowcase.jsx'
import InitiativesSection from '../components/sections/InitiativesSection.jsx'
import CollegeChapterSection from '../components/sections/CollegeChapterSection.jsx'
import CommunitySection from '../components/sections/CommunitySection.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import {
  CommunityUpdatesSection,
  FindYourCirclePreview,
  LeadershipSection,
  SpeakingExperienceSection,
  StartupLaunchpadSection,
  StreakArenaSection,
} from '../components/sections/HomeExperienceSections.jsx'
import './HomePage.css'
import './HomeExperience.css'

function HomePage() {
  usePageMetadata(
    'InteractUp — Speak, debate, lead, and find your circle',
    'Explore InteractUp’s public speaking, debate, leadership, campus, live project, and global community ecosystems.',
  )

  return (
    <div className="home-page">
      <HomeHero />
      <MissionSection />
      <AudienceSection />
      <OpportunityShowcase />
      <InitiativesSection />
      <CollegeChapterSection />
      <SpeakingExperienceSection />
      <CommunitySection />
      <StreakArenaSection />
      <FindYourCirclePreview />
      <StartupLaunchpadSection />
      <CommunityUpdatesSection />
      <LeadershipSection />
      <FinalCTA />
    </div>
  )
}

export default HomePage
