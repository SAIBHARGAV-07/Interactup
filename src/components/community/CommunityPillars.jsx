import Reveal from '../common/Reveal.jsx'
import { communityPillars } from '../../data/communityContent.js'

function CommunityPillars() {
  return (
    <section
      aria-labelledby="community-pillars-title"
      className="community-pillars"
    >
      <div className="container community-pillars-layout">
        <Reveal className="community-pillars-intro">
          <p className="community-section-index community-index-light">
            02 / WHAT THE OFFICIAL SITE HIGHLIGHTS
          </p>
          <h2 id="community-pillars-title">
            Practice a voice.
            <br />
            Exchange ideas.
            <br />
            <span>Build together.</span>
          </h2>
          <p>
            Speaking, debate, leadership, project work, and collaboration are
            among the themes named on the official website.
          </p>
        </Reveal>
        <div className="community-pillar-list">
          {communityPillars.map(({ description, icon: Icon, title }, index) => (
            <Reveal
              className="community-pillar"
              delay={index * 0.045}
              key={title}
            >
              <span aria-hidden="true" className="pillar-icon">
                <Icon size={19} strokeWidth={1.8} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="pillar-number" aria-hidden="true">
                0{index + 1}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunityPillars
