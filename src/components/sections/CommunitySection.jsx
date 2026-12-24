import Reveal from '../common/Reveal.jsx'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import { communityHighlights } from '../../data/communityContent.js'
import { visualStories } from '../../data/photography.js'

function CommunitySection() {
  return (
    <section
      aria-labelledby="community-title"
      className="community-section home-gallery-section"
      id="community-gallery"
    >
      <div className="container">
        <Reveal className="community-copy">
          <p className="section-index">08 / COMMUNITY GALLERY</p>
          <h2 id="community-title">
            Workshops, debates,
            <br />
            <span>and shared learning.</span>
          </h2>
          <p>
            Explore illustrative scenes inspired by speaking practice,
            collaboration, and community. These are not verified InteractUp
            event photographs or member portraits.
          </p>
        </Reveal>
        <div className="home-gallery-grid">
          {communityHighlights.map(({ description, label, number, photo, title }, index) => (
            <Reveal className={`home-gallery-card gallery-${number}`} delay={index * 0.07} key={number}>
              <EditorialPhoto
                className="home-gallery-photo"
                image={visualStories[photo]}
              />
              <div className="home-gallery-copy">
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <small>ILLUSTRATIVE SCENE · NOT AN EVENT</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunitySection
