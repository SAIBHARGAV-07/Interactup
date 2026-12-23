import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Compass,
  Lightbulb,
  Network,
  Target,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../common/ButtonLink.jsx'
import Reveal from '../common/Reveal.jsx'

const connectionPoints = [
  { className: 'point-ideas', icon: Lightbulb, label: 'Ideas' },
  {
    className: 'point-opportunities',
    icon: BriefcaseBusiness,
    label: 'Opportunities',
  },
  { className: 'point-leadership', icon: Compass, label: 'Leadership' },
  {
    className: 'point-collaboration',
    icon: Network,
    label: 'Collaboration',
  },
  { className: 'point-community', icon: UsersRound, label: 'Community' },
  { className: 'point-impact', icon: Target, label: 'Impact' },
]

function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="home-hero">
      <div aria-hidden="true" className="hero-glow hero-glow-one" />
      <div aria-hidden="true" className="hero-glow hero-glow-two" />
      <div className="container hero-layout">
        <Reveal className="hero-copy">
          <p className="eyebrow">
            <span aria-hidden="true" className="eyebrow-mark" />
            A youth empowerment initiative
          </p>
          <h1 id="home-title">
            Where young people turn <span>ideas into impact.</span>
          </h1>
          <p className="hero-description">
            InteractUp connects young people with opportunities, new ideas, and
            each other—so they can explore, lead, and shape what comes next.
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
          <div
            aria-label="An abstract connection map linking young people with opportunities, ideas, leadership, community, and impact"
            className="hero-visual"
            role="img"
          >
            <div aria-hidden="true" className="visual-halo halo-outer" />
            <div aria-hidden="true" className="visual-halo halo-inner" />
            <svg
              aria-hidden="true"
              className="connection-lines"
              fill="none"
              viewBox="0 0 560 480"
            >
              <path d="M280 238 122 95M280 238 438 95M280 238 82 245M280 238 478 245M280 238 160 382M280 238 400 382" />
              <path className="line-dash" d="M122 95 438 95M82 245 478 245M160 382 400 382" />
            </svg>
            <div className="hero-center">
              <span className="center-spark">
                <Lightbulb aria-hidden="true" size={22} />
              </span>
              <span className="center-name">InteractUp</span>
              <span className="center-caption">potential, connected</span>
            </div>
            {connectionPoints.map(({ className, icon: Icon, label }) => (
              <div className={`connection-point ${className}`} key={label}>
                <span className="point-icon">
                  <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
                </span>
                <span>{label}</span>
              </div>
            ))}
            <span aria-hidden="true" className="visual-star visual-star-one" />
            <span aria-hidden="true" className="visual-star visual-star-two" />
            <span aria-hidden="true" className="visual-star visual-star-three" />
          </div>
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
