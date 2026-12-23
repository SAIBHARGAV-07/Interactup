import usePageMetadata from '../hooks/usePageMetadata.js'
import AudienceSection from '../components/sections/AudienceSection.jsx'
import CommunitySection from '../components/sections/CommunitySection.jsx'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import HomeHero from '../components/sections/HomeHero.jsx'
import InitiativesSection from '../components/sections/InitiativesSection.jsx'
import MissionSection from '../components/sections/MissionSection.jsx'
import OpportunityShowcase from '../components/sections/OpportunityShowcase.jsx'
import './HomePage.css'

function HomePage() {
  usePageMetadata(
    'InteractUp — Your next chapter starts with you',
    'Connect with youth opportunities, ideas, leadership, and communities with InteractUp.',
  )

  return (
    <div className="home-page">
      <HomeHero />
      <MissionSection />
      <OpportunityShowcase />
      <InitiativesSection />
      <CommunitySection />
      <AudienceSection />
      <FinalCTA />
    </div>
  )
}

export default HomePage
