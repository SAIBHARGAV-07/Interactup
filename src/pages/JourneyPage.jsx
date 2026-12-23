import { useRef, useState } from 'react'
import { ArrowRight, Compass, RotateCcw, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../components/common/ButtonLink.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import {
  getJourneyRecommendations,
  journeyExperienceLevels,
  journeyGoals,
  journeyInterests,
} from '../data/engagementContent.js'
import './EngagementPages.css'

function ChoiceGroup({ label, name, onChange, options, value }) {
  return (
    <fieldset className="journey-choice-group">
      <legend>{label}</legend>
      <div className="journey-choice-options">
        {options.map((option) => (
          <button
            aria-pressed={value === option}
            className={`journey-choice${value === option ? ' is-selected' : ''}`}
            key={`${name}-${option}`}
            onClick={() => onChange(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function JourneyPage() {
  const formRef = useRef(null)
  const [interest, setInterest] = useState('')
  const [goal, setGoal] = useState('')
  const [level, setLevel] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [error, setError] = useState('')

  usePageMetadata(
    'Find Your Path | InteractUp',
    'Find a starting point through local rule-based recommendations shaped by your interests, goals, and experience.',
  )

  function discoverPath(event) {
    event.preventDefault()
    if (!interest || !goal || !level) {
      setError('Choose an interest, a goal, and an experience level to continue.')
      return
    }
    setError('')
    setRecommendations(getJourneyRecommendations(interest, goal, level))
  }

  function resetPath() {
    setInterest('')
    setGoal('')
    setLevel('')
    setRecommendations([])
    setError('')
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="engagement-page journey-page">
      <section aria-labelledby="journey-title" className="eng-hero journey-hero">
        <div className="container eng-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> A STARTING POINT, NOT A SCRIPT</p>
            <h1 id="journey-title">Your next chapter starts with you.</h1>
            <p className="eng-hero-lede">
              Tell us what interests you and what you hope to do next. A simple,
              transparent set of local rules will suggest a few places to begin.
            </p>
            <a className="eng-text-link" href="#pathfinder">
              Build my path <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Reveal>
          <div aria-hidden="true" className="journey-hero-art">
            <div className="journey-orbit journey-orbit-one" />
            <div className="journey-orbit journey-orbit-two" />
            <span className="journey-orbit-dot journey-dot-one" />
            <span className="journey-orbit-dot journey-dot-two" />
            <span className="journey-orbit-dot journey-dot-three" />
            <span className="journey-art-label">YOUR INTERESTS</span>
            <strong>possibility<br />in motion</strong>
            <span className="journey-art-caption">ONE STEP AT A TIME</span>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="pathfinder-title"
        className="journey-builder-section"
        id="pathfinder"
        ref={formRef}
      >
        <div className="container journey-builder">
          <Reveal className="journey-builder-heading">
            <p className="eng-section-index">01 / YOUR STARTING POINT</p>
            <h2 id="pathfinder-title">A direction shaped around you.</h2>
            <p>Choose one answer in each group. You can change them whenever you like.</p>
          </Reveal>

          <form className="journey-form" onSubmit={discoverPath}>
            <ChoiceGroup
              label="What are you interested in?"
              name="interest"
              onChange={setInterest}
              options={journeyInterests}
              value={interest}
            />
            <ChoiceGroup
              label="What would you like to do?"
              name="goal"
              onChange={setGoal}
              options={journeyGoals}
              value={goal}
            />
            <ChoiceGroup
              label="How would you describe your experience?"
              name="level"
              onChange={setLevel}
              options={journeyExperienceLevels}
              value={level}
            />
            {error && <p className="eng-form-error" role="alert">{error}</p>}
            <button className="button-link journey-submit" type="submit">
              Discover My Path <Sparkles aria-hidden="true" size={17} />
            </button>
          </form>

          {recommendations.length > 0 && (
            <section
              aria-live="polite"
              aria-labelledby="journey-results-title"
              className="journey-results"
            >
              <div className="journey-results-heading">
                <div>
                  <p className="eng-section-index">02 / YOUR RECOMMENDATIONS</p>
                  <h2 id="journey-results-title">A few places to begin.</h2>
                  <p>
                    For <strong>{interest}</strong>, with a goal to{' '}
                    <strong>{goal.toLowerCase()}</strong> and{' '}
                    <strong>{level.toLowerCase()}</strong> experience.
                  </p>
                </div>
                <button className="eng-reset-button" onClick={resetPath} type="button">
                  <RotateCcw aria-hidden="true" size={16} /> Change answers
                </button>
              </div>
              <div className="journey-results-grid">
                {recommendations.map((recommendation, index) => (
                  <article className="journey-result-card" key={recommendation.to}>
                    <span className="journey-result-index">0{index + 1}</span>
                    <h3>{recommendation.title}</h3>
                    <p>{recommendation.description}</p>
                    <Link className="eng-text-link" to={recommendation.to}>
                      Explore this direction <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </article>
                ))}
              </div>
              <p className="journey-rules-note">
                These are rule-based suggestions, not AI recommendations. Your
                interest selects the destinations; your goal and experience
                level tailor the guidance.
              </p>
            </section>
          )}
        </div>
      </section>

      <section className="eng-closing-band">
        <div className="container eng-closing-content">
          <Compass aria-hidden="true" size={27} />
          <div>
            <p className="eng-eyebrow">KEEP EXPLORING</p>
            <h2>There is more than one way forward.</h2>
          </div>
          <ButtonLink to="/opportunities">Browse opportunities</ButtonLink>
        </div>
      </section>
    </div>
  )
}

export default JourneyPage
