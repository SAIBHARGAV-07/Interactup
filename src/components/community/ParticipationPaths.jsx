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
            <p className="community-section-index">            03 / PATHWAYS NAMED BY INTERACTUP</p>
            <h2 id="participation-paths-title">
              Explore the pathways
              <br />
              <span>that interest you.</span>
            </h2>
          </div>
          <p>
            These summaries describe pathways represented elsewhere in this
            reimagining; they do not connect to live registration or application
            systems.
          </p>
        </Reveal>

        <p className="community-paths-note">
          Confirm current schedules, eligibility, and availability with
          InteractUp through its official channels.
        </p>
        <ul className="participation-path-list">
          {participationPaths.map(
            ({ description, icon: Icon, title }, index) => (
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
