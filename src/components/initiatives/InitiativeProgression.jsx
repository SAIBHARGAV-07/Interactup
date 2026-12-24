import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../common/Reveal.jsx'
import { initiativeStages } from '../../data/initiativesContent.js'

function InitiativeProgression() {
  const [activeStage, setActiveStage] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const currentStage = initiativeStages[activeStage]

  return (
    <section
      aria-labelledby="initiative-progression-title"
      className="initiative-progression"
    >
      <div className="container">
        <Reveal className="initiative-progression-heading">
          <p className="initiative-section-index initiative-index-light">
            04 / A CONCEPTUAL JOURNEY
          </p>
          <h2 id="initiative-progression-title">
            Explore a possible
            <br />
            <span>path through the ecosystem.</span>
          </h2>
          <p>
            This local interactive sequence is a design concept, not an
            official program process or required member journey.
          </p>
        </Reveal>

        <div
          aria-label="From idea to impact stages"
          className="initiative-timeline"
          role="group"
        >
          {initiativeStages.map(({ number, title }, index) => (
            <button
              aria-controls="initiative-stage-detail"
              aria-pressed={activeStage === index}
              className={`initiative-timeline-step${activeStage === index ? ' is-active' : ''}`}
              key={number}
              onClick={() => setActiveStage(index)}
              type="button"
            >
              <span className="initiative-timeline-marker">
                <span>{number}</span>
              </span>
              <span className="initiative-timeline-title">{title}</span>
            </button>
          ))}
        </div>

        <motion.div
          aria-live="polite"
          className="initiative-stage-detail"
          id="initiative-stage-detail"
          key={currentStage.number}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 9 }}
          role="status"
          transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="initiative-stage-detail-number">
            STAGE {currentStage.number}
          </span>
          <h3>{currentStage.title}</h3>
          <p>{currentStage.detail}</p>
        </motion.div>
        <p className="initiative-progression-note">
          This is a conceptual progression, not a required sequence or a
          guarantee of outcomes.
        </p>
      </div>
    </section>
  )
}

export default InitiativeProgression
