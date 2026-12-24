import { coreValues } from '../../data/aboutContent.js'
import Reveal from '../common/Reveal.jsx'

function CoreValues() {
  return (
    <section
      aria-labelledby="about-values-title"
      className="about-values"
      id="values"
    >
      <div className="container">
        <div className="about-values-heading">
          <Reveal>
            <p className="about-section-index">04 / AREAS OF FOCUS</p>
            <h2 id="about-values-title">
              Practice, projects,
              <br />
              <span>learning, and exchange.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              These themes summarize public descriptions on the official
              website. They are not presented as a verified list of
              organizational values.
            </p>
          </Reveal>
        </div>
        <Reveal className="about-values-list-wrap">
          <ul className="about-values-list">
            {coreValues.map(({ description, icon: Icon, title }, index) => (
              <li className="about-value" key={title}>
                <span className="about-value-number">0{index + 1}</span>
                <span className="about-value-icon">
                  <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default CoreValues
