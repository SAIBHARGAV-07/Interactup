import { ArrowUpRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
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
          <p className="about-kicker">What guides the work</p>
          <h2 id="about-mission-title">
            Empower young people by connecting them with{' '}
            <span>
              opportunities, leadership, innovation, and collaborative
              experiences.
            </span>
          </h2>
          <Link className="about-inline-link" to="/opportunities">
            Find an opportunity
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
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
