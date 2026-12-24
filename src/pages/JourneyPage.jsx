import { useRef, useState } from 'react'
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import EditorialPhoto from '../components/common/EditorialPhoto.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { visualStories } from '../data/photography.js'
import {
  getJourneyRecommendations,
  journeyProfiles,
  journeyPriorities,
  journeyWeeklyCommitments,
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
  const [profile, setProfile] = useState('')
  const [priority, setPriority] = useState('')
  const [weeklyCommitment, setWeeklyCommitment] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [error, setError] = useState('')

  usePageMetadata(
    'Find Your Circle | InteractUp',
    'Explore local, rule-based suggestions shaped by your community profile, interests, and available time.',
  )

  function discoverPath(event) {
    event.preventDefault()
    if (!profile || !priority || !weeklyCommitment) {
      setError('Choose your profile, a priority, and weekly time to continue.')
      return
    }
    setError('')
    setRecommendations(
      getJourneyRecommendations(profile, priority, weeklyCommitment),
    )
  }

  function resetPath() {
    setProfile('')
    setPriority('')
    setWeeklyCommitment('')
    setRecommendations([])
    setError('')
    formRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="engagement-page journey-page">
      <section aria-labelledby="journey-title" className="eng-hero journey-hero">
        <div className="container eng-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> FIND YOUR CIRCLE</p>
            <h1 id="journey-title">Find a community pathway that fits you.</h1>
            <p className="eng-hero-lede">
              Share who you are, what you want to explore, and how much time you
              can set aside. A transparent local quiz will point to relevant
              sections of this reimagined site.
            </p>
            <a className="eng-text-link" href="#pathfinder">
              Start the quiz <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Reveal>
          <Reveal className="journey-hero-art">
            <EditorialPhoto
              className="journey-hero-photo"
              image={visualStories.journey}
              priority
            />
          </Reveal>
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
            <p className="eng-section-index">01 / YOUR COMMUNITY MATCH</p>
            <h2 id="pathfinder-title">Three answers. A few places to begin.</h2>
            <p>
              Your answers stay in this browser session and are not submitted
              or saved to an account.
            </p>
          </Reveal>

          <form className="journey-form" onSubmit={discoverPath}>
            <ChoiceGroup
              label="Which best describes you?"
              name="profile"
              onChange={setProfile}
              options={journeyProfiles}
              value={profile}
            />
            <ChoiceGroup
              label="What would you most like to explore?"
              name="priority"
              onChange={setPriority}
              options={journeyPriorities}
              value={priority}
            />
            <ChoiceGroup
              label="How much time could you set aside in a typical week?"
              name="weekly-commitment"
              onChange={setWeeklyCommitment}
              options={journeyWeeklyCommitments}
              value={weeklyCommitment}
            />
            {error && <p className="eng-form-error" role="alert">{error}</p>}
            <button className="button-link journey-submit" type="submit">
              Find My Circle <Sparkles aria-hidden="true" size={17} />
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
                  <p className="eng-section-index">02 / YOUR STARTING POINTS</p>
                  <h2 id="journey-results-title">A few circles to explore.</h2>
                  <p>
                    For a <strong>{profile.toLowerCase()}</strong> interested
                    in <strong>{priority.toLowerCase()}</strong>, with{' '}
                    <strong>{weeklyCommitment}</strong> available in a typical
                    week.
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
                      Explore this pathway <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </article>
                ))}
              </div>
              <p className="journey-rules-note">
                These are local rule-based suggestions, not applications,
                account matches, or official recommendations. Current program
                schedules and eligibility must be confirmed with InteractUp.
              </p>
            </section>
          )}
        </div>
      </section>

    </div>
  )
}

export default JourneyPage
