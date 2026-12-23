import {
  ArrowDown,
  ArrowUpRight,
  Lightbulb,
  Network,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../common/ButtonLink.jsx'
import Reveal from '../common/Reveal.jsx'

const connectionNodes = [
  { className: 'node-people', icon: UsersRound, label: 'People' },
  { className: 'node-ideas', icon: Lightbulb, label: 'Ideas' },
  { className: 'node-learning', icon: Sparkles, label: 'Learning' },
  { className: 'node-connection', icon: Network, label: 'Connection' },
]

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
          <div
            aria-label="Conceptual illustration of people, ideas, learning, and connection meeting in a shared community"
            className="community-hero-art"
            role="img"
          >
            <span aria-hidden="true" className="community-hero-orbit orbit-outer" />
            <span aria-hidden="true" className="community-hero-orbit orbit-inner" />
            <svg
              aria-hidden="true"
              className="community-hero-lines"
              fill="none"
              viewBox="0 0 520 470"
            >
              <path d="M260 235 105 93M260 235 415 93M260 235 105 377M260 235 415 377" />
              <circle cx="105" cy="93" r="4" />
              <circle cx="415" cy="93" r="4" />
              <circle cx="105" cy="377" r="4" />
              <circle cx="415" cy="377" r="4" />
            </svg>
            <div className="community-art-center">
              <span>InteractUp</span>
              <strong>possibility<br />grows together</strong>
              <small>connection point</small>
            </div>
            {connectionNodes.map(({ className, icon: Icon, label }) => (
              <div className={`community-art-node ${className}`} key={label}>
                <span className="community-art-node-icon">
                  <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
                </span>
                <span>{label}</span>
              </div>
            ))}
            <span aria-hidden="true" className="community-hero-spark spark-a" />
            <span aria-hidden="true" className="community-hero-spark spark-b" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CommunityHero
