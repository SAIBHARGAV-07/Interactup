import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { visualStories } from '../../data/photography.js'

function CommunitySection() {
  return (
    <section
      aria-labelledby="community-title"
      className="community-section"
      id="community"
    >
      <div className="container community-layout">
        <Reveal className="community-copy">
          <p className="section-index">04 / BETTER, TOGETHER</p>
          <h2 id="community-title">
            Different voices.
            <br />
            <span>Shared possibility.</span>
          </h2>
          <p>
            When students, young professionals, colleges, and organizations
            connect, fresh perspectives can travel further. InteractUp is a
            place to start those conversations.
          </p>
          <div className="community-links">
            <Link className="inline-arrow-link" to="/community">
              Meet the community
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <Link className="inline-arrow-link" to="/campus-connect">
              Campus Connect
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </Reveal>
        <Reveal className="community-visual-wrap" delay={0.12}>
          <EditorialPhoto
            className="home-community-photo"
            image={visualStories.homeCommunity}
          />
        </Reveal>
      </div>
    </section>
  )
}

export default CommunitySection
