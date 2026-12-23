import { ArrowUpRight, Lightbulb, Network, Sparkles, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { visualStories } from '../../data/photography.js'

const values = [
  { icon: UsersRound, label: 'Leadership' },
  { icon: Lightbulb, label: 'Innovation' },
  { icon: Network, label: 'Collaboration' },
  { icon: Sparkles, label: 'Opportunity' },
]

function MissionSection() {
  return (
    <section aria-labelledby="mission-title" className="mission-section" id="mission">
      <div className="container mission-layout mission-editorial-layout">
        <Reveal className="mission-copy" delay={0.08}>
          <span className="section-index">01 / THE WHY</span>
          <p className="eyebrow">A platform for possibility</p>
          <h2 id="mission-title">
            Empowerment is more than a seat at the table.
            <span> It’s a chance to help shape it.</span>
          </h2>
          <p className="mission-description">
            InteractUp is a youth empowerment initiative built around the belief
            that young people deserve access to ideas, experiences, and
            connections that help them find their voice and make their mark.
          </p>
          <Link className="inline-arrow-link" to="/about">
            More about InteractUp
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </Reveal>
        <Reveal className="mission-photo-wrap" delay={0.16}>
          <EditorialPhoto
            className="home-mission-photo"
            image={visualStories.homeWorkshop}
          />
        </Reveal>
        <div aria-label="InteractUp values" className="mission-values">
          {values.map(({ icon: Icon, label }, index) => (
            <Reveal className="mission-value" delay={index * 0.06} key={label}>
              <span className="value-icon">
                <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              </span>
              <span className="value-label">{label}</span>
              <span className="value-number">0{index + 1}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MissionSection
