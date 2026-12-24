import Reveal from '../common/Reveal.jsx'
import { initiativePrinciples } from '../../data/initiativesContent.js'

function InitiativePhilosophy() {
  return (
    <section
      aria-labelledby="initiative-philosophy-title"
      className="initiative-philosophy"
      id="initiative-philosophy"
    >
      <div className="container initiative-philosophy-layout">
        <Reveal className="initiative-philosophy-intro">
          <p className="initiative-section-index">02 / THEMES ACROSS THE ECOSYSTEM</p>
          <h2 id="initiative-philosophy-title">
            Speaking, projects,
            <br />
            <span>leadership, exchange.</span>
          </h2>
          <p>
            These themes summarize areas named on the official website. They
            are descriptions, not confirmation that a specific activity is
            currently open.
          </p>
          <div aria-hidden="true" className="initiative-philosophy-mark">
            <span>IDEA</span>
            <span>+ PEOPLE</span>
            <strong>→</strong>
            <span>POSSIBILITY</span>
          </div>
        </Reveal>

        <ol className="initiative-principles-list">
          {initiativePrinciples.map(
            ({ description, icon: Icon, title }, index) => (
              <li key={title}>
                <Reveal
                  className="initiative-principle"
                  delay={index * 0.045}
                >
                  <span className="initiative-principle-number">
                    0{index + 1}
                  </span>
                  <span aria-hidden="true" className="initiative-principle-icon">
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

export default InitiativePhilosophy
