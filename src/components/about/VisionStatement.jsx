import { Lightbulb, Network, UsersRound } from 'lucide-react'
import Reveal from '../common/Reveal.jsx'

function VisionStatement() {
  return (
    <section
      aria-labelledby="about-vision-title"
      className="about-vision"
      id="vision"
    >
      <div aria-hidden="true" className="vision-glow vision-glow-one" />
      <div aria-hidden="true" className="vision-glow vision-glow-two" />
      <div className="container about-vision-layout">
        <Reveal className="vision-graphic-wrap">
          <div
            aria-label="A connected network of talent, ideas, and institutions"
            className="vision-graphic"
            role="img"
          >
            <svg
              aria-hidden="true"
              className="vision-network-lines"
              fill="none"
              viewBox="0 0 400 320"
            >
              <path d="M200 160 85 65M200 160 315 65M200 160 200 288" />
            </svg>
            <div className="vision-center">IMPACT</div>
            <span className="vision-node vision-node-talent">
              <UsersRound aria-hidden="true" size={19} />
            </span>
            <span className="vision-node vision-node-ideas">
              <Lightbulb aria-hidden="true" size={19} />
            </span>
            <span className="vision-node vision-node-institutions">
              <Network aria-hidden="true" size={19} />
            </span>
          </div>
          <div aria-hidden="true" className="vision-legend">
            <span>Talent</span>
            <span>Ideas</span>
            <span>Institutions</span>
          </div>
        </Reveal>
        <Reveal className="vision-copy" delay={0.1}>
          <p className="about-section-index about-index-light">
            03 / OUR VISION
          </p>
          <p className="about-kicker">The future we want to help shape</p>
          <h2 id="about-vision-title">
            A connected youth ecosystem, where talent, ideas, and institutions
            can create <span>meaningful impact.</span>
          </h2>
          <p>
            We see a future where young people and the organizations around them
            can find common ground, learn from one another, and turn possibility
            into purposeful participation.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default VisionStatement
