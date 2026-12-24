import {
  ArrowRight,
} from 'lucide-react'
import ButtonLink from '../components/common/ButtonLink.jsx'
import EditorialPhoto from '../components/common/EditorialPhoto.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { visualStories } from '../data/photography.js'
import {
  collegeChapterBenefits,
  officialLinks,
} from '../data/officialContent.js'
import './EngagementPages.css'

const campusSteps = [
  'Review the six partnership areas described on this page.',
  'Confirm current availability, terms, and requirements through an official channel.',
  'Use the contact page to prepare a draft, or contact InteractUp through its official WhatsApp link.',
]

const campusFaqs = [
  {
    question: 'Are campus chapters currently open?',
    answer: 'This reimagined website cannot confirm current openings, schedules, or chapter requirements. Check with InteractUp through an official channel.',
  },
  {
    question: 'Does my college need to be an existing partner?',
    answer: 'This project does not verify participating colleges or current partnerships. Confirm any relationship directly with InteractUp.',
  },
  {
    question: 'What should I include when I get in touch?',
    answer: 'The contact page prepares a copyable enquiry summary only; it does not send a message. You can also use the verified official WhatsApp contact link.',
  },
]

function CampusConnectPage() {
  usePageMetadata(
    'Campus Connect | InteractUp',
    'Explore the six college chapter partnership areas described on InteractUp’s official website. Current availability is not verified here.',
  )

  return (
    <div className="engagement-page campus-page">
      <section aria-labelledby="campus-title" className="eng-hero campus-hero">
        <div className="container campus-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> CAMPUS CONNECT</p>
            <h1 id="campus-title">Explore the college chapter partnership.</h1>
            <p className="eng-hero-lede">
              InteractUp’s official website describes campus competitions,
              research and development, live projects, internships,
              international delegation exposure, and campus immersion.
            </p>
            <div className="eng-hero-actions">
              <a className="eng-text-link" href="#campus-ways">
                See how it could work <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>
          <Reveal className="campus-hero-art">
            <EditorialPhoto
              className="campus-hero-photo"
              image={visualStories.campus}
              priority
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="campus-why-title" className="campus-why">
        <div className="container campus-why-grid">
          <Reveal>
            <p className="eng-section-index">01 / WHY CAMPUS CONNECT</p>
            <h2 id="campus-why-title">Six areas, subject to official confirmation.</h2>
          </Reveal>
          <p>
            The areas below summarize descriptions published by the official
            website. This project does not confirm active chapters, participating
            colleges, internships, projects, or other current openings.
          </p>
        </div>
      </section>

      <section aria-labelledby="campus-ways-title" className="campus-ways" id="campus-ways">
        <div className="container">
          <div className="eng-section-heading">
            <div>
              <p className="eng-section-index">02 / COLLEGE PARTNERSHIP AREAS</p>
              <h2 id="campus-ways-title">What the official site describes.</h2>
            </div>
            <p>Verify details and availability directly with InteractUp before making plans.</p>
          </div>
          <div className="campus-ways-grid">
            {collegeChapterBenefits.map(({ icon: Icon, title, description }, index) => (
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
            <p className="eng-section-index">03 / CAMPUS CHAPTER CONCEPT</p>
            <h2 id="campus-representative-title">A local point of connection.</h2>
            <p>
              This editorial concept illustrates how a campus community might
              connect with the areas above. It is not a confirmed representative
              role, ambassador program, or recruitment opening.
            </p>
            <ButtonLink to="/contact">Prepare an enquiry draft</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="campus-steps-title" className="campus-steps-section">
        <div className="container campus-steps-grid">
          <div>
            <p className="eng-section-index">04 / VERIFY BEFORE PARTICIPATING</p>
            <h2 id="campus-steps-title">Use official channels for current details.</h2>
            <a
              className="button-link"
              href={officialLinks.whatsappContact}
              rel="noreferrer"
              target="_blank"
            >
              Contact via WhatsApp
            </a>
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

    </div>
  )
}

export default CampusConnectPage
