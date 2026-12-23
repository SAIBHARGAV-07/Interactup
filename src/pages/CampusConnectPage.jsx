import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Network,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ButtonLink from '../components/common/ButtonLink.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import './EngagementPages.css'

const campusWays = [
  {
    icon: UsersRound,
    title: 'Bring people together',
    description: 'Create space for students to exchange perspectives and find shared interests.',
  },
  {
    icon: Lightbulb,
    title: 'Explore ideas',
    description: 'Introduce students to themes in innovation, entrepreneurship, and problem-solving.',
  },
  {
    icon: BookOpen,
    title: 'Share learning',
    description: 'Connect campus conversations with opportunities to learn, lead, and collaborate.',
  },
]

const campusSteps = [
  'Share a little about your campus or student community.',
  'Tell us what kinds of opportunities or collaboration interest you.',
  'Start a conversation with the InteractUp team through the contact page.',
]

const campusFaqs = [
  {
    question: 'Is Campus Connect a confirmed ambassador recruitment program?',
    answer: 'No. The campus representative idea is an engagement pathway to explore, not a confirmed recruitment opening or formal program.',
  },
  {
    question: 'Does my college need to be an existing partner?',
    answer: 'No partner list or existing campus participation is being claimed here. Use the contact page to express interest and begin a conversation.',
  },
  {
    question: 'What should I include when I get in touch?',
    answer: 'A short introduction, your connection to the campus community, and the kind of student engagement you would like to explore are helpful starting points.',
  },
]

function CampusConnectPage() {
  usePageMetadata(
    'Campus Connect | InteractUp',
    'Explore ways campus communities can connect with InteractUp around shared learning, participation, and youth opportunities.',
  )

  return (
    <div className="engagement-page campus-page">
      <section aria-labelledby="campus-title" className="eng-hero campus-hero">
        <div className="container campus-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> CAMPUS CONNECT</p>
            <h1 id="campus-title">Bring opportunities closer to campus.</h1>
            <p className="eng-hero-lede">
              A starting point for colleges and student communities to explore
              shared learning, meaningful participation, and new connections.
            </p>
            <div className="eng-hero-actions">
              <ButtonLink to="/contact">Express interest</ButtonLink>
              <a className="eng-text-link" href="#campus-ways">
                See how it could work <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>
          <div aria-hidden="true" className="campus-hero-art">
            <div className="campus-art-center"><GraduationCap size={38} /></div>
            <span className="campus-node campus-node-one"><UsersRound size={20} /></span>
            <span className="campus-node campus-node-two"><Lightbulb size={20} /></span>
            <span className="campus-node campus-node-three"><Network size={20} /></span>
            <span className="campus-art-note">A CAMPUS, CONNECTED BY IDEAS</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="campus-why-title" className="campus-why">
        <div className="container campus-why-grid">
          <Reveal>
            <p className="eng-section-index">01 / WHY CAMPUS CONNECT</p>
            <h2 id="campus-why-title">Make the next possibility easier to find.</h2>
          </Reveal>
          <p>
            Students already bring questions, interests, and ambition to
            campus. Campus Connect is a way to explore how those ideas can meet
            relevant opportunities and supportive communities—without
            promising outcomes or assuming a one-size-fits-all model.
          </p>
        </div>
      </section>

      <section aria-labelledby="campus-ways-title" className="campus-ways" id="campus-ways">
        <div className="container">
          <div className="eng-section-heading">
            <div>
              <p className="eng-section-index">02 / WAYS TO PARTICIPATE</p>
              <h2 id="campus-ways-title">Start with what your community needs.</h2>
            </div>
            <p>Flexible pathways can start with one conversation and grow from shared interests.</p>
          </div>
          <div className="campus-ways-grid">
            {campusWays.map(({ icon: Icon, title, description }, index) => (
              <Reveal className="campus-way" delay={index * 0.06} key={title}>
                <span className="campus-way-icon"><Icon aria-hidden="true" size={23} /></span>
                <span className="campus-way-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="campus-representative-title" className="campus-representative">
        <div className="container campus-representative-grid">
          <div className="campus-representative-art" aria-hidden="true">
            <span className="campus-rep-mark">C</span>
            <span className="campus-rep-caption">A CONNECTION POINT</span>
          </div>
          <Reveal className="campus-representative-copy">
            <p className="eng-section-index">03 / A CAMPUS REPRESENTATIVE</p>
            <h2 id="campus-representative-title">A connector can help ideas travel.</h2>
            <p>
              A student or campus representative could help share relevant
              information, bring interested peers together, and surface local
              perspectives. This is an engagement concept—not a confirmed
              ambassador program, role, or recruitment opening.
            </p>
            <ButtonLink to="/contact">Talk with us</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="campus-steps-title" className="campus-steps-section">
        <div className="container campus-steps-grid">
          <div>
            <p className="eng-section-index">04 / EXPRESS INTEREST</p>
            <h2 id="campus-steps-title">A conversation can be the first step.</h2>
            <ButtonLink to="/contact">Start an enquiry</ButtonLink>
          </div>
          <ol className="campus-steps">
            {campusSteps.map((step, index) => (
              <li key={step}>
                <span>0{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="campus-faq-title" className="campus-faq-section">
        <div className="container campus-faq-grid">
          <div>
            <p className="eng-section-index">05 / QUESTIONS</p>
            <h2 id="campus-faq-title">A few things to know.</h2>
          </div>
          <div className="campus-faq-list">
            {campusFaqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="eng-closing-band">
        <div className="container eng-closing-content">
          <GraduationCap aria-hidden="true" size={28} />
          <div>
            <p className="eng-eyebrow">LET'S EXPLORE WHAT'S POSSIBLE</p>
            <h2>Bring your campus into the conversation.</h2>
          </div>
          <div className="eng-closing-actions">
            <ButtonLink to="/contact">Contact InteractUp</ButtonLink>
            <Link className="eng-inverse-link" to="/colleges">For colleges <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CampusConnectPage
