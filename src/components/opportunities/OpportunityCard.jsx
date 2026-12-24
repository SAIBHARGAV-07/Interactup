import { ArrowUpRight, Sparkles } from 'lucide-react'
import { opportunityCategories } from '../../data/opportunities.js'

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
  const CategoryIcon =
    opportunityCategories.find((item) => item.label === category)?.icon ??
    Sparkles
  const categoryKey = category.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <article
      className="opportunity-card"
      data-category={categoryKey}
      id={opportunity.id}
    >
      <div className="opportunity-card-topline">
        <span className="opportunity-category-tag">{category}</span>
        <span className="opportunity-demo-status">{status}</span>
      </div>
      <div aria-hidden="true" className="opportunity-card-visual">
        <span className="opportunity-card-symbol">
          <CategoryIcon size={31} strokeWidth={1.55} />
        </span>
        <span className="opportunity-card-visual-label">A place to begin</span>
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
        <span className="card-demo-note">Availability unverified</span>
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
