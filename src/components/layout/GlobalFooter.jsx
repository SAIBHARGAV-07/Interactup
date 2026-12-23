import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sitePages } from '../../data/sitePages.js'

function GlobalFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-intro">
          <Link className="wordmark footer-wordmark" to="/">
            <span className="wordmark-symbol" aria-hidden="true">
              i
            </span>
            <span>interact<span className="wordmark-up">up</span></span>
          </Link>
          <p>Make your next move matter.</p>
        </div>
        <nav aria-label="Footer navigation" className="footer-links">
          {sitePages.map((page) => (
            <Link key={page.path} to={page.path}>
              {page.title}
            </Link>
          ))}
        </nav>
        <Link className="footer-contact" to="/contact">
          Start a conversation <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
      <div className="container footer-bottom">
        <span>InteractUp</span>
        <span>Built for possibility.</span>
      </div>
    </footer>
  )
}

export default GlobalFooter
