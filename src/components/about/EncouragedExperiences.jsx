import { encouragedExperiences } from '../../data/aboutContent.js'
import Reveal from '../common/Reveal.jsx'

function EncouragedExperiences() {
  return (
    <section
      aria-labelledby="about-experiences-title"
      className="about-experiences"
      id="experiences"
    >
      <div className="container about-experiences-layout">
        <Reveal className="experiences-intro">
          <p className="about-section-index">06 / WHAT WE ENCOURAGE</p>
          <h2 id="about-experiences-title">
            Make learning
            <br />
            <span>an experience.</span>
          </h2>
          <p>
            InteractUp encourages young people to explore, contribute, and
            connect through experiences that put curiosity into practice.
          </p>
          <p className="experiences-note">
            These are focus areas, not claims about completed events or a list of
            currently available programs.
          </p>
        </Reveal>
        <Reveal className="experience-list-wrap" delay={0.08}>
          <ul className="experience-list">
            {encouragedExperiences.map(
              ({ description, icon: Icon, title }, index) => (
                <li className="experience-item" key={title}>
                  <span className="experience-number">0{index + 1}</span>
                  <span className="experience-icon">
                    <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ),
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default EncouragedExperiences
