import { ArrowUpRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'

function AboutCTA() {
  return (
    <section aria-labelledby="about-cta-title" className="about-cta">
      <div aria-hidden="true" className="about-cta-ring about-cta-ring-one" />
      <div aria-hidden="true" className="about-cta-ring about-cta-ring-two" />
      <Reveal className="container about-cta-content">
        <span aria-hidden="true" className="about-cta-icon">
          <UsersRound size={22} />
        </span>
        <p className="about-section-index about-index-light">
          YOUR NEXT STEP STARTS HERE
        </p>
        <h2 id="about-cta-title">
          Possibility grows
          <br />
          <span>when we connect.</span>
        </h2>
        <p className="about-cta-description">
          Find an opportunity to explore or discover the people and perspectives
          that make a community.
        </p>
        <div className="about-cta-actions">
          <Link className="button-link about-cta-primary" to="/opportunities">
            Explore opportunities
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <Link className="about-cta-secondary" to="/community">
            Discover the community
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

export default AboutCTA
