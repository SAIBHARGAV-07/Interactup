import { Brain, Rocket } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'

function BuilderLabPage() {
  usePageMetadata(
    'Startup Launchpad & Mind Nutrients | InteractUp',
    'An informational overview of the Startup Launchpad and Mind Nutrients concepts named on the InteractUp reference website.',
  )

  return (
    <div className="feature-page builder-lab-page">
      <section className="feature-hero builder-lab-hero">
        <div className="container feature-hero-layout">
          <div className="feature-hero-copy">
            <p className="feature-eyebrow">IDEAS / PRACTICE / EXCHANGE</p>
            <h1>Build with curiosity. Learn in company.</h1>
            <p>
              The official InteractUp website names spaces for founders,
              builders, and peer learning. This page presents those themes as
              information—not as a promise of an active cohort, session, or
              application.
            </p>
          </div>
          <div className="builder-lab-index">
            <span>01</span><span>STARTUP LAUNCHPAD</span>
            <span>02</span><span>MIND NUTRIENTS</span>
            <span>03</span><span>BLUEPRINT SYNDICATE</span>
          </div>
        </div>
      </section>

      <section className="builder-lab-entries">
        <article className="builder-lab-entry" id="startup-launchpad">
          <div className="builder-lab-entry-number">01</div>
          <div className="builder-lab-entry-heading">
            <Rocket aria-hidden="true" size={24} />
            <p className="feature-kicker">STARTUP LAUNCHPAD</p>
            <h2>A space for people turning ideas into questions.</h2>
          </div>
          <div className="builder-lab-entry-copy">
            <p>
              The reference describes startup exposure, founder meetups,
              pitching opportunities, and discussion among builders. Here,
              those are presented as ecosystem themes; no current program,
              selection process, or application is represented.
            </p>
          </div>
        </article>
        <article className="builder-lab-entry" id="mind-nutrients">
          <div className="builder-lab-entry-number">02</div>
          <div className="builder-lab-entry-heading">
            <Brain aria-hidden="true" size={24} />
            <p className="feature-kicker">MIND NUTRIENTS</p>
            <h2>Share practical ideas, frameworks, and perspectives.</h2>
          </div>
          <div className="builder-lab-entry-copy">
            <p>
              Mind Nutrients is described on the official website as peer
              learning around practical frameworks and subjects such as AI,
              strategy, and business concepts. Current sessions and schedules
              are not verified by this project.
            </p>
          </div>
        </article>
        <article className="builder-lab-entry" id="blueprint-syndicate">
          <div className="builder-lab-entry-number">03</div>
          <div className="builder-lab-entry-heading">
            <span aria-hidden="true" className="builder-blueprint-mark">B</span>
            <p className="feature-kicker">BLUEPRINT SYNDICATE</p>
            <h2>Explore how an idea can take shape.</h2>
          </div>
          <div className="builder-lab-entry-copy">
            <p>
              The ecosystem description centers on business models,
              prototyping, and testing ideas. This overview is informational
              and does not provide a workspace or store project data.
            </p>
          </div>
        </article>
      </section>
      <section className="feature-disclaimer">
        <div className="container">
          <p><strong>Availability note</strong> · Confirm current programs and participation pathways through InteractUp’s official channels.</p>
        </div>
      </section>
    </div>
  )
}

export default BuilderLabPage
