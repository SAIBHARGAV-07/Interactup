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
            <p className="initiative-section-index">01 / THE INTERACTUP ECOSYSTEM</p>
            <h2 id="initiative-themes-title">
              Thirteen specialized
              <br />
              <span>ecosystems to explore.</span>
            </h2>
          </div>
          <p>
            Names and descriptions are adapted from the official website.
            Current schedules, eligibility, and openings should be confirmed
            through InteractUp’s official channels.
          </p>
        </Reveal>
        <div className="initiative-themes-grid">
          {initiativeThemes.map((theme, index) => (
            <Reveal delay={(index % 3) * 0.055} key={theme.title}>
              <InitiativeThemeCard
                {...theme}
                index={String(index + 1).padStart(2, '0')}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InitiativeThemes
