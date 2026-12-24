import { ArrowUpRight, Crown, ShieldCheck } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { officialReferenceUrl } from '../data/officialContent.js'

function LeadershipPage() {
  usePageMetadata(
    'Leadership & Governance | InteractUp',
    'A transparent overview of leadership information available for this reimagining. No unverified people, roles, or biographies are included.',
  )

  return (
    <div className="feature-page leadership-page">
      <section className="leadership-hero">
        <div className="container leadership-hero-layout">
          <div>
            <p className="feature-eyebrow"><Crown aria-hidden="true" size={16} /> LEADERSHIP / GOVERNANCE</p>
            <h1>Good governance starts with clear, current information.</h1>
            <p>
              The public reference describes a National Core Committee and
              student and alumni leadership. This reimagining does not publish
              names or biographies without a current, verifiable roster.
            </p>
          </div>
          <div className="leadership-seal" aria-hidden="true">
            <span>INTERACTUP</span><strong>LEAD</strong><small>WITH CARE</small>
          </div>
        </div>
      </section>
      <section className="leadership-content">
        <div className="container leadership-content-layout">
          <div className="leadership-statement">
            <p className="feature-kicker">A RESPONSIBLE DIRECTORY</p>
            <h2>People deserve accurate representation.</h2>
          </div>
          <div className="leadership-detail">
            <ShieldCheck aria-hidden="true" size={22} />
            <p>
              Before a leadership directory can be published, the current
              committee, titles, permissions, and biographies need confirmation
              from InteractUp. No individual profiles, photographs, or claims
              are invented here.
            </p>
            <a className="feature-text-link" href={officialReferenceUrl} rel="noreferrer" target="_blank">
              Check the official reference <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LeadershipPage
