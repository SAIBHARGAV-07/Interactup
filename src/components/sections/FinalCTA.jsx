import { ArrowUpRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'

function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-title" className="final-cta">
      <div aria-hidden="true" className="cta-light cta-light-one" />
      <div aria-hidden="true" className="cta-light cta-light-two" />
      <Reveal className="container final-cta-inner">
        <span className="cta-icon">
          <UsersRound aria-hidden="true" size={22} />
        </span>
        <p className="section-index section-index-light">YOUR NEXT STEP STARTS HERE</p>
        <h2 id="final-cta-title">
          Bring your curiosity.
          <br />
          <span>Leave room for impact.</span>
        </h2>
        <p className="final-cta-copy">
          Explore what’s possible, find your people, and take the first step
          toward what matters to you.
        </p>
        <div className="final-cta-actions">
          <Link className="button-link cta-primary" to="/opportunities">
            Explore Opportunities
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <Link className="cta-secondary" to="/community">
            Find your community
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

export default FinalCTA
