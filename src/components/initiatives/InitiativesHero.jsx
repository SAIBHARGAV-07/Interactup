import { ArrowDown } from 'lucide-react'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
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
            PUBLIC SPEAKING / LEADERSHIP / COMMUNITY
          </p>
          <h1 id="initiatives-page-title">
            Explore 13 specialized
            <br />
            <span>InteractUp ecosystems.</span>
          </h1>
          <p className="initiatives-hero-description">
            From student community and professional circles to speaking,
            theatre, live projects, startup building, and international
            exchange, discover the ecosystems named on the official website.
          </p>
          <a className="initiatives-scroll-link" href="#initiative-themes">
            Browse the ecosystems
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
