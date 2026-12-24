import {
  ArrowRight,
} from 'lucide-react'
import ButtonLink from '../components/common/ButtonLink.jsx'
import EditorialPhoto from '../components/common/EditorialPhoto.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { visualStories } from '../data/photography.js'
import {
  liveProjectTracks,
  officialLinks,
} from '../data/officialContent.js'
import './EngagementPages.css'

const brandPossibilities = liveProjectTracks.filter(({ id }) =>
  ['market-youth-research', 'campus-activation', 'corporate-collaborations'].includes(id),
)

const partnershipSteps = [
  ['Listen', 'Share the purpose and the audience you hope to engage.'],
  ['Shape', 'Explore an approach that is useful, respectful, and realistic.'],
  ['Discuss', 'Connect with InteractUp to consider possible next steps.'],
]

function BrandsPage() {
  usePageMetadata(
    'For Brands | InteractUp',
    'Explore corporate collaboration and related project themes described on InteractUp’s official website; no partner or active project is verified here.',
  )

  return (
    <div className="engagement-page brands-page">
      <section aria-labelledby="brands-title" className="eng-hero brands-hero">
        <div className="container brands-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> FOR BRANDS & ORGANIZATIONS</p>
            <h1 id="brands-title">Explore corporate collaboration pathways.</h1>
            <p className="eng-hero-lede">
              The official website describes corporate collaborations and
              student-facing project tracks. Current partners, briefs, and
              availability are not verified by this reimagining.
            </p>
            <div className="eng-hero-actions">
              <a
                className="button-link"
                href={officialLinks.whatsappContact}
                rel="noreferrer"
                target="_blank"
              >
                Contact via WhatsApp
              </a>
              <a className="eng-text-link" href="#brand-possibilities">
                Explore possibilities <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>
          <Reveal className="brands-hero-art">
            <EditorialPhoto
              className="brands-hero-photo"
              image={visualStories.brands}
              priority
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="brands-why-title" className="brands-why">
        <div className="container brands-why-grid">
          <div>
            <p className="eng-section-index">01 / WHY CONNECT</p>
            <h2 id="brands-why-title">Student-facing work, described without unverified claims.</h2>
          </div>
          <div>
            <p>
              These themes are summaries of the public website’s descriptions.
              They do not indicate a confirmed brand relationship, endorsement,
              audience reach, campaign, or outcome.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="brand-possibilities-title" className="brand-possibilities" id="brand-possibilities">
        <div className="container">
          <div className="eng-section-heading">
            <div>
              <p className="eng-section-index">02 / RELATED PROJECT TRACKS</p>
              <h2 id="brand-possibilities-title">Themes the official site describes.</h2>
            </div>
            <p>Confirm current briefs and scope directly with InteractUp.</p>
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
            No partnership, sponsor package, scheduled event, or endorsement is
            represented here.
          </p>
        </div>
      </section>

      <section aria-labelledby="brand-process-title" className="brand-process">
        <div className="container brand-process-grid">
          <Reveal className="brand-process-intro">
            <p className="eng-section-index">03 / BEFORE COLLABORATING</p>
            <h2 id="brand-process-title">Verify the details before proceeding.</h2>
            <p>
              This project does not take partnership applications. Use the
              official contact pathway for current information; the contact
              form here only creates a copyable draft.
            </p>
            <ButtonLink to="/contact">Prepare an enquiry draft</ButtonLink>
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

    </div>
  )
}

export default BrandsPage
