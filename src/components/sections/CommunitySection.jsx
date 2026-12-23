import { ArrowUpRight, Building2, GraduationCap, UserRound, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../common/Reveal.jsx'

const communityGroups = [
  { className: 'community-students', icon: GraduationCap, label: 'Students' },
  {
    className: 'community-professionals',
    icon: UserRound,
    label: 'Young professionals',
  },
  { className: 'community-colleges', icon: Building2, label: 'Colleges' },
  {
    className: 'community-organizations',
    icon: UsersRound,
    label: 'Organizations',
  },
]

function CommunitySection() {
  return (
    <section
      aria-labelledby="community-title"
      className="community-section"
      id="community"
    >
      <div className="container community-layout">
        <Reveal className="community-copy">
          <p className="section-index">04 / BETTER, TOGETHER</p>
          <h2 id="community-title">
            Different voices.
            <br />
            <span>Shared possibility.</span>
          </h2>
          <p>
            When students, young professionals, colleges, and organizations
            connect, fresh perspectives can travel further. InteractUp is a
            place to start those conversations.
          </p>
          <div className="community-links">
            <Link className="inline-arrow-link" to="/community">
              Meet the community
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <Link className="inline-arrow-link" to="/campus-connect">
              Campus Connect
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </Reveal>
        <Reveal className="community-visual-wrap" delay={0.12}>
          <div
            aria-label="A visual map showing students, young professionals, colleges, and organizations connected through InteractUp"
            className="community-visual"
            role="img"
          >
            <svg
              aria-hidden="true"
              className="community-lines"
              fill="none"
              viewBox="0 0 500 400"
            >
              <path d="M250 199 118 92M250 199 382 92M250 199 118 308M250 199 382 308M118 92 382 308M382 92 118 308" />
            </svg>
            <div className="community-center">
              <span>InteractUp</span>
              <small>connection point</small>
            </div>
            {communityGroups.map(({ className, icon: Icon, label }) => (
              <div className={`community-node ${className}`} key={label}>
                <span className="community-node-icon">
                  <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
                </span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CommunitySection
