import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../common/ButtonLink.jsx'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { visualStories } from '../../data/photography.js'

function CommunityHero() {
  return (
    <section
      aria-labelledby="community-page-title"
      className="community-hero"
    >
      <div aria-hidden="true" className="community-hero-wash" />
      <div className="container community-hero-layout">
        <Reveal className="community-hero-copy">
          <p className="community-eyebrow">
            <span aria-hidden="true" />
            A SPACE FOR SHARED POSSIBILITY
          </p>
          <h1 id="community-page-title">
            Big ideas grow
            <br />
            <span>better together.</span>
          </h1>
          <p className="community-hero-description">
            InteractUp connects students and young professionals through shared
            opportunities, collaboration, leadership, and innovation.
          </p>
          <div className="community-hero-actions">
            <ButtonLink to="/opportunities">Explore opportunities</ButtonLink>
            <Link className="community-text-link" to="/journey">
              Discover your path
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <a className="community-scroll-link" href="#community-audiences">
            Find your place in the picture
            <ArrowDown aria-hidden="true" size={16} />
          </a>
        </Reveal>

        <Reveal className="community-hero-art-wrap" delay={0.12}>
          <EditorialPhoto
            className="community-hero-photo"
            image={visualStories.community}
            priority
          />
        </Reveal>
      </div>
    </section>
  )
}

export default CommunityHero
