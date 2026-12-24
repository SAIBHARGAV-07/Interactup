import usePageMetadata from '../hooks/usePageMetadata.js'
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
    'About InteractUp | Speaking, Debate & Leadership',
    'Learn how the official InteractUp website describes its public speaking, debate, leadership, and community ecosystem.',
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
    </div>
  )
}

export default AboutPage
