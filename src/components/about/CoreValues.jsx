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
            <p className="about-section-index">04 / OUR CORE VALUES</p>
            <h2 id="about-values-title">
              Principles that keep
              <br />
              <span>possibility open.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              These are the commitments behind how InteractUp approaches youth
              empowerment and connection.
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
