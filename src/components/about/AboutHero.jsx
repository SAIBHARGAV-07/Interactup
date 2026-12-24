import { ArrowDown } from 'lucide-react'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { visualStories } from '../../data/photography.js'

function AboutHero() {
  return (
    <section aria-labelledby="about-title" className="about-hero">
      <div aria-hidden="true" className="about-hero-wash" />
      <div className="container about-hero-layout">
        <Reveal className="about-hero-copy">
          <p className="about-eyebrow">
            <span aria-hidden="true" />
            ABOUT INTERACTUP
          </p>
          <h1 id="about-title">
            A global community to <span>speak, lead, and connect.</span>
          </h1>
          <p className="about-hero-description">
            The official website describes InteractUp as a free public
            speaking and leadership community for students across disciplines,
            working professionals, and founders.
          </p>
          <div className="about-hero-actions">
            <a className="about-scroll-link" href="#about-story">
              Explore the ecosystem
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal className="about-hero-art-wrap" delay={0.12}>
          <EditorialPhoto
            className="about-hero-photo"
            image={visualStories.about}
            priority
          />
        </Reveal>
      </div>
      <div aria-hidden="true" className="about-hero-baseline">
        <span>PEOPLE</span>
        <span />
        <span>POSSIBILITY</span>
        <span />
        <span>PARTICIPATION</span>
      </div>
    </section>
  )
}

export default AboutHero
