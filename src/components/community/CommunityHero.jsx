import { ArrowDown } from 'lucide-react'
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
            A FREE GLOBAL SPEAKING & LEADERSHIP COMMUNITY
          </p>
          <h1 id="community-page-title">
            Speak, debate,
            <br />
            <span>lead together.</span>
          </h1>
          <p className="community-hero-description">
            The official website describes a community for students across
            disciplines, working professionals, and founders to practice
            public speaking, debate, and leadership.
          </p>
          <a className="community-scroll-link" href="#community-audiences">
            Who the community brings together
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
