import { ArrowDown } from 'lucide-react'
import ButtonLink from '../common/ButtonLink.jsx'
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
            A generation connected by <span>opportunity.</span>
          </h1>
          <p className="about-hero-description">
            InteractUp is a national-level youth empowerment initiative
            connecting students and young professionals with opportunities,
            leadership, innovation, and collaboration.
          </p>
          <div className="about-hero-actions">
            <ButtonLink to="/opportunities">Explore opportunities</ButtonLink>
            <a className="about-scroll-link" href="#about-story">
              Discover our purpose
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
