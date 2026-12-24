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
    'Explore the student, working professional, and founder community positioning and pathways described on InteractUp’s official website.',
  )

  return (
    <div className="community-page">
      <CommunityHero />
      <CommunityAudiences />
      <CommunityPillars />
      <ParticipationPaths />
      <CommunityJourney />
      <CommunityHighlights />
      <section className="community-archive-callout">
        <div className="container community-archive-callout-inner">
          <div>
            <p className="community-section-index">COMMUNITY LIVE ARCHIVE · CONCEPT</p>
            <h2>Explore the archive preview.</h2>
            <p>Browse illustrative scenes by speaking, debate, workshop, or meetup theme. No verified event records are connected.</p>
          </div>
        </div>
      </section>
      <CommunityCTA />
    </div>
  )
}

export default CommunityPage
