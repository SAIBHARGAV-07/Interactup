import {
  ArrowDown,
  ArrowRight,
  Lightbulb,
  Network,
  Rocket,
  Sparkles,
} from 'lucide-react'
import ButtonLink from '../common/ButtonLink.jsx'
import Reveal from '../common/Reveal.jsx'
import { Link } from 'react-router-dom'

const ideaSteps = [
  { className: 'idea-step-question', icon: Lightbulb, label: 'A question' },
  { className: 'idea-step-people', icon: Network, label: 'People connect' },
  { className: 'idea-step-action', icon: Rocket, label: 'An idea in motion' },
]

function InitiativesHero() {
  return (
    <section
      aria-labelledby="initiatives-page-title"
      className="initiatives-hero"
    >
      <div aria-hidden="true" className="initiatives-hero-wash" />
      <div className="container initiatives-hero-layout">
        <Reveal className="initiatives-hero-copy">
          <p className="initiatives-eyebrow">
            <span aria-hidden="true" />
            IDEAS / PEOPLE / POSSIBILITY
          </p>
          <h1 id="initiatives-page-title">
            Ideas deserve a platform.
            <br />
            <span>People deserve an opportunity.</span>
          </h1>
          <p className="initiatives-hero-description">
            Initiatives can help young people explore ideas, develop
            leadership, collaborate with others, and work toward meaningful
            impact.
          </p>
          <div className="initiatives-hero-actions">
            <ButtonLink to="/opportunities">Explore Opportunities</ButtonLink>
            <Link className="initiatives-hero-secondary" to="/journey">
              Discover Your Path
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <a className="initiatives-scroll-link" href="#initiative-philosophy">
            Explore the thinking behind it
            <ArrowDown aria-hidden="true" size={16} />
          </a>
        </Reveal>

        <Reveal className="initiatives-hero-art-wrap" delay={0.12}>
          <div
            aria-label="Conceptual illustration showing a question developing through connection into action"
            className="initiatives-hero-art"
            role="img"
          >
            <span aria-hidden="true" className="initiatives-art-orbit art-orbit-one" />
            <span aria-hidden="true" className="initiatives-art-orbit art-orbit-two" />
            <svg
              aria-hidden="true"
              className="initiatives-art-path"
              fill="none"
              viewBox="0 0 540 440"
            >
              <path d="M92 310C166 310 160 128 253 128S350 310 448 310" />
              <path d="M92 310H448" />
              <circle cx="92" cy="310" r="5" />
              <circle cx="253" cy="128" r="5" />
              <circle cx="448" cy="310" r="5" />
            </svg>
            <div className="initiatives-art-core">
              <span className="initiatives-core-icon">
                <Sparkles aria-hidden="true" size={22} />
              </span>
              <small>ONE IDEA</small>
              <strong>in motion</strong>
            </div>
            {ideaSteps.map(({ className, icon: Icon, label }, index) => (
              <div className={`initiatives-art-step ${className}`} key={label}>
                <span className="initiatives-step-icon">
                  <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                </span>
                <span>
                  <small>0{index + 1}</small>
                  <strong>{label}</strong>
                </span>
              </div>
            ))}
            <span className="initiatives-art-note">FROM CURIOSITY TO ACTION</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default InitiativesHero
