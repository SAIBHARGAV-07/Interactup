import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Lightbulb,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Timer,
} from 'lucide-react'
import EditorialPhoto from '../components/common/EditorialPhoto.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { speechTopicCategories, speechTopics } from '../data/engagementContent.js'
import { visualStories } from '../data/photography.js'
import './EngagementPages.css'

const assessmentAreas = ['Clarity', 'Confidence', 'Structure', 'Engagement']
const timerLength = 30
const fillerPattern = /\b(um+|uh+|like|actually|basically|literally|you know|kind of|sort of|i mean)\b/gi

function getSpeechRecognition() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

function analyzeTranscript(text, elapsedSeconds) {
  const cleaned = text.trim()
  if (!cleaned) return null
  const words = cleaned.split(/\s+/).filter(Boolean)
  const wordCount = words.length
  const duration = Math.max(elapsedSeconds, 1)
  const wpm = Math.round((wordCount / duration) * 60)
  const fillerMatches = cleaned.match(fillerPattern) || []
  const fillerCount = fillerMatches.length
  const sentences = cleaned.split(/[.!?]+/).filter((part) => part.trim().length > 0).length

  let score = 3
  if (wordCount >= 35 && wordCount <= 110) score += 1
  if (fillerCount <= 1) score += 0.5
  if (fillerCount >= 4) score -= 0.5
  if (wpm >= 110 && wpm <= 165) score += 0.5
  else if (wpm > 0 && (wpm < 80 || wpm > 195)) score -= 0.5
  if (sentences >= 2) score += 0.5
  score = Math.max(1, Math.min(5, Math.round(score * 10) / 10))

  const tips = []
  if (wordCount < 25) {
    tips.push('Try expanding your answer with one quick example or a clear closing sentence.')
  } else if (wpm > 175) {
    tips.push('Your pace is quite fast. Add brief pauses after key points so listeners can follow.')
  } else if (wpm < 95 && elapsedSeconds >= 10) {
    tips.push('Your pace is relaxed. Aim for a slightly steadier rhythm around 120–150 WPM.')
  } else {
    tips.push('Great pacing—clear and easy to follow for a 30-second round.')
  }

  if (fillerCount > 2) {
    tips.push(`Detected ${fillerCount} filler words. Pause silently for half a second instead of filling space.`)
  } else if (fillerCount === 0) {
    tips.push('Zero filler words detected—clean and confident delivery.')
  }

  return {
    wordCount,
    wpm,
    fillerCount,
    score,
    summary: tips.join(' '),
  }
}

