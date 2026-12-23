import usePageMetadata from '../hooks/usePageMetadata.js'
import AboutCTA from '../components/about/AboutCTA.jsx'
import AboutHero from '../components/about/AboutHero.jsx'
import CoreValues from '../components/about/CoreValues.jsx'
import EcosystemSection from '../components/about/EcosystemSection.jsx'
import EncouragedExperiences from '../components/about/EncouragedExperiences.jsx'
import MissionStatement from '../components/about/MissionStatement.jsx'
import OurStory from '../components/about/OurStory.jsx'
import VisionStatement from '../components/about/VisionStatement.jsx'
import './AboutPage.css'

function AboutPage() {
  usePageMetadata(
    'About InteractUp | Youth Empowerment',
    'Learn about InteractUp’s mission, values, and approach to connecting young people with opportunity.',
  )

  return (
    <div className="about-page">
      <AboutHero />
      <OurStory />
      <MissionStatement />
      <VisionStatement />
      <CoreValues />
      <EcosystemSection />
      <EncouragedExperiences />
      <AboutCTA />
    </div>
  )
}

export default AboutPage
