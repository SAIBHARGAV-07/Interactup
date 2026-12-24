import { useState } from 'react'
import { Award, RotateCcw, Trophy } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'

function StreakArenaPage() {
  const [demoSessions, setDemoSessions] = useState(0)
  const [message, setMessage] = useState('')
  const milestone = demoSessions >= 5 ? 'Five local practice actions' : demoSessions >= 3 ? 'Three local practice actions' : 'First steps'

  usePageMetadata(
    'Streak Arena Concept | InteractUp',
    'Explore a local-only Streak Arena concept. No member accounts, official streaks, certificates, or leaderboard records are connected.',
  )

  function addDemoSession() {
    setDemoSessions((count) => count + 1)
    setMessage('Local demo counter updated. This is not an official streak or participation record.')
  }

  function resetDemo() {
    setDemoSessions(0)
    setMessage('Local demo counter reset.')
  }

  return (
    <div className="feature-page streak-page">
      <section className="feature-hero streak-hero">
        <div className="container feature-hero-layout">
          <div className="feature-hero-copy">
            <p className="feature-eyebrow"><Trophy aria-hidden="true" size={16} /> STREAK ARENA / CONCEPT</p>
            <h1>Make practice visible. Keep recognition meaningful.</h1>
            <p>
              The official site describes progress, achievements, certificates,
              and leaderboard concepts. This page demonstrates a local counter
              only—there are no player records, rankings, or issued certificates.
            </p>
          </div>
          <div className="streak-orbit" aria-hidden="true">
            <span>LOCAL</span><strong>{String(demoSessions).padStart(2, '0')}</strong><small>DEMO ACTIONS</small>
          </div>
        </div>
      </section>

      <section className="streak-workspace">
        <div className="container streak-layout">
          <div className="streak-progress">
            <p className="feature-kicker">A LOCAL INTERACTION</p>
            <h2>{milestone}</h2>
            <p>Use the control to see how a progression display might respond. The counter resets when this page reloads.</p>
            <div className="streak-actions">
              <button className="feature-action" onClick={addDemoSession} type="button">
                Add demo action <Trophy aria-hidden="true" size={16} />
              </button>
              <button className="feature-secondary-action" onClick={resetDemo} type="button">
                <RotateCcw aria-hidden="true" size={15} /> Reset
              </button>
            </div>
            <p aria-live="polite" className="streak-status">{message}</p>
          </div>
          <div className="streak-concepts">
            <article>
              <span>01</span><h3>Progression</h3>
              <p>A private, accurate record would need a verified member identity and persistent data.</p>
            </article>
            <article>
              <span>02</span><h3>Certificates</h3>
              <p>Issuing or verifying certificates requires official records and a secure verification process.</p>
            </article>
            <article>
              <span>03</span><h3>Leaderboard</h3>
              <p>No player names or rankings are displayed because no verified leaderboard data is connected.</p>
            </article>
          </div>
          <div className="streak-boundary">
            <Award aria-hidden="true" size={20} />
            <p>This browser-only prototype creates no account, saves no streak, awards no achievement, and issues no certificate.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default StreakArenaPage