function SpeakUpPage() {
  const [category, setCategory] = useState('General')
  const [topic, setTopic] = useState(null)
  const [seconds, setSeconds] = useState(timerLength)
  const [isRunning, setIsRunning] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [ratings, setRatings] = useState({})
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const timerRef = useRef(null)
  const secondsRef = useRef(timerLength)
  const recognitionRef = useRef(null)

  const speechSupported = Boolean(getSpeechRecognition())

  usePageMetadata(
    'SpeakUp Studio | 30-Second Speaker Booth | InteractUp',
    'Practice public speaking with topic prompts, voice capture, a 30-second timer, and instant delivery feedback in SpeakUp Studio.',
  )

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
      if (recognitionRef.current) {
        recognitionRef.current.onend = null
        try {
          recognitionRef.current.stop()
        } catch {
          // Ignore stop errors during unmount
        }
      }
    }
  }, [])

  function stopVoiceRecognition() {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null
      try {
        recognitionRef.current.stop()
      } catch {
        // Ignore already-stopped recognition
      }
      recognitionRef.current = null
    }
    setIsListening(false)
    setInterimTranscript('')
  }

  function startVoiceRecognition() {
    const SpeechRecognition = getSpeechRecognition()
    if (!SpeechRecognition) {
      setVoiceError('Voice recognition is not supported in this browser. Type or paste your response below for instant feedback.')
      return
    }
    if (recognitionRef.current) return

    setVoiceError('')
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.continuous = true
    recognition.interimResults = true

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event) => {
      let finalChunk = ''
      let interimChunk = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const piece = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          finalChunk += `${piece} `
        } else {
          interimChunk += piece
        }
      }
      if (finalChunk) {
        setTranscript((prev) => `${prev}${finalChunk}`.trimStart())
      }
      setInterimTranscript(interimChunk)
    }

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setVoiceError('Microphone access was blocked. Allow microphone permissions in your browser or type your response below.')
      } else if (event.error !== 'no-speech') {
        setVoiceError(`Voice input error: ${event.error}. You can continue typing your response below.`)
      }
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
      setInterimTranscript('')
      recognitionRef.current = null
    }

    recognitionRef.current = recognition
    try {
      recognition.start()
    } catch {
      setVoiceError('Could not start microphone capture. Please try again or type your response below.')
      recognitionRef.current = null
      setIsListening(false)
    }
  }

  function stopTimer() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    setIsRunning(false)
    stopVoiceRecognition()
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
    setTranscript('')
    setInterimTranscript('')
    setVoiceError('')
  }

  function changeCategory(nextCategory) {
    setCategory(nextCategory)
    setTopic(null)
    stopTimer()
    setTimerSeconds(timerLength)
    setHasStarted(false)
    setRatings({})
    setTranscript('')
    setInterimTranscript('')
    setVoiceError('')
  }

  function startTimer() {
    if (timerRef.current !== null) return
    if (secondsRef.current === 0) {
      setTimerSeconds(timerLength)
      setTranscript('')
      setInterimTranscript('')
    }
    setHasStarted(true)
    setIsRunning(true)
    if (speechSupported) {
      startVoiceRecognition()
    }
    timerRef.current = window.setInterval(() => {
      const remaining = Math.max(secondsRef.current - 1, 0)
      secondsRef.current = remaining
      setSeconds(remaining)
      if (remaining === 0) {
        window.clearInterval(timerRef.current)
        timerRef.current = null
        setIsRunning(false)
        stopVoiceRecognition()
      }
    }, 1000)
  }

  function resetTimer() {
    stopTimer()
    setTimerSeconds(timerLength)
    setHasStarted(false)
    setTranscript('')
    setInterimTranscript('')
    setVoiceError('')
  }

  const elapsedSeconds = timerLength - seconds
  const fullTranscript = `${transcript}${interimTranscript ? ` ${interimTranscript}` : ''}`.trim()
  const voiceFeedback = useMemo(
    () => analyzeTranscript(fullTranscript, elapsedSeconds || timerLength),
    [fullTranscript, elapsedSeconds],
  )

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
            <p className="eng-eyebrow"><span /> THE 30-SECOND SPEAKER BOOTH</p>
            <h1 id="speakup-title">Practice speaking, one short round at a time.</h1>
            <p className="eng-hero-lede">
              A local practice experience inspired by InteractUp’s public
              speaking and fluency focus. Choose a prompt, speak into your
              microphone, and receive instant pacing and clarity feedback.
            </p>
            <a className="eng-text-link" href="#practice">
              Start a practice round <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Reveal>
          <Reveal className="speakup-hero-art">
            <EditorialPhoto
              className="speakup-hero-photo"
              image={visualStories.speakup}
              priority
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="practice-title" className="speakup-practice" id="practice">
        <div className="container">
          <div className="speakup-section-heading">
            <div>
              <p className="eng-section-index">01 / 30-SECOND PRACTICE</p>
              <h2 id="practice-title">One prompt. Thirty seconds. Live voice feedback.</h2>
            </div>
            <p>
              Choose a topic category, generate a prompt, and press Start. Your
              browser transcribes your voice locally—no audio is uploaded—and
              scores your pace and filler words automatically.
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
                  ? 'Practice complete. Review your voice feedback below.'
                  : isRunning
                    ? isListening
                      ? 'Listening to your voice… speak clearly and steadily.'
                      : 'Timer running. Take a breath and find your opening.'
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

          <div className="speakup-voice-panel">
            <div className="speakup-voice-status">
              <span className={`speakup-voice-badge${isListening ? ' is-listening' : ''}`}>
                {isListening ? <Mic aria-hidden="true" size={15} /> : <MicOff aria-hidden="true" size={15} />}
                {isListening ? 'Listening live' : speechSupported ? 'Microphone ready' : 'Manual input mode'}
              </span>
              {speechSupported && (
                <button
                  className="speakup-reset"
                  onClick={isListening ? stopVoiceRecognition : startVoiceRecognition}
                  type="button"
                >
                  {isListening ? 'Stop mic' : 'Test / Start mic'}
                </button>
              )}
            </div>
            {voiceError && <p style={{ color: '#fca5a5', margin: 0 }}>{voiceError}</p>}
            <label htmlFor="speakup-transcript" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              Live transcript (captured from your microphone, or edit/type manually)
            </label>
            <textarea
              className="speakup-transcript-input"
              id="speakup-transcript"
              onChange={(event) => setTranscript(event.target.value)}
              placeholder="Press Start and speak into your microphone—or type your 30-second response here to get instant feedback…"
              value={fullTranscript}
            />
          </div>

          {voiceFeedback && (
            <div aria-live="polite" className="speakup-feedback-card">
              <p className="speakup-panel-label">INSTANT DELIVERY FEEDBACK</p>
              <div className="speakup-metrics-grid">
                <div className="speakup-metric">
                  <span>Score</span>
                  <strong>{voiceFeedback.score.toFixed(1)} / 5</strong>
                </div>
                <div className="speakup-metric">
                  <span>Words</span>
                  <strong>{voiceFeedback.wordCount}</strong>
                </div>
                <div className="speakup-metric">
                  <span>Pace</span>
                  <strong>{voiceFeedback.wpm} WPM</strong>
                </div>
                <div className="speakup-metric">
                  <span>Filler words</span>
                  <strong>{voiceFeedback.fillerCount}</strong>
                </div>
              </div>
              <p style={{ margin: 0 }}>{voiceFeedback.summary}</p>
            </div>
          )}

          <section aria-labelledby="assessment-title" className="speakup-assessment">
            <div className="speakup-assessment-heading">
              <p className="eng-section-index">02 / YOUR REFLECTION</p>
              <h2 id="assessment-title">How did it feel?</h2>
              <p>Rate each area from 1 (needs practice) to 5 (felt strong). This is your own reflection alongside the voice feedback above.</p>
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
    </div>
  )
}

export default SpeakUpPage
