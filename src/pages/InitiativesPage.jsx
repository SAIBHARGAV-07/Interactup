import usePageMetadata from '../hooks/usePageMetadata.js'
import InitiativeAudiences from '../components/initiatives/InitiativeAudiences.jsx'
import InitiativePhilosophy from '../components/initiatives/InitiativePhilosophy.jsx'
import InitiativeProgression from '../components/initiatives/InitiativeProgression.jsx'
import InitiativeThemes from '../components/initiatives/InitiativeThemes.jsx'
import InitiativesCTA from '../components/initiatives/InitiativesCTA.jsx'
import InitiativesHero from '../components/initiatives/InitiativesHero.jsx'
import IllustrativeInitiativeExperience from '../components/initiatives/IllustrativeInitiativeExperience.jsx'
import './InitiativesPage.css'

function InitiativesPage() {
  usePageMetadata(
    'Initiatives | InteractUp',
    'Explore InteractUp’s initiative themes across youth leadership, innovation, entrepreneurship, and collaboration.',
  )

  return (
    <div className="initiatives-page">
      <InitiativesHero />
      <InitiativePhilosophy />
      <InitiativeThemes />
      <InitiativeProgression />
      <InitiativeAudiences />
      <IllustrativeInitiativeExperience />
      <InitiativesCTA />
    </div>
  )
}

export default InitiativesPage
