import { ArrowUpRight, Lightbulb } from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../common/ButtonLink.jsx'
import Reveal from '../common/Reveal.jsx'

function InitiativesCTA() {
  return (
    <section
      aria-labelledby="initiatives-cta-title"
      className="initiatives-cta"
    >
      <span aria-hidden="true" className="initiatives-cta-orbit cta-orbit-a" />
      <span aria-hidden="true" className="initiatives-cta-orbit cta-orbit-b" />
      <Reveal className="container initiatives-cta-inner">
        <span aria-hidden="true" className="initiatives-cta-icon">
          <Lightbulb size={23} strokeWidth={1.8} />
        </span>
        <p className="initiative-section-index initiative-index-light">
          START WITH WHAT YOU’RE CURIOUS ABOUT
        </p>
        <h2 id="initiatives-cta-title">
          Your next big idea
          <br />
          <span>could start here.</span>
        </h2>
        <p className="initiatives-cta-description">
          Explore what is possible, find your people, and take a thoughtful
          first step.
        </p>
        <div className="initiatives-cta-actions">
          <Link className="initiatives-cta-secondary" to="/community">
            Discover the community
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <ButtonLink to="/contact">Start a conversation</ButtonLink>
        </div>
      </Reveal>
    </section>
  )
}

export default InitiativesCTA
