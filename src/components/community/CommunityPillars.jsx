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
            02 / WHAT BRINGS US TOGETHER
          </p>
          <h2 id="community-pillars-title">
            A community is
            <br />
            what we make
            <br />
            <span>together.</span>
          </h2>
          <p>
            These values describe the spirit InteractUp hopes to encourage:
            curious, generous, and full of room to grow.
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
