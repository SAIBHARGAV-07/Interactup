import { ArrowDown } from 'lucide-react'
import ButtonLink from '../common/ButtonLink.jsx'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { visualStories } from '../../data/photography.js'

function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="home-hero">
      <div aria-hidden="true" className="hero-atmosphere" />
      <div className="container hero-layout">
        <Reveal className="hero-copy">
          <p className="eyebrow">
            <span aria-hidden="true" className="eyebrow-mark" />
            A global student speaking & leadership community
          </p>
          <h1 id="home-title">
            You don’t have to be great to start.
            <span>You have to start.</span>
          </h1>
          <p className="hero-description">
            A free community for students across disciplines, working
            professionals, and founders to practice public speaking, debate,
            leadership, and real-world collaboration.
          </p>
          <div className="hero-actions">
            <ButtonLink to="/journey">Find Your Circle</ButtonLink>
          </div>
        </Reveal>

        <Reveal className="hero-visual-wrap" delay={0.12}>
          <EditorialPhoto
            className="home-hero-photo"
            image={visualStories.homeHero}
            priority
          />
        </Reveal>
        <a className="hero-scroll" href="#community-overview">
          <span>Scroll to discover</span>
          <ArrowDown aria-hidden="true" size={15} />
        </a>
      </div>
    </section>
  )
}

export default HomeHero
