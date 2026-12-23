import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'

const purposeSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Help young people find opportunities worth exploring.',
  },
  {
    number: '02',
    title: 'Connect',
    description:
      'Bring individuals and institutions into conversations that matter.',
  },
  {
    number: '03',
    title: 'Take part',
    description:
      'Encourage leadership, innovation, collaboration, and meaningful participation.',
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
          <p className="story-aside-note">Purpose, not a timeline.</p>
        </Reveal>

        <Reveal className="about-story-main" delay={0.08}>
          <p className="about-kicker">Why InteractUp exists</p>
          <h2 id="about-story-title">
            Potential is everywhere.
            <span> Connection helps it travel.</span>
          </h2>
          <p className="about-story-description">
            InteractUp exists to help young people discover opportunities,
            develop as leaders and innovators, and connect with institutions
            around them. It is an invitation to move beyond observing—to learn,
            collaborate, and participate in shaping what comes next.
          </p>
          <Link className="about-inline-link" to="/community">
            Explore the community
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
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
