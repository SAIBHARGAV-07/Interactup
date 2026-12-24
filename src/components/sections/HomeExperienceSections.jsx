import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Handshake,
  Lightbulb,
  Network,
  Mic,
  Rocket,
  Trophy,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../common/ButtonLink.jsx'
import Reveal from '../common/Reveal.jsx'
import { officialLinks, updateDemo } from '../../data/officialContent.js'

const speakingSteps = [
  ['Choose a prompt', 'Pick a topic and give yourself a clear starting point.'],
  ['Speak for 30 seconds', 'Practice an opening, an idea, and a close in your own words.'],
  ['Reflect and repeat', 'Use your own self-assessment to choose one thing to work on.'],
]

const recognitionConcepts = [
  { icon: Trophy, title: 'Progression', description: 'A concept for tracking participation over time.' },
  { icon: Lightbulb, title: 'Achievements', description: 'Recognition concepts for practice and contribution.' },
  { icon: Handshake, title: 'Certificates', description: 'A future verification flow would require official data.' },
  { icon: UsersRound, title: 'Leaderboard', description: 'A ranking concept, with no live player records shown here.' },
]

function SpeakingExperienceSection() {
  return (
    <section aria-labelledby="speaking-experience-title" className="official-speaking-section" id="speaking">
      <div className="container official-speaking-layout">
        <Reveal className="official-speaking-copy">
          <p className="official-section-index">07 / PUBLIC SPEAKING EXPERIENCE</p>
          <span aria-hidden="true" className="official-speaking-mark"><Mic size={24} /></span>
          <h2 id="speaking-experience-title">The 30-Second Speaker Booth.</h2>
          <p>
            The official site introduces the Speaker Booth as a quick way to
            start speaking. This local practice experience offers a topic
            prompt, a 30-second timer, and self-reflection—without recording
            audio or generating automated diagnostics.
          </p>
          <ButtonLink to="/speakup">Try the speaking experience</ButtonLink>
        </Reveal>
        <Reveal className="official-speaking-workflow" delay={0.1}>
          <p className="official-overline">A SIMPLE PRACTICE LOOP</p>
          <ol>
            {speakingSteps.map(([title, description], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="official-content-note">
            No microphone access, speech recognition, or speech scoring is
            implemented in this reimagining.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function StreakArenaSection() {
  return (
    <section aria-labelledby="streak-arena-title" className="official-arena-section" id="streak-arena">
      <div className="container official-arena-layout">
        <Reveal className="official-arena-visual">
          <div
            aria-label="Illustrative arena pattern only; no player, certificate, or leaderboard data is connected."
            className="arena-pattern"
            role="img"
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((tile) => (
              <span className={`arena-tile arena-tile-${tile % 4}`} key={tile} />
            ))}
          </div>
          <span className="arena-visual-caption">CONCEPT PREVIEW · NO LIVE PLAYER DATA</span>
        </Reveal>
        <Reveal className="official-arena-copy" delay={0.1}>
          <p className="official-section-index">09 / STREAK ARENA & RECOGNITION</p>
          <h2 id="streak-arena-title">Make progress visible. Keep the records honest.</h2>
          <p>
            The official site describes a Streak Arena, progression, certificates,
            and leaderboard concepts. This reimagining introduces those ideas
            without displaying player names, results, verified certificates, or
            live rankings.
          </p>
          <div className="arena-concepts">
            {recognitionConcepts.map(({ description, icon: Icon, title }) => (
              <div className="arena-concept" key={title}>
                <Icon aria-hidden="true" size={18} />
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FindYourCirclePreview() {
  return (
    <section aria-labelledby="find-circle-title" className="official-circle-section" id="find-your-circle">
      <div className="container official-circle-layout">
        <Reveal>
          <p className="official-section-index">10 / FIND YOUR CIRCLE</p>
          <h2 id="find-circle-title">Start with what matters to you.</h2>
          <p>
            A short, local matching quiz can suggest ecosystems to explore
            based on your profile, priorities, and available time. It does not
            create an account, register you, or contact the community.
          </p>
        </Reveal>
        <Reveal className="circle-prompt-list" delay={0.08}>
          {[
            ['01', 'Your profile', 'Student, professional, or builder'],
            ['02', 'Your priority', 'Speaking, projects, leadership, or more'],
            ['03', 'Your weekly time', 'Choose the pace that works for you'],
          ].map(([number, title, description]) => (
            <div className="circle-prompt" key={number}>
              <span>{number}</span>
              <div><strong>{title}</strong><small>{description}</small></div>
              <ArrowRight aria-hidden="true" size={17} />
            </div>
          ))}
          <p className="official-content-note">Suggestions are local and illustrative; no live member matching is connected.</p>
        </Reveal>
      </div>
    </section>
  )
}

function StartupLaunchpadSection() {
  return (
    <section aria-labelledby="startup-launchpad-title" className="official-builder-section" id="startup-launchpad">
      <div className="container">
        <div className="official-builder-heading">
          <Reveal>
            <p className="official-section-index">11 / STARTUP LAUNCHPAD & MIND NUTRIENTS</p>
            <h2 id="startup-launchpad-title">Build ideas. Share what you learn.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              The official site describes peer learning and builder spaces.
              These overviews introduce those concepts without opening
              applications or implying that a session is currently active.
            </p>
          </Reveal>
        </div>
        <div className="official-builder-grid">
          <article className="official-builder-card">
            <span className="builder-card-icon"><Rocket aria-hidden="true" size={22} /></span>
            <p className="official-overline">BUILDERS LAUNCHPAD</p>
            <h3>Startup Launchpad</h3>
            <p>
              A concept for early-stage builders to exchange feedback, explore
              MVPs, and discuss co-founder skills or pitching ideas.
            </p>
          </article>
          <article className="official-builder-card builder-card-accent" id="mind-nutrients">
            <span className="builder-card-icon"><Brain aria-hidden="true" size={22} /></span>
            <p className="official-overline">PEER LEARNING</p>
            <h3>Mind Nutrients</h3>
            <p>
              A peer-learning concept described around teaching practical
              frameworks, AI topics, strategy, valuation, and other modern
              subjects.
            </p>
          </article>
          <article className="official-builder-card">
            <span className="builder-card-icon"><Network aria-hidden="true" size={22} /></span>
            <p className="official-overline">PERSONAL BRANDING</p>
            <h3>LinkedIn Portfolio Builder</h3>
            <p>
              Draft a short professional introduction from details you provide.
              The local tool does not connect to LinkedIn or publish content.
            </p>
            <Link className="official-text-link" to="/portfolio-builder">
              Open the local draft tool <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </article>
        </div>
        <p className="official-content-note">
          Current cohorts, invite criteria, and application links are not
          connected to this demonstration.
        </p>
      </div>
    </section>
  )
}

function CommunityUpdatesSection() {
  return (
    <section aria-labelledby="updates-title" className="official-updates-section" id="announcements">
      <div className="container official-updates-layout">
        <Reveal>
          <p className="official-section-index">12 / ANNOUNCEMENTS & COMMUNITY UPDATES</p>
          <h2 id="updates-title">Stay close to what’s happening.</h2>
          <p>
            Use the official channels for current announcements. This project
            does not have a live updates feed, event calendar, or open-slot data.
          </p>
          <a
            className="official-text-link"
            href={officialLinks.linkedin}
            rel="noreferrer"
            target="_blank"
          >
            Follow InteractUp on LinkedIn <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </Reveal>
        <Reveal className="official-update-demo" delay={0.08}>
          <span>{updateDemo.label}</span>
          <h3>{updateDemo.title}</h3>
          <p>{updateDemo.description}</p>
        </Reveal>
      </div>
    </section>
  )
}

function LeadershipSection() {
  return (
    <section aria-labelledby="leadership-title" className="official-leadership-section" id="leadership">
      <div className="container official-leadership-layout">
        <Reveal>
          <p className="official-section-index">13 / LEADERSHIP & GOVERNANCE</p>
          <h2 id="leadership-title">Leadership is a shared responsibility.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p>
            The official reference identifies a National Core Committee and
            describes student and alumni leadership. A current member directory,
            individual names, roles, and biographies have not been independently
            verified for this reimagining, so none are presented here.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export {
  CommunityUpdatesSection,
  FindYourCirclePreview,
  LeadershipSection,
  SpeakingExperienceSection,
  StartupLaunchpadSection,
  StreakArenaSection,
}
