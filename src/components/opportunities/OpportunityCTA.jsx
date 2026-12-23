import { ArrowUpRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'

function OpportunityCTA() {
  return (
    <section aria-labelledby="opportunity-cta-title" className="opportunity-cta">
      <Reveal className="container opportunity-cta-inner">
        <span aria-hidden="true" className="opportunity-cta-icon">
          <Compass size={23} />
        </span>
        <p className="opportunity-section-index">KEEP EXPLORING</p>
        <h2 id="opportunity-cta-title">
          Your path is yours
          <br />
          <span>to discover.</span>
        </h2>
        <p className="opportunity-cta-description">
          Find a direction that feels right or connect with people who are
          exploring what comes next, too.
        </p>
        <div className="opportunity-cta-actions">
          <Link className="button-link" to="/journey">
            Discover your path <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <Link className="opportunity-cta-secondary" to="/community">
            Connect with the community
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

export default OpportunityCTA
