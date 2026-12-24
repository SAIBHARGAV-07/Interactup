import Reveal from '../common/Reveal.jsx'
import { initiativeAudiences } from '../../data/initiativesContent.js'

function InitiativeAudiences() {
  return (
    <section
      aria-labelledby="initiative-audiences-title"
      className="initiative-audiences"
    >
      <div className="container">
        <Reveal className="initiative-audiences-heading">
          <div>
            <p className="initiative-section-index">03 / AUDIENCES NAMED BY INTERACTUP</p>
            <h2 id="initiative-audiences-title">
              A community across
              <br />
              <span>sectors and stages.</span>
            </h2>
          </div>
          <p>
            These audience descriptions reflect the official website; they do
            not confirm active membership or currently available programs.
          </p>
        </Reveal>

        <ul className="initiative-audience-grid">
          {initiativeAudiences.map(
            ({ description, eyebrow, icon: Icon, title }, index) => (
              <li key={title}>
                <Reveal
                  className="initiative-audience-card"
                  delay={(index % 3) * 0.05}
                >
                  <span className="initiative-audience-number">0{index + 1}</span>
                  <span aria-hidden="true" className="initiative-audience-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <p className="initiative-audience-eyebrow">{eyebrow}</p>
                  <h3>{title}</h3>
                  <p className="initiative-audience-description">{description}</p>
                </Reveal>
              </li>
            ),
          )}
        </ul>

      </div>
    </section>
  )
}

export default InitiativeAudiences
