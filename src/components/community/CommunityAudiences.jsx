import Reveal from '../common/Reveal.jsx'
import { communityAudiences } from '../../data/communityContent.js'

function CommunityAudiences() {
  return (
    <section
      aria-labelledby="community-audiences-title"
      className="community-audiences"
      id="community-audiences"
    >
      <div className="container">
        <Reveal className="community-section-heading audience-heading">
          <div>
            <p className="community-section-index">01 / WHO IT’S FOR</p>
            <h2 id="community-audiences-title">
              Students, professionals,
              <br />
              <span>founders, and builders.</span>
            </h2>
          </div>
          <p>
            These audiences are named in the official InteractUp positioning.
            Descriptions here summarize that positioning; they do not imply
            current membership or program availability.
          </p>
        </Reveal>
        <div className="community-audience-grid">
          {communityAudiences.map(({ description, icon: Icon, title }, index) => (
            <Reveal className="community-audience-item" delay={index * 0.06} key={title}>
              <span className="audience-item-number">0{index + 1}</span>
              <span aria-hidden="true" className="audience-item-icon">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunityAudiences
