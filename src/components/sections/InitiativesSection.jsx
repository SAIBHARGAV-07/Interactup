import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { initiativeThemes } from '../../data/homeContent.js'
import Reveal from '../common/Reveal.jsx'

function InitiativesSection() {
  return (
    <section
      aria-labelledby="ecosystems-title"
      className="initiatives-section"
      id="ecosystems"
    >
      <div className="container initiatives-layout">
        <Reveal className="initiatives-heading">
          <p className="section-index section-index-light">05 / SPECIALIZED ECOSYSTEMS</p>
          <h2 id="ecosystems-title">
            Thirteen spaces
            <br />
            for <span>shared growth.</span>
          </h2>
          <p className="initiatives-intro">
            Explore the ecosystems named on the official InteractUp website.
            These descriptions reflect the reference site and do not confirm
            current schedules or openings.
          </p>
          <span aria-hidden="true" className="initiatives-orbit" />
        </Reveal>

        <div className="initiative-themes">
          {initiativeThemes.map(({ description, icon: Icon, id, title, to, linkLabel }, order) => (
            <Reveal
              className="initiative-theme"
              delay={order * 0.08}
              key={id}
            >
              <Link className="ecosystem-home-row" to={to}>
                <span className="initiative-index">{String(order + 1).padStart(2, '0')}</span>
                <span className="initiative-icon">
                  <Icon aria-hidden="true" size={21} strokeWidth={1.7} />
                </span>
                <span className="ecosystem-home-copy">
                  <span className="ecosystem-home-title">{title}</span>
                  <span className="ecosystem-home-description">{description}</span>
                </span>
                <span className="ecosystem-home-link">{linkLabel}</span>
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </Reveal>
          ))}
          <p className="initiative-note">
            Ecosystem names and summaries are based on the official site.
            Confirm activity and details through its official channels.
          </p>
        </div>
      </div>
    </section>
  )
}

export default InitiativesSection
