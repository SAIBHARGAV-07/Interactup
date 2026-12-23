import usePageMetadata from '../hooks/usePageMetadata.js'
import CommunityAudiences from '../components/community/CommunityAudiences.jsx'
import CommunityCTA from '../components/community/CommunityCTA.jsx'
import CommunityHighlights from '../components/community/CommunityHighlights.jsx'
import CommunityHero from '../components/community/CommunityHero.jsx'
import CommunityJourney from '../components/community/CommunityJourney.jsx'
import CommunityPillars from '../components/community/CommunityPillars.jsx'
import ParticipationPaths from '../components/community/ParticipationPaths.jsx'
import './CommunityPage.css'

function CommunityPage() {
  usePageMetadata(
    'Community | InteractUp',
    'Discover ways for students and young professionals to connect, learn, lead, and collaborate through InteractUp.',
  )

  return (
    <div className="community-page">
      <CommunityHero />
      <CommunityAudiences />
      <CommunityPillars />
      <ParticipationPaths />
      <CommunityJourney />
      <CommunityHighlights />
      <CommunityCTA />
    </div>
  )
}

export default CommunityPage
