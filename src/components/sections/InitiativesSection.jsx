import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { initiativeThemes } from '../../data/homeContent.js'
import Reveal from '../common/Reveal.jsx'

function InitiativesSection() {
  return (
    <section
      aria-labelledby="initiatives-title"
      className="initiatives-section"
      id="initiatives"
    >
      <div className="container initiatives-layout">
        <Reveal className="initiatives-heading">
          <p className="section-index section-index-light">03 / IN MOTION</p>
          <h2 id="initiatives-title">
            Make space
            <br />
            for <span>what’s possible.</span>
          </h2>
          <p className="initiatives-intro">
            The strongest initiatives begin by listening to young people and
            building around their potential.
          </p>
          <Link className="light-arrow-link" to="/initiatives">
            Discover our initiatives
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <span aria-hidden="true" className="initiatives-orbit" />
        </Reveal>

        <div className="initiative-themes">
          {initiativeThemes.map(({ description, icon: Icon, index, title }, order) => (
            <Reveal
              className="initiative-theme"
              delay={order * 0.08}
              key={title}
            >
              <span className="initiative-index">{index}</span>
              <span className="initiative-icon">
                <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span aria-hidden="true" className="initiative-rule" />
            </Reveal>
          ))}
          <p className="initiative-note">
            These are focus areas, not named or currently running programs.
          </p>
        </div>
      </div>
    </section>
  )
}

export default InitiativesSection
