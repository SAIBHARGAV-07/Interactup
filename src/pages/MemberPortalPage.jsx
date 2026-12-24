import { ArrowUpRight, LockKeyhole, UserRound } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { officialReferenceUrl } from '../data/officialContent.js'

function MemberPortalPage() {
  usePageMetadata(
    'Member Portal | InteractUp',
    'A transparent member portal information page. Authentication, member data, and portal services are not implemented.',
  )

  return (
    <div className="feature-page access-page member-portal-page">
      <section className="access-hero">
        <div className="container access-hero-layout">
          <div className="access-emblem"><UserRound aria-hidden="true" size={28} /></div>
          <p className="feature-eyebrow">MEMBER PORTAL / SERVICE BOUNDARY</p>
          <h1>A member space needs a real, secure foundation.</h1>
          <p>
            The reference website presents a Member Portal concept. This
            reimagining does not authenticate users or access member records,
            so it intentionally does not offer a fake sign-in form.
          </p>
        </div>
      </section>
      <section className="access-content">
        <div className="container access-content-layout">
          <div>
            <p className="feature-kicker">WHAT A LIVE PORTAL REQUIRES</p>
            <h2>Identity, privacy, and official data.</h2>
          </div>
          <ul className="access-requirements">
            <li><span>01</span><div><strong>Secure authentication</strong><p>Verified identity and account recovery managed by an authorized service.</p></div></li>
            <li><span>02</span><div><strong>Member data controls</strong><p>Clear consent, access policies, and privacy protections for personal records.</p></div></li>
            <li><span>03</span><div><strong>Official integration</strong><p>Current member, activity, and certificate information supplied by InteractUp systems.</p></div></li>
          </ul>
        </div>
        <div className="container access-note">
          <LockKeyhole aria-hidden="true" size={18} />
          <p>No registration, login, account creation, or personal data storage is implemented on this page.</p>
          <a className="feature-text-link" href={officialReferenceUrl} rel="noreferrer" target="_blank">
            Visit the official reference <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default MemberPortalPage
