import {
  ArrowRight,
  BookOpen,
  Handshake,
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

function CollegesPage() {
  usePageMetadata(
    'For Colleges | InteractUp',
    'Explore six college chapter partnership areas described on InteractUp’s official website; current availability is not verified here.',
  )

  return (
    <div className="engagement-page colleges-page">
      <section aria-labelledby="colleges-title" className="eng-hero colleges-hero">
        <div className="container colleges-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> FOR COLLEGES & INSTITUTIONS</p>
            <h1 id="colleges-title">Explore a college chapter partnership.</h1>
            <p className="eng-hero-lede">
              The official website describes campus competitions, research and
              development, live projects, internships, international
              delegation exposure, and campus immersion programs.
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
              <a className="eng-text-link" href="#college-possibilities">
                What collaboration can include <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>
          <Reveal className="colleges-hero-art">
            <EditorialPhoto
              className="colleges-hero-photo"
              image={visualStories.colleges}
              priority
            />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="college-benefits-title" className="college-benefits">
        <div className="container">
          <div className="eng-section-heading">
            <div>
              <p className="eng-section-index">01 / OFFICIAL-SITE PARTNERSHIP AREAS</p>
              <h2 id="college-benefits-title">Six areas to discuss and verify.</h2>
            </div>
            <p>
              These descriptions summarize themes published by InteractUp.
              This project does not confirm active programs, partners,
              schedules, eligibility, or outcomes.
            </p>
          </div>
          <div className="college-benefits-grid">
            {collegeChapterBenefits.map(({ icon: Icon, title, description }, index) => (
              <Reveal className="college-benefit" delay={index * 0.06} key={title}>
                <Icon aria-hidden="true" size={25} />
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="college-themes-title" className="college-themes" id="college-possibilities">
        <div className="container college-themes-grid">
          <div className="college-themes-intro">
            <p className="eng-section-index">02 / LIVE PROJECT DETAILS</p>
            <h2 id="college-themes-title">Review project track descriptions.</h2>
            <p>
            Project track names and descriptions are available in the
            pathway explorer. They are not confirmed openings.
            </p>
          </div>
          <div className="college-theme-list">
            {collegeChapterBenefits.slice(0, 4).map(({ title, description }, index) => (
              <article className="college-theme" key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowRight aria-hidden="true" size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="college-collab-title" className="college-collaboration">
        <div className="container college-collaboration-inner">
          <div aria-hidden="true" className="college-collab-symbol">
            <BookOpen size={35} />
            <span />
            <Handshake size={35} />
          </div>
          <Reveal>
            <p className="eng-section-index">03 / DISCUSS A COLLABORATION</p>
            <h2 id="college-collab-title">Confirm scope through official channels.</h2>
            <p>
              The public website provides these partnership themes, but this
              reimagining does not submit a partnership request or confirm that
              any specific program is available. The contact form only prepares
              a copyable draft.
            </p>
            <ButtonLink to="/contact">Prepare an enquiry draft</ButtonLink>
          </Reveal>
        </div>
      </section>

    </div>
  )
}

export default CollegesPage
