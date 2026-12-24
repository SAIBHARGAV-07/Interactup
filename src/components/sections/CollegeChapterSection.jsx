import Reveal from '../common/Reveal.jsx'
import { collegeChapterBenefits } from '../../data/officialContent.js'

function CollegeChapterSection() {
  return (
    <section
      aria-labelledby="college-chapter-title"
      className="official-college-section"
      id="college-chapter"
    >
      <div className="container">
        <div className="official-college-heading">
          <Reveal>
            <p className="official-section-index">06 / COLLEGE CHAPTER PARTNERSHIP</p>
            <h2 id="college-chapter-title">
              Bring the ecosystem
              <span> closer to campus.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              The official website describes college chapters as a way to
              connect campus communities with competitions, research, projects,
              internships, and international exposure.
            </p>
            <p className="official-content-note">
              These are reference-described partnership areas, not guaranteed
              benefits or a confirmation of current chapter availability.
            </p>
          </Reveal>
        </div>
        <div className="official-college-benefits">
          {collegeChapterBenefits.map(({ description, icon: Icon, title }, index) => (
            <Reveal className="official-college-benefit" delay={index * 0.045} key={title}>
              <span className="official-index">0{index + 1}</span>
              <Icon aria-hidden="true" size={23} strokeWidth={1.7} />
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CollegeChapterSection
