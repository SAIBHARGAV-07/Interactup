import { Link } from 'react-router-dom'
import BrandLogo from '../common/BrandLogo.jsx'

function GlobalFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-intro">
          <Link className="wordmark footer-wordmark" to="/">
            <span className="wordmark-symbol" aria-hidden="true">
              <BrandLogo size={22} />
            </span>
            <span>Interact<span className="wordmark-up">Up</span></span>
          </Link>
          <p>Free global public speaking, debate, and leadership community.</p>
        </div>
        <div className="footer-context">
          <strong>Independent frontend reimagination</strong>
          <p>For verified programs, people, and current information, use InteractUp’s official channels.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>InteractUp</span>
        <span>Reimagined for the InteractUp Nexus National Hackathon.</span>
        <span>Independent frontend concept · not an official service</span>
      </div>
    </footer>
  )
}

export default GlobalFooter
