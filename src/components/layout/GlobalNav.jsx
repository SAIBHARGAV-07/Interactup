import { useEffect, useRef, useState } from 'react'
import {
  Archive,
  Briefcase,
  Building2,
  Crown,
  GraduationCap,
  Home,
  Info,
  Mail,
  Menu,
  Mic,
  Network,
  Rocket,
  Shield,
  Sparkles,
  Trophy,
  Users,
  UserRound,
  X,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import BrandLogo from '../common/BrandLogo.jsx'

const linkGroups = [
  {
    label: 'The community',
    links: [
      { to: '/', label: 'Home', icon: Home },
      { to: '/about', label: 'About InteractUp', icon: Info },
      { to: '/community', label: 'Community', icon: Users },
      { to: '/community-archive', label: 'Live Archive preview', icon: Archive },
    ],
  },
  {
    label: 'Explore & practice',
    links: [
      { to: '/initiatives', label: 'Ecosystems', icon: Network },
      { to: '/live-projects', label: 'Live Projects', icon: Briefcase },
      { to: '/journey', label: 'Find Your Circle', icon: Sparkles },
      { to: '/speakup', label: 'Speaking practice', icon: Mic },
      { to: '/streak-arena', label: 'Streak Arena demo', icon: Trophy },
    ],
  },
  {
    label: 'Build & partner',
    links: [
      { to: '/builder-lab', label: 'Startup Launchpad', icon: Rocket },
      { to: '/portfolio-builder', label: 'LinkedIn Portfolio Builder', icon: Network },
      { to: '/campus-connect', label: 'Campus Connect', icon: GraduationCap },
      { to: '/colleges', label: 'For Colleges', icon: Building2 },
      { to: '/brands', label: 'For Brands', icon: Sparkles },
    ],
  },
  {
    label: 'Leadership & access',
    links: [
      { to: '/leadership', label: 'Leadership', icon: Crown },
      { to: '/member-portal', label: 'Member Portal', icon: UserRound },
      { to: '/admin-console', label: 'Admin Console', icon: Shield },
      { to: '/contact', label: 'Contact', icon: Mail },
    ],
  },
]

function GlobalNav() {
  const [openLocationKey, setOpenLocationKey] = useState(null)
  const location = useLocation()
  const menuOpen = openLocationKey === location.key
  const menuButtonRef = useRef(null)
  const firstLinkRef = useRef(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const appMain = document.querySelector('.app-main-column')
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      appMain?.setAttribute('inert', '')
      firstLinkRef.current?.focus()
    } else {
      document.body.style.overflow = ''
      appMain?.removeAttribute('inert')
      if (wasOpen.current) menuButtonRef.current?.focus()
    }
    wasOpen.current = menuOpen

    return () => {
      document.body.style.overflow = ''
      appMain?.removeAttribute('inert')
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpenLocationKey(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function closeMenu() {
    setOpenLocationKey(null)
  }

  return (
    <>
      <div className="mobile-topbar">
        <button
          aria-controls="primary-sidebar"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="mobile-menu-toggle"
          onClick={() => setOpenLocationKey(menuOpen ? null : location.key)}
          ref={menuButtonRef}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
        <Link aria-label="InteractUp home" className="mobile-wordmark" to="/" onClick={closeMenu}>
          Interact<span>Up</span>
        </Link>
      </div>

      <button
        aria-label="Close navigation menu"
        className="sidebar-backdrop"
        hidden={!menuOpen}
        onClick={closeMenu}
        tabIndex={menuOpen ? 0 : -1}
        type="button"
      />

      <aside
        className={`site-header${menuOpen ? ' is-open' : ''}`}
        id="primary-sidebar"
      >
        <Link aria-label="InteractUp home" className="sidebar-brand" to="/" onClick={closeMenu}>
          <span aria-hidden="true" className="sidebar-brand-mark">
            <BrandLogo size={26} />
          </span>
          <span className="sidebar-brand-copy">
            <strong>INTERACTUP</strong>
            <small>Speak · Build · Belong</small>
          </span>
        </Link>

        <div className="sidebar-edition">A GLOBAL STUDENT COMMUNITY</div>

        <nav aria-label="Primary navigation" className="sidebar-navigation">
          {linkGroups.map((group, groupIndex) => (
            <section className="sidebar-link-group" key={group.label}>
              <h2>{group.label}</h2>
              {group.links.map(({ to, label, icon: Icon }, linkIndex) => {
                const isProjectsAlias = to === '/live-projects' && location.pathname === '/opportunities'
                const isActive = location.pathname === to || isProjectsAlias

                return (
                  <Link
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={label}
                    className={`sidebar-link${isActive ? ' is-active' : ''}`}
                    key={to}
                    onClick={closeMenu}
                    ref={groupIndex === 0 && linkIndex === 0 ? firstLinkRef : undefined}
                    to={to}
                  >
                    <Icon aria-hidden="true" size={17} strokeWidth={1.7} />
                    <span>{label}</span>
                  </Link>
                )
              })}
            </section>
          ))}
        </nav>

        <div className="sidebar-footnote">Explore the community at your own pace.</div>
      </aside>
    </>
  )
}

export default GlobalNav
