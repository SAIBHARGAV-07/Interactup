import { Compass } from 'lucide-react'
import Reveal from '../common/Reveal.jsx'

function MissionStatement() {
  return (
    <section
      aria-labelledby="about-mission-title"
      className="about-mission"
      id="mission"
    >
      <div className="container mission-statement-layout">
        <Reveal className="mission-statement-label">
          <span className="about-section-index">02 / OUR MISSION</span>
          <span aria-hidden="true" className="mission-compass">
            <Compass size={27} strokeWidth={1.5} />
          </span>
        </Reveal>
        <Reveal className="mission-statement-copy" delay={0.08}>
          <p className="about-kicker">The ecosystem described by InteractUp</p>
          <h2 id="about-mission-title">
            A place to practice speaking, build leadership, and explore{' '}
            <span>
              projects, peer learning, and global community.
            </span>
          </h2>
        </Reveal>
      </div>
      <div aria-hidden="true" className="mission-side-mark">
        <span>MOVE</span>
        <span>MAKE</span>
        <span>MATTER</span>
      </div>
    </section>
  )
}

export default MissionStatement
