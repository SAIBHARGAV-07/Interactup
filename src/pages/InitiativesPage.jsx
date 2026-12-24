import usePageMetadata from '../hooks/usePageMetadata.js'
import InitiativeAudiences from '../components/initiatives/InitiativeAudiences.jsx'
import InitiativePhilosophy from '../components/initiatives/InitiativePhilosophy.jsx'
import InitiativeProgression from '../components/initiatives/InitiativeProgression.jsx'
import InitiativeThemes from '../components/initiatives/InitiativeThemes.jsx'
import InitiativesHero from '../components/initiatives/InitiativesHero.jsx'
import IllustrativeInitiativeExperience from '../components/initiatives/IllustrativeInitiativeExperience.jsx'
import './InitiativesPage.css'

function InitiativesPage() {
  usePageMetadata(
    'Ecosystems | InteractUp',
    'Explore the 13 ecosystems named on InteractUp’s official website, from speaking and peer learning to live projects and international exchange.',
  )

  return (
    <div className="initiatives-page">
      <InitiativesHero />
      <InitiativeThemes />
      <InitiativePhilosophy />
      <InitiativeAudiences />
      <InitiativeProgression />
      <IllustrativeInitiativeExperience />
    </div>
  )
}

export default InitiativesPage
