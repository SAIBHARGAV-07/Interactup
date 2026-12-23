import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'
import { participationPaths } from '../../data/communityContent.js'

function ParticipationPaths() {
  return (
    <section
      aria-labelledby="participation-paths-title"
      className="community-paths"
    >
      <div className="container">
        <Reveal className="community-section-heading paths-heading">
          <div>
            <p className="community-section-index">03 / WAYS TO PARTICIPATE</p>
            <h2 id="participation-paths-title">
              Find a way to
              <br />
              <span>take part.</span>
            </h2>
          </div>
          <p>
            Follow an interest, try a new direction, or explore how your ideas
            could connect with others.
          </p>
        </Reveal>

        <p className="community-paths-note">
          These are pathways to explore, not a calendar of confirmed or
          currently scheduled programs.
        </p>
        <ul className="participation-path-list">
          {participationPaths.map(
            ({ description, icon: Icon, linkLabel, title, to }, index) => (
              <li key={title}>
                <Reveal className="participation-path" delay={index * 0.04}>
                  <span className="participation-path-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="participation-path-number">0{index + 1}</span>
                  <div className="participation-path-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <Link aria-label={linkLabel} className="participation-path-link" to={to}>
                    <span>{linkLabel}</span>
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </Link>
                </Reveal>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  )
}

export default ParticipationPaths
