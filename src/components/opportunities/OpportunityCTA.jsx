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
          Practice your voice
          <br />
          <span>while you explore.</span>
        </h2>
        <p className="opportunity-cta-description">
          Try a local speaking prompt to practice shaping and sharing an idea.
        </p>
        <div className="opportunity-cta-actions">
          <Link className="opportunity-cta-secondary" to="/speakup">
            Practice speaking in SpeakUp
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

export default OpportunityCTA
