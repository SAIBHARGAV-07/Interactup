import { ArrowDown, ArrowRight } from 'lucide-react'
import ButtonLink from '../common/ButtonLink.jsx'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { Link } from 'react-router-dom'
import { visualStories } from '../../data/photography.js'

function InitiativesHero() {
  return (
    <section
      aria-labelledby="initiatives-page-title"
      className="initiatives-hero"
    >
      <div aria-hidden="true" className="initiatives-hero-wash" />
      <div className="container initiatives-hero-layout">
        <Reveal className="initiatives-hero-copy">
          <p className="initiatives-eyebrow">
            <span aria-hidden="true" />
            IDEAS / PEOPLE / POSSIBILITY
          </p>
          <h1 id="initiatives-page-title">
            Ideas deserve a platform.
            <br />
            <span>People deserve an opportunity.</span>
          </h1>
          <p className="initiatives-hero-description">
            Initiatives can help young people explore ideas, develop
            leadership, collaborate with others, and work toward meaningful
            impact.
          </p>
          <div className="initiatives-hero-actions">
            <ButtonLink to="/opportunities">Explore Opportunities</ButtonLink>
            <Link className="initiatives-hero-secondary" to="/journey">
              Discover Your Path
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <a className="initiatives-scroll-link" href="#initiative-philosophy">
            Explore the thinking behind it
            <ArrowDown aria-hidden="true" size={16} />
          </a>
        </Reveal>

        <Reveal className="initiatives-hero-art-wrap" delay={0.12}>
          <EditorialPhoto
            className="initiatives-hero-photo"
            image={visualStories.initiatives}
            priority
          />
        </Reveal>
      </div>
    </section>
  )
}

export default InitiativesHero
