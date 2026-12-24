import { ecosystemParticipants } from '../../data/aboutContent.js'
import Reveal from '../common/Reveal.jsx'

function EcosystemSection() {
  return (
    <section
      aria-labelledby="about-ecosystem-title"
      className="about-ecosystem"
      id="ecosystem"
    >
      <div className="container about-ecosystem-layout">
        <Reveal className="ecosystem-copy">
          <p className="about-section-index">05 / THE INTERACTUP ECOSYSTEM</p>
          <h2 id="about-ecosystem-title">
            Many perspectives.
            <span> One connected space.</span>
          </h2>
          <p>
            The official website names students, working professionals,
            founders, colleges, corporate collaborators, and global community
            participants as part of the wider ecosystem.
          </p>
          <p className="ecosystem-caption">
            A visual overview of audiences and pathways—not a verified
            organization chart or partner directory.
          </p>
        </Reveal>
        <Reveal className="ecosystem-visual-wrap" delay={0.1}>
          <div
            aria-label="Illustrative map of InteractUp audiences including students, professionals, founders, colleges, corporate collaborators, and global community participants"
            className="ecosystem-visual"
            role="img"
          >
            <svg
              aria-hidden="true"
              className="ecosystem-lines"
              fill="none"
              viewBox="0 0 540 440"
            >
              <path d="M270 218 115 94M270 218 425 94M270 218 115 346M270 218 425 346" />
              <circle cx="270" cy="218" r="133" />
            </svg>
            <div className="ecosystem-hub">
              <span>InteractUp</span>
              <small>shared space</small>
            </div>
            {ecosystemParticipants.map(
              ({ className, icon: Icon, note, title }) => (
                <div className={`ecosystem-node ${className}`} key={title}>
                  <span className="ecosystem-node-icon">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  </span>
                  <strong>{title}</strong>
                  <small>{note}</small>
                </div>
              ),
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default EcosystemSection
