import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Timer,
} from 'lucide-react'
import ButtonLink from '../components/common/ButtonLink.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { speechTopicCategories, speechTopics } from '../data/engagementContent.js'
import './EngagementPages.css'

const assessmentAreas = ['Clarity', 'Confidence', 'Structure', 'Engagement']
const timerLength = 30

function SpeakUpPage() {
  const [category, setCategory] = useState('General')
  const [topic, setTopic] = useState(null)
  const [seconds, setSeconds] = useState(timerLength)
  const [isRunning, setIsRunning] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [ratings, setRatings] = useState({})
  const timerRef = useRef(null)
  const secondsRef = useRef(timerLength)

  usePageMetadata(
    'SpeakUp Studio | InteractUp',
    'Practice public speaking with topic prompts, a 30-second timer, and personal self-reflection in SpeakUp Studio.',
  )

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
    }
  }, [])

  function stopTimer() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    setIsRunning(false)
  }

  function setTimerSeconds(value) {
    secondsRef.current = value
    setSeconds(value)
  }

  function generateTopic() {
    const matchingTopics = speechTopics.filter(
      (item) => category === 'All' || item.category === category,
    )
    const availableTopics =
      matchingTopics.length > 1 && topic
        ? matchingTopics.filter((item) => item.topic !== topic.topic)
        : matchingTopics
    const nextTopic =
      availableTopics[Math.floor(Math.random() * availableTopics.length)]
    setTopic(nextTopic)
    stopTimer()
    setTimerSeconds(timerLength)
    setHasStarted(false)
    setRatings({})
  }

  function changeCategory(nextCategory) {
    setCategory(nextCategory)
    setTopic(null)
    stopTimer()
    setTimerSeconds(timerLength)
    setHasStarted(false)
    setRatings({})
  }

  function startTimer() {
    if (timerRef.current !== null) return
    if (secondsRef.current === 0) setTimerSeconds(timerLength)
    setHasStarted(true)
    setIsRunning(true)
    timerRef.current = window.setInterval(() => {
      const remaining = Math.max(secondsRef.current - 1, 0)
      secondsRef.current = remaining
      setSeconds(remaining)
      if (remaining === 0) {
        window.clearInterval(timerRef.current)
        timerRef.current = null
        setIsRunning(false)
      }
    }, 1000)
  }

  function resetTimer() {
    stopTimer()
    setTimerSeconds(timerLength)
    setHasStarted(false)
  }

  const completedRatings = assessmentAreas.every((area) => ratings[area])
  const averageRating = completedRatings
    ? assessmentAreas.reduce((total, area) => total + ratings[area], 0) /
      assessmentAreas.length
    : 0
  const reflection =
    averageRating >= 4
      ? 'You felt strong across your chosen practice areas. Notice what helped and keep building on it.'
      : averageRating >= 3
        ? 'You have a useful foundation to build on. Pick one area to focus on in your next practice.'
        : 'You have identified room to grow. Try the prompt again at your own pace and focus on one small improvement.'

  return (
    <div className="engagement-page speakup-page">
      <section aria-labelledby="speakup-title" className="eng-hero speakup-hero">
        <div className="container speakup-hero-inner">
          <Reveal className="speakup-hero-copy">
            <p className="eng-eyebrow"><span /> SPEAKUP STUDIO</p>
            <h1 id="speakup-title">Find your voice. Make your ideas heard.</h1>
            <p className="eng-hero-lede">
              A small practice space for trying a thought out loud, finding a
              structure, and reflecting on how it felt.
            </p>
            <a className="eng-text-link" href="#practice">
              Start a practice round <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Reveal>
          <div aria-hidden="true" className="speakup-hero-art">
            <span className="speakup-signal signal-one" />
            <span className="speakup-signal signal-two" />
            <span className="speakup-signal signal-three" />
            <div className="speakup-art-core">YOUR<br />IDEA</div>
            <span className="speakup-art-word">SAY IT</span>
            <span className="speakup-art-caption">THOUGHT → VOICE → CONNECTION</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="practice-title" className="speakup-practice" id="practice">
        <div className="container">
          <div className="speakup-section-heading">
            <div>
              <p className="eng-section-index">01 / A SHORT PRACTICE</p>
              <h2 id="practice-title">One prompt. Thirty seconds. Your own pace.</h2>
            </div>
            <p>
              Choose a topic category, generate a prompt, then practice out
              loud or silently. Nothing is recorded or automatically assessed.
            </p>
          </div>

          <div className="speakup-workspace">
            <div className="speakup-prompt-panel">
              <p className="speakup-panel-label"><Lightbulb aria-hidden="true" size={17} /> SPEAKING PROMPT</p>
              <div className="speakup-category-list" aria-label="Topic category">
                {speechTopicCategories.map((item) => (
                  <button
                    aria-pressed={category === item}
                    className={category === item ? 'is-selected' : ''}
                    key={item}
                    onClick={() => changeCategory(item)}
                    type="button"
                  >
                    {item}
                  </button>
                ))}
                <button
                  aria-pressed={category === 'All'}
                  className={category === 'All' ? 'is-selected' : ''}
                  onClick={() => changeCategory('All')}
                  type="button"
                >
                  All
                </button>
              </div>
              <div aria-live="polite" className="speakup-topic-display">
                {topic ? (
                  <>
                    <span>{topic.category.toUpperCase()} / QUICK PROMPT</span>
                    <h3>{topic.topic}</h3>
                  </>
                ) : (
                  <>
                    <span>YOUR NEXT THOUGHT</span>
                    <h3>Choose a category and draw a prompt.</h3>
                  </>
                )}
              </div>
              <button className="button-link speakup-generate" onClick={generateTopic} type="button">
                <Shuffle aria-hidden="true" size={17} /> Generate a topic
              </button>
            </div>

            <div className="speakup-timer-panel">
              <p className="speakup-panel-label"><Timer aria-hidden="true" size={17} /> PRACTICE TIMER</p>
              <div aria-label={`${seconds} seconds remaining`} aria-live="off" className="speakup-timer">
                <span>{String(seconds).padStart(2, '0')}</span>
                <small>SECONDS</small>
              </div>
              <p className="speakup-timer-hint" aria-live="polite">
                {seconds === 0
                  ? 'Practice complete. Take a moment to reflect.'
                  : isRunning
                    ? 'Take a breath and find your opening.'
                    : seconds < timerLength
                      ? 'Timer paused. Resume when you are ready.'
                      : 'Ready when you are.'}
              </p>
              <div className="speakup-timer-controls">
                {!isRunning ? (
                  <button className="button-link" onClick={startTimer} type="button">
                    <Play aria-hidden="true" size={16} /> {hasStarted && seconds > 0 ? 'Resume' : seconds === 0 ? 'Start again' : 'Start'}
                  </button>
                ) : (
                  <button className="button-link" onClick={stopTimer} type="button">
                    <Pause aria-hidden="true" size={16} /> Pause
                  </button>
                )}
                <button className="speakup-reset" onClick={resetTimer} type="button">
                  <RotateCcw aria-hidden="true" size={16} /> Reset
                </button>
              </div>
            </div>
          </div>

          <section aria-labelledby="assessment-title" className="speakup-assessment">
            <div className="speakup-assessment-heading">
              <p className="eng-section-index">02 / YOUR REFLECTION</p>
              <h2 id="assessment-title">How did it feel?</h2>
              <p>Rate each area from 1 (needs practice) to 5 (felt strong). This is your own reflection, not an automated score.</p>
            </div>
            <div className="speakup-ratings">
              {assessmentAreas.map((area) => (
                <label className="speakup-rating" key={area}>
                  <span>{area}</span>
                  <select
                    aria-label={`${area} self-assessment`}
                    onChange={(event) =>
                      setRatings((current) => ({
                        ...current,
                        [area]: Number(event.target.value),
                      }))
                    }
                    value={ratings[area] || ''}
                  >
                    <option disabled value="">Rate</option>
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <option key={rating} value={rating}>{rating}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <div aria-live="polite" className="speakup-reflection">
              {completedRatings ? (
                <>
                  <span>YOUR PRACTICE REFLECTION · {averageRating.toFixed(1)} / 5</span>
                  <p>{reflection}</p>
                </>
              ) : (
                <p>Complete all four self-ratings to see a personal reflection.</p>
              )}
            </div>
          </section>
        </div>
      </section>

      <section className="eng-closing-band">
        <div className="container eng-closing-content">
          <Lightbulb aria-hidden="true" size={27} />
          <div>
            <p className="eng-eyebrow">KEEP FINDING YOUR VOICE</p>
            <h2>Good ideas grow when they are shared.</h2>
          </div>
          <ButtonLink to="/community">Explore the community</ButtonLink>
        </div>
      </section>
    </div>
  )
}

export default SpeakUpPage
