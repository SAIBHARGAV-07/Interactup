import Reveal from '../common/Reveal.jsx'
import { communityHighlights } from '../../data/communityContent.js'

function CommunityHighlights() {
  return (
    <section
      aria-labelledby="community-highlights-title"
      className="community-highlights"
    >
      <div className="container">
        <Reveal className="community-highlights-heading">
          <p className="community-section-index">
            05 / CONCEPTUAL COMMUNITY THEMES
          </p>
          <h2 id="community-highlights-title">
            Imagine what
            <br />
            <span>we could make possible.</span>
          </h2>
          <p>
            These original illustrations explore the kinds of connection
            InteractUp encourages. They are concepts, not event recaps or
            portraits of real members.
          </p>
        </Reveal>
        <div className="community-highlight-grid">
          {communityHighlights.map(
            ({ description, icon: Icon, label, number, title, visual }, index) => (
              <Reveal
                className={`community-highlight-card highlight-${visual}`}
                delay={index * 0.07}
                key={number}
              >
                <div aria-hidden="true" className="highlight-visual">
                  <span className="highlight-orbit highlight-orbit-one" />
                  <span className="highlight-orbit highlight-orbit-two" />
                  <span className="highlight-visual-core">
                    <Icon size={24} strokeWidth={1.6} />
                  </span>
                  <span className="highlight-visual-dot dot-one" />
                  <span className="highlight-visual-dot dot-two" />
                  <span className="highlight-visual-dot dot-three" />
                </div>
                <div className="highlight-content">
                  <div className="highlight-label-row">
                    <span className="highlight-number">{number}</span>
                    <span className="highlight-label">{label}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="concept-label">CONCEPTUAL ILLUSTRATION</span>
                </div>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default CommunityHighlights
