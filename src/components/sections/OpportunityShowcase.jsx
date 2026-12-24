import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { liveProjectTracks } from '../../data/homeContent.js'
import Reveal from '../common/Reveal.jsx'

function OpportunityShowcase() {
  return (
    <section
      aria-labelledby="live-projects-title"
      className="opportunity-section"
      id="live-projects"
    >
      <div className="container">
        <div className="opportunity-heading">
          <Reveal>
            <p className="section-index">04 / LIVE PROJECT TRACKS</p>
            <h2 id="live-projects-title">
              Live projects
              <br />
              <span>beyond textbooks.</span>
            </h2>
          </Reveal>
          <Reveal className="opportunity-intro" delay={0.08}>
            <p>
              The official InteractUp site describes pan-India project tracks
              across field audits, research, campus activation, and corporate
              collaboration.
            </p>
          </Reveal>
        </div>

        <div className="category-list">
          {liveProjectTracks.map(({ description, icon: Icon, id, title, to }, index) => (
            <Reveal delay={index * 0.045} key={id}>
              <Link className="category-row" to={to}>
                <span className="category-number">0{index + 1}</span>
                <span className="category-icon">
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                </span>
                <span className="category-title">{title}</span>
                <span className="category-description">{description}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="category-arrow"
                  size={19}
                />
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="category-disclaimer">
          These tracks are described on the official website. This reimagining
          does not confirm current assignments, locations, or recruitment.
        </p>
      </div>
    </section>
  )
}

export default OpportunityShowcase
