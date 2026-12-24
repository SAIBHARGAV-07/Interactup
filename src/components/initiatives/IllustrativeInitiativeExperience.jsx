import Reveal from '../common/Reveal.jsx'
import { illustrativeInitiativeJourney } from '../../data/initiativesContent.js'

function IllustrativeInitiativeExperience() {
  return (
    <section
      aria-labelledby="illustrative-initiative-title"
      className="illustrative-initiative"
    >
      <div className="container illustrative-initiative-layout">
        <Reveal className="illustrative-initiative-intro">
          <p className="initiative-section-index">
            05 / A CONCEPTUAL EXAMPLE
          </p>
          <h2 id="illustrative-initiative-title">
            From a question
            <br />
            to a shared effort.
          </h2>
          <p>
            This visual sequence offers a generic example of how collaboration
            could be imagined; it is not an official InteractUp program.
          </p>
          <p className="illustrative-initiative-disclaimer">
            Illustrative journey only—not a real case study or a claimed
            InteractUp success story.
          </p>
        </Reveal>

        <ol
          aria-label="Illustrative journey of an idea through an initiative"
          className="illustrative-initiative-steps"
        >
          {illustrativeInitiativeJourney.map(
            ({ description, icon: Icon, title }, index) => (
              <li key={title}>
                <Reveal
                  className="illustrative-initiative-step"
                  delay={index * 0.06}
                >
                  <span className="illustrative-step-number">0{index + 1}</span>
                  <span
                    aria-hidden="true"
                    className="illustrative-step-icon"
                  >
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </Reveal>
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  )
}

export default IllustrativeInitiativeExperience
