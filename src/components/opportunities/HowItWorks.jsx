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
    title: 'Verify the details',
    description:
      'Confirm the organizer, eligibility, timing, and terms through an official channel.',
  },
  {
    number: '04',
    title: 'Choose your next step',
    description:
      'This site does not accept applications; follow official instructions only.',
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
            03 / BEFORE YOU TAKE PART
          </p>
          <h2 id="how-it-works-title">
            Explore with curiosity.
            <br />
            Verify before committing.
          </h2>
          <p>
            These pathway summaries reflect descriptions on the official
            website, not confirmed current openings. Confirm details directly
            with InteractUp before committing or sharing personal information.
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
