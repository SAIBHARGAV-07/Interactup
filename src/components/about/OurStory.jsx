import Reveal from '../common/Reveal.jsx'

const purposeSteps = [
  {
    number: '01',
    title: 'Speak',
    description: 'Practice public speaking, fluency, and impromptu expression.',
  },
  {
    number: '02',
    title: 'Debate',
    description: 'Exchange ideas, listen closely, and build confidence through discussion.',
  },
  {
    number: '03',
    title: 'Lead & build',
    description: 'Explore leadership, live project, and startup pathways with a community.',
  },
]

function OurStory() {
  return (
    <section
      aria-labelledby="about-story-title"
      className="about-story"
      id="about-story"
    >
      <div className="container about-story-layout">
        <Reveal className="about-story-aside">
          <p className="about-section-index">01 / OUR STORY</p>
          <div aria-hidden="true" className="story-axis">
            <span />
            <span />
            <span />
          </div>
          <p className="story-aside-note">          A community, not a résumé.</p>
        </Reveal>

        <Reveal className="about-story-main" delay={0.08}>
          <p className="about-kicker">A public speaking & leadership community</p>
          <h2 id="about-story-title">
            You do not have to be great to start.
            <span> You have to start.</span>
          </h2>
          <p className="about-story-description">
            The official website positions InteractUp as a free global community
            for students across academic streams, working professionals, and
            founders. It describes a place to practice impromptu speaking and
            debate, take part in live projects, and connect across communities.
          </p>
        </Reveal>

        <Reveal className="purpose-steps-wrap">
          <ol aria-label="InteractUp purpose" className="purpose-steps">
            {purposeSteps.map(({ description, number, title }) => (
              <li className="purpose-step" key={number}>
                <span className="purpose-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

export default OurStory
