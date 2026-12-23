import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { audiencePaths } from '../../data/homeContent.js'
import Reveal from '../common/Reveal.jsx'

function AudienceSection() {
  return (
    <section
      aria-labelledby="audience-title"
      className="audience-section"
      id="pathways"
    >
      <div className="container">
        <div className="audience-heading">
          <Reveal>
            <p className="section-index">05 / FIND YOUR PLACE</p>
            <h2 id="audience-title">There’s a way in for you.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              Start with the perspective you bring. We’ll help you find the
              right place to explore.
            </p>
          </Reveal>
        </div>
        <div className="audience-paths">
          {audiencePaths.map(
            ({ audience, description, icon: Icon, linkLabel, title, to }, index) => (
              <Reveal
                className="audience-path"
                delay={index * 0.08}
                key={to}
              >
                <span className="audience-index">0{index + 1}</span>
                <span className="audience-icon">
                  <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                </span>
                <p className="audience-label">{audience}</p>
                <h3>{title}</h3>
                <p className="audience-description">{description}</p>
                <Link className="audience-link" to={to}>
                  {linkLabel}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default AudienceSection
