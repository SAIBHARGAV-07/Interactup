import { workPromise } from '../../data/homeContent.js'
import Reveal from '../common/Reveal.jsx'

function AudienceSection() {
  return (
    <section
      aria-labelledby="work-promise-title"
      className="audience-section"
      id="work-promise"
    >
      <div className="container">
        <div className="audience-heading">
          <Reveal>
            <p className="section-index">03 / OUR WORK PROMISE</p>
            <h2 id="work-promise-title">Development & happiness.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              InteractUp describes dedicated pathways for students,
              professionals, and founders—connecting learning, community, and
              real-world execution.
            </p>
          </Reveal>
        </div>
        <div className="audience-paths">
          {workPromise.map(
            ({ description, icon: Icon, subtitle, title }, index) => (
              <Reveal
                className="audience-path"
                delay={index * 0.08}
                key={title}
              >
                <span className="audience-index">0{index + 1}</span>
                <span className="audience-icon">
                  <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                </span>
                <p className="audience-label">OUR WORK PROMISE</p>
                <h3>{title}</h3>
                <p className="audience-subtitle">{subtitle}</p>
                <p className="audience-description">{description}</p>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default AudienceSection
