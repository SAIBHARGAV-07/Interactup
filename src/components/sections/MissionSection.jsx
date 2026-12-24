import { Globe, MessageCircle, Mic, Trophy } from 'lucide-react'
import EditorialPhoto from '../common/EditorialPhoto.jsx'
import Reveal from '../common/Reveal.jsx'
import { visualStories } from '../../data/photography.js'
import { communityFigures, officialReferenceUrl } from '../../data/officialContent.js'

const values = [
  { icon: Mic, label: 'Public speaking' },
  { icon: MessageCircle, label: 'Debate' },
  { icon: Trophy, label: 'Leadership' },
  { icon: Globe, label: 'Global community' },
]

function MissionSection() {
  return (
    <section
      aria-labelledby="mission-title"
      className="mission-section community-overview-section"
      id="community-overview"
    >
      <div className="container mission-layout mission-editorial-layout">
        <Reveal className="mission-copy" delay={0.08}>
          <span className="section-index">02 / COMMUNITY OVERVIEW</span>
          <p className="eyebrow">SPEAK · DEBATE · LEAD</p>
          <h2 id="mission-title">
            Find your voice.
            <span> Find your circle.</span>
          </h2>
          <p className="mission-description">
            The official website describes InteractUp as a free global public
            speaking and leadership community for students across disciplines,
            working professionals, and founders.
          </p>
        </Reveal>
        <Reveal className="mission-photo-wrap community-overview-visual" delay={0.16}>
          <div className="community-statistics" aria-label="Figures published by the official InteractUp website">
            {communityFigures.map(({ label, value }) => (
              <div className="community-statistic" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <EditorialPhoto className="home-mission-photo" image={visualStories.homeWorkshop} />
          <p className="community-statistics-note">
            Figures published at{' '}
            <a href={officialReferenceUrl} rel="noreferrer" target="_blank">
              interactup.in
            </a>
            ; not independently verified by this project.
          </p>
        </Reveal>
        <div aria-label="Community pathways" className="mission-values">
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
