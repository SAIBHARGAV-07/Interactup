import Reveal from '../common/Reveal.jsx'

const steps = [
  {
    number: '01',
    title: 'Explore',
    description: 'Browse areas that match your curiosity and goals.',
  },
  {
    number: '02',
    title: 'Find a fit',
    description: 'Compare the opportunity with what you want to learn or do.',
  },
  {
    number: '03',
    title: 'Review requirements',
    description: 'Check eligibility, timing, and details with the organizer.',
  },
  {
    number: '04',
    title: 'Apply with confidence',
    description: 'Use only the organizer’s verified application destination.',
  },
]

function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-title"
      className="opportunity-how"
      id="how-it-works"
    >
      <div className="container">
        <Reveal className="how-heading">
          <p className="opportunity-section-index opportunity-index-light">
            03 / HOW TO EXPLORE
          </p>
          <h2 id="how-it-works-title">
            From curiosity
            <br />
            to a considered next step.
          </h2>
          <p>
            Demo cards show the discovery experience. For real opportunities,
            confirm important details with the organizer before applying.
          </p>
        </Reveal>
        <ol className="how-steps">
          {steps.map(({ description, number, title }) => (
            <li className="how-step" key={number}>
              <span className="how-step-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
