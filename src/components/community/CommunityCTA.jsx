import { ArrowUpRight, UsersRound } from 'lucide-react'
import Reveal from '../common/Reveal.jsx'
import { officialLinks } from '../../data/officialContent.js'

function CommunityCTA() {
  return (
    <section
      aria-labelledby="community-cta-title"
      className="community-cta"
    >
      <span aria-hidden="true" className="community-cta-orbit cta-orbit-one" />
      <span aria-hidden="true" className="community-cta-orbit cta-orbit-two" />
      <Reveal className="container community-cta-inner">
        <span aria-hidden="true" className="community-cta-icon">
          <UsersRound size={23} strokeWidth={1.8} />
        </span>
        <p className="community-section-index community-index-light">
          PRACTICE, EXPLORE, CONNECT
        </p>
        <h2 id="community-cta-title">
          Bring your voice.
          <br />
          <span>Find your circle.</span>
        </h2>
        <p className="community-cta-description">
          Visit an official InteractUp channel for current community
          information. This link opens WhatsApp; it does not register you.
        </p>
        <div className="community-cta-actions">
          <a
            className="community-cta-secondary"
            href={officialLinks.whatsappCommunity}
            rel="noreferrer"
            target="_blank"
          >
            Official WhatsApp community
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default CommunityCTA
