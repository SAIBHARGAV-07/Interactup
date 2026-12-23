import Reveal from '../common/Reveal.jsx'
import InitiativeThemeCard from './InitiativeThemeCard.jsx'
import { initiativeThemes } from '../../data/initiativesContent.js'

function InitiativeThemes() {
  return (
    <section
      aria-labelledby="initiative-themes-title"
      className="initiative-themes-section"
      id="initiative-themes"
    >
      <div className="container">
        <Reveal className="initiative-themes-heading">
          <div>
            <p className="initiative-section-index">02 / AREAS OF ENGAGEMENT</p>
            <h2 id="initiative-themes-title">
              Many ways to
              <br />
              <span>put ideas in motion.</span>
            </h2>
          </div>
          <p>
            These are initiative themes and areas to explore—not confirmed
            programs or currently open events.
          </p>
        </Reveal>
        <div className="initiative-themes-grid">
          {initiativeThemes.map((theme, index) => (
            <Reveal delay={(index % 3) * 0.055} key={theme.title}>
              <InitiativeThemeCard
                {...theme}
                index={`0${index + 1}`}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InitiativeThemes
