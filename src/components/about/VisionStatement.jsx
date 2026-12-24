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
            <div className="vision-center">INTERACTUP</div>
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
            <span>Speak</span>
            <span>Debate</span>
            <span>Connect</span>
          </div>
        </Reveal>
        <Reveal className="vision-copy" delay={0.1}>
          <p className="about-section-index about-index-light">
            03 / OFFICIAL POSITIONING
          </p>
          <p className="about-kicker">A free global community</p>
          <h2 id="about-vision-title">
            A community for public speaking, debate, and{' '}
            <span>leadership development.</span>
          </h2>
          <p>
            InteractUp’s public website describes this community for students
            across disciplines, working professionals, and founders.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export default VisionStatement
