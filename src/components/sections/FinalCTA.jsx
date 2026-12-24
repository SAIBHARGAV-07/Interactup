import { ArrowUpRight, UsersRound } from 'lucide-react'
import Reveal from '../common/Reveal.jsx'
import { officialLinks } from '../../data/officialContent.js'

function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-title" className="final-cta">
      <div aria-hidden="true" className="cta-light cta-light-one" />
      <div aria-hidden="true" className="cta-light cta-light-two" />
      <Reveal className="container final-cta-inner">
        <span className="cta-icon">
          <UsersRound aria-hidden="true" size={22} />
        </span>
        <p className="section-index section-index-light">YOUR NEXT CONVERSATION STARTS HERE</p>
        <h2 id="final-cta-title">
          Speak up.
          <br />
          <span>Find your circle.</span>
        </h2>
        <p className="final-cta-copy">
          Practice public speaking, explore InteractUp’s ecosystems, and connect
          with the official community through its published channels.
        </p>
        <div className="final-cta-actions">
          <a className="cta-secondary" href={officialLinks.whatsappCommunity} rel="noreferrer" target="_blank">
            Join Official WhatsApp
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default FinalCTA
