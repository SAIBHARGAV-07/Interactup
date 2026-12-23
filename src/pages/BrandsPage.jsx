import {
  ArrowRight,
  Lightbulb,
  MessageCircle,
  Network,
  UsersRound,
} from 'lucide-react'
import ButtonLink from '../components/common/ButtonLink.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import './EngagementPages.css'

const brandPossibilities = [
  {
    icon: Lightbulb,
    title: 'Innovation challenges',
    description: 'Explore a question or challenge that invites thoughtful youth perspectives.',
  },
  {
    icon: UsersRound,
    title: 'Youth engagement',
    description: 'Consider ways to create respectful, meaningful opportunities to participate.',
  },
  {
    icon: MessageCircle,
    title: 'Knowledge-sharing',
    description: 'Bring relevant expertise into conversations where it can support learning.',
  },
]

const partnershipSteps = [
  ['Listen', 'Share the purpose and the audience you hope to engage.'],
  ['Shape', 'Explore an approach that is useful, respectful, and realistic.'],
  ['Discuss', 'Connect with InteractUp to consider possible next steps.'],
]

function BrandsPage() {
  usePageMetadata(
    'For Brands | InteractUp',
    'Explore thoughtful ways for brands and organizations to engage with young people through collaboration and knowledge sharing.',
  )

  return (
    <div className="engagement-page brands-page">
      <section aria-labelledby="brands-title" className="eng-hero brands-hero">
        <div className="container brands-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> FOR BRANDS & ORGANIZATIONS</p>
            <h1 id="brands-title">Connect your brand with the next generation of thinkers.</h1>
            <p className="eng-hero-lede">
              Explore thoughtful ways to exchange knowledge, invite
              participation, and engage with young people around ideas that matter.
            </p>
            <div className="eng-hero-actions">
              <ButtonLink to="/contact">Start a conversation</ButtonLink>
              <a className="eng-text-link" href="#brand-possibilities">
                Explore possibilities <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>
          <div aria-hidden="true" className="brands-hero-art">
            <div className="brands-art-word">IDEAS<br /><span>MEET</span><br />PEOPLE</div>
            <span className="brands-art-line line-a" />
            <span className="brands-art-line line-b" />
            <span className="brands-art-point point-a" />
            <span className="brands-art-point point-b" />
            <span className="brands-art-point point-c" />
          </div>
        </div>
      </section>

      <section aria-labelledby="brands-why-title" className="brands-why">
        <div className="container brands-why-grid">
          <div>
            <p className="eng-section-index">01 / WHY CONNECT</p>
            <h2 id="brands-why-title">The next generation brings questions worth hearing.</h2>
          </div>
          <div>
            <p>
              Young people bring fresh perspectives, curiosity, and lived
              experience. Meaningful engagement starts by listening and making
              participation valuable for everyone involved—not by assuming
              reach, outcomes, or endorsement.
            </p>
            <a className="eng-text-link" href="#brand-possibilities">
              Ways to take part <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="brand-possibilities-title" className="brand-possibilities" id="brand-possibilities">
        <div className="container">
          <div className="eng-section-heading">
            <div>
              <p className="eng-section-index">02 / COLLABORATION POSSIBILITIES</p>
              <h2 id="brand-possibilities-title">Make participation meaningful.</h2>
            </div>
            <p>Possible formats depend on shared goals and a clear, mutually agreed scope.</p>
          </div>
          <div className="brand-possibility-grid">
            {brandPossibilities.map(({ icon: Icon, title, description }, index) => (
              <Reveal className="brand-possibility" delay={index * 0.06} key={title}>
                <span className="brand-possibility-index">0{index + 1}</span>
                <span className="brand-possibility-icon"><Icon aria-hidden="true" size={23} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
          <p className="brand-authenticity-note">
            These are collaboration ideas, not confirmed partnerships, sponsor
            packages, scheduled events, or endorsements.
          </p>
        </div>
      </section>

      <section aria-labelledby="brand-process-title" className="brand-process">
        <div className="container brand-process-grid">
          <Reveal className="brand-process-intro">
            <p className="eng-section-index">03 / A THOUGHTFUL PROCESS</p>
            <h2 id="brand-process-title">Start with a conversation, not a package.</h2>
            <p>
              There are no pre-set sponsorship packages or promised
              placements. The first step is to understand the purpose and
              explore whether a relevant collaboration makes sense.
            </p>
            <ButtonLink to="/contact">Discuss a collaboration</ButtonLink>
          </Reveal>
          <ol className="brand-process-steps">
            {partnershipSteps.map(([title, description], index) => (
              <li key={title}>
                <span className="brand-step-number">0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="eng-closing-band">
        <div className="container eng-closing-content">
          <Network aria-hidden="true" size={28} />
          <div>
            <p className="eng-eyebrow">LET'S EXPLORE A SHARED PURPOSE</p>
            <h2>Bring a good question to the table.</h2>
          </div>
          <ButtonLink to="/contact">Contact InteractUp</ButtonLink>
        </div>
      </section>
    </div>
  )
}

export default BrandsPage
