import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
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
            A platform for young people in motion
          </p>
          <h1 id="home-title">
            Where young people
            <span>turn ideas into impact.</span>
          </h1>
          <p className="hero-description">
            Find opportunities to explore, people to build with, and space to
            shape what comes next.
          </p>
          <div className="hero-actions">
            <ButtonLink to="/opportunities">Explore Opportunities</ButtonLink>
            <Link className="hero-secondary-link" to="/about">
              Discover InteractUp
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </Reveal>

        <Reveal className="hero-visual-wrap" delay={0.12}>
          <EditorialPhoto
            className="home-hero-photo"
            image={visualStories.homeHero}
            priority
          />
        </Reveal>
        <a className="hero-scroll" href="#mission">
          <span>Scroll to discover</span>
          <ArrowDown aria-hidden="true" size={15} />
        </a>
      </div>
    </section>
  )
}

export default HomeHero
