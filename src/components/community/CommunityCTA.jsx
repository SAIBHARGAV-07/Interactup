import { ArrowUpRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../common/ButtonLink.jsx'
import Reveal from '../common/Reveal.jsx'

function CommunityCTA() {
  return (
    <section
      aria-labelledby="community-cta-title"
      className="community-cta"
    >
      <span aria-hidden="true" className="community-cta-orbit cta-orbit-one" />
      <span aria-hidden="true" className="community-cta-orbit cta-orbit-two" />
      <Reveal className="container community-cta-inner">
        <span aria-hidden="true" className="community-cta-icon">
          <UsersRound size={23} strokeWidth={1.8} />
        </span>
        <p className="community-section-index community-index-light">
          YOUR NEXT CONVERSATION STARTS HERE
        </p>
        <h2 id="community-cta-title">
          Bring your curiosity.
          <br />
          <span>Find your people.</span>
        </h2>
        <p className="community-cta-description">
          Explore an opportunity or discover a path that helps you take your
          next step.
        </p>
        <div className="community-cta-actions">
          <ButtonLink to="/opportunities">Explore opportunities</ButtonLink>
          <Link className="community-cta-secondary" to="/journey">
            Discover your path
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

export default CommunityCTA
