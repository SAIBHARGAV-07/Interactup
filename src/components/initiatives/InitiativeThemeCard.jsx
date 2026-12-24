import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function InitiativeThemeCard({
  accent,
  description,
  icon: Icon,
  id,
  index,
  linkLabel,
  title,
  to,
}) {
  return (
    <article className={`initiative-theme-card theme-${accent}`} id={id}>
      <div aria-hidden="true" className="initiative-theme-visual">
        <span className="theme-visual-orbit orbit-a" />
        <span className="theme-visual-orbit orbit-b" />
        <span className="theme-visual-icon">
          <Icon size={24} strokeWidth={1.6} />
        </span>
        <span className="theme-visual-index">{index}</span>
      </div>
      <div className="initiative-theme-card-content">
        <p className="initiative-theme-overline">ECOSYSTEM {index}</p>
        <h3>{title}</h3>
        <p className="initiative-theme-description">{description}</p>
        <Link className="initiative-theme-link" to={to}>
          {linkLabel}
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  )
}

export default InitiativeThemeCard
