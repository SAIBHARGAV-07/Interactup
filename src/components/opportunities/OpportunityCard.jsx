import { ArrowUpRight } from 'lucide-react'

function OpportunityCard({ opportunity, onDetails }) {
  const {
    category,
    description,
    eligibility,
    eligibilityVerified,
    status,
    title,
    type,
  } = opportunity

  return (
    <article className="opportunity-card">
      <div className="opportunity-card-topline">
        <span className="opportunity-demo-status">{status}</span>
        <span className="opportunity-category-tag">{category}</span>
      </div>
      <div className="opportunity-card-content">
        <p className="opportunity-type">{type}</p>
        <h3>{title}</h3>
        <p className="opportunity-card-description">{description}</p>
        {eligibilityVerified && eligibility && (
          <p className="opportunity-eligibility">
            <strong>Eligibility:</strong> {eligibility}
          </p>
        )}
      </div>
      <div className="opportunity-card-footer">
        <span className="card-demo-note">Illustrative sample</span>
        <button
          aria-haspopup="dialog"
          className="opportunity-details-button"
          onClick={() => onDetails(opportunity)}
          type="button"
        >
          Details <ArrowUpRight aria-hidden="true" size={17} />
        </button>
      </div>
    </article>
  )
}

export default OpportunityCard
