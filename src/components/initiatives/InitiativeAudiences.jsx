import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'
import { initiativeAudiences } from '../../data/initiativesContent.js'

function InitiativeAudiences() {
  return (
    <section
      aria-labelledby="initiative-audiences-title"
      className="initiative-audiences"
    >
      <div className="container">
        <Reveal className="initiative-audiences-heading">
          <div>
            <p className="initiative-section-index">04 / WHO CAN TAKE PART?</p>
            <h2 id="initiative-audiences-title">
              Different roles.
              <br />
              <span>Shared possibility.</span>
            </h2>
          </div>
          <p>
            People and institutions can each bring a perspective, a question,
            or a way to support young people’s ideas.
          </p>
        </Reveal>

        <ul className="initiative-audience-grid">
          {initiativeAudiences.map(
            ({ description, eyebrow, icon: Icon, linkLabel, title, to }, index) => (
              <li key={title}>
                <Reveal
                  className="initiative-audience-card"
                  delay={(index % 3) * 0.05}
                >
                  <span className="initiative-audience-number">0{index + 1}</span>
                  <span aria-hidden="true" className="initiative-audience-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <p className="initiative-audience-eyebrow">{eyebrow}</p>
                  <h3>{title}</h3>
                  <p className="initiative-audience-description">{description}</p>
                  <Link to={to}>
                    {linkLabel}
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </Link>
                </Reveal>
              </li>
            ),
          )}
        </ul>

        <div className="initiative-audience-opportunity">
          <p>Looking for a place to begin?</p>
          <Link to="/opportunities">
            Explore opportunities
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default InitiativeAudiences
