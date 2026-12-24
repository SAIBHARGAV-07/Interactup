import { ArrowUpRight, LockKeyhole, Shield } from 'lucide-react'
import usePageMetadata from '../hooks/usePageMetadata.js'
import { officialReferenceUrl } from '../data/officialContent.js'

function AdminConsolePage() {
  usePageMetadata(
    'Admin Console | InteractUp',
    'An information page explaining the secure authorization and backend requirements for an official admin console. No admin controls are implemented.',
  )

  return (
    <div className="feature-page access-page admin-console-page">
      <section className="access-hero">
        <div className="container access-hero-layout">
          <div className="access-emblem"><Shield aria-hidden="true" size={27} /></div>
          <p className="feature-eyebrow">ADMIN CONSOLE / AUTHORIZATION BOUNDARY</p>
          <h1>Administrative access belongs behind verified controls.</h1>
          <p>
            The reference website names an Admin Console. This project has no
            official admin authorization, backend, or publishing integration,
            so it provides no admin login or controls.
          </p>
        </div>
      </section>
      <section className="access-content">
        <div className="container access-content-layout">
          <div>
            <p className="feature-kicker">NOT A WORKING CONSOLE</p>
            <h2>Publishing needs explicit authority.</h2>
          </div>
          <div className="admin-boundary">
            <LockKeyhole aria-hidden="true" size={24} />
            <p>
              Managing members, announcements, applications, or certificates
              would require a secure service, role-based permissions, audit
              trails, and explicit authorization from InteractUp. None of those
              services are connected to this frontend.
            </p>
            <a className="feature-text-link" href={officialReferenceUrl} rel="noreferrer" target="_blank">
              Open the official reference <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AdminConsolePage
