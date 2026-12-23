import {
  ArrowDown,
  Compass,
  Lightbulb,
  Sparkles,
  Target,
} from 'lucide-react'
import ButtonLink from '../common/ButtonLink.jsx'
import Reveal from '../common/Reveal.jsx'

const heroIdeas = [
  { className: 'about-idea-one', icon: Lightbulb, label: 'Ideas' },
  { className: 'about-idea-two', icon: Compass, label: 'Leadership' },
  { className: 'about-idea-three', icon: Sparkles, label: 'Opportunity' },
  { className: 'about-idea-four', icon: Target, label: 'Impact' },
]

function AboutHero() {
  return (
    <section aria-labelledby="about-title" className="about-hero">
      <div aria-hidden="true" className="about-hero-wash" />
      <div className="container about-hero-layout">
        <Reveal className="about-hero-copy">
          <p className="about-eyebrow">
            <span aria-hidden="true" />
            ABOUT INTERACTUP
          </p>
          <h1 id="about-title">
            A generation connected by <span>opportunity.</span>
          </h1>
          <p className="about-hero-description">
            InteractUp is a national-level youth empowerment initiative
            connecting students and young professionals with opportunities,
            leadership, innovation, and collaboration.
          </p>
          <div className="about-hero-actions">
            <ButtonLink to="/opportunities">Explore opportunities</ButtonLink>
            <a className="about-scroll-link" href="#about-story">
              Discover our purpose
              <ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
        </Reveal>

        <Reveal className="about-hero-art-wrap" delay={0.12}>
          <div
            aria-label="An abstract network showing young people connected to ideas, leadership, opportunity, and impact"
            className="about-hero-art"
            role="img"
          >
            <div aria-hidden="true" className="about-hero-orbit orbit-wide" />
            <div aria-hidden="true" className="about-hero-orbit orbit-tall" />
            <svg
              aria-hidden="true"
              className="about-hero-lines"
              fill="none"
              viewBox="0 0 520 470"
            >
              <path d="M260 235 105 93M260 235 415 93M260 235 105 377M260 235 415 377" />
              <circle cx="260" cy="235" r="152" />
            </svg>
            <div className="about-hero-center">
              <span className="about-center-icon">
                <Sparkles aria-hidden="true" size={21} />
              </span>
              <strong>InteractUp</strong>
              <small>potential, connected</small>
            </div>
            {heroIdeas.map(({ className, icon: Icon, label }) => (
              <div className={`about-idea ${className}`} key={label}>
                <span>
                  <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
                </span>
                {label}
              </div>
            ))}
            <span aria-hidden="true" className="about-art-dot dot-a" />
            <span aria-hidden="true" className="about-art-dot dot-b" />
            <span aria-hidden="true" className="about-art-dot dot-c" />
          </div>
        </Reveal>
      </div>
      <div aria-hidden="true" className="about-hero-baseline">
        <span>PEOPLE</span>
        <span />
        <span>POSSIBILITY</span>
        <span />
        <span>PARTICIPATION</span>
      </div>
    </section>
  )
}

export default AboutHero
