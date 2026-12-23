import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'

const primaryLinks = [
  { to: '/about', label: 'About' },
  { to: '/opportunities', label: 'Opportunities' },
  { to: '/initiatives', label: 'Initiatives' },
  { to: '/community', label: 'Community' },
]

function GlobalNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="nav-shell container">
        <Link
          aria-label="InteractUp home"
          className="wordmark"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          <span className="wordmark-symbol" aria-hidden="true">
            i
          </span>
          <span>interact<span className="wordmark-up">up</span></span>
        </Link>

        <nav aria-label="Main navigation" className="desktop-nav">
          {primaryLinks.map((link) => (
            <NavLink
              className={({ isActive }) =>
                `nav-link${isActive ? ' is-active' : ''}`
              }
              key={link.to}
              to={link.to}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link className="nav-cta" to="/opportunities">
          <span>Explore opportunities</span>
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        id="mobile-navigation"
        hidden={!menuOpen}
      >
        {primaryLinks.map((link) => (
          <NavLink
            className={({ isActive }) =>
              `mobile-nav-link${isActive ? ' is-active' : ''}`
            }
            key={link.to}
            onClick={closeMenu}
            to={link.to}
          >
            {link.label}
          </NavLink>
        ))}
        <NavLink
          className={({ isActive }) =>
            `mobile-nav-link${isActive ? ' is-active' : ''}`
          }
          onClick={closeMenu}
          to="/journey"
        >
          Find Your Path
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `mobile-nav-link${isActive ? ' is-active' : ''}`
          }
          onClick={closeMenu}
          to="/speakup"
        >
          SpeakUp Studio
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `mobile-nav-link${isActive ? ' is-active' : ''}`
          }
          onClick={closeMenu}
          to="/campus-connect"
        >
          Campus Connect
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `mobile-nav-link${isActive ? ' is-active' : ''}`
          }
          onClick={closeMenu}
          to="/colleges"
        >
          For Colleges
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `mobile-nav-link${isActive ? ' is-active' : ''}`
          }
          onClick={closeMenu}
          to="/brands"
        >
          For Brands
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `mobile-nav-link${isActive ? ' is-active' : ''}`
          }
          onClick={closeMenu}
          to="/contact"
        >
          Contact
        </NavLink>
        <Link className="mobile-nav-cta" onClick={closeMenu} to="/opportunities">
          Explore opportunities <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </nav>
    </header>
  )
}

export default GlobalNav
