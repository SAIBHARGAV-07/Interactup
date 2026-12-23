import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../common/Reveal.jsx'
import { communityJourney } from '../../data/communityContent.js'

function CommunityJourney() {
  const [activeStep, setActiveStep] = useState(0)
  const shouldReduceMotion = useReducedMotion()
  const currentStep = communityJourney[activeStep]

  return (
    <section
      aria-labelledby="community-journey-title"
      className="community-journey"
    >
      <div className="container">
        <Reveal className="community-journey-heading">
          <p className="community-section-index">04 / A POSSIBLE JOURNEY</p>
          <h2 id="community-journey-title">
            Connection is a journey,
            <br />
            <span>not a checklist.</span>
          </h2>
          <p>
            Select a stage to explore one way a community experience might
            unfold. Your path can move at its own pace.
          </p>
        </Reveal>

        <div
          aria-label="Community journey stages"
          className="community-journey-steps"
          role="group"
        >
          {communityJourney.map(({ icon: Icon, number, title }, index) => (
            <button
              aria-controls="community-journey-detail"
              aria-pressed={activeStep === index}
              className={`community-journey-step${activeStep === index ? ' is-active' : ''}`}
              key={number}
              onClick={() => setActiveStep(index)}
              type="button"
            >
              <span className="journey-step-marker">
                <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
              </span>
              <span className="journey-step-number">{number}</span>
              <span className="journey-step-title">{title}</span>
            </button>
          ))}
        </div>

        <motion.div
          aria-live="polite"
          className="community-journey-detail"
          id="community-journey-detail"
          key={currentStep.number}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          role="status"
          transition={{ duration: shouldReduceMotion ? 0 : 0.24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="journey-detail-index">
            STEP {currentStep.number}
          </span>
          <h3>{currentStep.title}</h3>
          <p>{currentStep.detail}</p>
        </motion.div>
        <p className="community-journey-note">
          This is a conceptual progression, not a promise of specific events
          or services.
        </p>
      </div>
    </section>
  )
}

export default CommunityJourney
