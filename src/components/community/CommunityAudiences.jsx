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
              Different starting points.
              <br />
              <span>A shared sense of possibility.</span>
            </h2>
          </div>
          <p>
            Community begins with people bringing their interests, questions,
            and perspectives into the same conversation.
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
