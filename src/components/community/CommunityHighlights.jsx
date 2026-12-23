import Reveal from '../common/Reveal.jsx'
import { communityHighlights } from '../../data/communityContent.js'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import { visualStories } from '../../data/photography.js'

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
            These illustrative photographs explore the kinds of connection
            InteractUp encourages. They are conceptual scenes, not event
            recaps or portraits of InteractUp members.
          </p>
        </Reveal>
        <div className="community-highlight-grid">
          {communityHighlights.map(
            ({ description, label, number, photo, title }, index) => (
              <Reveal
                className={`community-highlight-card highlight-${number}`}
                delay={index * 0.07}
                key={number}
              >
                <EditorialPhoto
                  className="community-highlight-photo"
                  image={visualStories[photo]}
                />
                <div className="highlight-content">
                  <div className="highlight-label-row">
                    <span className="highlight-number">{number}</span>
                    <span className="highlight-label">{label}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="concept-label">ILLUSTRATIVE SCENE · NOT AN EVENT</span>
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
